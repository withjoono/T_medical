"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { loadAuth } from "@/lib/auth";
import { COBROWSE_APP, COBROWSE_URL_PARAMS, type CobrowseMode } from "@/lib/cobrowse/config";
import { createDevTransport } from "@/lib/cobrowse/dev-transport";
import { createHubTransport } from "@/lib/cobrowse/hub-transport";
import { COBROWSE_VERSION, type CobrowseMember, type CobrowseSession, type CobrowseTransport } from "@/lib/cobrowse/types";
import { ensureAnchor, planApply, readView, scrollToAnchor, viewHref, viewKey, type ApplyPlan } from "@/lib/cobrowse/view";
import { COBROWSE_CSS } from "./styles";

/** 함께 보기 — T메디(위성앱) 쪽 연결부. app/layout.tsx 가 NEXT_PUBLIC_COBROWSE 가 켜진 빌드에서만 붙인다.
 *
 *  하는 일(허브 기획안 「각 위성앱이 할 일」 1단계):
 *  - 함께 보기 버튼: 왼쪽 아래 둥근 버튼 → 새로 열기 / 코드로 참가
 *  - 화면 상태 보내기: 조작권이 있으면 주소(경로·검색 조건·#구역)가 바뀔 때 보낸다
 *  - 화면 상태 받기: 조작권이 없으면 받은 주소로 옮긴다(view.ts planApply)
 *  - 따라가는 동안 입력 잠금: 클릭·입력을 막고 "○○님이 조작 중"을 띄운다. 스크롤은 막지 않는다
 *  - 상단 띠: 코드·참가자·조작자, 조작 요청·허락·돌려받기·끝내기 (허브 SDK의 띠가 나오면 그것으로 바꾼다)
 *  - TV 화면 모드: cb_tv 로 들어오면 메뉴·풋터·상담창을 숨기고 큰 글씨, 입력 없음
 *  세션·조작권 판단은 통로(허브 서버, 시험 모드는 dev-transport)가 한다. 여기는 보여 주고 요청만 보낸다. */

const CURRENT_KEY = "cobrowse:current"; // sessionStorage — 이 탭이 들어가 있는 세션(새로고침해도 이어 붙는다)
const DEV_ME_KEY = "cobrowse:dev-me";
const PUBLISH_POLL_MS = 600; // history.replaceState 로 바뀌는 검색 조건(?mode= ?set=)까지 잡으려고 주소를 살핀다

type Current = { sessionId: string; me: CobrowseMember };

const DEV_ROLES = { teacher: "선생님", student: "학생", guardian: "보호자" } as const;
type DevRole = keyof typeof DEV_ROLES;

/** 시험 모드의 나 — 탭마다 다르다. ?cb_as=teacher·student·guardian 로 정하고, 없으면 학생. */
function devMe(as: string | null): CobrowseMember {
  if (as && as in DEV_ROLES) {
    const role = as as DevRole;
    const me: CobrowseMember = { id: `dev-${role}-${Math.random().toString(36).slice(2, 6)}`, name: `${DEV_ROLES[role]}(시험)`, role };
    sessionStorage.setItem(DEV_ME_KEY, JSON.stringify(me));
    return me;
  }
  try {
    const saved = JSON.parse(sessionStorage.getItem(DEV_ME_KEY) || "null") as CobrowseMember | null;
    if (saved?.id) return saved;
  } catch {
    /* 새로 만든다 */
  }
  const me: CobrowseMember = { id: `dev-student-${Math.random().toString(36).slice(2, 6)}`, name: "학생(시험)", role: "student" };
  sessionStorage.setItem(DEV_ME_KEY, JSON.stringify(me));
  return me;
}

/** 허브 모드의 나 — Hub SSO 로그인 정보(lib/auth.ts). 로그인 전에는 버튼을 보이지 않는다. */
function hubMe(): CobrowseMember | null {
  const { user } = loadAuth();
  if (!user) return null;
  const t = (user.memberType || "").toLowerCase();
  const role: CobrowseMember["role"] = t.includes("teacher") ? "teacher" : t.includes("parent") || t.includes("guardian") ? "guardian" : "student";
  return { id: String(user.id), name: user.userName || "회원", role };
}

function readCurrent(): Current | null {
  try {
    return JSON.parse(sessionStorage.getItem(CURRENT_KEY) || "null") as Current | null;
  } catch {
    return null;
  }
}

export function CobrowseRoot({ mode }: { mode: CobrowseMode }) {
  const transport = useMemo(() => (mode === "dev" ? createDevTransport() : mode === "hub" ? createHubTransport() : null), [mode]);
  if (!transport) return null;
  return <CobrowseRuntime transport={transport} />;
}

function CobrowseRuntime({ transport }: { transport: CobrowseTransport }) {
  const router = useRouter();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [me, setMe] = useState<CobrowseMember | null>(null);
  const [current, setCurrent] = useState<Current | null>(null);
  const [session, setSession] = useState<CobrowseSession | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [code, setCode] = useState("");
  const lastPublished = useRef("");
  const lastApplied = useRef(0);
  const noticeTimer = useRef<number | undefined>(undefined);

  const say = useCallback((text: string, ms = 4000) => {
    setNotice(text);
    window.clearTimeout(noticeTimer.current);
    noticeTimer.current = window.setTimeout(() => setNotice(null), ms);
  }, []);

  const enter = useCallback((next: Current | null) => {
    if (next) sessionStorage.setItem(CURRENT_KEY, JSON.stringify(next));
    else sessionStorage.removeItem(CURRENT_KEY);
    lastPublished.current = "";
    lastApplied.current = 0;
    setCurrent(next);
    if (!next) setSession(null);
  }, []);

  // 처음 한 번: 주소의 cb_* 값을 읽고 지운 뒤, 나와 들어갈 세션을 정한다
  useEffect(() => {
    const url = new URL(window.location.href);
    const p = url.searchParams;
    const as = p.get("cb_as");
    const join = p.get("cb_join");
    const tv = p.get("cb_tv");
    const sid = p.get("cb_session");
    if (COBROWSE_URL_PARAMS.some((k) => p.has(k))) {
      COBROWSE_URL_PARAMS.forEach((k) => p.delete(k));
      window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
    }
    const who = transport.kind === "dev" ? devMe(as) : hubMe();
    setMe(who);
    setMounted(true);
    if (tv) {
      transport.joinTv(tv).then(enter, (e: Error) => say(e.message));
      return;
    }
    if (join && who) {
      transport.join(who, join).then((id) => enter({ sessionId: id, me: who }), (e: Error) => say(e.message));
      return;
    }
    if (sid && who) {
      enter({ sessionId: sid, me: who }); // 허브 참가 화면이 이미 참가 처리를 하고 보낸다
      return;
    }
    const saved = readCurrent();
    if (saved) setCurrent(saved);
  }, [transport, enter, say]);

  // 세션 구독 — 끝났거나 내가 빠졌으면 나온다
  useEffect(() => {
    if (!current) return;
    return transport.watch(current.sessionId, current.me, (s) => {
      if (!s || s.status === "ended") {
        say(s ? "함께 보기가 끝났어요." : "함께 보기 세션을 찾을 수 없어요.");
        enter(null);
        return;
      }
      if (!s.participants.some((x) => x.id === current.me.id)) {
        say("함께 보기에서 나왔어요.");
        enter(null);
        return;
      }
      setSession(s);
    });
  }, [current, transport, enter, say]);

  const isTv = current?.me.role === "tv";
  const isController = !!session && !!current && session.controller === current.me.id;
  const isHost = !!session && !!current && session.host === current.me.id;
  const nameOf = (id: string) => session?.participants.find((x) => x.id === id)?.name ?? "다른 참가자";
  const controllerName = session ? (isController ? "나" : nameOf(session.controller)) : "";
  const mismatch =
    session && session.v !== COBROWSE_VERSION
      ? "함께 보기 버전이 달라요. 새로고침해 주세요."
      : session && session.app !== COBROWSE_APP
        ? "선생님이 다른 앱을 보고 있어요."
        : null;

  // 조작자: 화면(주소)이 바뀌면 보낸다
  useEffect(() => {
    if (!session || !current || !isController || isTv) return;
    const send = () => {
      const v = readView();
      const k = viewKey(v);
      if (k === lastPublished.current) return;
      lastPublished.current = k;
      if (session.view && viewKey(session.view) === k) return; // 이미 모두가 보는 화면
      transport.publishView(current.sessionId, current.me, v);
    };
    send();
    const timer = window.setInterval(send, PUBLISH_POLL_MS);
    window.addEventListener("hashchange", send);
    window.addEventListener("popstate", send);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("hashchange", send);
      window.removeEventListener("popstate", send);
    };
  }, [session, current, isController, isTv, transport, pathname]);

  // 따라가는 사람: 받은 화면으로 옮긴다. 뒤로 가기로 벗어나도 다시 데려온다("따로 보기"는 다음 단계)
  useEffect(() => {
    if (!session || !current || isController || mismatch) return;
    const go = (force: boolean) => {
      const target = session.view;
      if (!target || (!force && target.seq <= lastApplied.current)) return;
      lastApplied.current = Math.max(lastApplied.current, target.seq);
      const plan: ApplyPlan = planApply(readView(), target);
      if (plan === "anchor") scrollToAnchor(target.anchor);
      else if (plan === "soft") {
        router.push(viewHref(target));
        if (target.anchor) ensureAnchor(target.anchor, 1200); // 앱 안 이동의 #구역 스크롤이 끊겼을 때
      }
      else if (plan === "hard") window.location.replace(viewHref(target));
    };
    go(false);
    const back = () => window.setTimeout(() => go(true), 50);
    window.addEventListener("popstate", back);
    return () => window.removeEventListener("popstate", back);
  }, [session, current, isController, mismatch, router]);

  // 따라가는 동안 입력 잠금 — 띠·알림(data-cobrowse-ui)만 누를 수 있다
  useEffect(() => {
    if (!session || !current || isController) return;
    let lastSaid = 0;
    const inUi = (t: EventTarget | null) => t instanceof Element && !!t.closest("[data-cobrowse-ui]");
    const tell = () => {
      if (isTv || Date.now() - lastSaid < 2500) return;
      lastSaid = Date.now();
      say(`${nameOf(session.controller)}님이 화면을 움직이고 있어요. 직접 누르려면 위 띠의 「조작 요청」을 눌러 주세요.`);
    };
    const block = (e: Event) => {
      if (inUi(e.target)) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (e.type === "click") tell();
    };
    const typing = (t: EventTarget | null) =>
      t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT|BUTTON|A|SUMMARY)$/.test(t.tagName) || t.getAttribute("role") === "button");
    const blockKey = (e: KeyboardEvent) => {
      if (inUi(e.target)) return;
      // 스크롤 키는 둔다. 입력 칸 타자와 버튼·링크를 누르는 Enter·스페이스만 막는다
      if (typing(e.target) && !["Tab", "Escape"].includes(e.key)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        tell();
      }
    };
    const types = ["pointerdown", "mousedown", "click", "dblclick", "submit", "auxclick"] as const;
    types.forEach((t) => window.addEventListener(t, block, { capture: true }));
    window.addEventListener("keydown", blockKey, { capture: true });
    return () => {
      types.forEach((t) => window.removeEventListener(t, block, { capture: true }));
      window.removeEventListener("keydown", blockKey, { capture: true });
    };
    // nameOf 는 session 에서 나온다
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session, current, isController, isTv, say]);

  // <html> 표시 — 띠 자리(헤더를 띠 아래로)와 TV 화면 모드
  useEffect(() => {
    const el = document.documentElement;
    if (session) el.dataset.cbSession = "1";
    else delete el.dataset.cbSession;
    if (session && isTv) el.dataset.cbTv = "1";
    else delete el.dataset.cbTv;
    return () => {
      delete el.dataset.cbSession;
      delete el.dataset.cbTv;
    };
  }, [session, isTv]);

  const start = async () => {
    if (!me || busy) return;
    setBusy(true);
    try {
      const id = await transport.start(me, COBROWSE_APP, readView());
      enter({ sessionId: id, me });
      setPanelOpen(false);
    } catch (e) {
      say((e as Error).message || "함께 보기를 열지 못했어요.");
    } finally {
      setBusy(false);
    }
  };

  const join = async () => {
    if (!me || busy) return;
    const c = code.replace(/\D/g, "");
    if (c.length !== 6) {
      say("6자리 코드를 넣어 주세요.");
      return;
    }
    setBusy(true);
    try {
      const id = await transport.join(me, c);
      enter({ sessionId: id, me });
      setPanelOpen(false);
      setCode("");
    } catch (e) {
      say((e as Error).message || "참가하지 못했어요.");
    } finally {
      setBusy(false);
    }
  };

  const quit = () => {
    if (!current) return;
    if (isHost) transport.end(current.sessionId, current.me);
    else transport.leave(current.sessionId, current.me);
    enter(null);
  };

  /** 시험 모드: 같은 브라우저의 새 탭으로 참가자·TV 를 연다(허브 모드에서는 허브 참가 링크·TV 연결 화면을 쓴다) */
  const devLink = (param: "cb_join" | "cb_tv") => {
    if (!session) return "";
    const url = new URL(viewHref(readView()), window.location.origin);
    url.searchParams.set(param, session.code);
    if (param === "cb_join") url.searchParams.set("cb_as", "student");
    return url.toString();
  };
  const copyJoinLink = async () => {
    try {
      await navigator.clipboard.writeText(devLink("cb_join"));
      say("참가 링크를 복사했어요. 같은 브라우저의 새 탭에 붙여 넣으세요.");
    } catch {
      say(`참가 코드: ${session?.code}`);
    }
  };

  if (!mounted) return null;

  const online = session?.participants.filter((x) => x.online) ?? [];
  const requested = !!session && !!current && session.requests.includes(current.me.id);
  const dev = transport.kind === "dev";

  return (
    <>
      <style>{COBROWSE_CSS}</style>

      {!session && me && !current && (
        <div className="cb-pill-wrap" data-cobrowse-ui>
          <button type="button" className="cb-pill" aria-expanded={panelOpen} onClick={() => setPanelOpen((v) => !v)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2.5" y="4" width="13" height="9" rx="1.5" />
              <rect x="8.5" y="11" width="13" height="9" rx="1.5" />
            </svg>
            함께 보기
          </button>
          {panelOpen && (
            <div className="cb-panel" role="dialog" aria-label="함께 보기">
              <h2>함께 보기</h2>
              <p>선생님·학생·보호자가 각자 기기와 TV에서 같은 화면을 보며 상담해요. 화면을 움직이는 사람(조작권)은 한 명이에요.</p>
              <button type="button" className="cb-start" onClick={start} disabled={busy}>
                지금 화면으로 함께 보기 시작
              </button>
              <form
                className="cb-join"
                onSubmit={(e) => {
                  e.preventDefault();
                  join();
                }}
              >
                <input
                  inputMode="numeric"
                  autoComplete="off"
                  maxLength={6}
                  placeholder="참가 코드 6자리"
                  aria-label="참가 코드 6자리"
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                />
                <button type="submit" disabled={busy}>
                  참가
                </button>
              </form>
              <p className="cb-note">
                참가자 모두가 같은 화면을 봐요. 로그인한 화면(내 면접 등)의 내용도 함께 보입니다.
                {dev && (
                  <>
                    <br />
                    시험 모드 — 같은 브라우저의 탭끼리만 연결돼요. 나: {me.name}
                  </>
                )}
              </p>
            </div>
          )}
        </div>
      )}

      {session && current && !isTv && (
        <div className="cb-band" role="region" aria-label="함께 보기" data-cobrowse-ui>
          <span className="cb-info">
            <span className="cb-dot" aria-hidden="true" />
            <strong className="cb-label">함께 보기</strong>
            <span className={isHost ? "cb-code cb-host-code" : "cb-code"}>코드 {session.code}</span>
            <span className="cb-sep">·</span>
            <span className="cb-count" title={online.map((x) => x.name).join(", ")}>
              {online.length}명
            </span>
            <span className="cb-who">({online.map((x) => (x.id === current.me.id ? `${x.name}·나` : x.name)).join(", ")})</span>
            <span className="cb-sep">·</span>
            <span className="cb-status">{isController ? "내가 조작 중" : `${controllerName} 조작 중`}</span>
            {mismatch && <span className="cb-warn">{mismatch}</span>}
          </span>
          <span className="cb-actions">
            {!isController && !requested && (
              <button type="button" className="cb-primary" onClick={() => transport.requestBaton(current.sessionId, current.me)}>
                조작 요청
              </button>
            )}
            {!isController && requested && <span className="cb-pending">조작 요청 보냄</span>}
            {isController &&
              session.requests.map((id) => (
                <button key={id} type="button" className="cb-primary" onClick={() => transport.grantBaton(current.sessionId, current.me, id)}>
                  {nameOf(id)} 조작 허락
                </button>
              ))}
            {isHost && !isController && (
              <button type="button" onClick={() => transport.takeBaton(current.sessionId, current.me)}>
                조작 돌려받기
              </button>
            )}
            {dev && isHost && (
              <>
                <button type="button" className="cb-wide" onClick={copyJoinLink}>
                  참가 링크 복사
                </button>
                <button type="button" className="cb-wide" onClick={() => window.open(devLink("cb_tv"), "_blank", "noopener")}>
                  TV 화면 열기
                </button>
              </>
            )}
            <button type="button" onClick={quit}>
              {isHost ? "끝내기" : "나가기"}
            </button>
          </span>
        </div>
      )}

      {session && isTv && (
        <div className="cb-tv-tag" data-cobrowse-ui aria-hidden="true">
          <span className="cb-dot" />
          함께 보기 · {controllerName} 화면
        </div>
      )}

      {notice && (
        <div className="cb-toast" role="status" data-cobrowse-ui>
          {notice}
        </div>
      )}
    </>
  );
}
