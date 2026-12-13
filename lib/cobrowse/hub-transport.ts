import type { CobrowseTransport } from "./types";

/** 허브 통로 자리 — 허브 1단계(세션·조작권·실시간 통로·TV 연결·SDK)가 생기면 여기를 채운다.
 *
 *  지금은 null 을 돌려줘서 NEXT_PUBLIC_COBROWSE=hub 로 빌드해도 아무것도 그리지 않는다.
 *  채울 때 각 메서드가 맞물릴 허브 쪽(기획안 「허브가 할 일 · API (제안)」):
 *
 *  | 메서드          | 허브                                                                     |
 *  |-----------------|--------------------------------------------------------------------------|
 *  | start           | POST /cobrowse/sessions { app: "medi", ownerId, startView } → sessionId    |
 *  | join            | POST /cobrowse/sessions/join { code } — 보통은 tskool.kr/s/{코드} 에서 SSO 후  |
 *  |                 | `?cb_session=<id>` 로 T메디에 들어온다(config.ts COBROWSE_URL_PARAMS)        |
 *  | joinTv          | tskool.kr/tv 연결 후 `?cb_tv=<보기 전용 토큰>` 으로 들어온다                     |
 *  | watch           | POST /cobrowse/sessions/:id/realtime-token → Firestore cobrowse_sessions/{id} |
 *  |                 | 구독 + participants/{memberId} 접속 표시 + GET /cobrowse/sessions/:id(코드·요청) |
 *  | publishView     | 세션 문서 view 쓰기 — 보안 규칙이 controller 와 같은 회원만 허용               |
 *  | request/grant/  | POST /cobrowse/sessions/:id/baton                                        |
 *  | takeBaton       |                                                                          |
 *  | leave / end     | participants 문서 정리 / POST /cobrowse/sessions/:id/end                     |
 *
 *  회원 정보는 lib/auth.ts 의 loadAuth()(medical_token·medical_user)를 쓴다.
 *  SDK 가 공용 패키지(@withjoono/geobuk-shared 등)로 나오면 그것을 감싸 CobrowseTransport 로 맞춘다 —
 *  화면 쪽(components/cobrowse/)은 바꾸지 않는다. */
export function createHubTransport(): CobrowseTransport | null {
  return null;
}
