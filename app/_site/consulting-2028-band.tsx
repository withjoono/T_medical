import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CONTACT_HREF, consultAttrs } from "@/lib/contact";
import { CONSULTING_2028_PATH, CONSULTING_2028_PRICE } from "@/lib/consulting-2028";

/** 메인 — 2028 의대 수시·정시 컨설팅 시작 안내 (2027-01-01 사용자). 가격은 lib/consulting-2028.ts. */
const STEPS = ["지금 상담 1회", "원서 시즌 대면 상담 2회", "접수 기간 긴급 컨설팅"];

export function Consulting2028Band() {
  return (
    <section className="border-t border-hair-strong bg-jade-50" aria-labelledby="consulting-2028-title">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 sm:px-12 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <h2 id="consulting-2028-title" className="display text-[1.5rem] leading-[1.35] text-ink-900 sm:text-[1.875rem]">
            2028 의대 수시·정시 컨설팅,
            <br />
            지금 시작합니다
          </h2>
          <p className="mt-4 text-[15px] leading-[1.8] text-ink-600">
            지금 시작하면 상담 1회가 더 들어갑니다. 정시는 모의고사 성적 관리까지 함께 합니다.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={CONSULTING_2028_PATH}
              className="inline-flex items-center gap-2 bg-ink px-6 py-3 text-[14px] font-semibold text-paper transition-colors hover:bg-ink-800"
            >
              자세한 내용
              <ArrowUpRight size={16} />
            </Link>
            <Link
              href={CONTACT_HREF}
              {...consultAttrs(CONTACT_HREF)}
              className="inline-flex items-center border border-ink-900 px-6 py-3 text-[14px] font-semibold text-ink-900 transition-colors hover:bg-white"
            >
              상담 신청
            </Link>
          </div>
        </div>
        <div className="lg:w-[24rem]">
          <p className="text-[13px] text-ink-600">수시·정시 각각</p>
          <p className="display tnum mt-1 text-[2.5rem] leading-none text-jade-700">{CONSULTING_2028_PRICE}</p>
          <ol className="mt-5">
            {STEPS.map((s, i) => (
              <li key={s} className="flex gap-4 border-t border-hair-strong py-2.5 text-[15px] text-ink-900">
                <span className="tnum text-ink-500">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
