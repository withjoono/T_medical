import type { Metadata } from "next";
import {
  Target,
  Layers,
  Compass,
  Calculator,
  FlaskConical,
  CalendarClock,
  ShieldAlert,
  BarChart3,
  MapPin,
  Users,
  FileText,
  PenLine,
} from "lucide-react";
import {
  PromoHero,
  PromoSection,
  FeatureGrid,
  StepList,
  CheckList,
  CompareTable,
  NoteBox,
  LinkCards,
  SourceNote,
  FinalCTA,
} from "../_site/components";
import { GunMap, JungsiSchedule, JungsiServices } from "../_site/jungsi-infographics";
import { HideAfter } from "../_site/hide-after";
import { JungsiClosedNotice } from "../_site/jungsi-closed";
import { JsonLdAll } from "@/components/json-ld";
import { article, breadcrumb } from "@/lib/jsonld";
import {
  APPLY_LABEL,
  IWOL_2026,
  JUNGSI_AS_OF,
  JUNGSI_BAND_UNTIL,
  JUNGSI_CONSULTING_PATH,
  JUNGSI_PATH,
  JUNGSI_PREDICTION_PATH,
  JUNGSI_TRACKS,
  UIDAE_COUNT,
  UIDAE_JUNGSI_SEATS,
  UIDAE_JUNGSI_SHARE,
  gunCount,
  gunSeats,
  interviewCount,
  interviewScoreCount,
  recordCount,
} from "@/lib/jungsi";

/** 의대 정시 한눈에 — 정시 메뉴의 첫 페이지(2026-12-30 개편).
 *  역할: 두 서비스(합격예측 → T정시, 컨설팅 → 의대 전문)로 나누고, 군별 지도·일정·반영 구조를 설명한다.
 *  하위 두 페이지와 내용을 겹치게 쓰지 않는다 — 실질 경쟁률은 /jungsi/prediction, 학생부·면접 표와 가격은 /jungsi/consulting.
 *  숫자는 lib/jungsi.ts 에서 읽는다. */

const DESCRIPTION = `2027학년도 의대 정시 ${UIDAE_JUNGSI_SEATS}명(${UIDAE_JUNGSI_SHARE})을 군별 지도로 정리했습니다. 가군 ${gunCount("가")}곳·나군 ${gunCount("나")}곳·다군 ${gunCount("다")}곳. 내 점수로 보는 정시 합격예측(T정시)과 의대 전문 정시 컨설팅까지. tmedi.kr`;

export const metadata: Metadata = {
  alternates: { canonical: JUNGSI_PATH },
  title: "의대 정시 합격예측 · 컨설팅 | T Medi — 2027 군별 지도와 3장 전략",
  description: DESCRIPTION,
};

const CHANGE = [
  {
    icon: FileText,
    title: "'수능 100%' 시대가 끝나간다",
    body: `정시에서 학생부를 반영하는 의대가 ${recordCount}곳입니다. 연세대는 학생부 5%, 한양대는 학생부 종합평가 10%, 서울대는 교과평가를 점수에 넣습니다. 정시에서도 학교 기록이 점수가 됩니다.`,
  },
  {
    icon: ShieldAlert,
    title: "출결·비교과도 들어온다",
    body: "중앙대는 올해 정시부터 출결을 10% 반영합니다. 작년까지는 수능 100%였습니다. 미인정 결석이 정시 점수에서 감점이 될 수 있습니다.",
  },
  {
    icon: Calculator,
    title: "영역별 반영 비율이 곧 유불리",
    body: "같은 표준점수 총합이라도 수학 비중이 높은 대학과 탐구 비중이 높은 대학에서 환산 결과가 갈립니다. 내 성적 구조에 맞는 대학을 찾는 게 핵심입니다.",
  },
  {
    icon: FlaskConical,
    title: "탐구 처리 방식이 변수",
    body: "과탐 가산점 유무, 사탐 응시 인정 여부, 2과목 평균 vs 상위 1과목, 변환표준점수 적용 방식이 대학마다 다릅니다.",
  },
  {
    icon: MapPin,
    title: "정시에도 지역 몫이 있다",
    body: `정시 ${UIDAE_JUNGSI_SEATS}명 가운데 지역인재 ${JUNGSI_TRACKS.지역인재}명, 지역의사 ${JUNGSI_TRACKS.지역의사}명은 지역 자격이 있어야 합니다. 누구나 쓸 수 있는 일반전형은 ${JUNGSI_TRACKS.일반}명입니다.`,
  },
  {
    icon: Users,
    title: "면접을 보는 정시도 있다",
    body: `의대 ${interviewCount}곳이 정시에서도 면접을 봅니다. ${interviewScoreCount}곳은 점수에 넣고 나머지는 통과 여부만 가립니다. 통과만 보는 곳도 빠지면 불합격입니다.`,
  },
];

const RATIO_HEAD = ["확인 항목", "왜 중요한가", "점검 방법"];
const RATIO_ROWS = [
  [
    "영역별 반영 비율",
    "수학·탐구 비중이 높은 대학이 많아, 강점 과목에 따라 유리한 대학이 달라집니다.",
    "지원 후보 대학 환산식에 내 표준점수를 직접 대입해 비교합니다.",
  ],
  [
    "점수 척도",
    "표준점수·백분위·변환표준점수 중 무엇을 쓰는지에 따라 탐구의 실질 영향력이 달라집니다.",
    "탐구를 변환표준점수로 쓰는 대학은 과목 간 유불리가 줄어듭니다.",
  ],
  [
    "탐구 과목 조건",
    "과탐 가산·사탐 인정 여부가 응시 전략 자체를 바꿉니다.",
    "가산점 비율과 적용 시점(환산 전·후)까지 확인해야 합니다.",
  ],
  [
    "영어 반영 방식",
    "등급별 감점 폭이 대학마다 크게 다릅니다. 1등급과 2등급 차가 0.5점인 곳과 5점인 곳이 있습니다.",
    "영어 2등급이라면 감점이 작은 대학을 우선 후보로 둡니다.",
  ],
  [
    "학생부·비교과 반영",
    `일반적인 수능 위주 전형처럼 보여도 의대 ${recordCount}곳은 학생부나 출결을 함께 봅니다.`,
    "반영 비율과 산출 방식(정량 vs 종합평가)을 구분해 확인합니다.",
  ],
];

const COMBO = [
  `가·나·다군 각 1장씩, 총 3장. 의대 ${UIDAE_COUNT}곳 중 ${gunCount("가") + gunCount("나")}곳이 가군·나군에 있어 다군은 ${gunCount("다")}곳, ${gunSeats("다")}명뿐입니다.`,
  "상향 1 · 적정 1 · 안정 1이 기본이지만, 재수 여부와 수시 합격 카드 유무에 따라 무게중심이 달라집니다.",
  "수시에 합격하면 정시 지원 자체가 불가합니다 — 수시 6장을 쓸 때 정시 목표선을 함께 정해야 합니다.",
  "군별로 같은 대학이라도 모집단위·인원이 다르므로 군 배치를 먼저 확정하고 대학을 채웁니다.",
  "지역인재·지역의사 자격이 있다면 정시에서도 별도 트랙으로 계산해 경쟁 모수를 줄일 수 있습니다.",
  "추가 합격(충원) 흐름은 군과 대학에 따라 크게 다릅니다. 전년도 충원율을 함께 봐야 실제 합격선이 보입니다.",
];

const TIMELINE = [
  {
    title: "9월 · 수시 원서와 함께 정시 목표선 확정",
    body: "수시 합격은 정시 포기와 같습니다. 9월 모평 성적으로 정시 기대선을 먼저 계산한 뒤 수시 상향 폭을 정합니다.",
  },
  {
    title: "10~11월 · 반영 비율 기준 후보군 압축",
    body: "내 성적 구조(수학 강세/탐구 강세/영어 약세)에 맞는 환산식을 가진 대학을 미리 추려 둡니다.",
  },
  {
    title: "11월 · 수능 직후 가채점 배치",
    body: "가채점 기준으로 군별 시나리오를 세 가지 정도 준비합니다. 이때 면접 실시 대학 여부도 함께 확인합니다.",
  },
  {
    title: "12월 · 성적표 기준 최종 환산",
    body: "실제 표준점수·백분위가 나오면 후보 대학 환산 점수를 다시 계산합니다. 가채점과 순위가 뒤집히는 일이 흔합니다.",
  },
  {
    title: "12월 말~1월 · 원서 접수와 충원 대기",
    body: "경쟁률 마감 흐름과 전년도 충원율을 함께 보고 최종 결정합니다. 추가 합격 기간의 연락 대응도 준비해 둡니다.",
  },
];

export default function JungsiPage() {
  return (
    <>
      <JsonLdAll
        items={[
          breadcrumb([{ name: "의대 정시", path: JUNGSI_PATH }]),
          article({
            path: JUNGSI_PATH,
            headline: "2027 의대 정시 — 군별 지도와 3장 전략",
            description: DESCRIPTION,
            modified: JUNGSI_AS_OF,
          }),
        ]}
      />

      <JungsiClosedNotice />
      <PromoHero
        badge="정시 · 2027학년도"
        title="의대 정시,"
        highlight="점수부터 세 장까지"
        body={`의대 ${UIDAE_COUNT}곳이 정시로 ${UIDAE_JUNGSI_SEATS}명을 뽑습니다. 같은 점수도 대학 환산식마다 결과가 다릅니다. 합격예측으로 될 곳을 먼저 보고, 의대 전문 컨설팅으로 가·나·다 세 장을 정하세요.`}
        primaryHref={JUNGSI_PREDICTION_PATH}
        primaryLabel="정시 합격예측"
        secondaryHref={JUNGSI_CONSULTING_PATH}
        secondaryLabel="의대 정시 컨설팅"
        Icon={Target}
        stats={[
          { icon: BarChart3, label: `의대 ${UIDAE_COUNT}곳 군별 지도` },
          { icon: Calculator, label: "대학별 반영 구조" },
          { icon: CalendarClock, label: `원서접수 ${APPLY_LABEL.replace("2027년 ", "")}` },
        ]}
      />

      <HideAfter until={JUNGSI_BAND_UNTIL}>
        <PromoSection
          eyebrow="SERVICE"
          EyebrowIcon={Target}
          title="지금 필요한 것부터 고르세요"
          subtitle="혼자 숫자로 따져 보려면 합격예측, 사람과 함께 결정하려면 컨설팅입니다."
        >
          <JungsiServices />
        </PromoSection>
      </HideAfter>

      <PromoSection
        eyebrow="SCHEDULE"
        EyebrowIcon={CalendarClock}
        title="2027 정시 일정"
        subtitle="원서는 나흘, 결과는 한 달 넘게 이어집니다. 면접이 있는 의대는 군별 전형 기간에 봅니다."
        tone="muted"
      >
        <JungsiSchedule />
      </PromoSection>

      <PromoSection
        eyebrow="MAP"
        EyebrowIcon={MapPin}
        title={`의대 ${UIDAE_COUNT}곳, 군별 지도`}
        subtitle={`막대 길이가 정시 모집인원입니다. 수시 이월 전 인원이라 원서접수 전에 늘 수 있습니다. 작년에는 ${IWOL_2026.added}명이 넘어와 ${IWOL_2026.final.toLocaleString("ko-KR")}명이 됐습니다.`}
      >
        <GunMap />
      </PromoSection>

      <PromoSection
        eyebrow="CHANGES"
        EyebrowIcon={CalendarClock}
        title="2027 정시에서 달라진 것"
        subtitle="작년 기준으로 판단하면 어긋나는 지점들이 있습니다."
        tone="muted"
      >
        <FeatureGrid items={CHANGE} columns={3} />
      </PromoSection>

      <PromoSection
        eyebrow="REFLECT"
        EyebrowIcon={Calculator}
        title="반영 구조 다섯 가지를 확인하세요"
        subtitle="정시는 '점수가 몇 점인가'보다 '이 대학 환산식에서 몇 점인가'의 게임입니다."
      >
        <CompareTable
          head={RATIO_HEAD}
          rows={RATIO_ROWS}
          caption="반영 비율·가산점·척도는 대학마다 다르며 해마다 바뀝니다. 지원 대학 정시 모집요강 기준으로 계산하세요."
        />
      </PromoSection>

      <PromoSection
        eyebrow="COMBO"
        EyebrowIcon={BarChart3}
        title="가·나·다군 3장 설계"
        subtitle="정시는 세 장뿐입니다. 군 배치가 곧 전략입니다."
        tone="muted"
      >
        <CheckList items={COMBO} />
      </PromoSection>

      <PromoSection
        eyebrow="TIMELINE"
        EyebrowIcon={Compass}
        title="9월부터 1월까지"
        subtitle="정시는 수능 이후에 시작되는 게 아니라, 수시 원서를 쓰는 순간부터 시작됩니다."
      >
        <StepList steps={TIMELINE} />
      </PromoSection>

      <PromoSection eyebrow="CAUTION" EyebrowIcon={ShieldAlert} title="정시에서 놓치기 쉬운 것" tone="muted">
        <NoteBox
          title="지원 전 반드시 확인"
          tone="warn"
          Icon={ShieldAlert}
          items={[
            "수시 합격 = 정시 지원 불가. 수시 상향 카드를 쓸 때 정시 기대선을 먼저 계산해야 합니다.",
            "'백분위 총합'으로 판단하는 것 — 대학 환산식으로 계산하면 순위가 바뀝니다.",
            "탐구 두 과목의 조합 — 표준점수 편차가 큰 해에는 과목 선택만으로 몇 점씩 손해가 납니다.",
            "정시 면접 실시 여부 — 준비 없이 가면 결격 판정 위험이 있습니다.",
            "지역의사 정시는 10년 의무복무가 조건입니다. 점수만 보고 지원할 사안이 아닙니다.",
            "충원율을 무시한 안정 지원 — 전년도 추가합격 흐름까지 봐야 실제 합격선이 보입니다.",
          ]}
        />
      </PromoSection>

      <PromoSection eyebrow="MORE" EyebrowIcon={Layers} title="함께 보기">
        <LinkCards
          items={[
            {
              href: "/susi",
              icon: Layers,
              title: "고3 수시 총정리",
              body: "교과·종합·논술 세 전형의 구조와 지역 선발을 한눈에.",
            },
            {
              href: "/susi/nonsul",
              icon: PenLine,
              title: "논술전형",
              body: "정시형 학생이 수시에서 함께 쥘 수 있는 상향 카드.",
            },
            {
              href: "/overseas",
              icon: Target,
              title: "해외 의대 · 경유 루트",
              body: "국내 정시로 어렵다면, 밖에서 들어오는 경로도 함께 검토합니다.",
            },
          ]}
          columns={3}
        />
      </PromoSection>

      <SourceNote
        lines={[
          "군별 모집인원은 정원 내 최초 인원(지역인재·지역의사 포함, 수시 이월 전)입니다 — 베리타스알파 2027 정시 의대 분석, 진학사 2027 의대 모집인원 분석(2026년 11월). 2026년 12월 30일 확인.",
          "이월을 반영한 최종 인원은 원서접수 전에 대학이 공지합니다. 원서를 쓰기 전에 입학처 공지로 다시 확인하세요.",
          "정시 반영 비율·탐구 가산·면접 실시 여부는 각 대학 정시 모집요강이 최종 기준입니다.",
          "지역의사 선발전형은 면허 취득 후 10년 의무복무가 조건이며, 미이행 시 지원금 반환 절차가 따릅니다.",
        ]}
      />

      <HideAfter until={JUNGSI_BAND_UNTIL}>
        <FinalCTA
          title="같은 점수로 갈 수 있는 의대는 대학마다 다릅니다"
          body="합격예측으로 후보를 좁힌 뒤, 군별 세 장은 의대 전문 컨설팅에서 함께 정합니다."
          Icon={Target}
          primaryHref={JUNGSI_CONSULTING_PATH}
          primaryLabel="의대 정시 컨설팅 보기"
        />
      </HideAfter>
    </>
  );
}
