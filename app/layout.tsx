import type React from "react"
import type { Metadata } from "next"
import Script from "next/script"
import "./globals.css"
import "@tskool/satellite-header/styles.css"
import { SiteChrome } from "./_site/chrome"
import { JsonLdAll } from "@/components/json-ld"
import { organization, website } from "@/lib/jsonld"
import { Cobrowse } from "@/components/cobrowse"
import { COBROWSE_MODE } from "@/lib/cobrowse/config"

const SITE_URL = "https://tmedi.kr"
const DESCRIPTION =
  "의대 진학 전문 입시 포털. 수시 교과·종합·논술 전형, 정시 전략, 해외 의대 경유 루트까지 2027학년도 기준으로 정리. 치대·한의대·약대·수의대 진학 전략도 함께."

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: "T메디 - 의대 입시 (수시·정시·해외 의대)",
  description: DESCRIPTION,
  // 아이콘·OG 카드는 Hub/brand 가 배포하는 공용 T스쿨 자산.
  // 교체하려면 Hub/brand/apps.json 을 고치고 `python brand/sync_brand.py medi` 실행.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/logo.png?v=3", type: "image/png" },
    ],
    apple: "/logo.png?v=3",
  },
  // URL 공유 시(카톡·슬랙 등) 뜨는 미리보기.
  // ⚠️ 여기에 title·description 을 적지 않는다. 적으면 openGraph 를 따로 두지 않은 모든 페이지가
  //    홈의 제목으로 공유된다(2026-12-28 까지 그랬다). 비워 두면 Next 가 각 페이지의 title·description 을 쓴다.
  //    url 의 "./" 는 각 페이지의 주소로 풀린다. 홈의 공유 문구는 app/page.tsx 에 있다.
  openGraph: {
    type: "website",
    siteName: "T메디",
    url: "./",
    locale: "ko_KR",
    images: [{ url: "/og-image.png?v=3", width: 1200, height: 630, alt: "T메디" }],
  },
  // 검색엔진 소유 확인 — 확인이 끝난 뒤에도 지우면 안 된다(지우면 소유권이 풀림).
  // Google Search Console: URL 접두어 속성 https://tmedi.kr/ (withjoono@gmail.com, 2026-10-21 추가)
  // 네이버 서치어드바이저 코드를 받으면 other 에 "naver-site-verification" 으로 넣는다.
  verification: {
    google: "ff7rI_E64kro7B5jeIBF79vHdcpUngH5Q-RaaH6g7s8",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png?v=3"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko">
      <head>
        {/*
          한글 웹폰트는 CDN 링크로 싣는다.
          - Pretendard: 본문·UI. dynamic-subset 이라 글자 단위로만 받아 가볍다.
          - Noto Serif KR(본명조): 표제·숫자 전용(.display). 600/700 두 종만.
          next/font/google 을 쓰지 않는 이유 — Pretendard 는 Google Fonts 에 없고,
          두 폰트의 로딩 방식을 하나로 맞추는 편이 FOUT 제어에 유리하다.
        */}
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@500;600;700&display=swap"
        />
      </head>
      <body className="antialiased">
        <JsonLdAll items={[organization(), website()]} />
        <SiteChrome>{children}</SiteChrome>
        {/* 함께 보기(상담 중 같은 화면 따라가기) — NEXT_PUBLIC_COBROWSE 로 켠 빌드에서만 붙는다. 기본은 꺼짐(docs/context/cobrowse.md) */}
        {COBROWSE_MODE !== "off" ? <Cobrowse mode={COBROWSE_MODE} /> : null}
        {/* 거북쌤 안내 데스크 + 전문가 전화 요청 — 허브 공용 창. 번호는 허브에 저장되고 원장님께 문자가 간다 (Hub docs/context/consult-desk.md)
            · 상담 버튼(#contact 로 가는 링크)은 lib/contact.ts 의 consultAttrs 로 data-tskool-consult="expert" 를 달아 이 창을 연다.
            · data-bottom=93 : /interview/me 휴대폰 화면 아래 고정 버튼 막대(features/interview-system/todo.tsx, 약 73px) + 20.
              막대 높이를 바꾸면 이 값도 함께 고친다. */}
        <Script src="https://www.tskool.kr/consult-widget.js" data-app="medi" data-bottom="93" strategy="afterInteractive" />
        {/* T스쿨 생태계 홈 버튼(거북스쿨·J스쿨·T스쿨) — 머리말에 스스로 붙는다. Hub docs/context/school-brands.md */}
        <Script src="https://www.tskool.kr/schools/home-button.js" strategy="afterInteractive" />
      </body>
    </html>
  )
}
