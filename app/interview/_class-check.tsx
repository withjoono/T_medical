import Link from "next/link";
import { ArrowRight, ClipboardList, MonitorPlay, Repeat, Users, Wallet, type LucideIcon } from "lucide-react";
import { PromoSection } from "../_site/components";
import { classPlanFor, REFUND_EXAMPLES, TUITION } from "@/lib/mmi-schedule";
import { wonLabel } from "@/lib/class-summary";
import { SESSION_HOURS_LABEL, univsOfType } from "@/lib/interview-types";

/** =========================================================================
 *  MMI 수업을 고를 때 확인할 다섯 가지 — /interview/mmi (2026-12-28)
 *
 *  ChatGPT 에 'MMI 학원·1:1 수업 추천'을 물었을 때 쓴 평가 기준 다섯 개다
 *  (MMI 전문성 · 1:1 피드백 · 실전 모의면접 · 커리큘럼 · 가격). 이 페이지에는
 *  대학별 방식만 있고 누가·어떻게·얼마에 가르치는지가 없었다.
 *  수업 자체의 자세한 설명은 /interview, 약력은 /teachers 가 정본이다. 여기는 한 줄씩만.
 *
 *  ⚠️ 가격·시간·대학 수는 SSOT 에서 온다. 화면에 없는 기능을 적지 말 것.
 *  ========================================================================= */

type Row = { icon: LucideIcon; q: string; a: string; body: string; href: string; link: string };

export function MmiClassCheck() {
  const snu = classPlanFor("/interview/uidae/snu");
  const refund = REFUND_EXAMPLES.filter((r) => r.used > 0)
    .map((r) => `${r.label} ${wonLabel(r.amount)}`)
    .join(", ");

  const rows: Row[] = [
    {
      icon: Users,
      q: "MMI를 아는 선생님인가",
      a: "의료전문인 류지연·이세인 선생님",
      body: `의대 면접은 두 선생님이 맡습니다. MMI를 보는 의대 ${univsOfType("mmi").length}곳의 방식은 요강을 기준으로 대학별로 정리해 두었습니다.`,
      href: "/teachers",
      link: "강사진 약력",
    },
    {
      icon: MonitorPlay,
      q: "1:1로 피드백하는가",
      a: `강사 1명 : 학생 1명, 1회 ${SESSION_HOURS_LABEL}`,
      body: "줌으로 진행합니다. 답변이 끊긴 곳을 짚고 그 자리에서 다시 답합니다.",
      href: "/interview",
      link: "수업 방식",
    },
    {
      icon: Repeat,
      q: "실전처럼 여러 번 해 보는가",
      a: "수업 학생은 AI 모의면접 무제한",
      body: "수업 전에 AI 면접관의 꼬리질문에 답하고, 선생님은 그 기록으로 수업합니다.",
      href: "/interview/ai",
      link: "AI 모의면접 1회 무료",
    },
    {
      icon: ClipboardList,
      q: "회차마다 할 일이 정해져 있는가",
      a: "과제 → AI 모의면접 → 수업 → 다음 과제",
      body: "그날 드러난 약점이 다음 과제가 되고, 다음 수업은 그 과제를 확인하며 시작합니다. 서울대 의대는 5회 구성이 따로 있습니다.",
      href: "/interview/uidae/snu",
      link: "서울대 의대 회차 구성",
    },
    {
      icon: Wallet,
      q: "비용과 환불 기준이 공개돼 있는가",
      a: `1회 ${TUITION.perSessionLabel} · ${TUITION.pack.sessions}회 선결제 ${TUITION.pack.priceLabel}`,
      body: `3회 선결제 뒤 그만두면 ${refund}을 돌려드립니다. 서울대 의대는 1회 ${snu.priceLabel}, ${snu.pack?.sessions}회 선결제 ${snu.pack?.priceLabel}입니다.`,
      href: "/interview/class",
      link: "수업 예약",
    },
  ];

  return (
    <PromoSection
      eyebrow="CHECKLIST"
      EyebrowIcon={ClipboardList}
      title="MMI 수업, 고르기 전에 확인할 다섯 가지"
      subtitle="어디서 배우든 이 다섯 가지는 물어보세요. T메디의 답을 먼저 적어 둡니다."
      tone="muted"
    >
      <ol className="mx-auto max-w-5xl border-t border-hair-strong">
        {rows.map((r, i) => {
          const Icon = r.icon;
          return (
            <li
              key={r.q}
              className="grid gap-x-8 gap-y-3 border-b border-hair-strong py-7 md:grid-cols-[17rem_1fr_auto] md:items-center"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-hair-strong bg-white text-jade-600">
                  <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3 className="text-[14px] leading-[1.6] text-ink-600">
                  <span className="display tnum mr-2 text-brass-600">{i + 1}</span>
                  {r.q}
                </h3>
              </div>
              <div>
                <p className="display text-[1.0625rem] leading-snug text-ink-900">{r.a}</p>
                <p className="mt-2 text-[14px] leading-[1.8] text-ink-600">{r.body}</p>
              </div>
              <Link
                href={r.href}
                className="inline-flex min-h-10 items-center gap-1.5 text-[13px] font-semibold text-jade-700 hover:underline"
              >
                {r.link}
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ol>
    </PromoSection>
  );
}
