import { PhoneCall } from "lucide-react";
import { CONSULTING_2028_SESSIONS as WHEN } from "@/lib/consulting-2028";

/** 상담 3회의 간격 그림 — 수시·정시 두 줄. 시기는 lib/consulting-2028.ts 에서만 온다.
 *  칸 너비는 간격이 벌어져 있다는 뜻일 뿐 실제 날짜 비율이 아니다. */
const ROWS = [
  { kind: "수시", when: WHEN.susi },
  { kind: "정시", when: WHEN.jungsi },
];

export function SessionSpacing() {
  return (
    <div className="mx-auto max-w-5xl border border-hair-strong bg-paper-50">
      {ROWS.map((r, ri) => (
        <div
          key={r.kind}
          className={`grid gap-6 px-6 py-8 sm:grid-cols-[5rem_1fr] sm:items-start sm:gap-8 sm:px-9 ${ri > 0 ? "border-t border-hair-strong" : ""}`}
        >
          <p className="display text-[1.25rem] text-ink-900 sm:pt-1">{r.kind}</p>
          <ol className="relative flex flex-col gap-7 sm:grid sm:grid-cols-4 sm:gap-0">
            {/* 상담 사이를 잇는 선 */}
            <span aria-hidden="true" className="absolute bottom-5 left-[1.1875rem] top-5 w-px bg-jade-200 sm:bottom-auto sm:left-5 sm:right-[25%] sm:top-5 sm:h-px sm:w-auto" />
            {r.when.map((w, i) => (
              <li key={w} className="relative flex items-center gap-4 sm:block sm:pr-4">
                <span className="display tnum flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-jade-600 text-[15px] text-white">
                  {i + 1}
                </span>
                <span className="block sm:mt-4">
                  <span className="block text-[15px] font-semibold text-ink-900">{w}</span>
                  <span className="mt-0.5 block text-[13px] text-ink-600">상담 {i + 1}회차</span>
                </span>
              </li>
            ))}
            <li className="relative flex items-center gap-4 sm:block">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brass-400 bg-brass-50 text-brass-600">
                <PhoneCall className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span className="block sm:mt-4">
                <span className="block text-[15px] font-semibold text-ink-900">원서 접수 기간</span>
                <span className="mt-0.5 block text-[13px] text-ink-600">긴급 컨설팅</span>
              </span>
            </li>
          </ol>
        </div>
      ))}
    </div>
  );
}
