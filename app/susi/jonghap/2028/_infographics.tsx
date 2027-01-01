import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  BY_REGION,
  BY_UNIV,
  GRADE_FIELDS,
  GRADE_FIVE,
  GRADE_NINE,
  INTERVIEW_TYPES,
  NATIONAL,
  NO_MIN_TOTAL,
  NO_MIN_TRACKS,
  SNU_JIGYUN,
  SPLIT_PAIRS,
} from "@/lib/hakjong-2028";

/** =========================================================================
 *  /susi/jonghap/2028 인포그래픽 (2026-12-20)
 *  사용자: "메디 프로모는 글씨만 있어서 딱딱하다 — 인포그래픽을 자주 써 달라."
 *
 *  전부 서버 컴포넌트 · HTML 텍스트로 그린다. 숫자가 HTML 에 박혀야 색인되고 AI 검색이 읽는다.
 *  숫자는 lib/hakjong-2028.ts 에서만 가져온다. 여기서 새 숫자를 만들지 않는다.
 *  (예외: 1단계 배수로 '면접 본 N명 중 1명'을 그리는 단순 계산 — 캡션에 단순 계산이라고 밝힌다.)
 *  ========================================================================= */

const fmt = (n: number) => n.toLocaleString("ko-KR");

/* ------------------------------------------------------------ 세 가지 변화 */

export function ThreeChanges() {
  const items = [
    { when: "2025년 고1 입학", title: "내신 5등급 상대평가", body: "1등급이 상위 4%에서 10%로 넓어진 첫 학년입니다." },
    { when: "2027년 11월 수능", title: "선택과목 없는 수능", body: "국어 · 수학은 공통만, 탐구는 통합사회 · 통합과학으로 봅니다." },
    { when: "2028학년도 수시", title: "의대 학종 재편", body: "수능최저를 빼거나, 면접을 빼거나 넣은 전형이 생겼습니다." },
  ];
  return (
    <ol className="mx-auto grid max-w-5xl gap-3 lg:grid-flow-col lg:auto-cols-fr lg:gap-0">
      {items.map((it, i) => (
        <li key={it.title} className="relative border border-hair-strong bg-paper-50 px-6 py-7 lg:-ml-px lg:first:ml-0">
          {i > 0 && (
            <span className="absolute -left-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-hair-strong bg-white lg:flex" aria-hidden="true">
              <ArrowRight className="h-3.5 w-3.5 text-jade-600" strokeWidth={2} />
            </span>
          )}
          <p className="eyebrow text-brass-600">{it.when}</p>
          <p className="display mt-4 text-[1.125rem] leading-snug text-ink-900">{it.title}</p>
          <p className="mt-2.5 text-[13px] font-light leading-[1.8] text-ink-600">{it.body}</p>
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------ 전국 규모 */

type Seg = { label: string; value: number; pct: number; bar: string };

function StackBar({ title, segs }: { title: string; segs: Seg[] }) {
  return (
    <div>
      <p className="text-[13px] font-medium text-ink-700">{title}</p>
      <div
        className="mt-2.5 flex h-10 w-full overflow-hidden border border-hair-strong"
        role="img"
        aria-label={segs.map((s) => `${s.label} ${fmt(s.value)}명(${s.pct}%)`).join(", ")}
      >
        {segs.map((s) => (
          <span key={s.label} className={s.bar} style={{ width: `${s.pct}%` }} />
        ))}
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-7 gap-y-1.5">
        {segs.map((s) => (
          <li key={s.label} className="flex items-center gap-2 text-[13px] font-light text-ink-600">
            <span className={`h-2.5 w-2.5 ${s.bar}`} aria-hidden="true" />
            {s.label}
            <span className="tnum font-medium text-ink-900">{fmt(s.value)}명</span>
            <span className="tnum text-ink-400">({s.pct}%)</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function NationalSplit() {
  const n = NATIONAL;
  const tiles = [
    { k: "정원 내 모집", v: fmt(n.total), s: `${n.univs}개 의대`, hi: false },
    { k: "그중 수시", v: fmt(n.susi), s: `${n.susiPct}%`, hi: false },
    { k: "수시 중 수능최저 없음", v: fmt(n.noMin), s: `${n.noMinPct}%`, hi: true },
  ];
  return (
    <figure className="mx-auto max-w-5xl">
      <div className="grid border border-hair-strong sm:grid-cols-3">
        {tiles.map((t, i) => (
          <div key={t.k} className={`px-6 py-7 text-center ${i > 0 ? "border-t border-hair-strong sm:border-l sm:border-t-0" : ""} ${t.hi ? "bg-jade-50" : "bg-paper-50"}`}>
            <p className="text-[12px] font-light text-ink-500">{t.k}</p>
            <p className={`display tnum mt-2 text-[2.25rem] leading-none ${t.hi ? "text-jade-700" : "text-ink-900"}`}>
              {t.v}
              <span className="ml-1 text-[1rem] text-ink-400">명</span>
            </p>
            <p className="tnum mt-2 text-[13px] text-ink-500">{t.s}</p>
          </div>
        ))}
      </div>
      <div className="mt-10 space-y-8">
        <StackBar
          title={`정원 내 ${fmt(n.total)}명`}
          segs={[
            { label: "수시", value: n.susi, pct: n.susiPct, bar: "bg-ink-700" },
            { label: "정시", value: n.jungsi, pct: Math.round((100 - n.susiPct) * 10) / 10, bar: "bg-paper-300" },
          ]}
        />
        <StackBar
          title={`수시 ${fmt(n.susi)}명`}
          segs={[
            { label: "수능최저 없음", value: n.noMin, pct: n.noMinPct, bar: "bg-jade-600" },
            { label: "수능최저 있음", value: n.withMin, pct: n.withMinPct, bar: "bg-ink-300" },
          ]}
        />
      </div>
      <figcaption className="mt-6 text-center text-xs font-light text-ink-400">
        39개 의대 정원 내 · 종로학원 분석(2026년 6월 보도) 기준
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------ 권역 · 대학별 비율 */

export function RegionColumns() {
  return (
    <figure>
      <p className="eyebrow text-ink-500">권역별 — 수시 중 최저 없이 뽑는 비율</p>
      <div className="relative mt-6 flex h-60 items-end gap-4 border-b border-hair-strong sm:gap-6">
        <span className="pointer-events-none absolute inset-x-0 top-0 border-t border-dashed border-hair-strong" aria-hidden="true" />
        <span className="pointer-events-none absolute right-0 top-1 text-[11px] font-light text-ink-400" aria-hidden="true">100%</span>
        {BY_REGION.map((r, i) => (
          <div key={r.region} className="flex h-full flex-1 flex-col justify-end">
            <p className={`tnum mb-2 text-center text-[1.5rem] font-medium leading-none ${i === 0 ? "text-jade-700" : "text-ink-800"}`}>
              {r.pct.toFixed(1)}
              <span className="text-[0.875rem] text-ink-400">%</span>
            </p>
            <div className={i === 0 ? "bg-jade-600" : "bg-ink-300"} style={{ height: `${r.pct}%` }} />
          </div>
        ))}
      </div>
      <div className="mt-3 flex gap-4 sm:gap-6">
        {BY_REGION.map((r) => (
          <p key={r.region} className="flex-1 text-center text-[13px] font-medium text-ink-800">
            {r.region}
            <span className="block text-[11px] font-light text-ink-400">{r.univs}개 대학</span>
          </p>
        ))}
      </div>
    </figure>
  );
}

export function UnivBars() {
  return (
    <figure>
      <p className="eyebrow text-ink-500">대학별 — 의대 수시 중 최저 없이 뽑는 비율</p>
      <ul className="mt-6 space-y-3.5">
        {BY_UNIV.map((u) => (
          <li key={u.univ} className="grid grid-cols-[6.5rem_1fr_3.25rem] items-center gap-3 sm:grid-cols-[8.5rem_1fr_3.5rem]">
            <span className="text-[13px] font-medium leading-snug text-ink-800">
              {u.univ}
              {u.note && <span className="block text-[11px] font-light text-ink-400">{u.note}</span>}
            </span>
            <span className="relative h-3 bg-paper-200" aria-hidden="true">
              <span className={`absolute inset-y-0 left-0 ${u.pct >= 50 ? "bg-jade-600" : "bg-jade-400"}`} style={{ width: `${u.pct}%` }} />
            </span>
            <span className="tnum text-right text-[14px] font-medium text-ink-900">{u.pct}%</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

/* ------------------------------------------------------- 서울대 지역균형 */

export function SnuCard() {
  return (
    <figure className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1fr_17rem]">
      <div className="border border-hair-strong bg-paper-50">
        <table className="w-full border-collapse text-left text-[13px] sm:text-sm">
          <thead>
            <tr className="bg-ink text-paper">
              <th className="w-[28%] px-3 py-4 text-[13px] font-semibold sm:px-5">항목</th>
              <th className="border-l border-white/10 px-3 py-4 text-[13px] font-semibold sm:px-5">2027</th>
              <th className="border-l border-white/10 px-3 py-4 text-[13px] font-semibold sm:px-5">2028</th>
            </tr>
          </thead>
          <tbody>
            {SNU_JIGYUN.rows.map((r) => (
              <tr key={r.item}>
                <td className="border-t border-hair px-3 py-4 font-semibold text-ink-900 sm:px-5">{r.item}</td>
                <td className="border-l border-t border-hair px-3 py-4 font-light text-ink-400 sm:px-5">
                  <span className={r.before === "—" ? "" : "line-through decoration-ink-300"}>{r.before}</span>
                </td>
                <td className="border-l border-t border-hair px-3 py-4 font-medium text-jade-700 sm:px-5">{r.after}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-col justify-between border border-jade-200 bg-jade-50 p-6">
        <div>
          <p className="eyebrow text-jade-700">2028 의학과 지역균형</p>
          <p className="display tnum mt-3 text-[2.5rem] leading-none text-ink-900">
            {SNU_JIGYUN.medSeats}
            <span className="ml-1 text-[1rem] text-ink-400">명</span>
          </p>
          <p className="mt-4 text-[13px] font-light leading-[1.8] text-ink-700">{SNU_JIGYUN.method}</p>
        </div>
        <p className="mt-6 border-t border-jade-200 pt-4 text-[12px] font-light leading-[1.8] text-ink-600">{SNU_JIGYUN.recommendNote}</p>
      </div>
    </figure>
  );
}

/* ------------------------------------------------ 최저 없는 의대 학종 표 */

function Gate({ stage1 }: { stage1: string }) {
  const k = Number.parseInt(stage1, 10);
  if (stage1 === "일괄") return <span className="text-[12px] font-light text-ink-400">면접 없음</span>;
  if (stage1.includes("~") || !Number.isFinite(k)) {
    return <span className="text-[12px] font-light text-ink-500">{stage1.replace("배수", "")}명 중 1명</span>;
  }
  return (
    <span className="flex items-center gap-2">
      <span className="flex gap-[3px]" aria-hidden="true">
        {Array.from({ length: k }, (_, i) => (
          <span key={i} className={`h-2.5 w-2.5 ${i === 0 ? "bg-jade-600" : "border border-ink-300"}`} />
        ))}
      </span>
      <span className="tnum text-[12px] font-light text-ink-500">{k}명 중 1명</span>
    </span>
  );
}

export function NoMinTable() {
  return (
    <div className="mx-auto max-w-6xl">
      <div role="region" aria-label="수능최저 없는 2028 의대 학생부종합전형" tabIndex={0} className="overflow-x-auto border border-hair-strong bg-paper-50">
        <table className="w-full min-w-[820px] border-collapse text-left text-sm">
          <thead>
            <tr className="bg-ink text-paper">
              {["대학", "전형", "인원", "1단계", "최종 반영", "면접 비중", "면접장 (단순 계산)"].map((h, i) => (
                <th key={h} className={`whitespace-nowrap px-4 py-4 text-[12px] font-semibold tracking-tight ${i > 0 ? "border-l border-white/10" : ""}`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {NO_MIN_TRACKS.map((t, ri) => (
              <tr key={t.univ + t.track} className={ri % 2 === 1 ? "bg-paper-100/60" : ""}>
                <td className="whitespace-nowrap border-t border-hair px-4 py-3.5 font-semibold text-ink-900">{t.univ}</td>
                <td className="min-w-[10rem] border-l border-t border-hair px-4 py-3.5 font-light text-ink-700">
                  {t.track}
                  {t.note && <span className="block text-[11px] text-brass-600">{t.note}</span>}
                </td>
                <td className="tnum whitespace-nowrap border-l border-t border-hair px-4 py-3.5 text-right font-medium text-ink-900">{t.seats}</td>
                <td className="whitespace-nowrap border-l border-t border-hair px-4 py-3.5 font-light text-ink-700">{t.stage1}</td>
                <td className="whitespace-nowrap border-l border-t border-hair px-4 py-3.5 font-light text-ink-700">{t.mix}</td>
                <td className="whitespace-nowrap border-l border-t border-hair px-4 py-3.5">
                  {t.interviewPct === null ? (
                    <span className="border border-brass-400 bg-brass-50 px-2 py-0.5 text-[11px] text-ink-700">서류 100</span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <span className="relative h-2.5 w-20 bg-paper-200" aria-hidden="true">
                        <span className="absolute inset-y-0 left-0 bg-jade-600" style={{ width: `${t.interviewPct * 2}%` }} />
                      </span>
                      <span className="tnum text-[12px] text-ink-700">{t.interviewPct}%</span>
                    </span>
                  )}
                </td>
                <td className="whitespace-nowrap border-l border-t border-hair px-4 py-3.5">
                  <Gate stage1={t.stage1} />
                </td>
              </tr>
            ))}
            <tr className="bg-paper-100">
              <td className="whitespace-nowrap border-t border-hair-strong px-4 py-3.5 font-semibold text-ink-900" colSpan={2}>
                이 표의 합계
              </td>
              <td className="tnum whitespace-nowrap border-l border-t border-hair-strong px-4 py-3.5 text-right font-semibold text-jade-700">{NO_MIN_TOTAL}</td>
              <td className="border-t border-hair-strong px-4 py-3.5" colSpan={4} />
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-center text-xs font-light leading-relaxed text-ink-400">
        각 대학 2028 시행계획 원문 기준 · 면접 비중 막대는 50%를 꽉 찬 길이로 그렸습니다 · 면접장은 1단계 배수로 계산한 단순 비율이며 결시 · 동점은 빼지 않았습니다.
      </p>
    </div>
  );
}

/* ------------------------------------------------------ 같은 대학, 두 갈래 */

export function SplitLanes() {
  return (
    <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2">
      {SPLIT_PAIRS.map((p) => (
        <figure key={p.univ} className="flex flex-col border border-hair-strong bg-paper-50">
          <figcaption className="flex items-center justify-between border-b border-hair-strong px-5 py-3.5">
            <span className="display text-[1.0625rem] text-ink-900">{p.univ}</span>
            <span className="text-[11px] font-light text-ink-400">의대 학종</span>
          </figcaption>
          <div className="grid flex-1 grid-cols-2">
            <div className="border-r border-hair bg-jade-50 px-4 py-4">
              <p className="eyebrow text-jade-700">최저 없음</p>
              {p.free.map((l) => (
                <div key={l.name} className="mt-3">
                  <p className="text-[13px] font-medium text-ink-900">
                    {l.name} <span className="tnum text-jade-700">{l.seats}명</span>
                  </p>
                  <p className="mt-1 text-[12px] font-light leading-[1.7] text-ink-600">{l.how}</p>
                </div>
              ))}
            </div>
            <div className="px-4 py-4">
              <p className="eyebrow text-ink-500">최저 있음</p>
              {p.withMin.map((l) => (
                <div key={l.name} className="mt-3">
                  <p className="text-[13px] font-medium text-ink-900">
                    {l.name} <span className="tnum text-ink-500">{l.seats}명</span>
                  </p>
                  <p className="mt-1 text-[12px] font-light leading-[1.7] text-ink-600">{l.how}</p>
                  {l.min && <p className="mt-2 inline-block border border-brass-400 bg-brass-50 px-2 py-0.5 text-[11px] text-ink-700">최저 {l.min}</p>}
                </div>
              ))}
            </div>
          </div>
          {p.change && <p className="border-t border-hair px-5 py-3 text-[12px] font-light leading-[1.7] text-brass-600">{p.change}</p>}
        </figure>
      ))}
    </div>
  );
}

/* ------------------------------------------------------- 내신 5등급제 */

function GradeBar({ title, cum }: { title: string; cum: readonly number[] }) {
  const widths = cum.map((c, i) => c - (i === 0 ? 0 : cum[i - 1]));
  return (
    <div>
      <p className="text-[13px] font-medium text-ink-700">{title}</p>
      <div className="mt-2.5 flex h-10 w-full border border-hair-strong" role="img" aria-label={`${title}: 1등급 상위 ${cum[0]}%`}>
        {widths.map((w, i) => (
          <span
            key={i}
            className={`flex items-center justify-center text-[10px] sm:text-[11px] ${
              i === 0 ? "bg-jade-600 text-white" : i % 2 === 1 ? "bg-paper-200 text-ink-500" : "bg-paper-100 text-ink-500"
            } ${i > 0 ? "border-l border-white" : ""}`}
            style={{ width: `${w}%` }}
          >
            {i + 1}
          </span>
        ))}
      </div>
    </div>
  );
}

export function GradeShift() {
  const per100Nine = GRADE_NINE[0];
  const per100Five = GRADE_FIVE[0];
  return (
    <figure className="mx-auto max-w-5xl">
      <div className="space-y-7">
        <GradeBar title="9등급제 (현 고3까지)" cum={GRADE_NINE} />
        <GradeBar title="5등급제 (현 고2부터)" cum={GRADE_FIVE} />
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-[16rem_1fr]">
        <div className="border border-jade-200 bg-jade-50 p-6 text-center">
          <p className="text-[12px] font-light text-ink-600">수강생 100명 과목의 1등급</p>
          <p className="display tnum mt-3 text-[2.25rem] leading-none text-ink-900">
            <span className="text-ink-400">{per100Nine}</span>
            <span className="mx-2 text-[1.25rem] text-jade-600">→</span>
            {per100Five}
            <span className="ml-1 text-[1rem] text-ink-400">명</span>
          </p>
          <p className="mt-3 text-[12px] font-light text-ink-500">같은 1등급 안에서 차이를 가려야 합니다</p>
        </div>
        <div className="border border-hair-strong bg-paper-50 p-6">
          <p className="eyebrow text-ink-500">등급과 함께 대학에 가는 자료</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {GRADE_FIELDS.map((f) => (
              <li key={f} className="border border-hair-strong bg-white px-3 py-1.5 text-[12px] text-ink-700">
                {f}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[13px] font-light leading-[1.85] text-ink-600">
            경희대는 시행계획의 네오르네상스 서류형 안내에서 상대평가 등급 대신 성취도 · 원점수 · 평균 · 이수자 수 · 성취도별 분포를 평가에 쓴다고 밝혔습니다. 등급 하나보다, 어떤 과목을 어떤 수준에서 들었는지가 더 많이 읽힙니다.
          </p>
        </div>
      </div>
      <figcaption className="mt-6 text-center text-xs font-light text-ink-400">
        교육부 「2028 대학입시제도 개편 확정안」(2023.12) 누적 비율 기준 · 막대 안 숫자는 등급
      </figcaption>
    </figure>
  );
}

/* --------------------------------------------------------- 면접 유형 */

export function InterviewTypeCards() {
  return (
    <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
      {INTERVIEW_TYPES.map((t, i) => (
        <Link key={t.type} href={t.href} className="group flex flex-col border border-hair-strong bg-paper-50 p-6 transition-colors hover:border-jade-400 hover:bg-jade-50">
          <span className="tnum eyebrow text-brass-600">TYPE {i + 1}</span>
          <span className="display mt-3 text-[1.125rem] text-ink-900">{t.type}</span>
          <span className="mt-2 text-[13px] font-medium text-jade-700">{t.univs}</span>
          <span className="mt-3 flex-1 text-[13px] font-light leading-[1.8] text-ink-600">{t.detail}</span>
          <span className="mt-5 flex items-center gap-1.5 text-[12px] text-ink-500 group-hover:text-jade-700">
            면접 안내 보기 <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </span>
        </Link>
      ))}
    </div>
  );
}
