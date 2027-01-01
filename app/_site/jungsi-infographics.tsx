import Link from "next/link";
import { ArrowRight, ArrowUpRight, LineChart, MessagesSquare } from "lucide-react";
import {
  DAGUN_2026,
  EXTRA_ROWS,
  GUNS,
  GUN_UNIVS,
  JUNGSI_CONSULTING_PATH,
  JUNGSI_PLAN_FULL,
  JUNGSI_PLAN_ZOOM,
  JUNGSI_PREDICTION_PATH,
  JUNGSI_SCHEDULE,
  consultPrice,
  gunCount,
  gunSeats,
  type Gun,
} from "@/lib/jungsi";

/** =========================================================================
 *  의대 정시 인포그래픽 — /jungsi · /jungsi/prediction · /jungsi/consulting · 메인 밴드가 함께 쓴다 (2026-12-30)
 *
 *  사용자 선호: 글씨만 있으면 딱딱하다 → 그림으로 보여 준다. 숫자는 전부 lib/jungsi.ts 에서 계산한다.
 *  전부 서버 컴포넌트다 — 숫자가 HTML 에 박혀야 검색과 AI 가 읽는다.
 *  ========================================================================= */

const GUN_TONE: Record<Gun, { bar: string; chip: string }> = {
  가: { bar: "bg-jade-700 text-white", chip: "bg-jade-700 text-white" },
  나: { bar: "bg-jade-400 text-ink-900", chip: "bg-jade-400 text-ink-900" },
  다: { bar: "bg-brass-300 text-ink-900", chip: "bg-brass-300 text-ink-900" },
};

/** 군 이름표 */
export function GunBadge({ gun }: { gun: Gun }) {
  return (
    <span className={`inline-flex h-6 min-w-[2.25rem] items-center justify-center px-1.5 text-[12px] font-semibold ${GUN_TONE[gun].chip}`}>
      {gun}군
    </span>
  );
}

/* ------------------------------------------------------------ 두 서비스 카드 */

const SERVICES = [
  {
    href: JUNGSI_PREDICTION_PATH,
    icon: LineChart,
    tag: "T정시 연결",
    title: "정시 합격예측",
    line: "내 점수로 어느 의대가 되는지, 숫자로 먼저 봅니다",
    points: ["대학별 환산점수와 득실", "예상 최초컷 · 추합컷 · 위험도", "의·치·한·약·수 입결 비교"],
    cta: "합격예측 보기",
  },
  {
    href: JUNGSI_CONSULTING_PATH,
    icon: MessagesSquare,
    tag: "의대 전문",
    title: "의대 정시 컨설팅",
    line: "가·나·다 세 장을 의대 기준으로 함께 정합니다",
    points: [
      "학생부 · 면접까지 넣은 의대별 판단",
      `${JUNGSI_PLAN_ZOOM.name} ${consultPrice(JUNGSI_PLAN_ZOOM.priceManwon)}`,
      `${JUNGSI_PLAN_FULL.name} ${consultPrice(JUNGSI_PLAN_FULL.priceManwon)}`,
    ],
    cta: "컨설팅 보기",
  },
];

/** 정시 서비스 두 가지 — 합격예측(T정시) · 컨설팅(의대 전문) */
export function JungsiServices() {
  return (
    <div className="grid border border-hair-strong bg-paper-50 md:grid-cols-2">
      {SERVICES.map((s, i) => {
        const Icon = s.icon;
        return (
          <Link
            key={s.href}
            href={s.href}
            className={`group flex flex-col p-7 transition-colors duration-300 hover:bg-white sm:p-9 ${
              i > 0 ? "border-t border-hair-strong md:border-l md:border-t-0" : ""
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center border border-hair-strong bg-white text-jade-600">
                <Icon className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <span className="border border-brass-200 bg-brass-50 px-2.5 py-1 text-[12px] font-semibold text-brass-600">{s.tag}</span>
            </div>
            <h3 className="display mt-6 text-[1.375rem] leading-snug text-ink-900">{s.title}</h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-ink-700">{s.line}</p>
            <ul className="mt-5 space-y-2 border-t border-hair pt-5">
              {s.points.map((p) => (
                <li key={p} className="flex gap-2.5 text-[14px] font-light leading-[1.7] text-ink-600">
                  <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-jade-400" />
                  {p}
                </li>
              ))}
            </ul>
            <span className="mt-auto inline-flex items-center gap-2 pt-7 text-[14px] font-semibold text-jade-700">
              {s.cta}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} />
            </span>
          </Link>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------ 군별 비율 막대 */

/** 가·나·다군 인원 비율 한 줄 막대 — 다군 칸이 좁아 인원만 적는다 */
export function GunRatioBar() {
  return (
    <div className="flex h-14 w-full" role="img" aria-label={GUNS.map((g) => `${g}군 ${gunCount(g)}곳 ${gunSeats(g)}명`).join(", ")}>
      {GUNS.map((g) => (
        <div
          key={g}
          className={`flex min-w-0 flex-col items-center justify-center ${GUN_TONE[g].bar}`}
          style={{ flexGrow: gunSeats(g), flexBasis: 0 }}
        >
          <span className="text-[13px] font-semibold leading-none">{g}군</span>
          <span className="tnum mt-1.5 whitespace-nowrap text-[12px] font-medium leading-none">{gunSeats(g)}명</span>
        </div>
      ))}
    </div>
  );
}

/** 39개 의대 군별 지도 — 막대 길이가 정시 모집인원이다 */
export function GunMap() {
  const max = Math.max(...GUNS.flatMap((g) => GUN_UNIVS[g].map((u) => u.seats)));
  return (
    <div>
      <GunRatioBar />
      <div className="grid border-x border-b border-hair-strong bg-paper-50 lg:grid-cols-3">
        {GUNS.map((g, i) => (
          <div key={g} className={`p-6 sm:p-7 ${i > 0 ? "border-t border-hair-strong lg:border-l lg:border-t-0" : ""}`}>
            <div className="flex items-baseline justify-between border-b border-hair pb-3">
              <h3 className="display text-[1.25rem] text-ink-900">{g}군</h3>
              <p className="tnum text-[13px] text-ink-600">의대 {gunCount(g)}곳</p>
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-1 lg:gap-y-2">
              {GUN_UNIVS[g].map((u) => (
                <li key={u.univ} className="lg:grid lg:grid-cols-[7rem_1fr_2rem] lg:items-center lg:gap-3">
                  <span className="flex items-baseline justify-between gap-2 text-[13px] font-medium text-ink-900">
                    <span className="whitespace-nowrap">{u.univ}</span>
                    <span className="tnum font-light text-ink-600 lg:hidden">{u.seats}</span>
                  </span>
                  <span className="mt-1 block h-1.5 bg-paper-200 lg:mt-0 lg:h-2.5" aria-hidden="true">
                    <span className={`block h-full ${GUN_TONE[g].bar}`} style={{ width: `${(u.seats / max) * 100}%` }} />
                  </span>
                  <span className="tnum hidden text-right text-[13px] text-ink-700 lg:block">{u.seats}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ 일정 띠 */

export function JungsiSchedule() {
  return (
    <ol className="grid grid-cols-2 border-l border-t border-hair-strong bg-paper-50 sm:grid-cols-3 lg:grid-cols-6">
      {JUNGSI_SCHEDULE.map((s) => {
        const on = s.key === "apply";
        return (
          <li key={s.key} className={`border-b border-r border-hair-strong px-4 py-5 sm:px-5 ${on ? "bg-ink text-paper" : ""}`}>
            <p className={`text-[13px] font-semibold ${on ? "text-brass-300" : "text-jade-700"}`}>{s.label}</p>
            <p className={`display tnum mt-2 whitespace-nowrap text-[1.125rem] leading-tight ${on ? "text-white" : "text-ink-900"}`}>{s.range}</p>
            <p className={`mt-2.5 text-[12.5px] font-light leading-[1.65] ${on ? "text-ink-200" : "text-ink-600"}`}>{s.note}</p>
          </li>
        );
      })}
    </ol>
  );
}

/* ------------------------------------------------------------ 수능 말고 보는 것 */

/** 학생부·면접을 보는 의대 표 — 채운 동그라미는 점수 반영, 빈 동그라미는 결격 판단 */
export function ExtraMatrix() {
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-ink-600">
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-3 bg-brass-400" aria-hidden="true" /> 학생부가 점수에 들어감
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-jade-600" aria-hidden="true" /> 면접이 점수에 들어감
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-3 rounded-full border-2 border-jade-600" aria-hidden="true" /> 면접은 통과 여부만
        </span>
      </div>
      <table className="w-full border-collapse border border-hair-strong bg-paper-50 text-left">
        <thead>
          <tr className="bg-ink text-[13px] text-paper">
            <th scope="col" className="px-3 py-3 font-semibold sm:px-5">대학</th>
            <th scope="col" className="border-l border-white/10 px-3 py-3 font-semibold sm:px-5">학생부</th>
            <th scope="col" className="border-l border-white/10 px-3 py-3 font-semibold sm:px-5">면접</th>
          </tr>
        </thead>
        <tbody>
          {EXTRA_ROWS.map((r) => (
            <tr key={r.univ} className="border-t border-hair align-top">
              <th scope="row" className="px-3 py-3.5 font-semibold text-ink-900 sm:px-5">
                <span className="flex flex-col items-start gap-1.5 text-[13.5px] sm:flex-row sm:items-center sm:gap-3 sm:text-[14.5px]">
                  <GunBadge gun={r.gun} />
                  <span className="whitespace-nowrap">{r.univ}</span>
                </span>
              </th>
              <td className="border-l border-hair px-3 py-3.5 text-[13px] leading-[1.6] text-ink-700 sm:px-5 sm:text-[14px]">
                {r.record ? (
                  <span className="flex gap-2">
                    <span className="mt-1.5 h-2.5 w-2.5 shrink-0 bg-brass-400" aria-hidden="true" />
                    {r.record}
                  </span>
                ) : (
                  <span className="text-ink-400" aria-label="반영 없음">—</span>
                )}
              </td>
              <td className="border-l border-hair px-3 py-3.5 text-[13px] leading-[1.6] text-ink-700 sm:px-5 sm:text-[14px]">
                {r.interview ? (
                  <span className="flex gap-2">
                    <span
                      className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${
                        r.interview.kind === "score" ? "bg-jade-600" : "border-2 border-jade-600"
                      }`}
                      aria-hidden="true"
                    />
                    <span>
                      <span className="font-medium">{r.interview.kind === "score" ? "점수 반영" : "통과 여부"}</span>
                      <span className="font-light text-ink-600"> · {r.interview.note}</span>
                    </span>
                  </span>
                ) : (
                  <span className="text-ink-400" aria-label="면접 없음">—</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ------------------------------------------------------------ 보이는 경쟁률 vs 실질 경쟁률 */

export function RealRateBars() {
  const max = Math.max(...DAGUN_2026.map((r) => r.shown));
  return (
    <div className="border border-hair-strong bg-paper-50 p-6 sm:p-9">
      <div className="mb-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-ink-600">
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-6 bg-paper-300" aria-hidden="true" /> 보이는 경쟁률 (지원 ÷ 모집)
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-6 bg-jade-600" aria-hidden="true" /> 실질 경쟁률 (지원 ÷ (모집 + 충원))
        </span>
      </div>
      <ul className="space-y-5">
        {DAGUN_2026.map((r) => (
          <li key={r.univ} className="grid items-center gap-x-5 gap-y-1.5 sm:grid-cols-[8rem_1fr]">
            <div className="flex items-baseline justify-between sm:block">
              <p className="text-[14.5px] font-semibold text-ink-900">{r.univ}</p>
              <p className="tnum text-[12px] font-light text-ink-500">
                모집 {r.seats} · 충원 {r.extra}
              </p>
            </div>
            <div className="space-y-1">
              <Bar value={r.shown} max={max} className="bg-paper-300" text="text-ink-600" />
              <Bar value={r.real} max={max} className="bg-jade-600" text="font-semibold text-jade-700" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Bar({ value, max, className, text }: { value: number; max: number; className: string; text: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className={`h-3.5 ${className}`} style={{ width: `calc((100% - 4rem) * ${(value / max).toFixed(4)})` }} aria-hidden="true" />
      <span className={`tnum whitespace-nowrap text-[13px] ${text}`}>{value.toFixed(1)} : 1</span>
    </div>
  );
}

/* ------------------------------------------------------------ 바깥 링크 */

/** T정시로 나가는 글자 링크 */
export function OutLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} className={`group inline-flex items-center gap-1 ${className}`}>
      {children}
      <ArrowUpRight
        className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        strokeWidth={1.75}
      />
    </a>
  );
}

/* ------------------------------------------------------------ 질문과 답 */

/** 질문·답 목록 — FAQPage 마크업(lib/jsonld.ts faqPage)과 같은 배열을 넘긴다 */
export function QnaList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <dl className="max-w-4xl border-t border-hair-strong">
      {items.map((f) => (
        <div key={f.q} className="border-b border-hair-strong py-6">
          <dt className="display text-[1.0625rem] leading-snug text-ink-900">{f.q}</dt>
          <dd className="mt-3 text-[14.5px] font-light leading-[1.85] text-ink-600">{f.a}</dd>
        </div>
      ))}
    </dl>
  );
}
