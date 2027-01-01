/** =========================================================================
 *  2028 의대 수시·정시 컨설팅 — 가격·구성 SSOT (2027-01-01 사용자 확정)
 *
 *  78만 원(수시·정시 각각) = 지금 상담 1회 + 원서 시즌 대면 상담 2회 + 원서 접수 기간 긴급 컨설팅.
 *  정시는 모의고사 성적 관리까지 포함. T스쿨·T수시·T정시·T과기원과 같은 구성이다
 *  (결정 기록: Hub docs/context/consulting-2028.md — 바꾸면 다섯 저장소를 같이 고친다).
 *
 *  고1·고2 의대 컨설팅(lib/consulting.ts, 3개월 98만 원 — 매주 관리하는 생기부·학습 관리)과는 다른 상품이다.
 *  정하지 않은 것(첫 상담의 방식, 긴급 컨설팅 횟수, 환불, 정원)은 페이지에 적지 않는다.
 *  ========================================================================= */

export const CONSULTING_2028_PATH = "/consulting-2028";

export const CONSULTING_2028 = {
  priceManwon: 78,
  audience: "현 고2와 2028학년도를 준비하는 N수생",
};

export const CONSULTING_2028_PRICE = `${CONSULTING_2028.priceManwon}만 원`;
/** 구조화 데이터용 원 단위 정수 */
export const CONSULTING_2028_PRICE_WON = CONSULTING_2028.priceManwon * 10000;
