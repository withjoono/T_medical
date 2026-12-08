# T메디 검색 노출 점검과 조치 — 2026-12-08 KST

## 대상 URL과 일정

모두 **2027학년도 수시**, 면접 시행일은 **2026년 12월**이다. 대학 전체 전형의 날짜로 일반화하지 않는다.

| 페이지 | 해당 전형 | 면접일 |
|---|---|---|
| [가천대 의대](https://tmedi.kr/interview/uidae/gachon) | 가천의약학 | 12/14 |
| [아주대 의대](https://tmedi.kr/interview/uidae/ajou) | ACE·지역의사선발 | 12/14 |
| [건양대 의대](https://tmedi.kr/interview/uidae/konyang) | 지역인재(기초)·농어촌학생(면접) | 12/12 |
| [가천대 약대](https://tmedi.kr/interview/yakdae/gachon-y) | 가천의약학·교육기회균형 | 12/15 |
| [동국대 약대](https://tmedi.kr/interview/yakdae/dongguk-y) | Do Dream | 12/12 |
| [아주대 약대](https://tmedi.kr/interview/yakdae/ajou-y) | ACE | 12/14 |

아주대는 대학이 작성한 2027 수시요강의 일정표·ACE·지역의사선발 항목을 [요강 사본](https://cdn013.negagea.net/dgsmidc/omr/seoul/web/univ_info2026/%EC%95%84%EC%A3%BC%EB%8C%80%ED%95%99%EA%B5%90/%EC%95%84%EC%A3%BC%EB%8C%80%ED%95%99%EA%B5%90_2027%ED%95%99%EB%85%84%EB%8F%84_%EC%88%98%EC%8B%9C%EB%AA%A8%EC%A7%91%EC%9A%94%EA%B0%95.pdf)에서 확인했다. 건양대는 [입학처 모집요강](https://ipsi.konyang.ac.kr/prog/info/ipsi/sub01_01/susi/list.do)의 전형일정 11쪽, 동국대는 [공식 요강](https://ipsi.dongguk.edu/upload/file/202605291309499DW33F.PDF) 17·19쪽을 확인했다. 건양대 지역인재(면접)는 10/17, 지역의사는 11/28로 대상 12/12 전형과 다르다.

가천대 두 날짜·전형은 저장소 데이터와 대학이 작성한 [2027 수시요강 사본 34쪽](https://cdn013.negagea.net/dgsmidc/omr/seoul/web/univ_info2026/%EA%B0%80%EC%B2%9C%EB%8C%80%ED%95%99%EA%B5%90/%EA%B0%80%EC%B2%9C%EB%8C%80%ED%95%99%EA%B5%90_2027%ED%95%99%EB%85%84%EB%8F%84_%EC%88%98%EC%8B%9C%EB%AA%A8%EC%A7%91%EC%9A%94%EA%B0%95.PDF#page=34)의 일정표를 대조했다. [입학처 원본 주소](https://admission.gachon.ac.kr/upload/BBS0021/20260522154511HBZYTW.PDF)는 웹 방화벽 차단 HTML을 반환해 사본을 사용했다. 입학처의 후속 변경 공지까지 검증했다는 뜻은 아니다. 최종 시간·장소·변경 공지는 각 입학처 안내가 우선이다.

## Google: 직접 관측한 사실

- Search Console `https://tmedi.kr/` 속성, 보고서 갱신일 12/04: **색인 7, 제외 255**. 제외 사유는 발견됨–현재 색인되지 않음 229, 크롤링됨–현재 색인되지 않음 25, 리디렉션 1이었다. 10월 말 25개였다는 과거 수치는 사용자 제공 정보이며 이번에 시계열 원자료로 확정하지 않았다.
- 대상 6개 URL 검사에서 모두 **Google에는 아직 알려지지 않은 URL**로 표시됐다. 최근 크롤링·선택 canonical은 해당사항 없음이었다. URL 검사에 참조 사이트맵이 없다는 표시와 별개로, 사이트맵 보고서는 12/03 읽기 성공, 발견 URL 262개였다.
- 비교 표본 `/interview/uidae/snu`는 크롤링됨–색인 안 됨. 최근 크롤링 10/24 22:12:55, 스마트폰 Googlebot, 가져오기 성공, 크롤링·색인 허용, 선언 canonical과 Google 선택 canonical이 검사 URL로 일치했다. SNU 검사에 사이트맵 처리 오류가 표시됐지만 이를 사이트 전체 사이트맵 장애로 확대 해석하지 않았다.
- 링크 보고서의 외부 링크 51개는 홈페이지에 집중됐다. 내부 링크 보고서에 7개만 잡힌 것은 실제 HTML 링크 수를 뜻하지 않는다.
- 6개 실응답은 전부 HTTP 200, 자기 URL canonical, 제목 정상, noindex 없음, robots 허용, sitemap 포함이었다. 의대·약대 허브 및 관련 대학 페이지에서 실제 `<a href>` 유입 링크가 확인됐다. 고립 페이지라는 근거는 없다.
- `/mmi/gachon`, `/promo/mmi/gachon`은 현재 상세 URL로 301. 임의 없는 경로는 HTTP 404 + noindex로 응답한다. 홈페이지 200으로 삼키는 soft-404는 이번 표본에서 재현되지 않았다.

## 원인 판단: 확인된 결함과 가설

**확인된 결함은 공통 JS·CSS의 HTML 반복 삽입이다.** `scripts/prepare-static-chunks.mjs`가 초기 스크립트와 스타일 파일 내용을 각 HTML에 복사했다. 6개 HTML 중 script 태그 합계는 약 0.82~0.87MB, 그중 Flight 직렬화는 약 0.12~0.17MB였다. 같은 빌드에서 이 처리를 제거하면 문서당 약 800,300바이트가 줄었다. React와 공통 일정 모듈 등 실행 코드가 가장 큰 부담이었다. 260개 대학 본문 전체가 하나의 props로 직렬화된다고 결론낼 근거는 없었다.

원래 인라인 처리는 10/21 과거 청크 404·클라이언트 예외 문제에 대응하며 추가됐다. 이후 10/22~23 면접 URL 분리, 10월 말 기출 보강 등이 이어졌다. SNU의 최근 수집은 후속 콘텐츠 보강 전이었다. 이번 수정은 누락 청크 검증·초기 Flight 의존성 보완을 유지하고, CI의 이전 해시 청크 14일 보존도 유지한다.

**색인 제외의 단일 원인은 확정할 수 없다.** 대다수가 발견 후 미수집 상태이고 심층 URL의 외부 링크 신호가 약하며, 과거 라우트 변경과 오래된 수집 상태가 함께 관측됐다. 이들은 수집 수요·콘텐츠 평가와 관련될 수 있는 가설이다. HTML 1MB나 외부 링크 부족만으로 Google의 판정을 설명할 수 없다. [Google의 현재 설명](https://developers.google.com/search/blog/2026/03/crawler-blog-post?hl=en)에 따른 HTML 처리 한도 2MB보다 이번 문서는 작으므로, 단순 용량 초과 잘림으로 단정하지 않는다.

본문은 표본별 3,243~18,564자(SSR `<main>`, script/style 제외)였으며 대학별 일정·평가·기출 분석이 존재했다. 30자 이상 텍스트 블록의 다른 5개 표본과의 완전 일치 수는 2/30~25/89였다. 이는 좁은 표본의 완전 일치 검사이며 Google의 고유성 점수도, 전 사이트의 의미 중복 평가도 아니다. 빈약한 복제 페이지 260개라고 일반화할 근거는 부족하다. 다만 동국대 약대의 ‘가장 늦은 면접’ 문구는 12/14·15 타 대학 일정과 모순됐고, 요강에 있는 질문 출처·평가 배점을 미기재라고 표시하는 실제 오류가 있어 수정했다.

## 구현과 용량 검증

- 공통 초기 JS·CSS를 원래 Next.js 해시 파일로 유지하여 문서마다 반복 전송하는 부담을 줄였다. SSR 본문·메타데이터·Flight를 삭제하거나 봇에게 다른 내용을 제공하지 않는다.
- HTML에서 참조하는 초기 JS 및 CSS 파일 존재 여부를 빌드 후 검사한다. 4개 회귀 검사에 SSR/Flight 보존, 누락 청크·스타일 거부, 외부 자산 유지가 포함됐다.
- 동국대 약대의 비교 과장 문구를 정정하고 공식 요강의 제출 서류 기반·평가 비중 20/30/30/20과 출처를 보완했다. 요약 카드도 재생성·육안 확인했다.

단위는 바이트. 최종 표는 기출 보강 `9aff5dc` 배포 후, 이번 SEO 수정 직전·직후의 **실서비스 응답** 비교다. 최초 측정과 중간 로컬 비교는 별도 증거 파일에 보관했다.

| 페이지 | 수정 직전 HTML | 수정 직전 br 전송 | 배포 후 HTML | 배포 후 br 전송 |
|---|---:|---:|---:|---:|
| 가천 의 | 1,038,857 | 192,585 | 239,136 | 25,393 |
| 아주 의 | 1,077,197 | 198,770 | 277,476 | 31,266 |
| 건양 의 | 1,111,147 | 201,544 | 311,426 | 34,317 |
| 가천 약 | 1,085,228 | 192,654 | 285,506 | 25,187 |
| 동국 약 | 1,117,812 | 196,840 | 326,024 | 29,589 |
| 아주 약 | 1,019,567 | 187,940 | 219,845 | 19,868 |

HTML 감소는 약 71~78%, HTML 자체의 Brotli 전송량 감소는 약 83~89%다. 첫 방문에서 외부 JS·CSS를 따로 받아야 하므로 **전체 페이지 첫 로드 전송량이 같은 비율로 줄었다는 의미는 아니다**. 캐시 재사용과 문서 자체 크기 개선이 목적이다. 같은 빌드에 이전/수정 처리를 각각 적용한 비교에서 script/style/link를 제외한 마크업이 6개 모두 동일했다.

## 요청 접수 기록

Google: 위 6개 모두 개별 검사 후 **‘색인 생성 요청됨 / 우선순위 크롤링 대기열에 추가’** 성공 화면을 확인했다. 2026-12-08 요청 접수이며 색인 완료는 아직 확인하지 않았다.

Naver: 등록된 `https://tmedi.kr` 속성에 접근했고 6개 웹페이지 수집 요청을 접수했다.

| URL 경로 | 2026-12-08 KST 접수 시각 |
|---|---|
| /interview/uidae/gachon | 17:14:12 |
| /interview/uidae/ajou | 17:14:35 |
| /interview/uidae/konyang | 17:14:41 |
| /interview/yakdae/gachon-y | 17:14:47 |
| /interview/yakdae/dongguk-y | 17:14:53 |
| /interview/yakdae/ajou-y | 17:14:59 |

사이트맵 재제출은 ‘이미 등록된 항목입니다’ 응답이었다. 기존 등록일 2026-09-19 17:07:21이 유지됐으며, 신규 재접수 성공으로 세지 않는다. 기존 항목을 삭제하지 않았다.

Bing/IndexNow: 기존 키 파일 확인 후 위 6개 URL을 1회 제출했다. `https://api.indexnow.org/indexnow` **HTTP 200**, Naver IndexNow 엔드포인트도 **HTTP 200**이었다. [IndexNow 문서](https://www.indexnow.org/documentation)상 200은 수신 확인이며 색인 완료가 아니다. 이번 Naver·Bing 공개 검색의 `site:` 결과는 연산자가 정확히 적용됐는지 불명확한 일반 결과가 섞여, 6개 URL의 색인 여부를 확정하지 않았다. CAPTCHA 우회는 하지 않았다.

## 검증·배포 실행 결과

프로덕션 CI 커밋 `6f5bce2`에서 분리한 `codex/seo-indexing-20261208` 작업 공간을 사용한다. 검증 중 배포된 기출 보강 `9aff5dc`도 fast-forward로 보존한 뒤 다시 빌드했다. 기존 로컬 main의 별도 커밋과 미커밋 상담 위젯 변경은 배포 대상에서 제외한다.

- `pnpm build`: 정적 페이지 268개 생성 및 자산 검증 통과.
- `pnpm exec tsc --noEmit`: 통과.
- `node --test scripts/prepare-static-chunks.test.mjs`: 4개 통과.
- `git diff --check`: 통과.
- localhost:3023의 실제 export에서 동국대 페이지 렌더링, 메뉴 개폐, 아주대 약대 링크 이동 성공. 관측한 브라우저 오류 로그 없음.
- Google 6개 요청은 모두 접수 완료.
- 커밋 `84956b3`의 [배포 CI](https://github.com/withjoono/T_medical/actions/runs/48020274893)가 성공했다. Firebase `medical-front`에 배포됐다. 기존 청크 14일 보존 단계를 통과했다.
- 배포 후 6개 HTTP 200·canonical·본문과 외부 자산 방식을 확인했다. 이전·새 HTML이 참조하는 JS/CSS 19개 모두 HTTP 200이며 HTML 오류 페이지로 반환되지 않았다.
- 프로덕션에서 동국대 페이지의 수정 본문과 요약 카드를 확인하고 아주대 약대 링크 이동에 성공했다. 관측한 브라우저 오류 로그 없음. 301·404 동작과 robots·sitemap도 유지됐다.

## 외부 게시용 문안 초안

아래는 게시 전 검토용이며 외부 계정에 게시하지 않았다. 대학별 최신 입학처 공지는 게시 전 다시 확인한다.

> **2027학년도 의대·약대 수시 면접: 12월 12~15일 준비 자료**
>
> 대학 이름이 같아도 전형별 면접일은 다릅니다. 일정, 면접 방식, 평가 항목과 공개 기출을 함께 확인할 수 있도록 T메디 자료 6개를 모았습니다.
>
> - 12/12 건양대 의대 지역인재(기초)·농어촌학생(면접): https://tmedi.kr/interview/uidae/konyang
> - 12/12 동국대 약대 Do Dream: https://tmedi.kr/interview/yakdae/dongguk-y
> - 12/14 가천대 의대 가천의약학: https://tmedi.kr/interview/uidae/gachon
> - 12/14 아주대 의대 ACE·지역의사선발: https://tmedi.kr/interview/uidae/ajou
> - 12/14 아주대 약대 ACE: https://tmedi.kr/interview/yakdae/ajou-y
> - 12/15 가천대 약대 가천의약학·교육기회균형: https://tmedi.kr/interview/yakdae/gachon-y
>
> 날짜는 2026년 기준입니다. 응시 대상·개인별 시간·장소와 변경 사항은 입학처 최종 공지를 확인하세요. 공개 기출과 T메디의 분석·연습 제안은 구분해 읽어 주세요.

## 증거 보관과 후속 판정

로컬 `.verification-evidence/seo-20261208/`에 최초·배포 직전·직후 실응답 HTML·헤더·전송 크기(`live-before.json`, `live-predeploy.json`, `live-after.json`), 자산 확인(`live-assets.json`), 본문 비교(`content-audit.json`), 동일 빌드 비교(`build-comparison.json`), IndexNow 응답(`indexnow.txt`), 공식 PDF 표본을 보관했다. 계정 관련 UI 관측은 이 실행 기록의 수치와 접수 결과로 정리했다.

후속 판정은 URL 검사 최근 수집일·색인 상태, 페이지 보고서, 검색 실적의 변화로 한다. 재제출 자체를 색인 복구로 세지 않는다. 색인·검색 상위·AI 개요 인용은 이번 변경으로 보장되지 않는다.

