import { Footer } from "@/components/footer";
import { CONTACT_KAKAO, CONTACT_PHONE, CONTACT_TEL } from "@/lib/contact";
import Link from "next/link";
import { MediHeader } from "./medi-header";
import { KakaoFloat, KakaoLink } from "./kakao-button";
import { HideAfter } from "./hide-after";
import { JUNGSI_BAND_UNTIL } from "@/lib/jungsi";
import { Phone, Mail, LucideIcon } from "lucide-react";

/** 상단 네비 = 사이트맵. 새 페이지를 추가하면 여기에도 등록한다.
 *
 *  children 을 가진 항목은 상단에서 드롭다운으로 열린다(@tskool/satellite-header 의 NavMenu).
 *  ⚠️ 드롭다운이 되는 순간 부모 label 은 버튼이 되어 더 이상 이동하지 않는다.
 *     그래서 children 첫 줄에 '전체' 링크를 반드시 넣어 랜딩 페이지 진입로를 남긴다.
 *
 *  group 은 드롭다운 안의 소제목이다. 값이 바뀌는 자리에 제목이 한 번 그려진다.
 *  2단 중첩은 지원되지 않는다. 면접 메뉴의 '의대 면접 > MMI·인적성·제시문' 같은 하위 단계는
 *  목록 순서로 두고, globals.css 의 '면접 메뉴 하위 단계' 규칙이 href 로 골라 들여쓴다.
 *  (공유 헤더 패키지는 다른 위성앱도 쓰므로 고치지 않는다)
 *
 *  icon 은 풋터/모바일 보조 표기에만 쓰고 상단 네비에서는 렌더하지 않는다.
 *  (아이콘이 늘어선 네비는 대시보드처럼 보인다 — 활자만으로 위계를 만든다) */
/** until — 이 시각이 지나면 메뉴에서 저절로 빠진다(시즌 상품). 다음 시즌 날짜를 넣으면 다시 나온다 */
type NavChild = { href: string; label: string; group?: string; until?: string };
type NavItem = {
  href: string;
  label: string;
  icon?: LucideIcon;
  children?: NavChild[];
};

const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "홈" },
  {
    href: "/univ",
    label: "대학별 안내",
    children: [
      { href: "/univ", label: "대학별 전형 · 면접 전체" },
      { href: "/ipkyul/uiye", label: "의예과 입결" },
    ],
  },
  {
    href: "/susi",
    label: "수시",
    children: [
      { href: "/susi", label: "수시 전형 총정리" },
      { href: "/susi/gyogwa", label: "교과전형" },
      { href: "/susi/jonghap", label: "학생부종합" },
      { href: "/susi/2028", label: "2028 대학별 수시 전형" },
      { href: "/susi/jonghap/2028", label: "2028 의대 학종 변화" },
      { href: "/susi/nonsul", label: "논술전형" },
      { href: "/jiyeok-uisa", label: "지역의사 선발전형" },
    ],
  },
  {
    href: "/jungsi",
    label: "정시",
    // 2026-12-30 사용자 요청 — 합격예측은 T정시로 연결, 컨설팅은 의대 전문
    children: [
      { href: "/jungsi", label: "의대 정시 한눈에" },
      { href: "/jungsi/prediction", label: "정시 합격예측" },
      { href: "/jungsi/consulting", label: "의대 정시 컨설팅", until: JUNGSI_BAND_UNTIL },
    ],
  },
  {
    href: "/overseas",
    label: "해외·특례",
    // 해외 의대 경유 루트 + 해외고·재외국민 특례 의치한약수(/teukrye → 상세는 T특례 teukrye.kr) — 2026-12-21
    children: [
      { href: "/overseas", label: "해외 의대 경유 루트" },
      { href: "/teukrye", label: "해외고·특례 의치한약수" },
    ],
  },
  {
    href: "/ipkyul",
    label: "입시정보",
    // 입결 = 대학 공시 입시 컷라인(학원 합격실적 아님). 다른 입시정보가 생기면 group 을 달리해 아래에 붙인다.
    children: [
      { href: "/ipkyul", label: "의치한약수 입결 전체", group: "입결" },
      { href: "/ipkyul/uiye", label: "의예과 입결", group: "입결" },
      { href: "/ipkyul/chiuiye", label: "치의예과 입결", group: "입결" },
      { href: "/ipkyul/hanuiye", label: "한의예과 입결", group: "입결" },
      { href: "/ipkyul/suuiye", label: "수의예과 입결", group: "입결" },
      { href: "/ipkyul/yakhak", label: "약학과 입결", group: "입결" },
    ],
  },
  {
    href: "/uidae-consulting",
    label: "컨설팅",
    // 관리형 상품 묶음. 첫 줄이 드롭다운의 진입로(부모 label 은 버튼이 된다)
    children: [
      { href: "/uidae-consulting", label: "고1·고2 의대 컨설팅" },
      { href: "/jungsi/consulting", label: "의대 정시 컨설팅", until: JUNGSI_BAND_UNTIL },
      { href: "/consulting-2028", label: "2028 수시·정시 컨설팅" },
      { href: "/uidae-class", label: "의대·약대·수의대반 모집" },
      // ↓ 의대반 모집의 하위 — 학년별 반
      { href: "/uidae-class/2028", label: "2028반 (현 고2)" },
      { href: "/uidae-class/2029", label: "2029반 (현 고1)" },
      { href: "/tamgu", label: "탐구보고서 컨설팅" },
      { href: "/winter-planner", label: "겨울방학 플래너", group: "시즌" },
    ],
  },
  {
    href: "/interview",
    label: "면접",
    children: [
      { href: "/interview", label: "의약학 면접 전체" },
      { href: "/interview/uidae", label: "의대 면접" },
      // ↓ 의대 면접의 하위 단계 — globals.css 가 들여쓴다(href 를 바꾸면 거기도 고칠 것)
      { href: "/interview/mmi", label: "MMI 면접" },
      { href: "/interview/injeokseong", label: "인·적성 면접" },
      { href: "/interview/jesimun", label: "제시문 면접" },
      { href: "/interview/chidae", label: "치대 면접" },
      { href: "/interview/hanuidae", label: "한의대 면접" },
      { href: "/interview/yakdae", label: "약대 면접" },
      { href: "/interview/suuidae", label: "수의대 면접" },
      { href: "/teachers", label: "면접 강사진" },
      { href: "/interview/chuseok", label: "추석/10월 연휴 면접", group: "시즌 특강" },
      { href: "/interview/ai", label: "AI 모의면접", group: "혼자 연습" },
      // 면접 시스템(수시앱에서 가져옴) — 로그인 학생 화면. 검색에는 내지 않는다(noindex)
      { href: "/interview/me", label: "내 면접 · 수업 일정", group: "내 수업" },
      { href: "/interview/class", label: "면접 수업 예약", group: "내 수업" },
    ],
  },
  { href: "/guide", label: "사용법" },
  { href: "/blog", label: "블로그" },
];

/** 풋터 사이트맵 — 홈 제외, 주제별 3열로 묶는다.
 *  URL 표준(Hub/docs/url-standard.md): 공개 콘텐츠는 전부 최상위 경로다. */
const FOOTER_COLUMNS: { heading: string; links: { href: string; label: string; until?: string }[] }[] =
  [
    {
      heading: "수시 · 정시",
      links: [
        { href: "/susi", label: "수시 전형 총정리" },
        { href: "/susi/gyogwa", label: "학생부교과전형" },
        { href: "/susi/jonghap", label: "학생부종합전형" },
        { href: "/susi/2028", label: "2028 대학별 수시 전형" },
        { href: "/susi/jonghap/2028", label: "2028 의대 학종 변화" },
        { href: "/susi/nonsul", label: "논술전형" },
        { href: "/jiyeok-uisa", label: "지역의사 선발전형" },
        { href: "/jungsi", label: "의대 정시 한눈에" },
        { href: "/jungsi/prediction", label: "정시 합격예측" },
        { href: "/jungsi/consulting", label: "의대 정시 컨설팅", until: JUNGSI_BAND_UNTIL },
      ],
    },
    {
      heading: "대학별 · 입시결과",
      links: [
        { href: "/univ", label: "대학별 전형·면접 안내" },
        { href: "/ipkyul", label: "의치한약수 입시결과" },
        { href: "/ipkyul/uiye", label: "의예과 입결" },
        { href: "/ipkyul/yakhak", label: "약학과 입결" },
        { href: "/overseas", label: "해외 의대 경유 루트" },
        { href: "/teukrye", label: "해외고·특례 의치한약수" },
      ],
    },
    {
      heading: "수업 · 자료",
      links: [
        { href: "/ipkyul", label: "입시결과" },
        { href: "/consulting-2028", label: "2028 수시·정시 컨설팅" },
        { href: "/uidae-consulting", label: "고1·고2 의대 컨설팅" },
        { href: "/uidae-class", label: "의대·약대·수의대반 모집" },
        { href: "/uidae-class/2028", label: "2028 의대반 (현 고2)" },
        { href: "/uidae-class/2029", label: "2029 의대반 (현 고1)" },
        { href: "/winter-planner", label: "겨울방학 플래너" },
        { href: "/interview", label: "의약학 면접 수업 안내" },
        { href: "/teachers", label: "면접 강사진" },
        { href: "/interview/uidae", label: "의대 면접 대비" },
        { href: "/interview/mmi", label: "MMI 면접 대비" },
        { href: "/interview/injeokseong", label: "인·적성 면접 대비" },
        { href: "/interview/jesimun", label: "제시문 면접 대비" },
        { href: "/interview/chidae", label: "치대 면접 대비" },
        { href: "/interview/hanuidae", label: "한의대 면접 대비" },
        { href: "/interview/yakdae", label: "약대 면접 대비" },
        { href: "/interview/suuidae", label: "수의대 면접 대비" },
        { href: "/interview/chuseok", label: "추석/10월 연휴 면접 특강" },
        { href: "/interview/ai", label: "AI 모의면접" },
        { href: "/tamgu", label: "탐구보고서" },
        { href: "/guide", label: "사용법" },
        { href: "/blog", label: "블로그" },
      ],
    },
  ];

export const CONTACT_ANCHOR = "#contact";


/** 사이트 공통 크롬(상단 네비 + 풋터).
 *  app/layout.tsx 가 전 페이지에 한 번만 씌운다 — 개별 페이지에서 다시 감싸지 말 것. */
export function SiteChrome({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
    <MediHeader items={NAV_ITEMS} />
    <div className="site-shell editorial-site min-h-screen bg-paper text-ink-900">
      <a className="skip-link" href="#main-content">본문으로 바로가기</a>

      <main id="main-content" tabIndex={-1}>{children}</main>

      {/* ===== 풋터 ===== */}
      <section id="contact" className="scroll-mt-32 border-t bg-white px-6 py-10 text-slate-700">
        <div className="mx-auto max-w-6xl">
          <div className="contact-intro">
            <div>
              <h2>학년, 최근 성적, 목표 계열<br />세 가지만 알려 주세요.</h2>
              <p>지금 필요한 것이 반 수업인지, 수시 컨설팅인지, 면접인지부터 말씀드립니다.</p>
              <KakaoLink className="mt-6" />
            </div>
            <a href={CONTACT_TEL} aria-label={`${CONTACT_PHONE} 전화 상담`}><Phone size={22} strokeWidth={1.25} />{CONTACT_PHONE}</a>
          </div>
          <nav aria-label="의약학 안내" className="grid gap-8 sm:grid-cols-3">
            {FOOTER_COLUMNS.map((column) => <div key={column.heading}>
              <h2 className="font-semibold">{column.heading}</h2>
              <ul className="mt-3 space-y-2 text-sm">{column.links.map((link) => {
                const li = <li key={link.href}><Link href={link.href}>{link.label}</Link></li>;
                return link.until ? <HideAfter key={link.href} until={link.until}>{li}</HideAfter> : li;
              })}</ul>
            </div>)}
          </nav>
          <div className="mt-8 flex flex-wrap items-center gap-6 border-t pt-6 text-sm">
            <h2 className="font-semibold">상담 문의</h2>
            <a href={CONTACT_KAKAO} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2">카카오톡 상담</a>
            <a href={CONTACT_TEL} className="inline-flex items-center gap-2"><Phone className="h-4 w-4" />{CONTACT_PHONE}</a>
            <a href="mailto:withjuno@naver.com" className="inline-flex items-center gap-2"><Mail className="h-4 w-4" />withjuno@naver.com</a>
          </div>
        </div>
      </section>
      <Footer />
      <KakaoFloat />
    </div>
    </>
  );
}
