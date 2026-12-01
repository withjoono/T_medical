import type { LucideIcon } from "lucide-react";
import { ArrowRight, FileText, Medal, Ticket } from "lucide-react";

/** =========================================================================
 *  의대반 모집 하위 페이지(2028반·2029반)용 인포그래픽 (2026-12-01)
 *  사용자: "메디 프로모는 글씨만 있어서 딱딱하다 — 인포그래픽을 자주 써 달라."
 *  숫자를 지어내지 않는다. 여기 그림이 말하는 것은 제도상 사실뿐이다:
 *    · 수시에는 3학년 1학기까지의 학생부가 반영된다(다섯 학기)
 *    · 수시는 여섯 번까지 지원, 과학기술원은 그 제한 밖
 *    · 과학기술원 입증자료 5건
 *  ========================================================================= */

const SEMESTERS = ["고1 · 1학기", "고1 · 2학기", "고2 · 1학기", "고2 · 2학기", "고3 · 1학기"];

/** 수시에 반영되는 다섯 학기 중 지나간 학기와 남은 학기. done = 이미 지나간 학기 수 */
export function SemesterBar({ done, compact = false }: { done: number; compact?: boolean }) {
  const left = SEMESTERS.length - done;
  if (compact) {
    return (
      <div className="flex items-center gap-1.5" aria-label={`수시 반영 다섯 학기 중 ${left}학기 남음`}>
        {SEMESTERS.map((s, i) => (
          <span key={s} className={`h-2.5 flex-1 ${i < done ? "bg-ink-200" : "bg-jade-600"}`} />
        ))}
      </div>
    );
  }
  return (
    <figure className="mx-auto max-w-5xl">
      <ol className="grid grid-cols-5 gap-1.5">
        {SEMESTERS.map((s, i) => {
          const past = i < done;
          return (
            <li key={s} className={`px-2 py-5 text-center sm:px-4 ${past ? "bg-paper-200 text-ink-400" : "bg-jade-600 text-white"}`}>
              <p className="tnum text-[11px] font-light sm:text-[12px]">{past ? "지나감" : "남음"}</p>
              <p className="mt-1.5 text-[12px] font-medium leading-snug sm:text-[14px]">{s}</p>
            </li>
          );
        })}
      </ol>
      <figcaption className="mt-5 flex flex-col items-center gap-1 text-center">
        <p className="display text-[1.375rem] text-ink-900">
          남은 학기 <span className="tnum text-jade-600">{left}</span>
          <span className="text-ink-400"> / 5</span>
        </p>
        <p className="text-[13px] font-light text-ink-500">수시에는 3학년 1학기까지의 학생부가 반영됩니다.</p>
      </figcaption>
    </figure>
  );
}

/** 화살표로 이어지는 단계 띠 */
export function PhaseStrip({
  phases,
}: {
  phases: { icon: LucideIcon; when: string; title: string; body: string; tag?: string }[];
}) {
  return (
    <ol className="mx-auto grid max-w-5xl gap-3 lg:grid-flow-col lg:auto-cols-fr lg:gap-0">
      {phases.map((p, i) => {
        const Icon = p.icon;
        return (
          <li key={p.when} className="relative border border-hair-strong bg-paper-50 px-6 py-7 lg:-ml-px lg:first:ml-0">
            {i > 0 && (
              <span className="absolute -left-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-hair-strong bg-white lg:flex" aria-hidden="true">
                <ArrowRight className="h-3.5 w-3.5 text-jade-600" strokeWidth={2} />
              </span>
            )}
            <div className="flex items-center justify-between">
              <span className="eyebrow text-brass-600">{p.when}</span>
              {p.tag && <span className="border border-jade-200 bg-jade-50 px-2 py-0.5 text-[11px] text-jade-700">{p.tag}</span>}
            </div>
            <Icon className="mt-5 h-7 w-7 text-jade-600" strokeWidth={1.25} />
            <p className="display mt-4 text-[1.0625rem] leading-snug text-ink-900">{p.title}</p>
            <p className="mt-2.5 text-[13px] font-light leading-[1.8] text-ink-600">{p.body}</p>
          </li>
        );
      })}
    </ol>
  );
}

/** 의대 수시 여섯 장 + 그 밖의 한 장(과학기술원), 그리고 입증자료 5건 */
export function SixPlusOne() {
  return (
    <figure className="mx-auto max-w-5xl">
      <div className="grid gap-6 lg:grid-cols-[1fr_auto_15rem] lg:items-stretch">
        <div className="border border-hair-strong bg-paper-50 p-6">
          <p className="eyebrow text-ink-500">수시 여섯 장 — 전부 의대에</p>
          <ol className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <li key={n} className="flex flex-col items-center gap-2 bg-ink px-2 py-4 text-paper">
                <Ticket className="h-5 w-5 text-brass-300" strokeWidth={1.5} />
                <span className="tnum text-[12px] font-light">의대 {n}</span>
              </li>
            ))}
          </ol>
        </div>
        <p className="display flex items-center justify-center text-[1.75rem] text-brass-600" aria-hidden="true">+</p>
        <div className="flex flex-col items-center justify-center border border-dashed border-brass-400 bg-brass-50 p-6 text-center">
          <Medal className="h-8 w-8 text-brass-600" strokeWidth={1.25} />
          <p className="display mt-3 text-[1.0625rem] text-ink-900">과학기술원</p>
          <p className="mt-1.5 text-[12px] font-light leading-relaxed text-ink-600">여섯 장 제한 밖 · 옵션</p>
        </div>
      </div>

      <div className="mt-6 flex flex-col items-center gap-4 border border-hair-strong bg-white px-6 py-6 sm:flex-row sm:justify-between">
        <div className="text-center sm:text-left">
          <p className="display text-[1.0625rem] text-ink-900">
            대신 필요한 것 — 입증자료 <span className="tnum text-jade-600">5</span>건
          </p>
          <p className="mt-1.5 text-[13px] font-light text-ink-600">내년부터 평가 대상 · 준비는 전문 선생님이</p>
        </div>
        <ol className="flex gap-2" aria-label="입증자료 5건">
          {[1, 2, 3, 4, 5].map((n) => (
            <li key={n} className="flex h-14 w-11 flex-col items-center justify-center gap-1 border border-jade-200 bg-jade-50">
              <FileText className="h-4 w-4 text-jade-600" strokeWidth={1.5} />
              <span className="tnum text-[11px] text-jade-700">{n}</span>
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}
