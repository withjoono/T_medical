/** 상담 연락처 SSOT — 풋터(app/_site/chrome.tsx)와 대학 페이지 수업 섹션이 함께 쓴다. */
export const CONTACT_PHONE = "010-2518-7139";
export const CONTACT_TEL = `tel:${CONTACT_PHONE}`;
/** T메디 카카오톡 채널 1:1 채팅 — 풋터, 떠 있는 버튼(app/_site/kakao-button.tsx)이 함께 쓴다 */
export const CONTACT_KAKAO = "https://pf.kakao.com/_ylyNX/chat";

/** 상담 버튼이 가리키는 풋터 연락처 앵커. 이 주소로 가는 링크는 모두 「상담 요청」 버튼으로 본다. */
export const CONTACT_HREF = "#contact";

/** T스쿨 공용 거북이 안내 데스크(app/layout.tsx 의 consult-widget.js)의 「전문가에게 전화 받기」 창을 여는 표시.
 *  상담 버튼에 펼쳐 붙인다: <Link href={href} {...consultAttrs(href)}>.
 *  위젯이 못 뜨면 링크는 그대로 풋터 연락처(#contact)로 내려가므로 버튼이 죽지 않는다.
 *  번호는 허브 한 곳에 모은다 — 이 앱에 따로 번호 받는 폼을 만들지 않는다. */
export function consultAttrs(href: string): { "data-tskool-consult"?: "expert" } {
  return href === CONTACT_HREF ? { "data-tskool-consult": "expert" } : {};
}
