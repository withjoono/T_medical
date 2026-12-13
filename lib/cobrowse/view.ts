import { VIEW_IGNORED_PARAMS } from "./config";
import type { CobrowseView, CobrowseViewDraft } from "./types";

/** 지금 이 탭의 화면 — 1단계는 주소 단위(경로 + 검색 조건 + #구역). */
export function readView(): CobrowseViewDraft {
  const { pathname, search, hash } = window.location;
  const query: Record<string, string> = {};
  const params = new URLSearchParams(search);
  for (const key of [...new Set(params.keys())].sort()) {
    if (!VIEW_IGNORED_PARAMS.has(key)) query[key] = params.get(key) ?? "";
  }
  const anchor = decodeURIComponent(hash.replace(/^#/, "")) || null;
  return { path: normalizePath(pathname), query, tab: null, modal: null, anchor };
}

/** 정적 내보내기는 /ipkyul 과 /ipkyul/ 를 같은 화면으로 연다 */
function normalizePath(p: string): string {
  return p.length > 1 ? p.replace(/\/+$/, "") : p;
}

function queryString(q: Record<string, string>): string {
  const keys = Object.keys(q).sort();
  if (!keys.length) return "";
  const p = new URLSearchParams();
  for (const k of keys) p.set(k, q[k]);
  return `?${p.toString()}`;
}

/** 같은 화면인지 비교하는 열쇠 */
export function viewKey(v: CobrowseViewDraft): string {
  return `${normalizePath(v.path)}${queryString(v.query)}#${v.anchor ?? ""}`;
}

export function viewHref(v: CobrowseViewDraft): string {
  return `${v.path}${queryString(v.query)}${v.anchor ? `#${encodeURIComponent(v.anchor)}` : ""}`;
}

/** 받은 화면으로 옮기는 방법.
 *  - anchor : 같은 페이지·같은 검색 조건 → 그 구역으로 스크롤만
 *  - soft   : 다른 페이지이고 검색 조건이 없다 → 앱 안 이동(router.push)
 *  - hard   : 검색 조건이 있다 → 주소를 다시 연다.
 *    T메디 화면들은 ?mode= ?set= 같은 값을 처음 열 때 한 번만 읽는다(app/interview/ai 등).
 *    앱 안 이동으로는 같은 페이지의 검색 조건 변화가 화면에 반영되지 않아서 다시 연다. */
export type ApplyPlan = "none" | "anchor" | "soft" | "hard";

/** 이 사이트 안의 경로만 따른다 — "//다른사이트" 같은 값으로 참가자를 바깥으로 끌고 가지 못하게 */
export function isSafePath(p: string): boolean {
  return p.startsWith("/") && !p.startsWith("//") && !p.includes("\\");
}

export function planApply(current: CobrowseViewDraft, target: CobrowseView): ApplyPlan {
  if (!isSafePath(target.path)) return "none";
  if (viewKey(current) === viewKey(target)) return "none";
  const samePage = normalizePath(current.path) === normalizePath(target.path);
  const sameQuery = queryString(current.query) === queryString(target.query);
  if (samePage && sameQuery) return "anchor";
  if (!samePage && !Object.keys(target.query).length) return "soft";
  return "hard";
}

/** #구역으로 스크롤 — 주소의 #도 맞춰 둔다(다시 보낼 때 같은 화면으로 읽히게) */
export function scrollToAnchor(anchor: string | null) {
  const url = new URL(window.location.href);
  url.hash = anchor ? encodeURIComponent(anchor) : "";
  window.history.replaceState(window.history.state, "", url.toString());
  if (!anchor) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth", block: "start" });
  ensureAnchor(anchor, 900);
}

/** 그 구역이 화면에 왔는지 잠시 뒤 확인하고, 아니면 바로 옮긴다.
 *  부드러운 스크롤은 뒤에 있는 탭에서 멈추고, 페이지 이동 직후의 맨 위 스크롤에 끊기기도 한다. */
export function ensureAnchor(anchor: string, delayMs: number) {
  window.setTimeout(() => {
    if (decodeURIComponent(window.location.hash.replace(/^#/, "")) !== anchor) return; // 그사이 다른 화면으로 갔다
    const el = document.getElementById(anchor);
    if (el && Math.abs(el.getBoundingClientRect().top) > window.innerHeight / 2) el.scrollIntoView({ block: "start" });
  }, delayMs);
}
