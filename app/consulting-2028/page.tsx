import type { Metadata } from "next";
import {
  CalendarClock,
  CalendarRange,
  ClipboardList,
  FileText,
  GraduationCap,
  LineChart,
  MessagesSquare,
  PhoneCall,
  Scale,
  Stethoscope,
  Target,
  Users,
} from "lucide-react";
import {
  FinalCTA,
  LinkCards,
  NoteBox,
  PriceCard,
  PromoHero,
  PromoSection,
  RouteTimeline,
} from "../_site/components";
import { JsonLdAll } from "@/components/json-ld";
import { abs, breadcrumb, SITE_URL } from "@/lib/jsonld";
import { UIDAE_CONSULTING_PATH, UIDAE_CONSULTING_PERIOD, UIDAE_CONSULTING_PRICE } from "@/lib/consulting";
import {
  CONSULTING_2028,
  CONSULTING_2028_PATH,
  CONSULTING_2028_PRICE,
  CONSULTING_2028_PRICE_WON,
} from "@/lib/consulting-2028";

/** =========================================================================
 *  2028 의대 수시·정시 컨설팅 (2027-01-01 사용자 요청: "의대도 마찬가지")
 *
 *  가격·대상은 lib/consulting-2028.ts 가 SSOT — 이 파일에 숫자를 적지 않는다.
 *  /uidae-consulting(고1·고2 의대 컨설팅 — 매주 관리)와 겹치게 쓰지 않는다. 여기는 지원 전략 상담이다.
 *  ⚠️ 합격률·합격 보장 문구 금지. 학생부를 받아 분석·보관한다고 쓰지 않는다(개정 초·중등교육법).
 *  ========================================================================= */

const DESCRIPTION = `2028학년도 의대·치대·한의대·약대·수의대 수시 컨설팅과 정시 컨설팅을 지금 시작합니다. 지금 상담 1회, 원서 시즌 대면 상담 2회, 원서 접수 기간 긴급 컨설팅까지 각각 ${CONSULTING_2028_PRICE}. 정시는 모의고사 성적 관리를 함께 합니다.`;

export const metadata: Metadata = {
  alternates: { canonical: CONSULTING_2028_PATH },
  title: `2028 의대 수시·정시 컨설팅 — 지금 시작하면 상담 1회 더, ${CONSULTING_2028_PRICE} | T Medi`,
  description: DESCRIPTION,
  openGraph: {
    title: "2028 의대 수시·정시 컨설팅 | T Medi",
    description: DESCRIPTION,
    url: CONSULTING_2028_PATH,
    type: "website",
  },
};

const SUSI_STEPS = [
  {
    stage: "지금",
    title: "상담 1회",
    body: "목표 계열과 대학을 정하고, 교과·종합·논술 가운데 어디에 무게를 둘지 잡습니다. 3학년 1학기까지 할 일을 정리합니다.",
    meta: "지금 시작하면 더해집니다",
  },
  {
    stage: "원서 시즌",
    title: "대면 상담 2회",
    body: "3학년 1학기까지의 내신과 모의고사 성적을 놓고 수능 최저를 맞출 수 있는 전형을 골라 수시 6장을 정합니다.",
  },
  {
    stage: "원서 접수 기간",
    title: "긴급 컨설팅",
    body: "경쟁률과 상황이 바뀌면 접수 기간에 바로 상담합니다.",
  },
];

const JUNGSI_STEPS = [
  {
    stage: "지금",
    title: "지금 상담 1회",
    body: "지금 모의고사 성적에서 목표 의대까지의 거리를 재고, 과목별로 어디를 올려야 하는지 정합니다.",
    meta: "지금 시작하면 더해집니다",
  },
  {
    stage: "수능까지",
    title: "모의고사 성적 관리",
    body: "모의고사를 볼 때마다 성적을 쌓아 과목별 흐름을 함께 봅니다. 정시 컨설팅에 포함되며 따로 비용을 받지 않습니다.",
  },
  {
    stage: "원서 시즌",
    title: "원서 시즌 대면 상담 2회",
    body: "수능 성적으로 대학별 반영 방식의 유불리를 따지고 가·나·다군 세 장을 정합니다.",
  },
  {
    stage: "원서 접수 기간",
    title: "접수 기간 긴급 컨설팅",
    body: "경쟁률이 움직이는 접수 기간에 바로 상담합니다.",
  },
];

const INCLUDED = [
  "지금 상담 1회",
  "원서 시즌 대면 상담 2회",
  "원서 접수 기간 긴급 컨설팅",
  "정시 컨설팅은 모의고사 성적 관리 포함",
];

const HONEST = [
  "합격을 보장하지 않습니다. 정해진 상담 안에서 근거를 보고 지원할 곳을 함께 정합니다.",
  "수시와 정시는 따로 신청하는 상품입니다. 어느 쪽이 필요한지는 첫 전화에서 함께 정합니다.",
  "나중에 시작하면 지금 들어가는 상담 1회가 빠집니다.",
];

const RELATED = [
  {
    href: UIDAE_CONSULTING_PATH,
    icon: FileText,
    title: "매주 관리가 필요하다면 — 고1·고2 의대 컨설팅",
    body: `생기부 컨설팅에 플래너·내신·모의고사 관리까지 담당 선생님이 매주 봅니다. ${UIDAE_CONSULTING_PERIOD} ${UIDAE_CONSULTING_PRICE}.`,
  },
  {
    href: "/uidae-class/2028",
    icon: Users,
    title: "2028 의대반 (현 고2)",
    body: "같은 목표의 학생들과 매일 학습량을 겨루는 반입니다.",
  },
  {
    href: "/susi",
    icon: GraduationCap,
    title: "의대 수시 전형 총정리",
    body: "교과·종합·논술 세 전형의 구조와 수능 최저를 먼저 살펴보세요.",
  },
  {
    href: "/ipkyul",
    icon: LineChart,
    title: "의치한약수 입시결과",
    body: "대학이 공시한 전형별 입결을 계열별로 봅니다.",
  },
];

const SERVICE_LD = ["수시", "정시"].map((kind) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${abs(CONSULTING_2028_PATH)}#${kind === "수시" ? "susi" : "jungsi"}`,
  name: `2028 의대 ${kind} 컨설팅`,
  serviceType: "의약학계열 입시 컨설팅",
  url: abs(CONSULTING_2028_PATH),
  provider: { "@id": `${SITE_URL}/#organization` },
  offers: {
    "@type": "Offer",
    price: String(CONSULTING_2028_PRICE_WON),
    priceCurrency: "KRW",
    url: abs(CONSULTING_2028_PATH),
  },
}));

export default function Consulting2028Page() {
  return (
    <>
      <JsonLdAll
        items={[breadcrumb([{ name: "2028 의대 수시·정시 컨설팅", path: CONSULTING_2028_PATH }]), ...SERVICE_LD]}
      />

      <PromoHero
        badge={CONSULTING_2028.audience}
        title="2028 의대 수시·정시 컨설팅,"
        highlight="지금 시작합니다"
        body={`원서철에 처음 만나면 바꿀 수 있는 것이 많지 않습니다. 지금 한 번 만나 목표 대학과 전형을 정하고, 원서 시즌에 두 번 더 만나 마무리합니다. 수시와 정시 각각 ${CONSULTING_2028_PRICE}이며, 지금 시작하면 상담 1회가 더 들어갑니다.`}
        primaryHref="#contact"
        primaryLabel="상담 신청하기"
        secondaryHref="#price"
        secondaryLabel="구성 · 비용 보기"
        Icon={Stethoscope}
        stats={[
          { icon: MessagesSquare, label: "지금 상담 1회" },
          { icon: Users, label: "대면 상담 2회" },
          { icon: PhoneCall, label: "접수 기간 긴급" },
          { icon: LineChart, label: "정시 · 모의고사 관리" },
        ]}
      />

      <PromoSection
        eyebrow="수시"
        EyebrowIcon={CalendarRange}
        title="2028 의대 수시 컨설팅"
        subtitle="전형을 먼저 정하고 3학년을 시작합니다."
      >
        <RouteTimeline steps={SUSI_STEPS} />
      </PromoSection>

      <PromoSection
        eyebrow="정시"
        EyebrowIcon={Target}
        title="2028 의대 정시 컨설팅"
        subtitle="모의고사 성적부터 함께 관리하고 원서까지 갑니다."
        tone="muted"
      >
        <RouteTimeline steps={JUNGSI_STEPS} />
      </PromoSection>

      <div id="price" className="scroll-mt-32">
        <PromoSection
          eyebrow="비용"
          EyebrowIcon={Scale}
          title="구성과 비용"
          subtitle="의대·치대·한의대·약대·수의대 모두 같은 구성입니다."
        >
          <PriceCard
            courseName="2028 수시 컨설팅 · 정시 컨설팅"
            price={CONSULTING_2028_PRICE}
            priceSuffix="/ 각각"
            badge="지금 시작하면 상담 1회 더"
            BadgeIcon={CalendarClock}
            items={INCLUDED}
            notes={[{ icon: ClipboardList, label: CONSULTING_2028.audience }]}
            href="#contact"
            label="상담 신청하기"
          />
          <div className="mt-12">
            <NoteBox title="먼저 말씀드립니다" items={HONEST} Icon={Scale} />
          </div>
        </PromoSection>
      </div>

      <PromoSection eyebrow="함께 보기" EyebrowIcon={FileText} title="지금 필요한 것이 다르다면" tone="muted">
        <LinkCards items={RELATED} columns={2} />
      </PromoSection>

      <FinalCTA
        title="지금 성적과 목표만 알려 주세요"
        body="학년, 최근 내신과 모의고사 성적, 목표 계열을 알려 주시면 수시와 정시 중 무엇부터 시작할지 전화로 안내해 드립니다."
        Icon={Stethoscope}
        primaryHref="#contact"
        primaryLabel="상담 신청하기"
      />
    </>
  );
}
