import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { JUNGSI_BAND_UNTIL, JUNGSI_PATH, JUNGSI_SCHEDULE, UIDAE_COUNT, UIDAE_JUNGSI_SEATS } from "@/lib/jungsi";
import { JUNGSI_SEASON_OPEN } from "@/lib/season";
import { HideAfter } from "./hide-after";
import { GunRatioBar, JungsiServices } from "./jungsi-infographics";

/** =========================================================================
 *  메인 정시 밴드 — 정시 합격예측 · 의대 정시 컨설팅 (2026-12-30 사용자 요청)
 *
 *  메인 히어로 바로 아래, 겨울방학 의대반 밴드 위. lib/season.ts JUNGSI_SEASON_OPEN 으로 켜고 끄며,
 *  원서접수 마지막 날이 지나면 브라우저에서 저절로 사라진다(JUNGSI_BAND_UNTIL).
 *  ========================================================================= */

export function JungsiBand() {
  if (!JUNGSI_SEASON_OPEN) return null;
  const apply = JUNGSI_SCHEDULE[0];
  return (
    <HideAfter until={JUNGSI_BAND_UNTIL}>
      <section className="border-t border-hair-strong bg-paper-100 px-6 py-16 sm:px-12 sm:py-20" aria-labelledby="jungsi-band-title">
        <div className="mx-auto max-w-5xl">
          <div className="grid items-end gap-8 lg:grid-cols-[1fr_24rem]">
            <div>
              <p className="inline-flex items-center bg-ink px-3 py-1.5 text-[13px] font-semibold text-brass-300">
                정시 {apply.label} <span className="tnum ml-2 text-white">{apply.range}</span>
              </p>
              <h2 id="jungsi-band-title" className="display mt-5 text-[1.75rem] leading-[1.35] text-ink-900 sm:text-[2.25rem]">
                의대 정시,
                <br />
                세 장을 정할 때입니다
              </h2>
            </div>
            <div>
              <p className="mb-3 text-[14px] text-ink-700">
                의대 <span className="tnum font-semibold">{UIDAE_COUNT}</span>곳이 정시로{" "}
                <span className="tnum font-semibold">{UIDAE_JUNGSI_SEATS}</span>명을 뽑습니다
              </p>
              <GunRatioBar />
              <Link
                href={JUNGSI_PATH}
                className="mt-3 inline-flex items-center gap-1 text-[13.5px] font-semibold text-jade-700 underline-offset-4 hover:underline"
              >
                군별 지도와 일정 보기
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
            </div>
          </div>
          <div className="mt-10">
            <JungsiServices />
          </div>
        </div>
      </section>
    </HideAfter>
  );
}
