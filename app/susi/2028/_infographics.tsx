import Link from "next/link";
import { ChevronDown } from "lucide-react";
import {
  PENDING_2028,
  SUSI_2028,
  TOTALS_2028,
  areaRows,
  byGroup,
  byKind,
  byMinimum,
  insideSeats,
  insideTracks,
  isPartial,
  seatsOf,
} from "@/lib/susi-2028";
import { KIND_BAR, KindBar, KindLegend, TrackFoot, TrackList } from "./_tracks";

/** =========================================================================
 *  /susi/2028 인포그래픽 (2027-01-01)
 *  전부 서버 컴포넌트 · HTML 텍스트. 숫자는 lib/susi-2028.ts 의 계산값만 쓴다 — 여기서 만들지 않는다.
 *  ========================================================================= */

const fmt = (n: number) => n.toLocaleString("ko-KR");
const pct = (n: number) => Math.round((n / TOTALS_2028.seats) * 1000) / 10;

/* ------------------------------------------------------------ 무엇으로 뽑나 */

const GROUP_BAR: Record<string, string> = {
  일반: "bg-ink-700",
  추천: "bg-ink-300",
  지역인재: "bg-jade-400",
  지역의사: "bg-jade-700",
  배려: "bg-brass-400",
};
const GROUP_DESC: Record<string, string> = {
  일반: "출신 지역 · 추천 조건 없음",
  추천: "학교장 · 사제 추천",
  지역인재: "그 권역 고교 졸업자",
  지역의사: "면허 뒤 10년 의무복무",
  배려: "저소득 · 기회균형 등",
};

function Stack({ title, segs }: { title: string; segs: { key: string; seats: number; bar: string; desc?: string }[] }) {
  return (
    <div>
      <p className="text-[14px] font-medium text-ink-800">{title}</p>
      <div
        className="mt-3 flex h-11 w-full gap-px overflow-hidden bg-paper"
        role="img"
        aria-label={segs.map((s) => `${s.key} ${s.seats}명(${pct(s.seats)}%)`).join(", ")}
      >
        {segs.map((s) => (
          <span key={s.key} className={s.bar} style={{ width: `${pct(s.seats)}%` }} />
        ))}
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 sm:flex sm:flex-wrap sm:gap-x-9">
        {segs.map((s) => (
          <li key={s.key} className="flex gap-2.5">
            <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 ${s.bar}`} aria-hidden="true" />
            <span className="text-[13px] font-light leading-[1.6] text-ink-600">
              {s.key} <span className="tnum font-semibold text-ink-900">{fmt(s.seats)}명</span>
              <span className="tnum text-ink-400"> {pct(s.seats)}%</span>
              {s.desc && <span className="block text-[12px] text-ink-400">{s.desc}</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SplitBars() {
  return (
    <figure className="mx-auto max-w-5xl space-y-12">
      <Stack title="무엇으로 뽑나" segs={byKind.map((k) => ({ key: k.key, seats: k.seats, bar: KIND_BAR[k.key] }))} />
      <Stack title="누가 지원하나" segs={byGroup.map((g) => ({ key: g.key, seats: g.seats, bar: GROUP_BAR[g.key], desc: GROUP_DESC[g.key] }))} />
      <figcaption className="text-center text-xs font-light leading-relaxed text-ink-400">
        {TOTALS_2028.univs}개 대학 정원 내 {fmt(TOTALS_2028.seats)}명 기준 · {TOTALS_2028.partialUnivs.join(" · ")}는 시행계획에서 인원을 확인한 전형만 더했습니다
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------ 수능최저 */

export function MinimumLadder() {
  const { rows, other } = byMinimum;
  const max = Math.max(...rows.map((r) => r.seats), TOTALS_2028.noMin);
  const groups = [
    { areas: 3, title: "3개 영역 합" },
    { areas: 4, title: "4개 영역 합" },
  ];
  const Line = ({ label, seats, univs, bar }: { label: string; seats: number; univs: string; bar: string }) => (
    <li className="grid grid-cols-[3.5rem_1fr_3.5rem] items-center gap-x-4">
      <span className="display tnum text-[1.0625rem] text-ink-900">{label}</span>
      <span className="h-5" aria-hidden="true">
        <span className={`block h-full ${bar}`} style={{ width: `${(seats / max) * 100}%` }} />
      </span>
      <span className="tnum text-right text-[14px] font-semibold text-ink-900">{seats}명</span>
      <span className="col-start-2 col-end-4 mt-1 text-[12px] font-light leading-[1.7] text-ink-500">{univs}</span>
    </li>
  );
  return (
    <figure className="mx-auto max-w-5xl">
      <div className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
        {groups.map((g) => (
          <div key={g.areas}>
            <p className="border-b border-hair-strong pb-3 text-[14px] font-medium text-ink-800">{g.title}</p>
            <ul className="mt-5 space-y-5">
              {rows
                .filter((r) => r.areas === g.areas)
                .map((r) => (
                  <Line key={r.sum} label={`합 ${r.sum}`} seats={r.seats} univs={r.univs.join(" · ")} bar="bg-ink-700" />
                ))}
            </ul>
          </div>
        ))}
        <div className="lg:col-span-2">
          <p className="border-b border-hair-strong pb-3 text-[14px] font-medium text-ink-800">합으로 세지 않는 곳</p>
          <ul className="mt-5 grid gap-x-16 gap-y-5 lg:grid-cols-2">
            <Line label="없음" seats={TOTALS_2028.noMin} univs={SUSI_2028.filter((u) => insideTracks(u).some((t) => t.min === "없음")).map((u) => u.univ).join(" · ")} bar="bg-jade-600" />
            <Line label="따로" seats={other.seats} univs={`${other.univs.join(" · ")} — 1등급 개수나 영어 등급을 따로 정해 둔 전형`} bar="bg-ink-300" />
          </ul>
        </div>
      </div>
      <figcaption className="mt-8 text-center text-xs font-light leading-relaxed text-ink-400">
        수학 필수 · 탐구 반영 방법(평균 · 상위 1과목 · 과학만)은 대학마다 다릅니다. 가천대의 &lsquo;3개 영역 각 1등급&rsquo;은 합 3과 같은 조건이라 함께 셌습니다.
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------- 지역의사 — 고등학교 소재지 */

export function AreaFinder() {
  const blocks = [...new Set(areaRows.map((a) => a.block))];
  return (
    <figure className="mx-auto max-w-6xl">
      <div className="grid gap-5 md:grid-cols-2">
        {blocks.map((b) => (
          <div key={b} className="border border-hair-strong bg-paper-50">
            <p className="display border-b border-hair-strong px-5 py-3.5 text-[1.0625rem] text-ink-900">{b}</p>
            <ul>
              {areaRows
                .filter((a) => a.block === b)
                .map((a) => {
                  const wide = a.name.includes("광역");
                  return (
                    <li key={a.name} className={`grid grid-cols-[6rem_1fr] gap-x-4 border-t border-hair px-5 py-3 first:border-t-0 ${wide ? "bg-jade-50" : ""}`}>
                      <span className="text-[13px] font-semibold leading-[1.7] text-ink-900">{wide ? "광역권" : a.name}</span>
                      <span className="min-w-0">
                        <span className="block text-[12px] font-light leading-[1.7] text-ink-400">{a.places}</span>
                        <span className="tnum mt-0.5 flex flex-wrap gap-x-3 gap-y-0.5 text-[13px] leading-[1.7] text-ink-700">
                          {a.univs.map((u) => (
                            <a key={u.slug} href={`#${u.slug}`} className="link-underline">
                              {u.univ}
                              {u.seats !== null && <span className="font-semibold text-jade-700"> {u.seats}</span>}
                            </a>
                          ))}
                        </span>
                      </span>
                    </li>
                  );
                })}
            </ul>
          </div>
        ))}
      </div>
      <figcaption className="mt-6 text-center text-xs font-light leading-relaxed text-ink-400">
        숫자는 모집 인원 · 가천대와 아주대는 권역별 인원을 시행계획에 적지 않았습니다 · 원문을 구하지 못한 {PENDING_2028.length}개 대학은 빠져 있어 실제로 낼 수 있는 곳은 더 있을 수 있습니다
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------ 대학 한눈에 */

export function UnivOverview() {
  const max = Math.max(...SUSI_2028.map(insideSeats));
  return (
    <figure className="mx-auto max-w-5xl">
      <div className="mb-5 flex flex-wrap gap-x-6 gap-y-2 text-[12px] font-light text-ink-600">
        {byKind.map((k) => (
          <span key={k.key} className="flex items-center gap-2">
            <span className={`h-2.5 w-2.5 ${KIND_BAR[k.key]}`} aria-hidden="true" />
            {k.key}
          </span>
        ))}
        <span className="ml-auto text-ink-400">누르면 아래 전형표로 갑니다</span>
      </div>
      <ul className="border-y border-hair-strong">
        {SUSI_2028.map((u) => {
          const no = seatsOf(insideTracks(u).filter((t) => t.min === "없음"));
          return (
            <li key={u.slug} className="border-t border-hair first:border-t-0">
              <a
                href={`#${u.slug}`}
                className="grid grid-cols-[6.25rem_1fr_4.25rem] items-center gap-x-3 py-2.5 transition-colors hover:bg-jade-50 sm:grid-cols-[8rem_1fr_5rem_7.5rem] sm:gap-x-5"
              >
                <span className="text-[14px] font-medium text-ink-900">{u.univ}</span>
                <KindBar u={u} max={max} />
                <span className="tnum text-right text-[14px] font-semibold text-ink-900">
                  {insideSeats(u)}명{isPartial(u) && <span className="text-brass-600">+</span>}
                </span>
                <span className={`tnum col-start-2 col-end-4 text-[12px] sm:col-auto sm:text-right ${no > 0 ? "text-jade-700" : "text-ink-400"}`}>
                  {no > 0 ? `최저 없음 ${no}명` : isPartial(u) ? "일부만 확인" : "전원 최저"}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
      <figcaption className="mt-4 text-center text-xs font-light leading-relaxed text-ink-400">
        정원 내 인원 · <span className="text-brass-600">+</span> 는 시행계획에 의예과 인원이 적히지 않은 전형이 더 있는 대학
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------ 대학별 접힘 */

export const UNIV_LIST_ID = "univ-list";

export function UnivDetails() {
  return (
    <div id={UNIV_LIST_ID} className="mx-auto max-w-6xl border-b border-hair-strong">
      {SUSI_2028.map((u) => (
        <details key={u.slug} id={u.slug} className="group scroll-mt-28 border-t border-hair-strong">
          <summary className="flex cursor-pointer list-none items-center gap-4 py-5 [&::-webkit-details-marker]:hidden">
            <span className="min-w-0 flex-1 sm:flex sm:items-baseline sm:gap-5">
              <span className="display text-[1.1875rem] text-ink-900">
                {u.univ} <span className="text-[13px] font-light text-ink-400">{u.unit}</span>
              </span>
              <span className="tnum mt-1 block text-[13px] font-light text-ink-600 sm:mt-0">
                2028 수시 <span className="font-semibold text-ink-900">{insideSeats(u)}명{isPartial(u) ? " 이상" : ""}</span>
                {u.jungsi !== null && ` · 정시 ${u.jungsi}명`} · 전형 {insideTracks(u).length}개
              </span>
            </span>
            <span className="hidden lg:block">
              <KindLegend u={u} />
            </span>
            <ChevronDown className="h-5 w-5 shrink-0 text-ink-400 transition-transform group-open:rotate-180" strokeWidth={1.5} aria-hidden="true" />
          </summary>
          <div className="pb-10">
            <TrackList u={u} />
            <div className="flex flex-col gap-x-8 sm:flex-row sm:items-start sm:justify-between">
              <div className="max-w-3xl">
                <TrackFoot u={u} />
              </div>
              <Link href={`/univ/${u.slug}`} className="link-underline mt-4 shrink-0 text-[13px] font-medium text-ink-800">
                {u.univ} 의대 페이지 보기
              </Link>
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}

/* ------------------------------------------------------- 원문 못 구한 대학 */

export function PendingList() {
  return (
    <div className="mx-auto mt-10 max-w-6xl border border-dashed border-hair-strong px-6 py-6">
      <p className="text-[14px] font-medium text-ink-800">아직 싣지 못한 {PENDING_2028.length}개 대학</p>
      <p className="mt-2 text-[13px] font-light leading-[1.8] text-ink-500">
        2028 시행계획 원문을 구하지 못해 비워 두었습니다. 2027학년도 전형은 각 대학 페이지에 있습니다.
      </p>
      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[13px] text-ink-700">
        {PENDING_2028.map((p) => (
          <Link key={p.slug} href={`/univ/${p.slug}`} className="link-underline">
            {p.univ}
          </Link>
        ))}
      </p>
    </div>
  );
}
