import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpenCheck,
  CircleHelp,
  Compass,
  FileText,
  GitFork,
  Landmark,
  Layers,
  MapPin,
  MessagesSquare,
  Microscope,
  Scale,
  School,
  Sigma,
  Stethoscope,
  Target,
} from "lucide-react";
import {
  FinalCTA,
  InkButton,
  LinkCards,
  NoteBox,
  PromoHero,
  PromoSection,
  SourceNote,
} from "../../../_site/components";
import { PhaseStrip } from "../../../uidae-class/_infographics";
import { JsonLdAll } from "@/components/json-ld";
import { article, breadcrumb, faqPage } from "@/lib/jsonld";
import { AS_OF, FAQ, NATIONAL, NO_MIN_TOTAL, SNU_JIGYUN, SOURCES } from "@/lib/hakjong-2028";
import {
  GradeShift,
  InterviewTypeCards,
  NationalSplit,
  NoMinTable,
  RegionColumns,
  SnuCard,
  SplitLanes,
  ThreeChanges,
  UnivBars,
} from "./_infographics";

/** =========================================================================
 *  /susi/jonghap/2028 — 2028학년도 의대 학생부종합전형 변화 (2026-12-20 사용자: "새 페이지로")
 *
 *  · 대상은 현 고2 — /uidae-class/2028(2028반)과 서로 링크한다.
 *  · 숫자는 lib/hakjong-2028.ts 에서만. 시행계획 원문으로 확인한 것 + 출처 붙인 보도 집계만.
 *  · 사용자가 보낸 정리 PDF의 문장을 옮기지 않는다 — 우리 말로 다시 쓴다.
 *  · 생기부 컨설팅은 '무엇을 언제 할지 설계 · 점검'으로만 말한다. 합격률 · 합격 보장 문구 금지.
 *  · FAQ 는 본문에 그대로 보이고 FAQPage 스키마로도 나간다.
 *  ========================================================================= */

const PATH = "/susi/jonghap/2028";
const CLASS_2028 = "/uidae-class/2028";

const TITLE = "2028 의대 학종 변화 — 수능최저 없는 전형 · 서울대 지균 · 내신 5등급 | T Medi";
const DESCRIPTION = `현 고2가 치르는 2028학년도 의대 학생부종합전형 정리. 의대 수시 ${NATIONAL.susi.toLocaleString()}명 중 수능최저 없이 ${NATIONAL.noMin}명(${NATIONAL.noMinPct}%), 서울대 지역균형 최저 폐지와 추천 3명, 고려대 계열적합 면접 폐지, 같은 대학 안 두 갈래 전형, 1단계 배수와 면접 비중, 내신 5등급제까지 시행계획 원문으로 확인했습니다.`;

export const metadata: Metadata = {
  alternates: { canonical: PATH },
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: "2028 의대 학종 변화 (현 고2) | T Medi", description: DESCRIPTION, url: PATH, type: "article" },
};

const NOW_PHASES = [
  {
    icon: Target,
    when: "STEP 1",
    title: "최저 갈래부터 정합니다",
    body: "고2 모의고사로 3개 영역 합 4~5를 꾸준히 맞추는지 봅니다. 맞춘다면 최저 있는 전형까지 후보가 넓어지고, 아니라면 최저 없는 전형에 서류와 면접을 모읍니다.",
  },
  {
    icon: FileText,
    when: "STEP 2",
    title: "남은 한 학기를 설계합니다",
    body: "3학년 1학기에 어떤 과목을 어떤 수준으로 듣고, 지금까지의 탐구를 어디까지 이어 갈지 정합니다. 무엇을 언제 할지 설계하고 점검하는 일입니다.",
  },
  {
    icon: MessagesSquare,
    when: "STEP 3",
    title: "면접 유형에 맞춰 연습합니다",
    body: "후보 대학이 제시문 · 서류 · 인적성 · 상황 면접 중 무엇을 보는지 묶어서, 연습 순서를 정합니다.",
  },
];

const CAUTION = [
  "최저가 없다고 쉬워지는 것은 아닙니다. 수능으로 걸러지지 않는 만큼 서류와 면접 경쟁이 그대로 남습니다.",
  "서류 100%는 내신 100%가 아닙니다. 면접에서 말할 기회가 없으니 학생부가 학생을 대신 설명해야 합니다.",
  "9등급제 입결을 5등급제로 그대로 옮겨 읽을 수 없습니다. 5등급제로 치른 의대 입결은 아직 없습니다.",
  "시행계획은 바뀔 수 있습니다. 2027년 상반기에 나오는 수시 모집요강으로 다시 확인해야 합니다.",
];

const RELATED = [
  {
    href: CLASS_2028,
    icon: Stethoscope,
    title: "2028 의대반 (현 고2)",
    body: "이 변화를 처음 치르는 학년의 반입니다. 이번 겨울방학부터 면접까지 함께 갑니다.",
  },
  {
    href: "/susi/jonghap",
    icon: BookOpenCheck,
    title: "의대 학생부종합전형",
    body: "입학사정관이 보는 것, 생기부의 공통점, 고3 학종 일정.",
  },
  {
    href: "/interview/uidae",
    icon: MessagesSquare,
    title: "의대 면접",
    body: "대학별 면접 유형과 기출, 1:1 면접 수업.",
  },
  {
    href: "/tamgu",
    icon: Microscope,
    title: "탐구보고서 컨설팅",
    body: "세특의 중심이 되는 탐구 주제를 고르고 이어 가는 방법.",
  },
];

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

export default function Hakjong2028Page() {
  return (
    <>
      <JsonLdAll
        items={[
          breadcrumb([
            { name: "학생부종합", path: "/susi/jonghap" },
            { name: "2028 의대 학종 변화", path: PATH },
          ]),
          article({
            path: PATH,
            headline: "2028학년도 의대 학생부종합전형, 무엇이 바뀌나",
            description: DESCRIPTION,
            modified: AS_OF,
          }),
          faqPage(FAQ),
        ]}
      />

      <PromoHero
        badge="2028학년도 · 현 고2 대상"
        title="2028 의대 학종,"
        highlight="수능최저와 면접이 다시 짜입니다"
        body="서울대 지역균형은 수능최저를 없앴고, 고려대 계열적합은 면접을 뺐습니다. 같은 대학 안에서도 전형마다 길이 갈립니다. 현 고2가 처음 치르는 변화를 대학 시행계획 원문으로 확인해 그림으로 정리했습니다."
        primaryHref="#no-min"
        primaryLabel="최저 없는 전형 보기"
        secondaryHref={CLASS_2028}
        secondaryLabel="2028반 보기"
        Icon={FileText}
        stats={[
          { icon: Sigma, label: `의대 수시 ${NATIONAL.susiPct}%` },
          { icon: Target, label: `최저 없이 ${NATIONAL.noMin}명` },
          { icon: Landmark, label: "서울대 지균 최저 폐지" },
          { icon: School, label: "내신 1등급 10%" },
        ]}
      />

      <PromoSection
        eyebrow="WHO"
        EyebrowIcon={School}
        title="이 변화를 처음 치르는 학년, 현 고2"
        subtitle="내신 · 수능 · 대학 전형이 한꺼번에 바뀐 첫 학년입니다. 선배 입결을 그대로 쓸 수 없는 이유입니다."
        tone="muted"
      >
        <ThreeChanges />
      </PromoSection>

      <PromoSection
        eyebrow="SCALE"
        EyebrowIcon={Sigma}
        title="의대 수시 열에 아홉은 아직 최저가 있습니다"
        subtitle="최저 없는 학종이 늘어난 것은 맞습니다. 다만 전국으로 보면 여전히 작은 몫입니다."
      >
        <NationalSplit />
      </PromoSection>

      <PromoSection
        eyebrow="WHERE"
        EyebrowIcon={MapPin}
        title="최저 없는 선발은 서울에 몰려 있습니다"
        subtitle="서울 8개 의대는 수시의 절반 가까이를 최저 없이 뽑고, 지방 의대는 거의 모두 최저를 둡니다."
        tone="muted"
      >
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[22rem_1fr] lg:gap-16">
          <RegionColumns />
          <UnivBars />
        </div>
        <p className="mt-8 text-center text-xs font-light text-ink-400">종로학원 분석(2026년 6월 보도) · 성균관대는 경인권</p>
      </PromoSection>

      <PromoSection
        eyebrow="BIGGEST CHANGE"
        EyebrowIcon={Landmark}
        title="가장 큰 변화, 서울대 지역균형"
        subtitle={`수능최저가 사라지고 추천이 한 명 늘었습니다. 의학과는 ${SNU_JIGYUN.medSeats}명을 이 전형으로 뽑습니다.`}
      >
        <SnuCard />
        <p className="mx-auto mt-8 max-w-3xl text-center text-[14px] font-light leading-[1.85] text-ink-600">
          일반고 최상위권에게는 기회가 넓어지는 변화입니다. 그만큼 교내 추천을 받기까지의 경쟁이 먼저 치열해질 수 있으니, 학교의 추천 기준을 일찍 확인해 두는 편이 좋습니다.
        </p>
      </PromoSection>

      <div id="no-min" className="scroll-mt-32">
        <PromoSection
          eyebrow="NO MINIMUM"
          EyebrowIcon={Target}
          title="수능최저 없는 의대 학종, 원문으로 확인한 12개 전형"
          subtitle={`합계 ${NO_MIN_TOTAL}명. 면접 비중만큼 1단계 배수도 봐야 합니다 — 몇 명이 면접장에 들어가 몇 명이 남는지가 달라집니다.`}
          tone="muted"
        >
          <NoMinTable />
          <p className="mx-auto mt-5 max-w-5xl text-[14px] leading-[1.8] text-ink-600">
            지역인재 · 기회균형 전형과 제주대 지역의사 전형은 이 표에 없습니다. 모두 넣은 대학별 인원과 최저는{" "}
            <Link href="/susi/2028" className="font-semibold text-jade-700 underline underline-offset-4">2028 대학별 수시 전형</Link>
            에 있습니다.
          </p>
          <div className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-2">
            <div className="border border-hair-strong bg-white p-6">
              <p className="eyebrow text-brass-600">최저도 면접도 없다</p>
              <p className="mt-3 text-[14px] font-light leading-[1.85] text-ink-700">
                고려대 계열적합과 순천향대 일반학생은 서류 100% 일괄합산입니다. 면접에서 해명할 기회가 없으니, 과목 선택 · 성취 변화 · 세특의 탐구 과정이 학생부 안에서 스스로 읽혀야 합니다.
              </p>
            </div>
            <div className="border border-hair-strong bg-white p-6">
              <p className="eyebrow text-brass-600">면접장의 크기</p>
              <p className="mt-3 text-[14px] font-light leading-[1.85] text-ink-700">
                서울대 일반은 2배수라 면접 본 두 명 중 한 명이 남고, 성균관대는 6배수라 여섯 명 중 한 명이 남습니다. 같은 면접 비중이라도 배수에 따라 면접장 안의 경쟁이 달라집니다.
              </p>
            </div>
          </div>
        </PromoSection>
      </div>

      <PromoSection
        eyebrow="TWO LANES"
        EyebrowIcon={GitFork}
        title="같은 대학, 두 갈래"
        subtitle="같은 의대라도 어느 전형으로 가느냐에 따라 수능최저와 면접이 달라집니다. 내 수능 위치가 어느 쪽으로 갈지 정합니다."
      >
        <SplitLanes />
      </PromoSection>

      <PromoSection
        eyebrow="5 GRADES"
        EyebrowIcon={Scale}
        title="내신 5등급제, 1등급이 두 배 반"
        subtitle="1등급이 넓어지면 등급만으로는 의대 지원자들이 갈리지 않습니다. 대학은 등급 옆의 자료를 더 읽게 됩니다."
        tone="muted"
      >
        <GradeShift />
      </PromoSection>

      <PromoSection
        eyebrow="INTERVIEW"
        EyebrowIcon={MessagesSquare}
        title="의대 면접은 대학마다 다른 시험입니다"
        subtitle="같은 '면접 30%'라도 제시문을 푸는 곳, 생기부를 되묻는 곳, 인적성을 보는 곳이 다릅니다."
      >
        <InterviewTypeCards />
      </PromoSection>

      <PromoSection
        eyebrow="THIS WINTER"
        EyebrowIcon={Compass}
        title="현 고2가 이번 겨울방학에 정할 세 가지"
        subtitle="수시에 반영되는 학기는 3학년 1학기 하나 남았습니다. 방향은 그 학기가 시작되기 전에 정해야 합니다."
        tone="muted"
      >
        <PhaseStrip phases={NOW_PHASES} />
        <div className="mx-auto mt-10 flex max-w-5xl bg-jade-50">
          <span className="w-[3px] shrink-0 bg-jade-600" />
          <div className="flex w-full flex-col items-start gap-6 px-7 py-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[14px] font-light leading-[1.85] text-ink-600">
              2028반은 이 세 가지를 이번 겨울방학에 함께 정하고, 전교권 학생들과 매일 학습량을 겨루며 3학년을 시작합니다.
            </p>
            <InkButton href={CLASS_2028} label="2028반 보기" className="shrink-0" />
          </div>
        </div>
      </PromoSection>

      <PromoSection eyebrow="FAQ" EyebrowIcon={CircleHelp} title="자주 묻는 질문">
        <FaqList />
      </PromoSection>

      <PromoSection eyebrow="MORE" EyebrowIcon={Layers} title="이어서 볼 안내" tone="muted">
        <LinkCards items={RELATED} columns={2} />
        <div className="mt-12">
          <NoteBox title="이 표를 읽을 때 주의할 점" items={CAUTION} Icon={Scale} />
        </div>
      </PromoSection>

      <SourceNote lines={SOURCES} />

      <FinalCTA
        title="우리 아이는 어느 갈래가 맞을까요?"
        body="최근 내신과 모의고사 성적, 관심 대학을 알려 주세요. 최저 있는 전형까지 볼지, 최저 없는 전형에 집중할지부터 함께 정리해 드립니다."
        Icon={Stethoscope}
        primaryHref="#contact"
        primaryLabel="상담 신청하기"
      />
    </>
  );
}
