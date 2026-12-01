import type { Metadata } from "next";
import {
  Stethoscope,
  Snowflake,
  FileText,
  FlaskConical,
  LineChart,
  Layers,
  CalendarRange,
  GraduationCap,
  Hourglass,
  Sprout,
  Flag,
  Scale,
  BookMarked,
} from "lucide-react";
import {
  PromoHero,
  PromoSection,
  FeatureGrid,
  NoteBox,
  LinkCards,
  FinalCTA,
} from "../../_site/components";
import { JsonLdAll } from "@/components/json-ld";
import { breadcrumb } from "@/lib/jsonld";
import { UIDAE_CONSULTING_PATH } from "@/lib/consulting";
import { PhaseStrip, SemesterBar } from "../_infographics";

/** =========================================================================
 *  2029반 (현 고1 · 예비 고2) — 의대반 모집(/uidae-class)의 하위 페이지 (2026-12-01 사용자)
 *
 *  ⚠️ 중복 금지. 이 페이지에는 2029반에만 해당하는 것만 둔다.
 *    · 반 운영 방식·3학년 1년 로드맵 → /uidae-class   · 3학년 직전 준비·과기원 → /uidae-class/2028
 *    · 여기: 학기가 셋 남았다는 것, 2년을 어떻게 나눠 쓰는지, 고2 한 해에 쌓는 것
 *  ⚠️ 가격·정원·모집 기간·개강일은 미정 — 적지 않는다. 합격률·합격 보장 문구 금지.
 *  ========================================================================= */

const PATH = "/uidae-class/2029";
const PARENT = "/uidae-class";

const DESCRIPTION =
  "현 고1을 위한 2029 의대반입니다. 수시에 반영되는 학기가 아직 세 개 남았습니다. 고2 한 해의 탐구와 내신을 미리 설계하고, 같은 목표의 학생들과 매일 학습량을 겨룹니다.";

export const metadata: Metadata = {
  alternates: { canonical: PATH },
  title: "2029 의대반 (현 고1) — 학기가 셋 남았을 때 설계부터 | T Medi",
  description: DESCRIPTION,
  openGraph: { title: "2029 의대반 (현 고1) | T Medi", description: DESCRIPTION, url: PATH, type: "website" },
};

/** 2년을 나눠 쓰는 법 */
const TWO_YEARS = [
  {
    icon: Snowflake,
    when: "이번 겨울방학",
    title: "고2 한 해를 설계합니다",
    body: "1학년 기록을 돌아보고, 2학년 두 학기에 이어 갈 탐구 주제와 과목별 학습 계획을 정합니다.",
    tag: "지금",
  },
  {
    icon: Sprout,
    when: "고2 · 1년",
    title: "탐구를 심화하고 성적을 쌓습니다",
    body: "설계한 활동이 학기 중에 실제로 진행되는지 점검하고, 내신과 모의고사 흐름을 학기마다 쌓아 봅니다.",
  },
  {
    icon: Flag,
    when: "고3 · 1년",
    title: "2028반과 같은 길로 들어섭니다",
    body: "마지막 학기 기록, 수시 원서, 면접, 정시까지. 3학년 1년은 의대반 1년 로드맵대로 갑니다.",
  },
];

/** 고2 한 해에 쌓는 것 — 3학년에는 다시 만들 수 없는 것들 */
const BUILD = [
  {
    icon: FlaskConical,
    title: "이어지는 탐구",
    body: "탐구는 한 학기에 끝나지 않습니다. 1학년에 잡은 관심이 2학년 심화로 이어질 때 진로역량이 드러납니다. 그 연결을 지금 설계합니다.",
  },
  {
    icon: BookMarked,
    title: "내신",
    body: "남은 세 학기 가운데 두 학기가 2학년입니다. 시험 기간과 수행평가·탐구 마감이 겹치는 주를 학기 시작 전에 미리 봅니다.",
  },
  {
    icon: LineChart,
    title: "모의고사 흐름",
    body: "성적 흐름은 쌓아야 보입니다. 2학년 성적이 있어야 3학년에 수능 최저 충족 가능성을 판단할 근거가 생깁니다.",
  },
];

const HONEST = [
  "공부와 활동은 학생이 합니다. 대신 써 드리거나 대신 해 드리지 않습니다.",
  "학교생활기록부는 학교 선생님이 관찰해 씁니다. 저희는 어떤 활동을 언제 할지 설계하고 계획대로 가고 있는지 점검합니다.",
  "합격을 보장하지 않습니다. 모집 기준과 일정, 비용은 상담에서 안내해 드립니다.",
];

const RELATED = [
  {
    href: `${PARENT}#roadmap`,
    icon: CalendarRange,
    title: "3학년 1년 로드맵",
    body: "수시 원서·면접·정시까지 3학년 한 해가 어떻게 흘러가는지, 반 운영 방식과 함께 봅니다.",
  },
  {
    href: UIDAE_CONSULTING_PATH,
    icon: FileText,
    title: "의대 컨설팅 구성 · 비용",
    body: "생기부 컨설팅 회차와 플래너·내신·모의고사 관리가 어떻게 묶여 있는지.",
  },
  {
    href: "/winter-planner",
    icon: Snowflake,
    title: "겨울방학 플래너",
    body: "칸부터 세는 방학 계획 — 용량 점검, 주 패턴, 밀렸을 때 처리.",
  },
  {
    href: `${PARENT}/2028`,
    icon: GraduationCap,
    title: "2028반 (현 고2)",
    body: "한 해 먼저 가는 반 — 3학년 직전 겨울방학에 무엇을 하는지.",
  },
];

export default function Class2029Page() {
  return (
    <>
      <JsonLdAll
        items={[
          breadcrumb([
            { name: "의대반 모집", path: PARENT },
            { name: "2029반", path: PATH },
          ]),
        ]}
      />

      <PromoHero
        badge="2029반 · 현 고1 · 모집 중"
        title="학기가 아직 셋 남았을 때,"
        highlight="설계부터 시작합니다"
        body="2029학년도 입시를 치르는 현 고1 반입니다. 3학년 직전에 시작하면 남은 학기는 하나지만, 지금 시작하면 세 학기를 쓸 수 있습니다. 고2 한 해의 탐구와 내신을 미리 설계하고, 같은 목표의 학생들과 매일 학습량을 겨룹니다."
        primaryHref="#contact"
        primaryLabel="2029반 상담 신청"
        secondaryHref="#two-years"
        secondaryLabel="2년 흐름 보기"
        Icon={Stethoscope}
        stats={[
          { icon: Hourglass, label: "남은 학기 3 / 5" },
          { icon: Snowflake, label: "겨울방학 시작" },
          { icon: Layers, label: "2년 관리" },
        ]}
      />

      <PromoSection
        eyebrow="WHERE YOU ARE"
        EyebrowIcon={Hourglass}
        title="학생부에 남은 학기는 셋입니다"
        subtitle="한 해 먼저 시작하면, 고칠 수 있는 학기가 둘 더 있습니다."
        tone="muted"
      >
        <SemesterBar done={2} />
      </PromoSection>

      <div id="two-years" className="scroll-mt-32">
        <PromoSection
          eyebrow="TWO YEARS"
          EyebrowIcon={CalendarRange}
          title="2년을 이렇게 나눠 씁니다"
          subtitle="고2는 쌓는 해, 고3은 꺼내 쓰는 해입니다."
        >
          <PhaseStrip phases={TWO_YEARS} />
        </PromoSection>
      </div>

      <PromoSection
        eyebrow="WHAT TO BUILD"
        EyebrowIcon={Sprout}
        title="고2 한 해에 쌓는 세 가지"
        subtitle="3학년이 되어서는 다시 만들 수 없는 것들입니다."
        tone="muted"
      >
        <FeatureGrid items={BUILD} columns={3} />
      </PromoSection>

      <PromoSection eyebrow="MORE" EyebrowIcon={Layers} title="이어서 볼 안내">
        <LinkCards items={RELATED} columns={2} />
        <div className="mt-12">
          <NoteBox title="할 수 있는 범위를 정직하게 말씀드립니다" items={HONEST} Icon={Scale} />
        </div>
      </PromoSection>

      <FinalCTA
        title="2029반, 지금 모집 중입니다"
        body="1학년 내신·모의고사 성적과 관심 분야를 알려 주세요. 모집 기준과 일정을 안내하고 고2 한 해를 어떻게 설계할지 함께 정리해 드립니다."
        Icon={Stethoscope}
        primaryHref="#contact"
        primaryLabel="상담 신청하기"
      />
    </>
  );
}
