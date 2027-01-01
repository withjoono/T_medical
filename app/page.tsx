import type { Metadata } from "next";
import Home from "./_site/home";

const SHARE_TITLE = "T메디 - 의대 입시 (수시·정시·해외 의대)";
const SHARE_DESCRIPTION =
  "의대 진학 전문 입시 포털. 수시 교과·종합·논술 전형, 정시 전략, 해외 의대 경유 루트까지 2027학년도 기준으로 정리. 치대·한의대·약대·수의대 진학 전략도 함께.";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: "T Medi | 의대 진학 전문 포털 — 수시·정시·해외 의대 경유 루트",
  description:
    "의대 진학 전문 포털 T Medi. 고3 수시(교과·종합·논술), 의대 정시 합격예측과 컨설팅, 해외 의대를 거쳐 국내 의사면허까지 — 의대로 이어지는 모든 경로를 2027학년도 기준으로 정리했습니다. 치대·한의대·약대·수의대까지 함께. tmedi.kr",
  // 홈의 공유 카드 — 레이아웃에 두면 다른 페이지까지 이 제목으로 공유된다(app/layout.tsx 주석)
  openGraph: {
    type: "website",
    siteName: "T메디",
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
    url: "/",
    locale: "ko_KR",
    images: [{ url: "/og-image.png?v=3", width: 1200, height: 630, alt: "T메디" }],
  },
  twitter: {
    card: "summary_large_image",
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
    images: ["/og-image.png?v=3"],
  },
};

/** 루트(/) — 사이트의 정본(canonical) 랜딩.
 *  상단 네비·풋터는 app/layout.tsx 의 SiteChrome 이 씌운다. */
export default function Page() {
  return <Home />;
}
