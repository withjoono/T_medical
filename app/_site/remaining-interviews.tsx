"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

/** =========================================================================
 *  남은 의대 면접 — 오늘 이후 면접일만 날짜별로 묶어 보여 준다 (2026-12-01 사용자 요청)
 *
 *  ⚠️ 날짜는 부모(서버)가 lib/univ.ts → lib/mmi-schedule.ts 에서 뽑아 넘긴다. 이 파일에 날짜를 적지 않는다.
 *  정적 export 라 빌드 시점 날짜로 한 번 그리고, 브라우저에서 오늘 날짜로 다시 거른다(지난 면접이 남지 않게).
 *  ========================================================================= */

export type InterviewRow = {
  /** 면접일 ISO(YYYY-MM-DD) */
  date: string;
  /** "12월 5일(토)" — 서버에서 formatKo 로 만든다 */
  dateLabel: string;
  slug: string;
  short: string;
  /** 그날 면접이 있는 전형 이름들 */
  tracks: string[];
};

/** 한국 시간 기준 오늘(YYYY-MM-DD) */
function todayKST(): string {
  return new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);
}

export function RemainingInterviews({ rows, builtOn }: { rows: InterviewRow[]; builtOn: string }) {
  const [today, setToday] = useState(builtOn);
  useEffect(() => setToday(todayKST()), []);

  const left = rows.filter((r) => r.date >= today);
  if (left.length === 0) {
    return (
      <p className="mx-auto max-w-3xl text-center text-[15px] font-light leading-[1.85] text-ink-500">
        이번 학년도 의대 면접 일정은 모두 끝났습니다. 다음 학년도 면접 대비는{" "}
        <Link href="/interview/uidae" className="text-jade-700 underline underline-offset-4">
          의대 면접 안내
        </Link>
        에서 확인하세요.
      </p>
    );
  }

  const dates = Array.from(new Set(left.map((r) => r.date)));
  return (
    <div className="mx-auto max-w-5xl">
      <ol className="border-t border-hair-strong">
        {dates.map((d) => {
          const day = left.filter((r) => r.date === d);
          return (
            <li key={d} className="grid gap-4 border-b border-hair-strong py-6 sm:grid-cols-[9.5rem_1fr] sm:gap-8">
              <div>
                <p className="display tnum text-[1.125rem] leading-snug text-ink-900">{day[0].dateLabel}</p>
                <p className="mt-1 text-[12px] font-light text-ink-500">{day.length}개 대학</p>
              </div>
              <ul className="grid gap-2 sm:grid-cols-2">
                {day.map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={`/interview/uidae/${r.slug}`}
                      className="group flex h-full items-start justify-between gap-3 border border-hair-strong bg-white px-4 py-3 transition-colors hover:border-jade-600"
                    >
                      <span>
                        <span className="block text-[15px] font-medium text-ink-900">{r.short} 의대</span>
                        <span className="mt-1 block text-[12px] font-light leading-relaxed text-ink-500">
                          {r.tracks.join(" · ")}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="mt-0.5 h-4 w-4 shrink-0 text-ink-400 transition-colors group-hover:text-jade-600"
                        strokeWidth={1.5}
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
