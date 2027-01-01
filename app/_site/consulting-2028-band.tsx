import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CONTACT_HREF, consultAttrs } from "@/lib/contact";
import {
  CONSULTING_2028_PATH,
  CONSULTING_2028_PRICE,
  CONSULTING_2028_SESSION_COUNT as N,
  CONSULTING_2028_SESSIONS as WHEN,
} from "@/lib/consulting-2028";

/** 메인 — 2028 의대 수시 컨설팅 (2027-01-01 사용자: 메인에는 "정시 컨설팅은 넣지 마 지금. 의대 수시 컨설팅만").
 *  정시 구성은 /consulting-2028 안에만 둔다. 가격·시기는 lib/consulting-2028.ts. */
const STEPS = [...WHEN.susi.map((w) => `상담 — ${w}`), "원서 접수 기간 긴급 컨설팅"];

export function Consulting2028Band() {
  return (
    <section className="border-t border-hair-strong bg-jade-50" aria-labelledby="consulting-2028-title">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 sm:px-12 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <h2 id="consulting-2028-title" className="display text-[1.5rem] leading-[1.35] text-ink-900 sm:text-[1.875rem]">
            2028 의대 수시 컨설팅,
            <br />
            지금 시작합니다
          </h2>
          <p className="mt-4 text-[15px] leading-[1.8] text-ink-600">
            상담 {N}회를 원서철에 몰지 않습니다. 지금 한 번, 그 뒤로는 성적이 새로 나올 때마다 한 번씩 만나 전형을 다시 맞춥니다.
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
          <p className="text-[13px] text-ink-600">수시 컨설팅</p>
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
