import type { Kind2028, Track2028, Univ2028 } from "@/lib/susi-2028";
import { insideTracks, seatsOf, sortedTracks } from "@/lib/susi-2028";

/** =========================================================================
 *  2028 전형 목록 — /susi/2028 의 대학별 접힘과 /univ/[slug] 의 2028 블록이 함께 쓴다.
 *  서버 컴포넌트. 좁은 화면에서는 카드, 넓은 화면에서는 표처럼 줄이 맞는다(마크업은 하나).
 *  숫자는 lib/susi-2028.ts 에서만.
 *  ========================================================================= */

export const KIND_BAR: Record<Kind2028, string> = {
  교과: "bg-ink-700",
  종합: "bg-jade-600",
  논술: "bg-brass-400",
};
const KIND_CHIP: Record<Kind2028, string> = {
  교과: "border-ink-300 text-ink-700",
  종합: "border-jade-400 text-jade-700",
  논술: "border-brass-400 text-brass-600",
};

const COLS = "md:grid-cols-[minmax(0,1.25fr)_3.25rem_5.5rem_minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,1.35fr)]";

function Cell({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex gap-3 md:block ${className}`}>
      <span className="w-[4.5rem] shrink-0 text-[12px] font-light leading-[1.7] text-ink-400 md:hidden">{label}</span>
      <span className="min-w-0 text-[13px] font-light leading-[1.7] text-ink-700">{children}</span>
    </div>
  );
}

function Minimum({ min }: { min: Track2028["min"] }) {
  if (min === null) return <span className="text-ink-400">원문에서 확인 못 함</span>;
  if (min === "없음") return <span className="font-semibold text-jade-700">없음</span>;
  return <>{min.label}</>;
}

function Row({ t }: { t: Track2028 }) {
  return (
    <li className="border-t border-hair px-4 py-4 first:border-t-0 md:px-5">
      <div className={`grid gap-y-1.5 md:gap-x-5 ${COLS}`}>
        <div className="mb-1 md:mb-0">
          <p className="text-[14px] font-semibold leading-[1.6] text-ink-900">{t.name}</p>
          <p className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px]">
            <span className={`border px-1.5 py-px ${KIND_CHIP[t.kind]}`}>{t.kind}</span>
            {t.group !== "일반" && <span className="border border-hair-strong px-1.5 py-px text-ink-500">{t.group}</span>}
            {t.outside && <span className="border border-hair-strong px-1.5 py-px text-ink-400">정원 외</span>}
          </p>
        </div>
        <Cell label="인원">
          {t.seats === null ? (
            <span className="text-ink-400">확인 전</span>
          ) : (
            <span className="tnum font-semibold text-ink-900">{t.seats}명</span>
          )}
        </Cell>
        <Cell label="1단계">{t.stage1 ?? <span className="text-ink-400">일괄</span>}</Cell>
        <Cell label="최종 반영">{t.mix}</Cell>
        <Cell label="수능최저">
          <Minimum min={t.min} />
        </Cell>
        <Cell label="지원 자격">
          {t.who}
          <span className="tnum mt-0.5 block text-[11px] text-ink-400">원문 {t.pages.join(" · ")}쪽</span>
        </Cell>
      </div>
      {t.areas && (
        <p className="tnum mt-3 border-l-2 border-hair-strong pl-3 text-[12px] font-light leading-[1.8] text-ink-500">
          {t.areas.some((a) => a.seats === null) ? "권역별 인원은 시행계획에 없음 — " : ""}
          {t.areas.map((a) => (a.seats === null ? a.name : `${a.name} ${a.seats}`)).join(" · ")}
        </p>
      )}
    </li>
  );
}

export function TrackList({ u }: { u: Univ2028 }) {
  return (
    <div className="border border-hair-strong bg-paper-50">
      <div className={`hidden bg-ink px-5 py-3 text-[12px] font-semibold text-paper md:grid md:gap-x-5 ${COLS}`} aria-hidden="true">
        <span>전형</span>
        <span>인원</span>
        <span>1단계</span>
        <span>최종 반영</span>
        <span>수능최저</span>
        <span>지원 자격</span>
      </div>
      <ul aria-label={`${u.univ} ${u.unit} 2028학년도 수시 전형`}>
        {sortedTracks(u).map((t) => (
          <Row key={t.name} t={t} />
        ))}
      </ul>
    </div>
  );
}

/** 원문 링크 + 대학별 메모 */
export function TrackFoot({ u }: { u: Univ2028 }) {
  return (
    <div className="mt-4 space-y-2 text-[12px] font-light leading-[1.8] text-ink-500">
      {u.note && <p>{u.note}</p>}
      <p>
        <a href={u.source} target="_blank" rel="nofollow noopener noreferrer" className="link-underline text-jade-700">
          {u.univ} 2028학년도 시행계획 원문 PDF
        </a>
        <span className="text-ink-400"> · 쪽 번호는 PDF 파일 기준</span>
      </p>
    </div>
  );
}

/** 교과 · 종합 · 논술 인원 띠 — 폭은 max 를 100% 로 본다 */
export function KindBar({ u, max, height = "h-3" }: { u: Univ2028; max?: number; height?: string }) {
  const inside = insideTracks(u);
  const total = seatsOf(inside);
  const scale = max ?? total;
  return (
    <span className={`flex w-full ${height}`} aria-hidden="true">
      {(["교과", "종합", "논술"] as const).map((k) => {
        const n = seatsOf(inside.filter((t) => t.kind === k));
        return n > 0 ? <span key={k} className={KIND_BAR[k]} style={{ width: `${(n / scale) * 100}%` }} /> : null;
      })}
    </span>
  );
}

export function KindLegend({ u }: { u: Univ2028 }) {
  const inside = insideTracks(u);
  return (
    <span className="flex flex-wrap gap-x-4 gap-y-1">
      {(["교과", "종합", "논술"] as const).map((k) => {
        const n = seatsOf(inside.filter((t) => t.kind === k));
        return n > 0 ? (
          <span key={k} className="tnum flex items-center gap-1.5 text-[12px] font-light text-ink-600">
            <span className={`h-2.5 w-2.5 ${KIND_BAR[k]}`} aria-hidden="true" />
            {k} {n}
          </span>
        ) : null;
      })}
    </span>
  );
}
