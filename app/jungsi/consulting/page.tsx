import type { Metadata } from "next";
import {
  Activity,
  BarChart3,
  Check,
  CircleHelp,
  ClipboardCheck,
  Compass,
  FileText,
  Layers,
  LineChart,
  MapPin,
  MessagesSquare,
  PhoneCall,
  Scale,
  ShieldAlert,
  Stethoscope,
  UserCheck,
  Video,
} from "lucide-react";
import {
  FeatureGrid,
  FinalCTA,
  InkButton,
  LinkCards,
  NoteBox,
  PromoHero,
  PromoSection,
  RouteTimeline,
  SourceNote,
} from "../../_site/components";
import { ExtraMatrix, QnaList } from "../../_site/jungsi-infographics";
import { LiveRateTogether } from "../../_site/live-rate-together";
import { HideAfter, ShowAfter } from "../../_site/hide-after";
import { JungsiClosedNotice } from "../../_site/jungsi-closed";
import { JsonLdAll } from "@/components/json-ld";
import { CONSULTING_2028_PATH } from "@/lib/consulting-2028";
import { SITE_URL, abs, breadcrumb, faqPage } from "@/lib/jsonld";
import {
  APPLY_LABEL,
  EXTRA_ROWS,
  JUNGSI_BAND_UNTIL,
  JUNGSI_CONSULT,
  JUNGSI_CONSULTING_PATH,
  JUNGSI_CONSULT_PRICE_LINE,
  JUNGSI_PATH,
  JUNGSI_PLAN_FULL,
  JUNGSI_PLAN_ZOOM,
  JUNGSI_PREDICTION_PATH,
  JUNGSI_TRACKS,
  UIDAE_JUNGSI_SEATS,
  consultPrice,
  interviewCount,
  interviewCountOf,
  interviewPassCount,
  interviewScoreCount,
  recordCount,
} from "@/lib/jungsi";

/** =========================================================================
 *  /jungsi/consulting — 의대 정시 컨설팅 (2026-12-30)
 *
 *  사용자: "의대 전문으로 한다고 하고" → 의대에만 있는 변수(학생부·면접·지역 자격·치한약수와의 조합)를 앞세운다.
 *  가격·상담자·구성은 lib/jungsi.ts JUNGSI_CONSULT 한 곳. 여기에 숫자를 적지 않는다.
 *
 *  ⚠️ 문구 원칙
 *    · 합격률·합격 사례·합격 보장 문구를 넣지 않는다.
 *    · 학생부를 받아 분석·보관한다고 쓰지 않는다(개정 초·중등교육법 2026-07-29) — 준비물은 수능 성적표다.
 *    · '의대 전문의'가 아니라 '의대 전문'. 상담자를 의사로 읽히게 쓰지 않는다.
 *    · 면접 수업은 별도 상품이다. 포함된 것처럼 쓰지 않는다.
 *  ========================================================================= */

const { counselor, counselorLine, zoomSessions, phoneHours, plans } = JUNGSI_CONSULT;
const ZOOM_PRICE = consultPrice(JUNGSI_PLAN_ZOOM.priceManwon);
const FULL_PRICE = consultPrice(JUNGSI_PLAN_FULL.priceManwon);

const DESCRIPTION = `의대 전문 정시 컨설팅. 환산 득실에 학생부 반영 ${recordCount}곳, 정시 면접 ${interviewCount}곳, 지역 자격까지 넣어 가·나·다 세 장을 함께 정합니다. ${JUNGSI_CONSULT_PRICE_LINE}. 의대·치대·한의대·약대·수의대. tmedi.kr`;

export const metadata: Metadata = {
  alternates: { canonical: JUNGSI_CONSULTING_PATH },
  title: "의대 정시 컨설팅 | T Medi — 가·나·다 세 장, 의대 전문 상담",
  description: DESCRIPTION,
  openGraph: {
    title: "의대 정시 컨설팅 | T Medi",
    description: `가·나·다 세 장을 의대 기준으로 함께 정합니다. ${JUNGSI_CONSULT_PRICE_LINE}.`,
    url: JUNGSI_CONSULTING_PATH,
    type: "website",
  },
};

const POINTS = [
  {
    icon: Scale,
    title: "어느 의대에서 이득인가",
    body: "수학과 탐구 비중, 과탐 가산, 영어 감점이 의대마다 다릅니다. 의대별로 몇 점 이득이고 손해인지부터 놓고 시작합니다.",
  },
  {
    icon: FileText,
    title: "학생부를 보는 의대인가",
    body: `정시에서 학생부나 출결을 반영하는 의대가 ${recordCount}곳입니다. 요강의 반영 방식을 확인하고, 불리하면 같은 군의 다른 의대와 견줍니다.`,
  },
  {
    icon: MessagesSquare,
    title: "면접을 감당할 수 있는가",
    body: `면접을 보는 의대 ${interviewCount}곳 중 ${interviewCountOf("가")}곳이 가군에 있습니다. 가군 한 장을 어디에 쓰느냐가 1월 면접 준비를 정합니다.`,
  },
  {
    icon: MapPin,
    title: "지역 자격이 있는가",
    body: `정시 ${UIDAE_JUNGSI_SEATS}명 중 지역인재 ${JUNGSI_TRACKS.지역인재}명, 지역의사 ${JUNGSI_TRACKS.지역의사}명은 자격이 있어야 씁니다. 지역의사는 10년 의무복무까지 가족과 함께 따집니다.`,
  },
  {
    icon: Layers,
    title: "의대만 쓸 것인가",
    body: "세 장 모두 의대로 갈지, 한 장은 치대·한의대·약대·수의대로 받칠지 정합니다. 꼭 붙어야 하는 정도에 따라 답이 달라집니다.",
  },
  {
    icon: Activity,
    title: "마감 직전에 무엇이 바뀌는가",
    body: "수시에서 넘어온 인원과 원서접수 기간 경쟁률을 보고 세 장을 다시 맞춥니다. 한 군을 바꾸면 나머지 두 군도 함께 바꿉니다.",
  },
];

const FLOW = [
  {
    stage: "신청",
    title: "수능 성적표만 준비하세요",
    body: "전화나 카카오톡으로 신청합니다. 마음에 둔 의대가 있으면 함께 알려 주세요. 점수보다 조금 높은 곳도 괜찮습니다.",
  },
  {
    stage: "줌 상담 1",
    title: "부모님과 학생, 상담자가 함께 만납니다",
    body: "의대가 어디까지 중요한지, 재도전 생각이 있는지, 지역 자격이 있는지를 듣습니다. T정시 화면에서 무엇을 지켜봐야 하는지도 알려 드립니다.",
  },
  {
    stage: "집중 분석",
    title: "군마다 의약학 5~6곳을 파고듭니다",
    body: "가·나·다군마다 후보를 골라 환산 득실, 지난 합격선, 충원 흐름, 학생부와 면접을 함께 봅니다. 학생이 고른 대학과 상담자가 찾은 대학을 같이 놓습니다.",
  },
  {
    stage: "줌 상담 2",
    title: "후보를 좁힙니다",
    body: "후보마다 유리한 점과 불리한 점을 설명하고 세 장의 틀을 정합니다. 한 곳을 찍어 드리지는 않습니다. 정시는 원서를 넣는 순간까지 움직입니다.",
  },
  {
    stage: "원서접수",
    title: "마지막 날까지 세 장을 다시 맞춥니다",
    meta: `${FULL_PRICE} 상품`,
    body: `${APPLY_LABEL} 동안 ${counselor}이 ${phoneHours} 전화를 직접 받습니다. T정시 실시간 경쟁률을 같이 보면서 통화로 카드를 바꿉니다.`,
  },
];

const HONEST = [
  "합격을 보장하지 않습니다. 약속하는 것은 근거를 갖춘 세 장과 마감까지의 상담입니다.",
  "다루는 범위는 정시 원서 지원입니다. 공부 계획이나 성적 관리는 들어 있지 않습니다.",
  "정시 면접 수업은 별도 상품입니다. 면접이 있는 의대를 쓰게 되면 상담에서 따로 안내합니다.",
  "T정시 이용권도 컨설팅과 별도 상품입니다.",
];

const FAQ = [
  {
    q: "의대 정시 컨설팅 비용은 얼마인가요?",
    a: `두 가지입니다. 줌 1:1 상담 ${zoomSessions}회는 ${ZOOM_PRICE}, 여기에 원서접수 기간 긴급 상담까지 더하면 ${FULL_PRICE}입니다. 모두 학생 1명 기준입니다.`,
  },
  {
    q: `${ZOOM_PRICE}과 ${FULL_PRICE} 중 무엇을 고르면 되나요?`,
    a: `후보와 조합을 정한 뒤 원서를 가족이 직접 마무리할 수 있다면 ${ZOOM_PRICE}으로 충분합니다. 원서접수 기간에 경쟁률을 보며 통화로 마지막 카드를 정하고 싶다면 ${FULL_PRICE}을 고르세요.`,
  },
  {
    q: "일반 정시 컨설팅과 무엇이 다른가요?",
    a: `의대에만 있는 변수를 함께 봅니다. 정시에서 학생부를 반영하는 의대가 ${recordCount}곳, 면접을 보는 의대가 ${interviewCount}곳입니다. 면접을 점수에 넣는 곳이 ${interviewScoreCount}곳, 통과 여부만 보는 곳이 ${interviewPassCount}곳입니다. 여기에 지역인재·지역의사 자격, 치대·한의대·약대·수의대와의 조합까지 놓고 세 장을 정합니다.`,
  },
  {
    q: "치대·한의대·약대·수의대 지망도 받을 수 있나요?",
    a: "됩니다. 의대·치대·한의대·약대·수의대를 함께 다룹니다. 세 장 가운데 어디까지 의대로 쓰고 어디서 다른 계열로 받칠지도 상담에서 함께 정합니다.",
  },
  {
    q: "상담은 누가 하나요?",
    a: `${counselor}이 처음부터 끝까지 직접 합니다. ${counselorLine} 다른 선생님에게 넘기지 않기 때문에 받을 수 있는 인원이 정해져 있고, 자리가 차면 마감합니다.`,
  },
  {
    q: "정시 면접 준비도 들어 있나요?",
    a: "컨설팅에는 들어 있지 않습니다. 면접이 있는 의대를 쓰게 되면 T메디 의대 면접 수업을 따로 신청할 수 있습니다. 면접은 의료전문인 선생님이 맡습니다.",
  },
  {
    q: "사회탐구를 봤는데 의대 정시를 쓸 수 있나요?",
    a: "의대에 따라 다릅니다. 종로학원이 2026년 2월에 정리한 자료로는 39개 의대 중 15곳이 정시에서 사회탐구를 인정합니다. 인정하더라도 과탐 가산점이 있으면 불리할 수 있어, 지원할 의대의 정시 모집요강으로 확인해야 합니다.",
  },
  {
    q: "지방에 살아도 받을 수 있나요?",
    a: "됩니다. 줌과 전화, 카카오톡으로 진행합니다.",
  },
];

const SERVICE_LD = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${abs(JUNGSI_CONSULTING_PATH)}#service`,
  name: "의대 정시 컨설팅",
  serviceType: "대학 정시 지원 컨설팅",
  description: DESCRIPTION,
  url: abs(JUNGSI_CONSULTING_PATH),
  areaServed: { "@type": "Country", name: "대한민국" },
  provider: { "@id": `${SITE_URL}/#organization` },
  offers: plans.map((p) => ({
    "@type": "Offer",
    name: p.name,
    price: String(p.priceManwon * 10000),
    priceCurrency: "KRW",
    url: abs(JUNGSI_CONSULTING_PATH),
  })),
};

/** 가격 두 칸 — 휴대폰에서는 위아래로 쌓인다 */
function PlanCards() {
  return (
    <div className="grid border border-hair-strong bg-paper-50 md:grid-cols-2">
      {plans.map((p, i) => {
        const full = p.key === "full";
        return (
          <article
            key={p.key}
            className={`flex flex-col ${i > 0 ? "border-t border-hair-strong md:border-l md:border-t-0" : ""}`}
          >
            <div className={`px-7 py-8 sm:px-9 ${full ? "bg-ink text-paper" : "bg-paper-100"}`}>
              <h3 className={`text-[15px] font-semibold ${full ? "text-brass-300" : "text-jade-700"}`}>{p.name}</h3>
              <p className={`display tnum mt-3 text-[2.75rem] leading-none ${full ? "text-white" : "text-ink-900"}`}>
                {p.priceManwon}
                <span className="ml-1 text-[1.25rem]">만 원</span>
              </p>
              <p className={`mt-3 text-[13px] ${full ? "text-ink-200" : "text-ink-600"}`}>학생 1명</p>
            </div>
            <div className="flex flex-1 flex-col px-7 py-7 sm:px-9">
              <p className="text-[14px] leading-[1.75] text-ink-700">{p.forWhom}</p>
              <ul className="mt-5 space-y-3 border-t border-hair pt-5">
                {p.items.map((it) => (
                  <li key={it} className="flex gap-3 text-[14px] font-light leading-[1.7] text-ink-700">
                    <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-jade-600" strokeWidth={2.5} />
                    {it}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <InkButton href="#contact" label="상담 신청하기" className="w-full" />
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export default function JungsiConsultingPage() {
  return (
    <>
      <JsonLdAll
        items={[
          breadcrumb([
            { name: "의대 정시", path: JUNGSI_PATH },
            { name: "의대 정시 컨설팅", path: JUNGSI_CONSULTING_PATH },
          ]),
          SERVICE_LD,
          faqPage(FAQ),
        ]}
      />

      <JungsiClosedNotice />
      <PromoHero
        badge="2027학년도 정시 · 의대 전문"
        title="의대 정시 컨설팅,"
        highlight="세 장을 의대 기준으로"
        body={`점수표만으로는 의대 세 장이 정해지지 않습니다. 학생부를 보는 의대, 면접을 보는 의대, 지역 자격이 필요한 자리가 섞여 있습니다. 이 모두를 놓고 가·나·다 조합을 함께 정합니다.`}
        primaryHref="#contact"
        primaryLabel="상담 신청하기"
        secondaryHref="#price"
        secondaryLabel="비용과 구성 보기"
        Icon={Stethoscope}
        stats={[
          { icon: Video, label: `줌 1:1 상담 ${zoomSessions}회` },
          { icon: PhoneCall, label: "원서접수 기간 전화 상담" },
          { icon: UserCheck, label: `${counselor}이 직접` },
        ]}
      />

      <PromoSection
        eyebrow="WHY MEDICAL"
        EyebrowIcon={Stethoscope}
        title={`의대 ${EXTRA_ROWS.length}곳은 수능만 보지 않습니다`}
        subtitle={`학생부를 반영하는 곳이 ${recordCount}곳, 면접을 보는 곳이 ${interviewCount}곳입니다. 같은 점수라도 이 표에 따라 쓸 수 있는 의대가 달라집니다.`}
      >
        <ExtraMatrix />
        <p className="mt-5 max-w-3xl text-[13.5px] font-light leading-[1.8] text-ink-600">
          통과 여부만 보는 면접도 빠지거나 결격이면 점수와 상관없이 불합격입니다. 일반전형 기준이며, 고려대 일반전형은
          학생부를 반영하지 않습니다.
        </p>
      </PromoSection>

      <PromoSection
        eyebrow="WHAT WE CHECK"
        EyebrowIcon={ClipboardCheck}
        title="의대 상담에서 따지는 여섯 가지"
        subtitle="모의지원 순위는 혼자서도 볼 수 있습니다. 상담에서는 순위 뒤에 있는 질문에 답합니다."
        tone="muted"
      >
        <FeatureGrid items={POINTS} columns={3} />
      </PromoSection>

      {/* 진행 순서와 가격은 2027 원서접수까지 파는 상품이다 — 1/8 0시부터 저절로 사라진다 */}
      <HideAfter until={JUNGSI_BAND_UNTIL}>
      <PromoSection
        eyebrow="PROCESS"
        EyebrowIcon={Compass}
        title="이렇게 진행합니다"
        subtitle="신청부터 원서를 넣는 순간까지 같은 사람이 봅니다."
      >
        <div className="[&>ol]:ml-4 [&>ol]:mr-0">
          <RouteTimeline steps={FLOW} />
        </div>
      </PromoSection>

      <PromoSection
        eyebrow="LIVE"
        EyebrowIcon={PhoneCall}
        title="접수 기간에는 같은 화면을 보며 통화합니다"
        subtitle={`${FULL_PRICE} 상품을 신청한 학생은 모두 T정시의 실시간 경쟁률과 예상 최종 경쟁률을 함께 봅니다.`}
      >
        <LiveRateTogether />
      </PromoSection>

      <div id="price" className="scroll-mt-32">
        <PromoSection
          eyebrow="PRICE"
          EyebrowIcon={Scale}
          title="비용과 구성"
          subtitle="마지막 나흘을 함께할지에 따라 두 가지입니다."
          tone="muted"
        >
          <PlanCards />
          <div className="mt-12 [&>div]:mx-0 [&>div]:max-w-none">
            <NoteBox title="미리 말씀드립니다" items={HONEST} Icon={ShieldAlert} />
          </div>
        </PromoSection>
      </div>
      </HideAfter>

      <PromoSection eyebrow="WHO" EyebrowIcon={UserCheck} title={`상담은 ${counselor}이 직접 합니다`}>
        <div className="max-w-4xl border-l-[3px] border-jade-600 bg-jade-50 px-7 py-7 sm:px-9">
          <p className="text-[16px] leading-[1.85] text-ink-800">
            {counselorLine} 처음 상담한 사람이 마감 날 전화도 받아야 학생의 사정을 알고 판단할 수 있습니다. 그래서
            다른 선생님에게 넘기지 않고, 볼 수 있는 인원까지만 받습니다.
          </p>
        </div>
      </PromoSection>

      <HideAfter until={JUNGSI_BAND_UNTIL}>
        <PromoSection eyebrow="FAQ" EyebrowIcon={CircleHelp} title="자주 묻는 질문" tone="muted">
          <QnaList items={FAQ} />
        </PromoSection>
      </HideAfter>

      <PromoSection eyebrow="MORE" EyebrowIcon={Compass} title="함께 보기">
        <LinkCards
          columns={3}
          items={[
            {
              href: JUNGSI_PREDICTION_PATH,
              icon: LineChart,
              title: "정시 합격예측",
              body: "상담 전에 내 점수의 위치부터 확인하고 싶다면 T정시에서 먼저 보세요.",
            },
            {
              href: "/interview/uidae",
              icon: MessagesSquare,
              title: "의대 면접",
              body: "정시에서도 면접을 보는 의대가 있습니다. 대학별 면접 방식과 수업을 확인하세요.",
            },
            {
              href: JUNGSI_PATH,
              icon: BarChart3,
              title: "의대 군별 지도",
              body: "가·나·다군에 어떤 의대가 몇 명을 뽑는지, 정시 일정과 함께 봅니다.",
            },
          ]}
        />
      </PromoSection>

      <SourceNote
        lines={[
          "학생부·면접 반영은 2027학년도 정시 일반전형 기준입니다 — 베리타스알파 2027 정시 의대 분석, 대입정보포털 어디가 2027 전형 주요사항, 서울대·경북대 정시 모집요강. 2026년 12월 30일 확인. 최종 기준은 각 대학 정시 모집요강입니다.",
          "사회탐구 인정 대학 수는 종로학원 분석(2026년 2월 보도)입니다. 이후 요강이 바뀐 대학이 있을 수 있습니다.",
          "지역의사 선발전형은 졸업 후 해당 지역 10년 의무복무가 조건입니다.",
        ]}
      />

      <HideAfter until={JUNGSI_BAND_UNTIL}>
        <FinalCTA
          title="원서는 나흘, 세 장입니다"
          body="성적표와 마음에 둔 의대를 알려 주세요. 어디서부터 볼지 함께 정리합니다."
          Icon={Stethoscope}
          primaryHref="#contact"
          primaryLabel="상담 신청하기"
        />
      </HideAfter>
      <ShowAfter from={JUNGSI_BAND_UNTIL}>
        <FinalCTA
          title="다음 정시는 지금부터입니다"
          body="2028학년도 의대를 준비한다면 상담을 원서철까지 미루지 마세요."
          Icon={Stethoscope}
          primaryHref={CONSULTING_2028_PATH}
          primaryLabel="2028 의대 컨설팅 보기"
        />
      </ShowAfter>
    </>
  );
}
