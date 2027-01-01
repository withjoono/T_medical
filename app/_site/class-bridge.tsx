"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";

/** =========================================================================
 *  자료 → 수업 연결 띠 (2027-01-01 사용자와 정함)
 *
 *  "정보 페이지마다 끝에 '이 자료로 이렇게 수업합니다' 한 줄과 버튼". 본문 바로 아래에 한 번 나온다.
 *  경로 앞부분으로 고르며, 위에서부터 먼저 맞는 것을 쓴다. 수업·상담 페이지에는 나오지 않는다.
 *  ⚠️ 실제로 하는 일만 적는다. 합격률·보장 문구 금지.
 *  ========================================================================= */
type Bridge = { match: string[]; text: string; href: string; label: string };

const BRIDGES: Bridge[] = [
  {
    match: ["/susi/jonghap"],
    text: "생기부 컨설팅에서는 이 평가 요소를 옆에 두고, 지금까지의 활동에서 빠진 것을 찾아 다음 학기에 할 일을 정합니다.",
    href: "/uidae-consulting",
    label: "생기부 컨설팅 보기",
  },
  {
    match: ["/univ", "/ipkyul"],
    text: "수시 컨설팅에서는 이 표에 내 환산 등급을 나란히 놓고, 쓸 대학과 뺄 대학을 하나씩 가릅니다.",
    href: "/consulting-2028",
    label: "수시 컨설팅 보기",
  },
  {
    match: ["/susi", "/jiyeok-uisa", "/jaryosil"],
    text: "수시 컨설팅 첫 상담에서는 이 자료를 펴 놓고, 내 성적이 어느 전형에서 유리한지부터 봅니다.",
    href: "/consulting-2028",
    label: "수시 컨설팅 보기",
  },
  {
    match: ["/blog", "/guide"],
    text: "겨울방학 의치한약수반에서는 방학 전체 칸을 먼저 세고, 매일 끝낸 학습량을 반 안에서 비교합니다.",
    href: "/uidae-class",
    label: "겨울방학반 보기",
  },
];

export function ClassBridge() {
  const pathname = usePathname() ?? "/";
  const b = BRIDGES.find((x) => x.match.some((m) => pathname === m || pathname.startsWith(`${m}/`)));
  if (!b) return null;
  return (
    <aside className="border-t-2 border-jade-600 bg-jade-50 px-6 py-10 sm:px-12" aria-label="이 자료로 하는 수업">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div>
          <p className="display text-[1.125rem] text-ink-900">이 자료로 이렇게 수업합니다</p>
          <p className="mt-2 max-w-3xl text-[15px] leading-[1.8] text-ink-700">{b.text}</p>
        </div>
        <Link
          href={b.href}
          className="inline-flex shrink-0 items-center gap-2.5 self-start rounded-sm bg-jade-700 px-7 py-4 text-[15px] font-semibold text-white transition-colors hover:bg-jade-600 lg:self-auto"
        >
          {b.label}
          <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </Link>
      </div>
    </aside>
  );
}
