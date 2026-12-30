---
name: scope-boundaries
description: T메디 리포가 맡는 것과 다른 리포(Hub·T수시/Susi·Interview·Music_College·형제 앱)가 맡는 것의 경계 — 어디를 고쳐야 하는지
type: project
updated: 2026-12-21
---

# 범위 경계 — 이건 이 리포에서 고치는가?

| 대상 | 주인 | T메디에서 할 일 |
|---|---|---|
| 페이지·데이터·면접 콘텐츠·가격 표시 | **T_Medi (여기)** | 직접 고친다 |
| `public/sitemap.xml`·`robots.txt`·브랜드 자산 | `Hub` (`brand/apps.json` → `python brand/sync_brand.py medi`) | 직접 고치지 않는다. `docs/medi-pages.json` 을 만들어 넘긴다([`../sitemap-handoff.md`](../sitemap-handoff.md)) |
| URL 표준·예약 접두사 | `Hub/docs/url-standard.md` | 따른다 |
| 로그인(SSO) | Hub 백엔드 | 자체 로그인·DB·API 금지(AGENTS.md) |
| 공통 위성앱 헤더 | `Music_College/packages/satellite-header` | 소스 복제 금지, `link:` 의존성([`satellite-header.md`](satellite-header.md)) |
| AI 모의면접 엔진·빌드 | `Interview` 리포 (`tools/sync-coach-to-tmedi.mjs` → `public/ai-interview/`) | 산출물만 받는다(gitignore). iframe 주소 `lib/ai-interview.ts` |
| 면접 시스템 서버(예약·수업 일정·선생님 연결·과제) | **Susi `susi-back`** (공용) — 나중에 Interview 로 분리 | 화면만 `features/interview-system/`. 서버를 만들지 않는다([`interview-system.md`](interview-system.md)) |
| 선생님 과제 면접(제시문·예상문제 세트) | 공용 T면접 앱(tinterview.kr, Susi 빌드) | 링크로 보낸다 |
| 생기부 기반 면접 예상문항 기능 | **T수시**(`Susi` 리포 — `Susi/docs/context/면접예상문항-구현.md`) | T메디에 넣지 않는다. 학생부 처리·법적 위험(초·중등교육법 제25조의2)·결제 보류 결정은 그쪽 문서 |
| T수시 면접 수업 강사(문과 이수경 선생님 등) | T수시 | T메디 강사 SSOT(`lib/teachers.ts`)와 섞지 않는다 |
| 재외국민 특례(3년·12년)·해외고 의치한약수 | **T특례**(`Overseas_Korean_Students` 리포, teukrye.kr) — 2026-12-21 사용자 결정 | 프로모 `/teukrye` 하나만 둔다. 자세한 내용·상담은 전부 T특례로 링크. 숫자는 `lib/teukrye.ts` 에 T특례 데이터 사본(원본은 그쪽 `src/data/medical/`) |
| 정시 합격예측·모의지원·정시 입결 계산 | **T정시**(`jungsi` 리포, tjungsi.kr) — 2026-12-30 사용자 결정 | `/jungsi/prediction` 이 설명하고 전부 T정시로 링크한다(경로 목록은 `lib/jungsi.ts` `tj()` 사용처). 환산식·예상컷을 이 리포로 옮기지 않는다 |
| 형제 앱 공통 코드(auth 등) | Kwakiwon·Sakwan·T_Medi 각각 | 한 곳을 고치면 셋 다 확인([`sibling-apps-drift.md`](sibling-apps-drift.md)) |

## AI MMI 모의면접 — T메디 vs T수시

- 화면은 **T메디 독자 앱**으로 보인다. T수시 화면에 걸치지 않는다.
- T수시 면접과 **같은 부분은 한 번만 구현해 두 곳에 붙이고**, 다른 부분만 각자 만든다. 공통 부분을 T메디 안에 복제해 넣지 말 것.
- 2026-10-29 구체화: **엔진(코치·MMI 실전)은 「면접 세트」를 받기만 하고, 세트(대학·전형·학과 + 방식 + 문항)와 선택 화면·가격·맛보기는 T메디가 만든다.**
  T메디 세트 원본은 기출 분석 데이터에서 만든다. 규격 설계: `Interview/docs/interview-set-spec.md`.

## 데이터 경계

- 학생 개인정보(생기부·연락처·상담 내용)는 이 리포에 들어오지 않는다. 이 리포는 정적 공개 사이트다.
- 원천 CSV·요강 PDF 는 리포 밖(`E:\Dev\_work\...`)에 있고, 리포에는 가공된 공개 데이터(`lib/**/*.ts`)만 둔다.

## 해외고·재외국민 특례 의치한약수 — T메디 vs T특례 (2026-12-21)

- 사용자 결정: **특례 의치한약수는 T특례(teukrye.kr)가 다룬다.** T메디에는 프로모 페이지 `/teukrye` 만 만들고, '자세히'·상담 버튼은 전부 T특례로 보낸다.
- T메디 안에 특례 대학별 페이지·면접 일정·수업 페이지를 따로 만들지 않는다(T특례와 중복되고, 갱신이 두 곳으로 갈린다).
- `/teukrye` 의 대학 목록·일정·2028 변경 여부는 T특례 `src/data/medical/schedule-2027.ts`·`interview-profiles.ts` 를 옮긴 **사본**(`lib/teukrye.ts`)이다.
  2028 요강이 나와 T특례 데이터가 바뀌면 이쪽 사본도 따라 고친다. `/overseas` 의 재외국민 문단도 같은 사본에서 숫자를 계산한다.
- 링크 대상(T특례 경로): `/university/medical`·`/university/medical/<slug>`(25곳)·`/interview#universities`·`/tools/eligibility`·`/tools/residency`·`/guide/3year`·`/guide/12year`·`/foreign-hs`·`/foreign-hs/universities`·`/winter-class`·`/consulting/book`.
  T특례에서 이 경로를 바꾸면 여기 링크가 깨진다 — T특례 `docs/context/business-scope.md` 에도 같은 메모를 남겼다.
