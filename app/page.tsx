import type { Metadata } from "next";
import Home from "./_site/home";

const SHARE_TITLE = "T메디 - 겨울방학 의치한약수반 모집";
const SHARE_DESCRIPTION =
  "현 고1·고2 대상. 매일 끝낸 학습량을 반 안에서 비교하고, 계획과 생기부 방향은 선생님이 잡습니다. 의대 수시 컨설팅과 MMI 면접 수업까지.";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: "T Medi | 겨울방학 의치한약수반 · 의대 수시 컨설팅 · 생기부 · MMI 면접",
  description:
    "의대·치대·한의대·약대·수의대 목표 학생의 겨울방학반을 모집합니다. 매일 끝낸 학습량을 반 안에서 비교하고, 계획과 생기부 방향은 선생님이 잡습니다. 의대 수시 컨설팅, 생기부 컨설팅, MMI 면접 수업과 입시 자료실. tmedi.kr",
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
