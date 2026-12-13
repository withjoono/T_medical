import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { MEDICAL_CLASS_GRADES } from "@/lib/medical-class";
import { ROADMAP_STAGES } from "./year-roadmap";

/** =========================================================================
 *  메인 시즌 밴드 — 겨울방학 의대반 모집 (2026-12-13, 추석/10월 연휴 면접반 밴드를 대체)
 *
 *  사용자: "메인에는 하나도 안 보여 · 추석 특강이 아직 있다". 메인에서 의대반 모집(2028반·2029반)과
 *  1년 관리 흐름이 바로 보이게 한다. 내용은 짧게 — 자세한 건 /uidae-class 와 하위 페이지에.
 *  반 정보는 lib/medical-class.ts, 로드맵 단계는 year-roadmap.tsx 의 ROADMAP_STAGES 에서 온다.
 *  ⚠️ 시즌이 바뀌면 이 밴드를 다음 시즌 밴드로 갈아 끼운다(docs/context/season-archive.md).
 *  ========================================================================= */

export function WinterClassBand() {
  return (
    <section className="grain relative isolate overflow-hidden border-y border-hair-strong" aria-labelledby="winter-class-title">
      <div className="absolute inset-0 bg-ink" />
      <div className="blueprint absolute inset-0 opacity-60" />
      <div className="brass-rule absolute inset-x-0 top-0 h-px" />
      <div className="relative mx-auto max-w-6xl px-6 py-14 sm:px-12">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow text-brass-300">겨울방학 모집 · 의대반</p>
            <h2 id="winter-class-title" className="display mt-5 text-[1.625rem] leading-[1.35] text-white sm:text-[2rem]">
              2028반 · 2029반,
              <br />
              이번 겨울방학에 시작합니다
            </h2>
            <p className="mt-5 text-[14px] font-light leading-[1.85] text-ink-300">
              같은 목표의 전교권 학생들과 매일 학습량을 겨루고, 겨울방학 컨설팅부터 마지막 면접까지 1년을 같은
              선생님과 갑니다.
            </p>
            <Link
              href="/uidae-class"
              className="mt-7 inline-flex items-center gap-2 border border-white/25 px-6 py-3 text-[13px] font-medium text-white transition-colors hover:bg-white hover:text-ink-900"
            >
              의대반 모집 안내
              <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* 학년별 반 — 남은 학기 막대 */}
          <ul className="grid gap-3 sm:grid-cols-2 lg:w-[27rem]">
            {MEDICAL_CLASS_GRADES.map((g) => {
              const left = 5 - g.done;
              return (
                <li key={g.href}>
                  <Link href={g.href} className="group block h-full border border-white/20 p-5 transition-colors hover:bg-white/5">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="display text-[1.5rem] leading-none text-white">{g.year}</p>
                        <p className="mt-2 text-[12px] text-brass-300">{g.grade}</p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-ink-400 transition-colors group-hover:text-white" aria-hidden="true" />
                    </div>
                    <div className="mt-5 flex gap-1" aria-label={`수시 반영 다섯 학기 중 ${left}학기 남음`}>
                      {[0, 1, 2, 3, 4].map((i) => (
                        <span key={i} className={`h-2 flex-1 ${i < g.done ? "bg-white/15" : "bg-jade-400"}`} />
                      ))}
                    </div>
                    <p className="mt-2 text-[12px] font-light text-ink-300">
                      남은 학기 <span className="tnum font-medium text-white">{left}</span> / 5
                    </p>
                    <p className="mt-3 text-[13px] leading-snug text-ink-200">{g.line}</p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* 1년 관리 — 다섯 시기 미니 로드맵 */}
        <div className="mt-12 border-t border-white/15 pt-7">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="eyebrow text-brass-300">1년 관리</p>
            <Link href="/uidae-class#roadmap" className="text-[12px] text-ink-300 underline-offset-4 hover:text-white hover:underline">
              로드맵 자세히 보기 →
            </Link>
          </div>
          <ol className="mt-5 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-5 sm:gap-0">
            {ROADMAP_STAGES.map((s, i) => {
              const Icon = s.icon;
              return (
                <li key={s.when} className="relative sm:pr-6">
                  {i > 0 && (
                    <ArrowRight className="absolute -left-4 top-1 hidden h-3.5 w-3.5 text-brass-400 sm:block" aria-hidden="true" />
                  )}
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 shrink-0 text-jade-400" strokeWidth={1.5} />
                    <span className="tnum text-[11px] font-light text-ink-400">{s.months}</span>
                  </div>
                  <p className="mt-1.5 text-[14px] font-medium text-white">{s.when}</p>
                  <p className="mt-1 text-[12px] font-light leading-relaxed text-ink-300">
                    {s.programs.filter((p) => !p.option).map((p) => p.label).join(" · ")}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
