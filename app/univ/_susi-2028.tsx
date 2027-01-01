import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { SUSI_2028_AS_OF, insideSeats, insideTracks, isPartial, seatsOf, type Univ2028 } from "@/lib/susi-2028";
import { KindBar, KindLegend, TrackFoot, TrackList } from "../susi/2028/_tracks";

/** =========================================================================
 *  /univ/[slug] 의 2028학년도 수시 블록 — 현 고2 (2027-01-01)
 *  이 페이지의 나머지는 2027학년도다. 학년도를 크게 적고, 2027 표와 한 표에 섞지 않는다.
 *  숫자는 lib/susi-2028.ts 에서만.
 *  ========================================================================= */

const noMinOf = (u: Univ2028) => seatsOf(insideTracks(u).filter((t) => t.min === "없음"));

/** 숫자 줄 아래 한 줄 안내 — 현 고2를 2028 블록으로 바로 보낸다 */
export function Susi2028Jump({ u }: { u: Univ2028 }) {
  return (
    <section className="border-t border-hair bg-jade-50 px-6 py-5 sm:px-12">
      <a href="#susi-2028" className="group mx-auto flex max-w-6xl items-center justify-between gap-4">
        <span className="text-[14px] font-light leading-[1.7] text-ink-700">
          <strong className="font-semibold text-ink-900">현 고2라면 2028학년도 수시를 보세요.</strong>{" "}
          <span className="tnum">
            {u.univ} {insideSeats(u)}명{isPartial(u) ? " 이상" : ""} · {insideTracks(u).length}개 전형
          </span>
        </span>
        <ArrowDown className="h-4 w-4 shrink-0 text-jade-700 transition-transform group-hover:translate-y-0.5" strokeWidth={2} aria-hidden="true" />
      </a>
    </section>
  );
}

export function Susi2028Block({ u }: { u: Univ2028 }) {
  const no = noMinOf(u);
  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-col gap-x-10 gap-y-6 border-b border-ink pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="display tnum text-[2.75rem] leading-none text-jade-700 sm:text-[3.5rem]">
            2028<span className="ml-1 text-[1.25rem] text-ink-500 sm:text-[1.5rem]">학년도</span>
          </p>
          <h2 className="display mt-4 text-[1.5rem] leading-[1.35] text-ink-900 sm:text-[1.75rem]">현 고2가 치르는 {u.univ} 수시</h2>
        </div>
        <div className="w-full max-w-md">
          <p className="tnum text-[14px] font-light leading-[1.8] text-ink-700">
            정원 내 수시{" "}
            <span className="font-semibold text-ink-900">
              {insideSeats(u)}명{isPartial(u) ? " 이상" : ""}
            </span>
            {u.jungsi !== null && ` · 정시 ${u.jungsi}명`}
            {" · "}
            <span className={no > 0 ? "font-medium text-jade-700" : ""}>{no > 0 ? `수능최저 없음 ${no}명` : "확인한 전형 모두 수능최저 있음"}</span>
          </p>
          <div className="mt-3">
            <KindBar u={u} height="h-4" />
          </div>
          <div className="mt-2.5">
            <KindLegend u={u} />
          </div>
        </div>
      </div>

      <div className="mt-8">
        <TrackList u={u} />
        <TrackFoot u={u} />
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl text-[12px] font-light leading-[1.8] text-ink-400">
          2026년 4월 시행계획 기준(확인일 {SUSI_2028_AS_OF}). 최종 내용은 2027년 상반기에 나오는 수시 모집요강을 따릅니다.
        </p>
        <Link href={`/susi/2028#${u.slug}`} className="group inline-flex shrink-0 items-center gap-2 text-[14px] font-medium text-ink-900">
          <span className="link-underline">다른 의대 2028 수시와 비교</span>
          <ArrowRight className="h-4 w-4 text-jade-600 transition-transform group-hover:translate-x-1" strokeWidth={1.75} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
