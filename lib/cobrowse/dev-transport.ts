import type {
  CobrowseMember,
  CobrowseRole,
  CobrowseSession,
  CobrowseTransport,
  CobrowseViewDraft,
} from "./types";
import { COBROWSE_VERSION } from "./types";

/** 시험 통로 — 허브 없이 같은 브라우저의 탭끼리 함께 보기를 흉내 낸다(NEXT_PUBLIC_COBROWSE=dev).
 *
 *  허브 서버가 할 판단(조작권은 조작자·연 사람만 넘긴다, view 는 조작자만 쓴다, 닫기는 연 사람만)을
 *  여기서 같은 규칙으로 흉내 낸다. 그래서 화면 쪽 코드는 허브 통로로 바꿔도 그대로 쓴다.
 *  - 세션: localStorage `cobrowse-dev-v1` (탭끼리 storage 이벤트로 알린다)
 *  - 접속 표시: 사람마다 따로 둔 키(`cobrowse-dev-v1:seen:<세션>:<회원>`)에 마지막 시각 — 세션 쓰기와 부딪히지 않게 나눴다
 *  실서비스에는 쓰지 않는다. 다른 기기·다른 브라우저와는 연결되지 않는다. */

const KEY = "cobrowse-dev-v1";
const SEEN_PREFIX = `${KEY}:seen:`;
const ONLINE_MS = 12_000;
const HEARTBEAT_MS = 4_000;
const KEEP_MS = 24 * 60 * 60 * 1000;

type DevParticipant = { id: string; name: string; role: CobrowseRole; left?: boolean };
type DevSession = Omit<CobrowseSession, "participants"> & {
  participants: Record<string, DevParticipant>;
  createdAt: number;
};
type Store = Record<string, DevSession>;

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((f) => f());

function read(): Store {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}") as Store;
  } catch {
    return {};
  }
}

function write(store: Store) {
  localStorage.setItem(KEY, JSON.stringify(store));
  emit(); // storage 이벤트는 다른 탭에만 간다 — 이 탭에도 알린다
}

/** 서버 규칙 흉내: fn 이 false 를 돌려주면 거절(아무것도 쓰지 않음) */
function mutate(sessionId: string, fn: (s: DevSession) => void | false) {
  const store = read();
  const s = store[sessionId];
  if (!s || fn(s) === false) return;
  write(store);
}

const seenKey = (sessionId: string, memberId: string) => `${SEEN_PREFIX}${sessionId}:${memberId}`;
function touch(sessionId: string, memberId: string) {
  localStorage.setItem(seenKey(sessionId, memberId), String(Date.now()));
}
function lastSeen(sessionId: string, memberId: string): number {
  return Number(localStorage.getItem(seenKey(sessionId, memberId)) || 0);
}

function randomId(prefix: string) {
  return `${prefix}${Math.random().toString(36).slice(2, 10)}`;
}

function newCode(store: Store): string {
  const used = new Set(Object.values(store).filter((s) => s.status === "open").map((s) => s.code));
  for (;;) {
    const code = String(Math.floor(100000 + Math.random() * 900000));
    if (!used.has(code)) return code;
  }
}

/** 하루 지난 세션과 접속 기록은 지운다 */
function prune(store: Store) {
  const now = Date.now();
  for (const [id, s] of Object.entries(store)) {
    if (now - s.createdAt > KEEP_MS) {
      delete store[id];
      for (const k of Object.keys(localStorage)) if (k.startsWith(`${SEEN_PREFIX}${id}:`)) localStorage.removeItem(k);
    }
  }
}

function snapshot(s: DevSession): CobrowseSession {
  const now = Date.now();
  const { createdAt: _createdAt, participants, ...rest } = s;
  return {
    ...rest,
    participants: Object.values(participants)
      .filter((p) => !p.left)
      .map((p) => ({ id: p.id, name: p.name, role: p.role, online: now - lastSeen(s.id, p.id) < ONLINE_MS })),
  };
}

function findOpenByCode(store: Store, code: string): DevSession | undefined {
  const c = code.replace(/\D/g, "");
  return Object.values(store).find((s) => s.status === "open" && s.code === c);
}

function addParticipant(s: DevSession, me: CobrowseMember) {
  const prev = s.participants[me.id];
  s.participants[me.id] = { id: me.id, name: me.name, role: s.host === me.id ? "host" : me.role, left: false };
  if (prev?.left && s.controller === me.id) s.controller = s.host;
}

export function createDevTransport(): CobrowseTransport {
  return {
    kind: "dev",

    async start(me, app, view) {
      const store = read();
      prune(store);
      const id = randomId("dev_");
      store[id] = {
        v: COBROWSE_VERSION,
        id,
        code: newCode(store),
        app,
        status: "open",
        host: me.id,
        controller: me.id,
        view: { ...view, seq: 1, by: me.id },
        requests: [],
        participants: { [me.id]: { id: me.id, name: me.name, role: "host" } },
        createdAt: Date.now(),
      };
      touch(id, me.id);
      write(store);
      return id;
    },

    async join(me, code) {
      const store = read();
      const s = findOpenByCode(store, code);
      if (!s) throw new Error("코드가 맞지 않거나 이미 끝난 상담이에요.");
      addParticipant(s, me);
      touch(s.id, me.id);
      write(store);
      return s.id;
    },

    async joinTv(ticket) {
      const store = read();
      const s = findOpenByCode(store, ticket);
      if (!s) throw new Error("TV 연결 코드가 맞지 않거나 이미 끝난 상담이에요.");
      const me: CobrowseMember = { id: randomId("dev-tv-"), name: "거실 TV", role: "tv" };
      addParticipant(s, me);
      touch(s.id, me.id);
      write(store);
      return { sessionId: s.id, me };
    },

    watch(sessionId, me, onChange) {
      const push = () => {
        const s = read()[sessionId];
        onChange(s ? snapshot(s) : null);
      };
      const onStorage = (e: StorageEvent) => {
        if (e.key === KEY || e.key?.startsWith(`${SEEN_PREFIX}${sessionId}:`)) push();
      };
      touch(sessionId, me.id);
      listeners.add(push);
      window.addEventListener("storage", onStorage);
      const beat = window.setInterval(() => {
        touch(sessionId, me.id);
        push(); // 다른 사람의 접속 표시가 꺼지는 것도 반영
      }, HEARTBEAT_MS);
      push();
      return () => {
        listeners.delete(push);
        window.removeEventListener("storage", onStorage);
        window.clearInterval(beat);
      };
    },

    publishView(sessionId, me, view: CobrowseViewDraft) {
      mutate(sessionId, (s) => {
        if (s.status !== "open" || s.controller !== me.id) return false; // 조작자만 쓴다
        s.view = { ...view, seq: (s.view?.seq ?? 0) + 1, by: me.id };
      });
    },

    requestBaton(sessionId, me) {
      mutate(sessionId, (s) => {
        if (s.status !== "open" || me.role === "tv" || s.controller === me.id || s.requests.includes(me.id)) return false;
        s.requests.push(me.id);
      });
    },

    grantBaton(sessionId, me, to) {
      mutate(sessionId, (s) => {
        const target = s.participants[to];
        if (s.status !== "open" || (me.id !== s.controller && me.id !== s.host)) return false;
        if (!target || target.left || target.role === "tv") return false;
        s.controller = to;
        s.requests = s.requests.filter((id) => id !== to);
      });
    },

    takeBaton(sessionId, me) {
      mutate(sessionId, (s) => {
        if (s.status !== "open" || me.id !== s.host || s.controller === s.host) return false;
        s.controller = s.host;
      });
    },

    leave(sessionId, me) {
      mutate(sessionId, (s) => {
        const p = s.participants[me.id];
        if (!p) return false;
        p.left = true;
        s.requests = s.requests.filter((id) => id !== me.id);
        if (s.controller === me.id) s.controller = s.host;
      });
      localStorage.removeItem(seenKey(sessionId, me.id));
    },

    end(sessionId, me) {
      mutate(sessionId, (s) => {
        if (me.id !== s.host) return false;
        s.status = "ended";
        s.requests = [];
      });
    },
  };
}
