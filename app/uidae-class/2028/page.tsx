import type { Metadata } from "next";
import {
  Stethoscope,
  Snowflake,
  FileText,
  Compass,
  Flame,
  Medal,
  UserCheck,
  FileStack,
  Ticket,
  Scale,
  Layers,
  CalendarRange,
  GraduationCap,
  Hourglass,
} from "lucide-react";
import {
  PromoHero,
  PromoSection,
  FeatureGrid,
  NoteBox,
  LinkCards,
  InkButton,
  FinalCTA,
} from "../../_site/components";
import { JsonLdAll } from "@/components/json-ld";
import { breadcrumb } from "@/lib/jsonld";
import { UIDAE_CONSULTING_PATH } from "@/lib/consulting";
import { CONSULTING_2028_PATH, CONSULTING_2028_PRICE } from "@/lib/consulting-2028";
import { PhaseStrip, SemesterBar, SixPlusOne } from "../_infographics";
import { NATIONAL as HAKJONG, SNU_JIGYUN } from "@/lib/hakjong-2028";

const HAKJONG_PATH = "/susi/jonghap/2028";

/** =========================================================================
 *  2028반 (현 고2 · 예비 고3) — 의대반 모집(/uidae-class)의 하위 페이지 (2026-12-01 사용자)
 *  2026-11-13 에 /uidae-junbi 로 만든 페이지를 옮겼다(firebase.json 301).
 *
 *  ⚠️ 중복 금지 (사용자: "내용 중복되지 않고"). 이 페이지에는 2028반에만 해당하는 것만 둔다.
 *    · 반 운영 방식·1년 관리 로드맵·남은 2027 면접 → /uidae-class (부모)
 *    · 방학 계획 짜는 법 → /winter-planner   · 컨설팅 구성·비용 → /uidae-consulting
 *    · 여기: 남은 학기가 하나라는 것, 이번 겨울방학에 할 일, 과기원 훈장 하나
 *  ⚠️ 과기원은 이 반의 목적이 아니다 (2026-11-14 사용자) — '가는 김에 훈장 하나'로만. 주력으로 내세우지 않는다.
 *    입증자료 5건 · 내년부터 평가 대상 · 준비는 전문 선생님이 학생 시간을 뺏지 않는 범위에서.
 *    하지 않은 활동을 만들어 넣는다는 뜻으로 읽힐 표현 금지.
 *  ⚠️ 가격·정원·모집 기간·개강일은 미정 — 적지 않는다. 합격률·합격 보장 문구 금지.
 *  ========================================================================= */

const PATH = "/uidae-class/2028";
const PARENT = "/uidae-class";
const GWAGIWON_KAIST_URL = "https://tgwagiwon.kr/admissions/2028/kaist";

const DESCRIPTION =
  "현 고2를 위한 2028 의대반입니다. 수시에 반영되는 학기는 3학년 1학기 하나가 남았습니다. 이번 겨울방학에 생기부와 수시 방향을 정하고, 전교권 학생들과 매일 학습량을 겨룹니다.";

export const metadata: Metadata = {
  alternates: { canonical: PATH },
  title: "2028 의대반 (현 고2) — 마지막 겨울방학부터 면접까지 | T Medi",
  description: DESCRIPTION,
  openGraph: { title: "2028 의대반 (현 고2) | T Medi", description: DESCRIPTION, url: PATH, type: "website" },
};

/** 이번 겨울방학에 하는 일 */
const WINTER_PHASES = [
  {
    icon: FileText,
    when: "STEP 1",
    title: "생기부 컨설팅",
    body: "남은 한 학기에 무엇을 할지 정합니다. 지금까지의 기록을 놓고 3학년 1학기에 이어 갈 탐구와 활동을 설계합니다.",
  },
  {
    icon: Compass,
    title: "수시 입시 컨설팅",
    when: "STEP 2",
    body: "교과·종합·논술 중 어디에 무게를 둘지, 수능 최저를 어디까지 맞출지 방향을 먼저 잡습니다.",
  },
  {
    icon: Flame,
    when: "STEP 3",
    title: "플래너 학습량 경쟁",
    body: "정한 방향대로 방학 계획을 세우고, 같은 반 전교권 학생들과 그날 끝낸 학습량을 매일 비교합니다.",
    tag: "매일",
  },
];

/** + 더불어 — 과기원은 목적이 아니라 덤이다 */
const GWAGIWON_POINTS = [
  {
    icon: Ticket,
    title: "의대 원서는 그대로 둡니다",
    body: "KAIST 등 과학기술원은 수시 6회 지원 제한에 포함되지 않습니다. 의대에 쓸 여섯 장을 한 장도 줄이지 않습니다.",
  },
  {
    icon: FileStack,
    title: "다만, 입증자료 5건이 필요합니다",
    body: "걸쳐 두는 데도 준비는 필요합니다. 학업·탐구 역량을 보여 주는 입증자료 5건을 갖춰야 하고, 내년 입시부터 이 5건이 평가에 반영됩니다.",
  },
  {
    icon: UserCheck,
    title: "준비는 전문 선생님들이 맡습니다",
    body: "학생이 해 온 탐구와 활동을 바탕으로, 전문 선생님들이 학생의 공부 시간을 뺏지 않는 범위에서 입증자료 5건을 갖춰 드립니다.",
  },
];

const HONEST = [
  "공부와 활동은 학생이 합니다. 대신 써 드리거나 대신 해 드리지 않습니다.",
  "과학기술원 입증자료는 학생이 실제로 한 탐구와 활동을 바탕으로 준비합니다. 하지 않은 활동을 만들어 넣지 않습니다.",
  "과학기술원 지원 여부는 학생과 학부모가 정합니다. 제출 서류와 평가 방식은 각 대학 모집요강을 함께 확인합니다.",
  "합격을 보장하지 않습니다. 모집 기준과 일정, 비용은 상담에서 안내해 드립니다.",
];

const RELATED = [
  {
    href: `${PARENT}#roadmap`,
    icon: CalendarRange,
    title: "1년 관리 로드맵",
    body: "겨울방학 뒤 수시 원서·면접·정시까지 어떻게 이어지는지, 반 운영 방식과 함께 봅니다.",
  },
  {
    href: "/winter-planner",
    icon: Snowflake,
    title: "겨울방학 플래너",
    body: "칸부터 세는 방학 계획 — 용량 점검, 주 패턴, 밀렸을 때 처리.",
  },
  {
    href: UIDAE_CONSULTING_PATH,
    icon: FileText,
    title: "의대 컨설팅 구성 · 비용",
    body: "생기부 컨설팅 회차와 플래너·내신·모의고사 관리가 어떻게 묶여 있는지.",
  },
  {
    href: `${PARENT}/2029`,
    icon: GraduationCap,
    title: "2029반 (현 고1)",
    body: "동생이나 후배가 있다면 — 학기가 세 개 남은 학년의 준비.",
  },
];

export default function Class2028Page() {
  return (
    <>
      <JsonLdAll
        items={[
          breadcrumb([
            { name: "의대반 모집", path: PARENT },
            { name: "2028반", path: PATH },
          ]),
        ]}
      />

      <PromoHero
        badge="2028반 · 현 고2 · 모집 중"
        title="3학년이 되기 전 마지막 겨울방학,"
        highlight="여기서부터 면접까지 함께 갑니다"
        body="2028학년도 입시를 치르는 현 고2 반입니다. 수시에 반영되는 학기는 이제 하나 남았습니다. 이번 겨울방학에 생기부와 수시 방향을 정하고, 전교권 학생들과 매일 학습량을 겨루며 3학년을 시작합니다."
        primaryHref="#contact"
        primaryLabel="2028반 상담 신청"
        secondaryHref={`${PARENT}#roadmap`}
        secondaryLabel="1년 로드맵 보기"
        Icon={Stethoscope}
        stats={[
          { icon: Hourglass, label: "남은 학기 1 / 5" },
          { icon: Snowflake, label: "겨울방학 시작" },
          { icon: Flame, label: "매일 학습량 경쟁" },
          { icon: Medal, label: "옵션 · 과기원" },
        ]}
      />

      {/* 남은 학기 */}
      <PromoSection
        eyebrow="WHERE YOU ARE"
        EyebrowIcon={Hourglass}
        title="학생부에 남은 학기는 하나입니다"
        subtitle="그래서 이번 겨울방학에 정해야 합니다. 3월에 정하면 그 학기의 절반이 지나갑니다."
        tone="muted"
      >
        <SemesterBar done={4} />
      </PromoSection>

      {/* 이번 겨울방학 */}
      <PromoSection
        eyebrow="THIS WINTER"
        EyebrowIcon={Snowflake}
        title="이번 겨울방학에 하는 세 가지"
        subtitle="방향을 정하고, 그 방향대로 방학을 채웁니다."
      >
        <PhaseStrip phases={WINTER_PHASES} />
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <InkButton href="/winter-planner" label="방학 계획 짜는 방식" />
          <InkButton href={UIDAE_CONSULTING_PATH} label="컨설팅 구성 · 비용" />
          <InkButton href={CONSULTING_2028_PATH} label={`2028 수시·정시 컨설팅 ${CONSULTING_2028_PRICE}`} />
        </div>
      </PromoSection>

      {/* 2028 의대 학종 변화 — /susi/jonghap/2028 로 (2026-12-20) */}
      <PromoSection
        eyebrow="2028 학종"
        EyebrowIcon={FileStack}
        title="이 학년이 치르는 의대 학종은 선배 때와 다릅니다"
        subtitle="서울대 지역균형 최저 폐지, 고려대 계열적합 면접 폐지, 내신 5등급제. 바뀐 내용을 시행계획 원문으로 정리했습니다."
      >
        <div className="mx-auto grid max-w-5xl border border-hair-strong sm:grid-cols-3">
          {[
            { k: "의대 수시 중 최저 없이", v: `${HAKJONG.noMin}명`, s: `${HAKJONG.noMinPct}%` },
            { k: "서울대 지역균형 의학과", v: `${SNU_JIGYUN.medSeats}명`, s: "수능최저 없음" },
            { k: "내신 1등급", v: "상위 10%", s: "9등급제는 4%" },
          ].map((t, i) => (
            <div key={t.k} className={`bg-paper-50 px-6 py-6 text-center ${i > 0 ? "border-t border-hair-strong sm:border-l sm:border-t-0" : ""}`}>
              <p className="text-[12px] font-light text-ink-500">{t.k}</p>
              <p className="display tnum mt-2 text-[1.75rem] leading-none text-ink-900">{t.v}</p>
              <p className="mt-2 text-[12px] text-jade-700">{t.s}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <InkButton href={HAKJONG_PATH} label="2028 의대 학종 변화 보기" />
        </div>
      </PromoSection>

      {/* + 더불어 — 과기원은 목적이 아니라 덤 */}
      <div id="gwagiwon" className="scroll-mt-32">
        <PromoSection
          eyebrow="PLUS · 더불어"
          EyebrowIcon={Medal}
          title="가는 김에, 훈장 하나를 달고 갑니다"
          subtitle="목표는 의대입니다. 과학기술원은 목표가 아니라, 의대로 가는 길에 하나 걸쳐 두는 합격증입니다."
          tone="muted"
        >
          <SixPlusOne />
          <div className="mt-12">
            <FeatureGrid items={GWAGIWON_POINTS} columns={3} />
          </div>
          <div className="mx-auto mt-10 flex max-w-5xl bg-jade-50">
            <span className="w-[3px] shrink-0 bg-jade-600" />
            <div className="flex w-full flex-col items-start gap-6 px-7 py-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[14px] font-light leading-[1.85] text-ink-600">
                입증자료 5건이 무엇인지, 전형과 자기소개서 · 면접이 어떻게 진행되는지는 T과기원에 정리되어 있습니다.
              </p>
              <InkButton href={GWAGIWON_KAIST_URL} label="T과기원에서 보기" className="shrink-0" />
            </div>
          </div>
        </PromoSection>
      </div>

      <PromoSection eyebrow="MORE" EyebrowIcon={Layers} title="이어서 볼 안내">
        <LinkCards items={RELATED} columns={2} />
        <div className="mt-12">
          <NoteBox title="할 수 있는 범위를 정직하게 말씀드립니다" items={HONEST} Icon={Scale} />
        </div>
      </PromoSection>

      <FinalCTA
        title="2028반, 지금 모집 중입니다"
        body="최근 내신·모의고사 성적과 목표 대학을 알려 주세요. 모집 기준과 일정을 안내하고 이번 겨울방학에 무엇부터 잡을지 함께 정리해 드립니다."
        Icon={Stethoscope}
        primaryHref="#contact"
        primaryLabel="상담 신청하기"
      />
    </>
  );
}
