# 시즌 보관 — 내년 이맘때 다시 쓰는 페이지

해마다 같은 시기에 다시 쓰는 페이지는 **git 태그**로 그 시점의 리포 전체를 보관한다.
파일을 따로 복사해 두지 않는다(복사본은 타입 검사에 걸리고 원본과 어긋난다).

## 2026년 12월 — 태그 `season-2026-12` (2026-12-01 사용자 요청)

수능 이후 ~ 겨울방학 직전 시점의 사이트. 내년 이맘때 그대로 꺼내 쓴다.

| 무엇 | 경로 | 파일 |
|---|---|---|
| 의대 메인(홈) | `/` | `app/page.tsx` · `app/_site/home.tsx` · `app/_site/admissions-calendar.tsx` |
| 2028 의대준비반 | `/uidae-junbi` | `app/uidae-junbi/page.tsx` |
| 겨울방학 플래너 | `/winter-planner` | `app/winter-planner/page.tsx` |
| 의대반 모집 | `/uidae-class` | `app/uidae-class/page.tsx` · `recruitment.module.css` |
| 네비·풋터 | 전 페이지 | `app/_site/chrome.tsx` |

## 메인 시즌 밴드

> 2027-01-02 부터 메인은 **첫 화면 자체가 시즌에 따라 바뀐다**(`lib/season.ts` `WINTER_CLASS_UNTIL`).
> 개학(2027-03-02) 전 = 겨울방학 의치한약수반, 그 뒤 = 의대 수시 컨설팅. 지우지 않고 날짜로 숨기므로 다음 겨울에는
> `WINTER_CLASS_UNTIL` · `SCHOOL_START` 두 날짜와 학년 표기(2028반·2029반)만 고치면 다시 나온다. 정시 밴드는 `lib/jungsi.ts` 의 날짜·인원을 새 학년도로 고친다.
> 아래 표는 그 이전 방식의 기록이다.

메인(`app/_site/home.tsx`) 상단 히어로 바로 아래에 **시즌 밴드 하나**를 둔다. 시즌이 바뀌면 이 밴드만 갈아 끼운다.

| 시기 | 밴드 | 파일 |
|---|---|---|
| 2026 추석 ~ 10월 연휴 | 추석/10월 연휴 의대 면접반 | `lib/chuseok-class.ts` (밴드는 2026-12-13 메인에서 제거, `/interview/chuseok` 페이지는 남음) |
| 2026-12-30 ~ 2027-01-07 | 의대 정시(합격예측 · 컨설팅) — 의대반 밴드 위에 하나 더. 1/7 이 지나면 저절로 사라짐 | `app/_site/jungsi-band.tsx` · `lib/jungsi.ts` · `lib/season.ts` `JUNGSI_SEASON_OPEN` |
| 2026-12 ~ 2027-01-01 | 겨울방학 의대반 모집(2028반·2029반 + 1년 관리 미니 로드맵) — 2027-01-02 메인 첫 화면으로 대체 | `app/_site/season-band.tsx` · `lib/medical-class.ts` |

## 시즌 스위치 — `lib/season.ts`

`INTERVIEW_SEASON_OPEN` 하나로 수시 면접 시즌 블록을 한꺼번에 켜고 끈다. **2026-12-13 false**(사용자 "캘린더 이런 거 다 빼야 해. 다 끝났어").

- 입시 캘린더(1차 발표 · 면접 · 합격 발표) — 메인 · `/interview` · 계열별 면접 페이지
- 대학별 면접 페이지의 「면접 수업 예약 현황」 달력
- 「2027 의대, 아직 남은 면접」 — 메인 · `/uidae-class`

컴포넌트와 일정 데이터는 그대로 남아 있다. 내년 시즌에는 새 학년도 일정을 넣고 `true` 로만 바꾼다.

## 꺼내 쓰는 법

```bash
git show season-2026-12:app/_site/home.tsx            # 그때 내용 보기
git checkout season-2026-12 -- app/_site/home.tsx     # 그 파일만 그때 것으로 되돌리기
git diff season-2026-12 -- app/uidae-junbi/page.tsx   # 지금과 비교
```

GitHub 에서는 브랜치 선택 메뉴의 Tags → `season-2026-12` 로 그때 파일을 볼 수 있다.

## 다시 쓸 때 고칠 것

- 학년도: `2028` → 그해 기준(의대준비반 제목·메타, 메인의 `2027학년도 기준`).
- 겨울방학 플래너 히어로의 `2026 겨울방학`, 용량 점검 예시 날짜.
- 과기원 입증자료 5건 "내년부터 평가 대상" 문구 — 다음 해에는 이미 시행 중이므로 시제를 바꾼다.
- T과기원 링크 `/admissions/2028/kaist` 의 연도.
- 그사이 바뀐 공용 컴포넌트(`app/_site/components.tsx`)와 맞는지 `tsc --noEmit` 으로 확인.

> 2026-12-01 태그 이후 `/uidae-junbi` 는 `/uidae-class/2028` 로 옮겼고 2029반·1년 로드맵·남은 면접 블록이 추가됐다.
> 이 구성까지 보관한 태그는 `season-2026-12b` 다 — 내년에는 이쪽을 꺼내 쓴다.

새 시즌을 보관할 때는 `git tag -a season-YYYY-MM -m "설명"` 후 `git push origin season-YYYY-MM`, 이 문서에 절을 추가한다.
