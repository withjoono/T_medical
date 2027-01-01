import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { JsonLdAll } from "@/components/json-ld";
import { breadcrumb } from "@/lib/jsonld";
import { consultAttrs } from "@/lib/contact";
import { LIBRARY_GROUPS, LIBRARY_PATH, LIBRARY_TOTALS } from "@/lib/library";

/** =========================================================================
 *  입시 자료실 — 전형·입결·기출 정보를 한곳에 모은 목록 (2027-01-01)
 *
 *  메인은 수업만 이야기하고 정보는 여기로 모은다. 목록은 lib/library.ts 가 SSOT.
 *  묶음마다 '이 자료로 하는 수업' 한 줄을 붙인다.
 *  ========================================================================= */
const DESCRIPTION = `의대·치대·한의대·약대·수의대 입시 자료를 모았습니다. ${LIBRARY_TOTALS.map((t) => `${t.label} ${t.value.toLocaleString("ko-KR")}${t.unit}`).join(", ")}. 로그인 없이 볼 수 있습니다. tmedi.kr`;

export const metadata: Metadata = {
  alternates: { canonical: LIBRARY_PATH },
  title: "의치한약수 입시 자료실 — 대학별 전형 · 입시결과 · 면접 기출 | T Medi",
  description: DESCRIPTION,
};

export default function Page() {
  return (
    <>
      <JsonLdAll items={[breadcrumb([{ name: "입시 자료실", path: LIBRARY_PATH }])]} />
      <section className="px-6 pb-14 pt-12 sm:px-12 sm:pb-16 sm:pt-16">
        <div className="mx-auto max-w-6xl">
          <h1 className="display text-[2rem] leading-[1.35] text-ink-900 sm:text-[2.75rem]">입시 자료실</h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-[1.85] text-ink-700">
            수업과 상담에서 펴 놓는 자료입니다. 대학 공시와 모집요강, 시행계획을 원문으로 정리했습니다.
          </p>
          <dl className="mt-9 grid grid-cols-2 border-l border-t border-hair-strong bg-paper-50 lg:grid-cols-4">
            {LIBRARY_TOTALS.map((t) => (
              <div key={t.label} className="border-b border-r border-hair-strong px-5 py-6">
                <dd className="display tnum text-[1.75rem] leading-none text-jade-700">
                  {t.value.toLocaleString("ko-KR")}
                  <span className="ml-1 text-[0.9375rem]">{t.unit}</span>
                </dd>
                <dt className="mt-2.5 text-[13.5px] text-ink-600">{t.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {LIBRARY_GROUPS.map((g, gi) => (
        <section key={g.key} id={g.key} className={`scroll-mt-32 border-t border-hair-strong px-6 py-14 sm:px-12 sm:py-16 ${gi % 2 === 0 ? "bg-paper-50" : ""}`}>
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[17rem_1fr] lg:gap-14">
            <div>
              <h2 className="display text-[1.5rem] text-ink-900">{g.title}</h2>
              <p className="mt-4 border-l-[3px] border-jade-600 pl-4 text-[14.5px] leading-[1.8] text-ink-700">{g.lesson}</p>
              <Link href={g.lessonHref} {...consultAttrs(g.lessonHref)} className="mt-4 inline-flex min-h-11 items-center gap-2 text-[14.5px] font-semibold text-jade-700 hover:underline">
                {g.lessonLabel}
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>
            <ul className="grid border-t border-hair-strong sm:grid-cols-2 sm:gap-x-10">
              {g.items.map((it) => (
                <li key={it.href} className="border-b border-hair-strong">
                  <Link href={it.href} className="group flex h-full items-start justify-between gap-4 py-5">
                    <span>
                      <span className="text-[16px] font-semibold text-ink-900 group-hover:text-jade-700">{it.title}</span>
                      {it.year && <span className="tnum ml-2.5 text-[13px] text-brass-600">{it.year}</span>}
                      <span className="mt-1 block text-[14px] leading-[1.7] text-ink-600">{it.body}</span>
                    </span>
                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-ink-400 group-hover:text-jade-600" strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </>
  );
}
