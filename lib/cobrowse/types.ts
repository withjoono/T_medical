/** 함께 보기(상담 중 같은 화면 따라가기) — 허브 「함께 보기 상담 모드 기획안」의 규약 v1.
 *
 *  허브 실시간 통로의 세션 문서(Firestore cobrowse_sessions/{id})와 같은 모양으로 맞춘다.
 *  T메디는 "지금 이 화면"을 보내고 받는 쪽(위성앱)만 맡는다. 세션·조작권·참가 자격은 허브(서버)가 정한다.
 *  허브 SDK가 생기면 lib/cobrowse/hub-transport.ts 가 이 타입으로 바꿔 넘긴다. */

export const COBROWSE_VERSION = 1;

/** 참가자 역할. host 는 세션을 연 사람(기본 조작자, 조작권을 언제든 돌려받는다). tv 는 보기 전용. */
export type CobrowseRole = "host" | "teacher" | "guardian" | "student" | "tv";

/** 이 기기의 사람. 허브 모드에선 허브 회원 ID, 시험 모드에선 탭마다 정한 가짜 ID. */
export type CobrowseMember = {
  id: string;
  name: string;
  role: Exclude<CobrowseRole, "host">;
};

/** 지금 화면. 1단계는 주소(경로 + 검색 조건 + #구역)만 쓴다. tab·modal 은 다음 단계 자리. */
export type CobrowseView = {
  /** 보낸 순번. 지금보다 작은 것은 버린다(늦게 온 신호가 화면을 되돌리지 않게). */
  seq: number;
  path: string;
  query: Record<string, string>;
  tab: string | null;
  modal: string | null;
  anchor: string | null;
  /** 보낸 사람 회원 ID */
  by: string;
};

/** seq·by 는 통로(서버)가 붙인다. */
export type CobrowseViewDraft = Omit<CobrowseView, "seq" | "by">;

export type CobrowseParticipant = {
  id: string;
  name: string;
  role: CobrowseRole;
  online: boolean;
};

/** 화면이 받는 세션 상태 = 세션 문서 + 허브 API(GET /cobrowse/sessions/:id)의 코드·참가자·요청 */
export type CobrowseSession = {
  v: number;
  id: string;
  code: string;
  app: string;
  status: "open" | "ended";
  host: string;
  controller: string;
  view: CobrowseView | null;
  /** 조작 요청을 보낸 회원 ID(먼저 보낸 순) */
  requests: string[];
  participants: CobrowseParticipant[];
};

/** 위성앱 ↔ 통로. 허브 SDK(useCobrowse)와 같은 일을 한다.
 *  쓰기 권한(조작자만 view 를 쓴다, 조작권은 서버가 정한다)은 통로 쪽이 지킨다 — 화면 코드는 믿지 않는다. */
export interface CobrowseTransport {
  readonly kind: "dev" | "hub";
  /** 새 세션을 연다. 연 사람이 host·첫 조작자. */
  start(me: CobrowseMember, app: string, view: CobrowseViewDraft): Promise<string>;
  /** 6자리 코드로 참가한다. 실패하면 사람이 읽을 메시지로 throw. */
  join(me: CobrowseMember, code: string): Promise<string>;
  /** TV 연결 — 주소의 cb_tv 값(허브: 보기 전용 토큰, 시험: 코드)으로 보기 전용 참가 */
  joinTv(ticket: string): Promise<{ sessionId: string; me: CobrowseMember }>;
  /** 세션 상태를 구독한다(접속 표시 포함). 세션이 없어지면 null. */
  watch(sessionId: string, me: CobrowseMember, onChange: (s: CobrowseSession | null) => void): () => void;
  publishView(sessionId: string, me: CobrowseMember, view: CobrowseViewDraft): void;
  requestBaton(sessionId: string, me: CobrowseMember): void;
  grantBaton(sessionId: string, me: CobrowseMember, to: string): void;
  /** 연 사람이 조작권을 돌려받는다 */
  takeBaton(sessionId: string, me: CobrowseMember): void;
  leave(sessionId: string, me: CobrowseMember): void;
  /** 연 사람만 세션을 닫는다 */
  end(sessionId: string, me: CobrowseMember): void;
}
