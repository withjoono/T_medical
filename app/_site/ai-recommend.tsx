import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import {
  alwaysInTopThree,
  askedNote,
  ordinalLabel,
  runSummary,
  SIM_RECOMMENDATION,
  SITE_RECOMMENDATION,
  type AiRecommendation,
} from "@/lib/ai-recommend";
import { AI_TIERS, TUITION } from "@/lib/mmi-schedule";

/** =========================================================================
 *  「AI에게 물었습니다」 — 홈 첫 화면 블록과 AI 모의면접 띠 (2026-12-28)
 *
 *  숫자·질문·날짜는 lib/ai-recommend.ts 에서만 온다. 여기에 순위를 적지 말 것.
 *  ChatGPT 로고나 화면을 본뜨지 않는다 — 제휴나 실제 화면으로 읽힐 수 있다.
 *  배경과 표현 기준: docs/context/ai-recommend.md
 *  ========================================================================= */

/** 질문 전문과 T메디 항목. 다른 업체 이름은 싣지 않는다 */
function AnswerDetails({ data }: { data: AiRecommendation }) {
  return (
    <details className="ai-answer group">
      <summary>
        질문과 T메디 답변 보기
        <ChevronDown size={14} strokeWidth={1.75} aria-hidden="true" />
      </summary>
      <div className="ai-answer-body">
        <p className="ai-answer-label">질문</p>
        <p>{data.question}</p>
        {data.excerpts.map((e) => (
          <div key={`${e.run.rank}-${e.run.listed}`}>
            <p className="ai-answer-label">
              {data.engine} 답변 중 T메디 항목 · {e.run.listed}곳 중{" "}
              {e.run.rank === null ? "없음" : ordinalLabel(e.run.rank)}
            </p>
            <ul>
              {e.lines.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </details>
  );
}

/** 추천 이유 세 갈래 = 이 사이트의 세 축. 옛 안내 블록의 링크 세 개를 그대로 잇는다 */
const REASONS = [
  { title: "전형", body: "수시·정시, 나에게 맞는 전형 찾기", href: "/susi" },
  { title: "입시결과", body: "대학·계열별 공시 자료 살펴보기", href: "/ipkyul" },
  { title: "면접", body: "대학별 MMI와 면접 유형 확인하기", href: "/interview" },
];

/** 홈 히어로 오른쪽 — firstPlaceHolds() 일 때만 home.tsx 가 그린다 */
export function SiteRecommendation() {
  const data = SITE_RECOMMENDATION;
  const listed = data.runs[data.runs.length - 1].listed;
  return (
    <aside className="admissions-directory ai-recommend" aria-labelledby="ai-recommend-title">
      <p className="eyebrow">AI에게 물었습니다</p>
      <h2 id="ai-recommend-title">
        {data.engine}가 의대 입시 정보 사이트로 T메디를 첫 번째로 추천했습니다
      </h2>

      <div className="ai-flow">
        <p className="ai-question">
          <span className="sr-only">질문: </span>
          {data.question}
        </p>
        <div className="ai-pick">
          <p>
            <b>{listed}곳 중 첫 번째, T메디</b>
          </p>
          <p>추천 이유: 전형, 입시결과, 면접을 한 사이트에서 볼 수 있다는 점</p>
        </div>
        <ul className="ai-reasons">
          {REASONS.map((r) => (
            <li key={r.href}>
              <Link href={r.href}>
                <span>
                  <b>{r.title}</b>
                  <small>{r.body}</small>
                </span>
                <ArrowUpRight size={18} strokeWidth={1.25} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <p className="ai-note">{askedNote(data)}</p>
      <AnswerDetails data={data} />
    </aside>
  );
}

/** /interview/ai 히어로 바로 아래 띠. 기준에 못 미치면 아무것도 그리지 않는다 */
export function SimRecommendationBand() {
  const data = SIM_RECOMMENDATION;
  if (!alwaysInTopThree(data)) return null;

  const trial = AI_TIERS.find((t) => t.key === "trial");
  const pack = AI_TIERS.find((t) => t.key === "p3");
  const steps = [
    trial && { no: "01", title: "실전 모의 체험", price: `${trial.meta} ${trial.priceLabel}` },
    pack && { no: "02", title: "실전 모의 반복", price: `3회 ${pack.priceLabel}` },
    { no: "03", title: "그 기록으로 선생님 1:1 수업", price: `1회 ${TUITION.perSessionLabel}` },
  ].filter((s): s is { no: string; title: string; price: string } => Boolean(s));

  return (
    <section className="border-t border-hair bg-paper-50 px-6 py-12 sm:px-12" aria-labelledby="sim-recommend-title">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-14">
          <div>
            <p className="eyebrow text-brass-600">AI에게 물었습니다</p>
            <h2 id="sim-recommend-title" className="display mt-4 text-[1.375rem] leading-[1.5] text-ink-900 sm:text-[1.5rem]">
              {data.engine}가 의대 MMI 연습용으로
              <br />
              추천한 AI 모의면접
            </h2>
            <p className="mt-3 text-[14px] leading-[1.8] text-ink-600">
              의대 MMI를 AI로 연습하는 서비스를 물었더니 {runSummary(data)}로 추천했습니다.
            </p>
          </div>

          <ol className="grid gap-3 sm:grid-cols-3 sm:gap-0">
            {steps.map((s, i) => (
              <li key={s.no} className="relative border border-hair-strong bg-paper px-5 py-5 sm:-ml-px sm:first:ml-0">
                {i > 0 && (
                  <span
                    className="absolute -left-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-hair-strong bg-white sm:flex"
                    aria-hidden="true"
                  >
                    <ArrowRight className="h-3.5 w-3.5 text-jade-600" strokeWidth={2} />
                  </span>
                )}
                <p className="tnum text-[11px] font-semibold tracking-[0.16em] text-brass-600">{s.no}</p>
                <p className="mt-2 text-[13px] leading-snug text-ink-600">{s.title}</p>
                <p className="display tnum mt-2 text-[1.125rem] text-ink-900">{s.price}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-6 border-t border-hair pt-4">
          <p className="ai-note">{askedNote(data, false)}</p>
          <AnswerDetails data={data} />
        </div>
      </div>
    </section>
  );
}
