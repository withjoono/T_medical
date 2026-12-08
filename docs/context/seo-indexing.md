---
name: seo-indexing
description: 구글 서치콘솔·네이버·IndexNow 운영 절차와 2026-10 색인 현황 요약, 배포 후 할 일
type: project
updated: 2026-12-08
---

# 검색 노출 운영

사이트맵·robots 갱신 절차는 [`../sitemap-handoff.md`](../sitemap-handoff.md) (SSOT = `Hub/brand/apps.json` medi `pages`).
URL 규칙은 `Hub/docs/url-standard.md`.

## 최신 실측 (2026-12-08)

[검색 노출 점검·조치 기록](../seo-indexing-2026-12-08.md)을 우선 참조한다. Search Console 12/04 보고서에서 색인 7·제외 255를 확인했고, 대상 의대·약대 6개는 URL 검사에서 알려지지 않은 URL이었다. Google 6개 색인 요청, Naver 6개 수집 요청, IndexNow 6개 제출이 접수됐다. 접수는 색인 완료를 뜻하지 않는다. 아래 10월 원인·색인 수치는 과거 기록이며 현재 원인 확정 근거로 사용하지 않는다.

## 도구 상태

| | 상태 | 위치 |
|---|---|---|
| 구글 서치콘솔 | URL 접두어 속성 `https://tmedi.kr/`, HTML 태그로 소유 확인 완료. 사이트맵 제출됨 | `app/layout.tsx` `verification.google` |
| 네이버 서치어드바이저 | 12/08 등록 속성 접근·6개 수집 요청 접수 확인. 사이트맵은 기존 등록됨(재제출 시 중복 안내) | `https://tmedi.kr` 등록 속성 |
| IndexNow (네이버·Bing) | 키 파일 `public/<키>.txt`, 제출 `scripts/indexnow.mjs` | 배포 후 **수동** 실행. CI 에 넣지 않는다(반복 제출 방지) |

- HTML 파일 방식 확인은 `cleanUrls` 때문에 `.html` → 확장자 없는 주소로 301 이 걸려 쓰지 않는다. 태그 방식을 쓴다.
- 구글 요청 한도·처리 시간은 고정값으로 보장하지 않는다. 12/08에는 6개 요청이 접수됐으며, 접수 후 실제 색인은 별도로 확인해야 한다.

## 현황 요약 (2026-10-24)

- 사이트맵 259개. 구글 site: 약 111개. 네이버는 `/univ` 39/39, 의대 면접 페이지 39/39.
- 치·한·약·수 대학 면접 페이지 50개는 양쪽 거의 미색인 — 원인은 본문 중복(고유 문장 40%대)과 부모 페이지 미색인.
  10/24 밤 중복 축소 작업(`lib/field-crosslinks.ts`, `app/interview/_crossfield.tsx`)으로 고유 비율 65~75%.
- 상세 점검 기록은 claude.ai 프로젝트 문서(`seo-univ-index-audit-2026-10-21`, `seo-index-status-2026-10-23`, `seo-interview-pages-index-2026-10-24`)에 있다.

## 운영 절차 (10월 대기 목록은 최신 보고서로 갱신)

1. `node scripts/indexnow.mjs <바뀐 경로…>` — 바뀐 페이지만 제출(전체 재제출 반복 금지)
2. 구글 색인 요청 순서: `/interview/uidae/` korea → cau → skku → ulsan → `/interview/hanuidae`·`yakdae` 허브 → 치·한·약 주요 대학
3. 네이버 등록 속성에서 필요한 변경 URL만 수집 요청. 기존 사이트맵을 재등록하려고 삭제하지 않는다.
4. 1주 뒤 재점검. 라우트·title 이 바뀌면 Hub 사이트맵 재생성(lastmod)
