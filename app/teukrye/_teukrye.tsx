import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenCheck,
  CalendarDays,
  CalendarRange,
  Calculator,
  CircleHelp,
  Compass,
  FileCheck2,
  Globe2,
  GraduationCap,
  History,
  ListChecks,
  MessagesSquare,
  PencilLine,
  Plane,
  School,
  ScrollText,
  Snowflake,
  Stethoscope,
  UserCheck,
  Users,
} from "lucide-react";
import {
  FeatureGrid,
  FinalCTA,
  InkButton,
  LinkCards,
  NoteBox,
  PromoHero,
  PromoSection,
  SourceNote,
} from "../_site/components";
import {
  AS_OF,
  CHANGE_CHECKED,
  CHANGE_EXAMPLES,
  DECEMBER_RESULT,
  FAQ,
  FIELDS,
  NOT_SELECTING,
  RANGED,
  SCHEDULE_CHECKED,
  SEPTEMBER_APPLY,
  TEUKRYE_HOST,
  TRACKS,
  UNIVS,
  YEAR,
  changeAnalyzed,
  changeCount,
  crowdedDays,
  csatMinCount,
  examCount,
  examMonths,
  fieldCount,
  only12Count,
  tk,
  type Change2028,
  type ExamKind,
  type Field,
} from "@/lib/teukrye";

/** =========================================================================
 *  /teukrye — 해외고 · 재외국민 특례 의치한약수 프로모 (2026-12-21)
 *
 *  T메디로 들어온 해외 학부모를 T특례(teukrye.kr)로 보내는 페이지다. '자세히'는 전부 T특례로 간다.
 *  사용자 선호: 글만 있으면 딱딱하다 → 인포그래픽(막대·점 행렬·달력 막대·분할 막대)으로 보여 준다.
 *  전부 서버 컴포넌트다 — 숫자가 HTML 에 박혀야 색인되고 AI 검색이 읽는다. 이미지 표를 쓰지 않는다.
 *  숫자는 전부 lib/teukrye.ts 의 배열에서 계산한다. 여기에 숫자를 박지 말 것.
 *  ========================================================================= */

const FIELD_SHORT: Record<Field, string> = { 의예: "의", 치의예: "치", 한의예: "한", 약학: "약", 수의예: "수" };

const md = (iso: string) => `${Number(iso.slice(5, 7))}월 ${Number(iso.slice(8, 10))}일`;

/** 바깥(T특례) 링크 — 같은 탭으로 보낸다. */
function OutLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} className={`group inline-flex items-center gap-1 ${className}`}>
      {children}
      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.75} />
    </a>
  );
}

/* ------------------------------------------------------------ T특례 안내 띠 */

function HandoffBand() {
  return (
    <section className="border-t border-hair bg-jade-50 px-6 py-10 sm:px-12">
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-jade-200 bg-white text-jade-600">
            <Plane className="h-5 w-5" strokeWidth={1.5} />
          </span>
          <div>
            <p className="eyebrow text-brass-600">T메디의 자매 사이트</p>
            <p className="display mt-2 text-[1.125rem] leading-snug text-ink-900">
              특례 의치한약수는 <span className="text-jade-700">T특례</span>가 맡습니다
            </p>
            <p className="mt-2 max-w-xl text-[14px] font-light leading-[1.8] text-ink-600">
              이 페이지는 요약입니다. 자격 판정, 대학별 전형·일정, 서류, 면접 수업은 해외고·재외국민 입시 전문
              T특례(teukrye.kr)에서 이어집니다.
            </p>
          </div>
        </div>
        <InkButton href={TEUKRYE_HOST} label="T특례 바로 가기" className="shrink-0" />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ 세 갈래 */

function TrackCards() {
  const icons = { "3year": Plane, "12year": Globe2, "foreign-hs": School } as const;
  return (
    <div className="grid border border-hair-strong bg-paper-50 lg:grid-cols-3">
      {TRACKS.map((t, i) => {
        const Icon = icons[t.key];
        return (
          <div
            key={t.key}
            className={`flex flex-col p-8 ${i > 0 ? "border-t border-hair-strong lg:border-l lg:border-t-0" : ""}`}
          >
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center border border-hair-strong bg-white text-jade-600">
                <Icon className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <span className="display tnum text-sm text-brass-400">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h3 className="display mt-6 text-[1.375rem] leading-snug text-ink-900">{t.label}</h3>
            <p className="mt-2 text-[14px] font-medium leading-relaxed text-ink-700">{t.who}</p>
            <ul className="mt-5 space-y-3 border-t border-hair pt-5">
              {t.conditions.map((c) => (
                <li key={c} className="flex gap-2.5 text-[13.5px] font-light leading-[1.75] text-ink-600">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-jade-400" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 border-l-2 border-brass bg-brass-50 px-4 py-3">
              <p className="text-[12px] font-semibold tracking-tight text-brass-600">의치한약수에서는</p>
              <p className="mt-1 text-[13.5px] font-light leading-[1.75] text-ink-700">{t.medical}</p>
            </div>
            <div className="mt-auto pt-6">
              <OutLink href={tk(t.path)} className="text-[14px] font-semibold text-jade-700 hover:text-jade-600">
                T특례 · {t.cta}
              </OutLink>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------ 계열별 막대 */

function FieldBars() {
  const rows = FIELDS.map((f) => ({ f, n: fieldCount(f) })).sort((a, b) => b.n - a.n);
  const max = Math.max(...rows.map((r) => r.n));
  return (
    <div className="mx-auto grid max-w-5xl items-center gap-10 border border-hair-strong bg-paper-50 p-8 sm:p-10 lg:grid-cols-[15rem_1fr]">
      <div className="text-center lg:border-r lg:border-hair lg:pr-10 lg:text-left">
        <p className="display tnum text-[5.5rem] leading-none text-ink-900">{UNIVS.length}</p>
        <p className="mt-3 text-[14px] font-light leading-[1.75] text-ink-600">
          {YEAR}학년도에 의치한약수를
          <br className="hidden lg:block" /> 특례로 뽑은 대학
        </p>
      </div>
      <ul className="space-y-4" aria-label="계열별 특례 선발 대학 수">
        {rows.map(({ f, n }) => (
          <li key={f} className="grid grid-cols-[4.25rem_1fr_3.5rem] items-center gap-3">
            <span className="text-[14px] font-semibold text-ink-900">{f}</span>
            <span className="relative h-7 bg-paper-200">
              <span
                className="absolute inset-y-0 left-0 bg-jade-600"
                style={{ width: `${Math.max(4, (n / max) * 100)}%` }}
              />
            </span>
            <span className="display tnum text-right text-[1.25rem] text-ink-900">
              {n}
              <span className="ml-0.5 text-[12px] font-light text-ink-500">곳</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------ 대학 × 계열 점 행렬 */

const EXAM_TONE: Record<ExamKind, string> = {
  면접: "border-jade-200 bg-jade-50 text-jade-700",
  "지필+면접": "border-brass-200 bg-brass-50 text-brass-600",
  "고사 없음": "border-hair-strong bg-paper-100 text-ink-600",
};

const CHANGE_LABEL: Record<Change2028, string> = { changed: "변경", same: "동일", unknown: "미발표" };
const CHANGE_TONE: Record<Change2028, string> = {
  changed: "bg-brass text-white",
  same: "bg-jade-100 text-jade-700",
  unknown: "border border-dashed border-hair-strong text-ink-500",
};

function UnivMatrix() {
  return (
    <div className="mx-auto max-w-6xl">
      <div
        role="region"
        aria-label={`${YEAR}학년도 재외국민 특례 의치한약수 대학별 선발 계열과 일정`}
        tabIndex={0}
        className="comparison-scroll overflow-x-auto border border-hair-strong bg-paper-50"
      >
        <table className="w-full min-w-[860px] border-collapse text-left text-sm">
          <caption className="sr-only">
            {YEAR}학년도 재외국민 특별전형으로 의예·치의예·한의예·약학·수의예를 뽑은 대학, 선발 방식, 고사일, 발표일, 2028 변경 여부
          </caption>
          <thead>
            <tr className="bg-ink text-paper">
              <th className="px-4 py-4 text-[12px] font-semibold tracking-tight">대학</th>
              {FIELDS.map((f) => (
                <th key={f} className="w-12 border-l border-white/10 px-2 py-4 text-center text-[12px] font-semibold" title={f}>
                  {FIELD_SHORT[f]}
                </th>
              ))}
              <th className="border-l border-white/10 px-4 py-4 text-[12px] font-semibold tracking-tight">선발 방식</th>
              <th className="border-l border-white/10 px-4 py-4 text-[12px] font-semibold tracking-tight">원서 · 고사</th>
              <th className="border-l border-white/10 px-4 py-4 text-[12px] font-semibold tracking-tight">발표</th>
              <th className="border-l border-white/10 px-3 py-4 text-center text-[12px] font-semibold tracking-tight">2028</th>
            </tr>
          </thead>
          <tbody>
            {UNIVS.map((u, ri) => (
              <tr key={u.univ} className={`align-middle transition-colors hover:bg-jade-50 ${ri % 2 === 1 ? "bg-paper-100/60" : ""}`}>
                <td className="border-t border-hair px-4 py-3">
                  <a href={tk(u.path)} className="font-semibold tracking-tight text-ink-900 hover:text-jade-700">
                    {u.univ}
                  </a>
                  {(u.only12 || u.csatMin) && (
                    <span className="mt-1 flex flex-wrap gap-1">
                      {u.only12 && (
                        <span className="border border-ink-200 bg-white px-1.5 py-px text-[10.5px] font-medium text-ink-600">12특만</span>
                      )}
                      {u.csatMin && (
                        <span className="border border-brass-200 bg-brass-50 px-1.5 py-px text-[10.5px] font-medium text-brass-600">수능최저</span>
                      )}
                    </span>
                  )}
                </td>
                {FIELDS.map((f) => (
                  <td key={f} className="border-l border-t border-hair px-2 py-3 text-center">
                    {u.fields.includes(f) ? (
                      <span className="mx-auto block h-3.5 w-3.5 rounded-full bg-jade-600" aria-label={`${f} 선발`} />
                    ) : (
                      <span className="mx-auto block h-1 w-1 rounded-full bg-ink-200" aria-hidden />
                    )}
                  </td>
                ))}
                <td className="border-l border-t border-hair px-4 py-3">
                  <span className={`inline-block border px-2 py-0.5 text-[11.5px] font-medium ${EXAM_TONE[u.exam]}`}>{u.exam}</span>
                </td>
                <td className="border-l border-t border-hair px-4 py-3 text-[12.5px] font-light leading-[1.6] text-ink-600">
                  <span className="tnum text-ink-500">원서 {u.apply}</span>
                  <br />
                  <span className="text-ink-800">{u.examLabel}</span>
                </td>
                <td className="tnum border-l border-t border-hair px-4 py-3 text-[12.5px] font-light text-ink-700">{u.result}</td>
                <td className="border-l border-t border-hair px-3 py-3 text-center">
                  {u.change2028 ? (
                    <span className={`inline-block px-1.5 py-0.5 text-[11px] font-medium ${CHANGE_TONE[u.change2028]}`}>
                      {CHANGE_LABEL[u.change2028]}
                    </span>
                  ) : (
                    <span className="text-[11px] text-ink-400">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-center text-xs font-light leading-relaxed text-ink-500">
        ● 그 계열을 특례로 선발 · 대학 이름을 누르면 T특례의 대학별 의약학 페이지로 갑니다. 날짜는 {YEAR}학년도 모집요강 기준(한국 시각).
      </p>
    </div>
  );
}

/* ------------------------------------------------------------ 분할 막대 (공용) */

function SplitBar({
  parts,
  label,
}: {
  parts: { key: string; n: number; tone: string; label: string; note?: string }[];
  label: string;
}) {
  const total = parts.reduce((s, p) => s + p.n, 0);
  return (
    <div>
      <div className="flex h-12 w-full overflow-hidden border border-hair-strong" role="img" aria-label={label}>
        {parts.map((p) => (
          <span
            key={p.key}
            className={`flex items-center justify-center text-[13px] font-semibold ${p.tone}`}
            style={{ width: `${(p.n / total) * 100}%` }}
          >
            <span className="tnum">{p.n}</span>
          </span>
        ))}
      </div>
      <ul className="mt-5 grid gap-4 sm:grid-cols-3">
        {parts.map((p) => (
          <li key={p.key} className="flex gap-3">
            <span className={`mt-1 h-3 w-3 shrink-0 ${p.tone}`} />
            <span>
              <span className="block text-[14px] font-semibold text-ink-900">
                {p.label} <span className="tnum font-normal text-ink-500">{p.n}곳</span>
              </span>
              {p.note && <span className="mt-1 block text-[12.5px] font-light leading-[1.7] text-ink-500">{p.note}</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ExamSplit() {
  const names = (k: ExamKind) => UNIVS.filter((u) => u.exam === k).map((u) => u.univ).join(" · ");
  return (
    <div className="mx-auto max-w-5xl border border-hair-strong bg-paper-50 p-8 sm:p-10">
      <SplitBar
        label={`${YEAR}학년도 특례 의치한약수 선발 방식 분포`}
        parts={[
          { key: "i", n: examCount("면접"), tone: "bg-jade-600 text-white", label: "서류 뒤 면접", note: "대부분 서류로 몇 배수를 거른 뒤 면접. 서울대는 화상면접." },
          { key: "w", n: examCount("지필+면접"), tone: "bg-brass-400 text-white", label: "지필이 있는 곳", note: names("지필+면접") },
          { key: "n", n: examCount("고사 없음"), tone: "bg-paper-300 text-ink-700", label: "고사 없음", note: names("고사 없음") },
        ]}
      />
      <div className="mt-8 grid gap-px border border-hair bg-hair sm:grid-cols-2">
        <div className="bg-paper-50 p-5">
          <p className="display tnum text-[2rem] leading-none text-ink-900">{only12Count}<span className="ml-1 text-[13px] font-light text-ink-500">곳</span></p>
          <p className="mt-2 text-[13.5px] font-light leading-[1.7] text-ink-600">
            12년 특례로만 뽑는 곳 — {UNIVS.filter((u) => u.only12).map((u) => u.univ).join(" · ")}. 3년 특례로는 지원할 수 없습니다.
          </p>
        </div>
        <div className="bg-paper-50 p-5">
          <p className="display tnum text-[2rem] leading-none text-ink-900">{csatMinCount}<span className="ml-1 text-[13px] font-light text-ink-500">곳</span></p>
          <p className="mt-2 text-[13.5px] font-light leading-[1.7] text-ink-600">
            수능 최저가 있는 곳 — {UNIVS.filter((u) => u.csatMin).map((u) => u.univ).join(" · ")}. 수능을 봐야 하고 발표가 12월로 밀립니다.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ 달별 막대 + 일정 띠 */

function MonthChart() {
  const data = examMonths();
  const byMonth = new Map(data.map((d) => [d.month, d]));
  const months = [7, 8, 9, 10, 11];
  const max = Math.max(...data.map((d) => d.count));
  const none = examCount("고사 없음");
  const crowded = crowdedDays();
  return (
    <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1.15fr_1fr]">
      <div className="border border-hair-strong bg-paper-50 p-8">
        <p className="eyebrow text-brass-600">첫 고사일이 있는 달</p>
        <div className="mt-6 flex h-56 items-end gap-3" role="img" aria-label={`첫 고사일 달별 대학 수: ${data.map((d) => `${d.month}월 ${d.count}곳`).join(", ")}`}>
          {months.map((m) => {
            const d = byMonth.get(m);
            const n = d?.count ?? 0;
            const peak = n === max;
            return (
              <div key={m} className="flex h-full flex-1 flex-col items-center justify-end">
                <span className={`display tnum text-[1.25rem] ${n ? "text-ink-900" : "text-ink-300"}`}>{n}</span>
                <span
                  className={`mt-2 w-full ${peak ? "bg-jade-600" : n ? "bg-jade-200" : "bg-paper-200"}`}
                  style={{ height: `${n ? Math.max(6, (n / max) * 100) : 2}%` }}
                />
                <span className="mt-3 text-[13px] font-medium text-ink-700">{m}월</span>
              </div>
            );
          })}
        </div>
        <p className="mt-5 text-[12.5px] font-light leading-[1.7] text-ink-500">
          고사 없이 서류·교과로만 뽑는 {none}곳은 빼고 셌습니다. 7~8월 두 달에 {(byMonth.get(7)?.count ?? 0) + (byMonth.get(8)?.count ?? 0)}곳이 몰립니다.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <ol className="border border-hair-strong bg-paper-50">
          {[
            { icon: FileCheck2, when: "7월 초", what: "원서 접수", note: `대부분 이때 받습니다. ${SEPTEMBER_APPLY.join("·")}만 9월.` },
            { icon: PencilLine, when: "7 – 8월", what: "지필 · 면접", note: "고3 여름방학에 시험이 몰립니다. 서울대는 9월 화상면접." },
            { icon: BookOpenCheck, when: "8 – 9월", what: "합격 발표", note: `수능 최저·9월 원서 대학(${DECEMBER_RESULT.join("·")})은 12월.` },
          ].map((s, i) => {
            const Icon = s.icon;
            return (
              <li key={s.what} className={`flex gap-4 px-6 py-5 ${i > 0 ? "border-t border-hair" : ""}`}>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-hair-strong bg-white text-jade-600">
                  <Icon className="h-4.5 w-4.5" strokeWidth={1.5} />
                </span>
                <span>
                  <span className="flex items-baseline gap-2">
                    <span className="display tnum text-[15px] text-brass-600">{s.when}</span>
                    <span className="text-[15px] font-semibold text-ink-900">{s.what}</span>
                  </span>
                  <span className="mt-1 block text-[13px] font-light leading-[1.7] text-ink-600">{s.note}</span>
                </span>
              </li>
            );
          })}
        </ol>
        {crowded.length > 0 && (
          <div className="border-l-2 border-brass bg-brass-50 px-5 py-4">
            <p className="text-[13px] font-semibold text-brass-600">같은 날 겹치는 시험</p>
            <ul className="mt-2 space-y-1">
              {crowded.map((c) => (
                <li key={c.date} className="text-[13.5px] font-light leading-[1.7] text-ink-700">
                  <span className="tnum font-medium text-ink-900">{md(c.date)}</span> — {c.univs.join(" · ")}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[12.5px] font-light leading-[1.7] text-ink-500">
              필기·면접 날짜를 모두 넣어 셌습니다. 같은 날 두 곳은 볼 수 없으니 지원 조합을 짤 때 먼저 거릅니다.
              {RANGED.length > 0 && ` ${RANGED.join("·")}는 기간 중 지정일이라 빼고 셌습니다.`}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ 2028 변화 */

function ChangeBlock() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="border border-hair-strong bg-paper-50 p-8 sm:p-10">
        <SplitBar
          label={`T특례가 분석한 ${changeAnalyzed}개 대학의 2028 변경 여부`}
          parts={[
            { key: "c", n: changeCount("changed"), tone: "bg-brass text-white", label: "2028에 바뀜", note: "면접 방식·반영 비율·수능 최저·인원 등" },
            { key: "s", n: changeCount("same"), tone: "bg-jade-100 text-jade-700", label: "그대로" },
            { key: "u", n: changeCount("unknown"), tone: "bg-paper-200 text-ink-600", label: "아직 발표 전", note: "시행계획에 재외국민 내용이 없는 곳" },
          ]}
        />
      </div>

      <div className="mt-8 grid gap-px border border-hair-strong bg-hair-strong md:grid-cols-3">
        {CHANGE_EXAMPLES.map((c) => (
          <a key={c.univ} href={tk(c.path)} className="group flex flex-col bg-paper-50 p-6 transition-colors hover:bg-jade-50">
            <p className="eyebrow text-brass-600">{c.univ}</p>
            <p className="display mt-3 text-[1.0625rem] text-ink-900">{c.what}</p>
            <div className="mt-4 space-y-2 text-[13px] leading-[1.6]">
              <p className="flex gap-2">
                <span className="w-10 shrink-0 font-semibold text-ink-400">{YEAR}</span>
                <span className="font-light text-ink-500 line-through decoration-ink-300">{c.from}</span>
              </p>
              <p className="flex gap-2">
                <span className="w-10 shrink-0 font-semibold text-brass-600">{YEAR + 1}</span>
                <span className="font-medium text-ink-900">{c.to}</span>
              </p>
            </div>
            <p className="mt-auto flex items-center gap-1 pt-5 text-[12px] font-light text-ink-400">
              {c.basis}
              <ArrowRight className="h-3.5 w-3.5 text-brass-600 transition-transform group-hover:translate-x-1" strokeWidth={1.75} />
            </p>
          </a>
        ))}
      </div>

      <div className="mt-8 border border-dashed border-hair-strong p-6">
        <p className="text-[14px] font-semibold text-ink-900">{YEAR}학년도에 특례로 뽑지 않은 곳</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {NOT_SELECTING.map((n) => (
            <span key={n} className="border border-hair-strong bg-white px-3 py-1.5 text-[12.5px] font-light text-ink-600">
              {n}
            </span>
          ))}
        </div>
        <p className="mt-4 text-[12.5px] font-light leading-[1.7] text-ink-500">
          의치한약수 특례는 모집단위 인원이 1~3명 수준이라 해마다 열리고 닫힙니다. 경희대 약학과처럼 {YEAR}에 뽑지 않았다가 {YEAR + 1}에 다시 뽑겠다고 예고한 곳도 있습니다.
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ FAQ */

function FaqList() {
  return (
    <div className="mx-auto max-w-3xl divide-y divide-hair border-y border-hair-strong">
      {FAQ.map((f) => (
        <div key={f.q} className="py-7">
          <h3 className="flex gap-3 text-[15px] font-semibold leading-relaxed text-ink-900">
            <span className="mt-0.5 shrink-0 text-jade-600">Q.</span>
            {f.q}
          </h3>
          <p className="mt-3 pl-7 text-[14px] font-light leading-[1.9] text-ink-700">{f.a}</p>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------ 페이지 */

export function TeukryePage() {
  const months = examMonths();
  const julAug = months.filter((m) => m.month === 7 || m.month === 8).reduce((s, m) => s + m.count, 0);
  return (
    <>
      <PromoHero
        badge="해외고 · 재외국민 특례 · 의치한약수"
        title="해외에서 공부한 학생의 의대"
        highlight="특례는 다른 문으로 들어갑니다"
        body={`재외국민 특례는 수능·국내 내신 경쟁과 따로 움직이는 정원 외 전형입니다. ${YEAR}학년도에 의치한약수를 특례로 뽑은 대학은 ${UNIVS.length}곳, 3년 특례 인원은 대학당 1~3명 수준입니다. 자격 판정부터 지원 대학·서류·면접까지 해외고·재외국민 입시 전문 T특례에서 이어서 준비합니다.`}
        primaryHref={tk("/university/medical")}
        primaryLabel="T특례에서 대학별 전형 보기"
        secondaryHref={tk("/tools/eligibility")}
        secondaryLabel="우리 아이 자격 진단"
        Icon={Plane}
        stats={[
          { icon: GraduationCap, label: `특례 의치한약수 ${UNIVS.length}곳` },
          { icon: Users, label: "3년 특례 대학당 1~3명" },
          { icon: CalendarDays, label: "원서 7월 초" },
          { icon: CalendarRange, label: `고사 7~8월 ${julAug}곳` },
        ]}
      />

      <HandoffBand />

      <PromoSection
        eyebrow="WHO"
        EyebrowIcon={UserCheck}
        title="우리 아이는 어느 쪽인가요"
        subtitle="해외에서 공부했다고 모두 특례는 아닙니다. 자격에 따라 지원할 수 있는 대학과 준비가 완전히 달라집니다."
      >
        <TrackCards />
        <p className="mt-6 text-center text-[13px] font-light text-ink-500">
          어느 쪽인지 모르겠다면 —{" "}
          <OutLink href={tk("/tools/eligibility")} className="font-semibold text-jade-700">T특례 5문항 유형 진단</OutLink>
          {" "}·{" "}
          <OutLink href={tk("/tools/residency")} className="font-semibold text-jade-700">체류일수 계산기</OutLink>
        </p>
      </PromoSection>

      <PromoSection
        eyebrow="MAP"
        EyebrowIcon={Stethoscope}
        title={`${YEAR} 특례 의치한약수, 대학은 ${UNIVS.length}곳`}
        subtitle={`의예(의학)과를 특례로 뽑은 곳이 ${fieldCount("의예")}곳으로 가장 많고, 치의예는 ${fieldCount("치의예")}곳뿐입니다.`}
        tone="muted"
      >
        <FieldBars />
        <div className="mt-12">
          <UnivMatrix />
        </div>
      </PromoSection>

      <PromoSection
        eyebrow="HOW"
        EyebrowIcon={ListChecks}
        title="대학마다 문이 다릅니다"
        subtitle="서류 뒤 면접이 기본이지만, 지필을 보는 곳·12년 특례만 받는 곳·수능 최저가 있는 곳이 섞여 있습니다."
      >
        <ExamSplit />
      </PromoSection>

      <PromoSection
        eyebrow="WHEN"
        EyebrowIcon={CalendarRange}
        title="여름 두 달에 다 끝납니다"
        subtitle="국내 수시보다 두 달 빠릅니다. 원서·시험·발표가 고3 여름방학에 몰려 있어, 준비는 그 전 겨울에 시작해야 합니다."
        tone="muted"
      >
        <MonthChart />
        <div className="mx-auto mt-10 max-w-3xl">
          <NoteBox
            title="수시 6회와의 관계"
            Icon={ScrollText}
            items={[
              "3년 특례(재외국민 2% 이내) 지원은 대부분의 대학에서 수시 6회 제한에 들어갑니다. 국내 수시와 함께 쓴다면 카드 배분을 미리 정해야 합니다.",
              "12년 특례 지원은 수시 6회 제한에서 빠집니다.",
              "같은 대학의 같은 모집단위에 3년·12년 특례를 함께 낼 수 없는 곳이 있습니다(예: 성균관대 의예).",
            ]}
          />
        </div>
      </PromoSection>

      <PromoSection
        eyebrow="CHANGE"
        EyebrowIcon={History}
        title="작년 요강으로 올해를 준비하면 안 됩니다"
        subtitle={`T특례가 2028학년도 시행계획과 대조한 ${changeAnalyzed}개 대학 가운데 ${changeCount("changed")}곳이 바뀝니다. 시행계획은 확정 요강이 아니라서, 2028 요강이 나오면 다시 맞춰 봐야 합니다.`}
      >
        <ChangeBlock />
      </PromoSection>

      <PromoSection
        eyebrow="PREPARE"
        EyebrowIcon={Compass}
        title="특례 의치한약수는 네 가지를 함께 준비합니다"
        subtitle="하나라도 비면 원서를 낼 수 없거나, 내도 1단계를 넘기 어렵습니다."
        tone="muted"
      >
        <FeatureGrid
          columns={2}
          items={[
            {
              icon: Calculator,
              title: "자격 — 하루 차이로 갈립니다",
              body: "출입국 사실증명으로 학생·부모 체류일수를 학년도 단위로 셉니다. 방학 귀국이 길어져 요건을 놓치는 경우가 많고, 대학마다 세는 방법이 조금씩 다릅니다.",
            },
            {
              icon: FileCheck2,
              title: "서류 — 해외 성적을 읽히게",
              body: "GPA·IB·AP·A-Level 같은 해외 성적을 학교 프로파일과 함께 정리하고, 아포스티유·영사 확인처럼 시간이 걸리는 서류를 미리 챙깁니다.",
            },
            {
              icon: PencilLine,
              title: "지필 — 있는 대학은 따로",
              body: "인하대 필답, 아주대 수강능력시험, 대전대 국·수·과 필기처럼 지필이 있는 곳은 과목과 범위를 요강으로 확인하고 따로 준비합니다.",
            },
            {
              icon: MessagesSquare,
              title: "면접 — 한국어로, 대학 방식대로",
              body: "대부분 서류 뒤 면접입니다. 연세대는 2028에 3년 특례 면접을 제시문 기반으로 바꾼다고 예고했고, 인제대처럼 생명과학·화학 구술을 보는 곳도 있습니다.",
            },
          ]}
        />
      </PromoSection>

      <PromoSection eyebrow="FAQ" EyebrowIcon={CircleHelp} title="자주 나오는 질문">
        <FaqList />
      </PromoSection>

      <PromoSection
        eyebrow="T특례에서 이어 보기"
        EyebrowIcon={Plane}
        title="자세한 내용은 T특례에 있습니다"
        subtitle="대학별 요강 대조, 자격 계산 도구, 수업 안내까지 — 아래 링크는 모두 T특례(teukrye.kr)로 갑니다."
        tone="muted"
      >
        <LinkCards
          columns={3}
          items={[
            { href: tk("/university/medical"), icon: Stethoscope, title: "의약학 특례 대학별", body: "대학·모집단위별 3년·12년 특례 선발 여부와 전형 방법." },
            { href: tk("/interview#universities"), icon: MessagesSquare, title: "대학별 면접 전형", body: "의·치·한·약·수의대 특례 면접 방식과 2028 변경점." },
            { href: tk("/tools/residency"), icon: Calculator, title: "체류일수 계산기", body: "학년도별 학생 3/4 · 부모 2/3 판정. 입력값은 서버로 보내지 않습니다." },
            { href: tk("/tools/eligibility"), icon: UserCheck, title: "우리 아이 유형 진단", body: "5문항으로 3년 특례 · 12년 특례 · 해외고 중 어디인지." },
            { href: tk("/foreign-hs/universities"), icon: School, title: "해외고 지원 대학", body: "특례 자격이 없는 해외고 졸업(예정)자가 쓸 수 있는 전형." },
            { href: tk("/winter-class"), icon: Snowflake, title: "겨울방학 줌수업", body: "특례 지필·의치한약수 면접·구술 — 귀국하지 않고 줌으로." },
          ]}
        />
      </PromoSection>

      <SourceNote
        lines={[
          `대학 목록·선발 방식·일정은 각 대학 ${YEAR}학년도 재외국민 특별전형 모집요강 원문(교육부 재외교육기관포털)을 T특례가 ${SCHEDULE_CHECKED}에 대조한 자료입니다. 이 페이지에는 ${AS_OF}에 옮겨 왔습니다.`,
          `2028 변경 여부는 각 대학 2028학년도 대입전형 시행계획 등을 T특례가 ${CHANGE_CHECKED}에 대조한 것입니다. 확정 모집요강이 아니므로 바뀔 수 있습니다. 덕성여대는 대학별 분석이 없어 표시하지 않았습니다.`,
          "모집 인원은 해마다 바뀌어 대학별 숫자를 싣지 않았습니다. '3년 특례 대학당 1~3명 수준'은 대부분 대학의 요강 기준입니다(예외: 순천향대 의예 5명 이내 등).",
          "요강을 확인하지 못한 대학(울산대·원광대·조선대 등)은 목록에 넣지 않았습니다. 최신 내용과 대학별 상세는 T특례(teukrye.kr)에서 갱신합니다.",
        ]}
      />

      <FinalCTA
        title="특례 의치한약수, 고3 여름 전에 끝내 둘 것이 많습니다"
        body="자격 판정, 지원 대학 조합, 해외 성적 서류, 지필·면접 준비까지. T특례에서 화상으로 상담하고 일정을 같이 짭니다."
        Icon={Plane}
        primaryHref={tk("/consulting/book")}
        primaryLabel="T특례 화상 상담 예약"
      />
    </>
  );
}
