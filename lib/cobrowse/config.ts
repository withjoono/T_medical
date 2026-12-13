/** 함께 보기 켜기 — 정적 사이트라 빌드 때 NEXT_PUBLIC_COBROWSE 로 정한다.
 *
 *  - (비움)·off : 꺼짐. 기본값이고 프로덕션은 이 상태다. 아무것도 그리지 않는다.
 *  - dev        : 시험 통로. 같은 브라우저의 탭끼리만 주고받는다(localStorage). 허브 없이 따라가기·조작권·잠금·TV 화면을 확인하는 용도.
 *                 `NEXT_PUBLIC_COBROWSE=dev pnpm dev -- -p 3023` 로 띄운다. 프로덕션 빌드에 넣지 말 것.
 *  - hub        : 허브 함께 보기. 허브 SDK가 생기면 lib/cobrowse/hub-transport.ts 를 채운다.
 *                 지금은 비어 있어 켜도 아무것도 나오지 않는다. */
export type CobrowseMode = "off" | "dev" | "hub";

const raw = process.env.NEXT_PUBLIC_COBROWSE;
export const COBROWSE_MODE: CobrowseMode = raw === "dev" || raw === "hub" ? raw : "off";

/** 허브 세션의 app 값. 세션 문서의 app 이 이것과 다르면 따라가지 않는다. */
export const COBROWSE_APP = "medi";

/** 주소에서 읽고 바로 지우는 함께 보기 전용 값 — 화면 상태(검색 조건)에 섞지 않는다.
 *  cb_session : 허브 참가 화면(tskool.kr/s/{코드})이 SSO 후 붙여 보내는 세션 ID (허브 규약 제안)
 *  cb_tv      : TV 연결 — 허브는 보기 전용 토큰, 시험 모드는 6자리 코드
 *  cb_join    : 시험 모드 참가 코드
 *  cb_as      : 시험 모드 역할(teacher·student·guardian) */
export const COBROWSE_URL_PARAMS = ["cb_session", "cb_tv", "cb_join", "cb_as"] as const;

/** 화면 상태로 보내지 않는 검색 조건 — 로그인 교환 코드 등 */
export const VIEW_IGNORED_PARAMS = new Set<string>(["sso_code", ...COBROWSE_URL_PARAMS]);
