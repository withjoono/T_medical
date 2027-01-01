import type { Metadata } from "next";
import {
  Activity,
  BarChart3,
  Calculator,
  CircleHelp,
  Compass,
  FileInput,
  History,
  Layers,
  LineChart,
  MessagesSquare,
  Scale,
  ShieldAlert,
  Target,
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
} from "../../_site/components";
import { OutLink, QnaList, RealRateBars } from "../../_site/jungsi-infographics";
import { JungsiClosedNotice } from "../../_site/jungsi-closed";
import { JsonLdAll } from "@/components/json-ld";
import { breadcrumb, faqPage } from "@/lib/jsonld";
import {
  APPLY_LABEL,
  DAGUN_2026,
  JUNGSI_CONSULTING_PATH,
  JUNGSI_PATH,
  JUNGSI_PREDICTION_PATH,
  TJUNGSI_FIELDS,
  TOP_BAND_BACKTEST as TOP,
  UIDAE_COUNT,
  tj,
} from "@/lib/jungsi";

/** =========================================================================
 *  /jungsi/prediction — 의대 정시 합격예측 (2026-12-30)
 *
 *  사용자: "정시는 T정시에 연결". 계산은 전부 T정시(tjungsi.kr)가 한다. 이 페이지는
 *  의대 쪽에서 예측을 어떻게 읽는지만 보여 주고 T정시로 보낸다 — T메디에 예측 화면을 따로 만들지 않는다.
 *  T정시 이용권 가격은 자주 바뀌므로 적지 않는다. 없는 기능·적중률을 약속하지 않는다.
 *  ========================================================================= */

const DESCRIPTION =
  "의대 정시 합격예측은 T정시에서 합니다. 수능 성적을 넣으면 의대별 환산점수와 득실, 예상 최초컷·추합컷, 위험도가 나옵니다. 의예·치의예·한의예·약학·수의예 정시 입결과 다군 의대 실질 경쟁률까지. tmedi.kr";

export const metadata: Metadata = {
  alternates: { canonical: JUNGSI_PREDICTION_PATH },
  title: "의대 정시 합격예측 | T Medi — 의대별 환산점수·예상컷 (T정시)",
  description: DESCRIPTION,
  openGraph: {
    title: "의대 정시 합격예측 | T Medi",
    description: "내 점수로 어느 의대가 되는지, T정시에서 숫자로 확인하세요.",
    url: JUNGSI_PREDICTION_PATH,
    type: "website",
  },
};

const FLOW = [
  { icon: FileInput, title: "수능 성적 입력", body: "표준점수만 넣으면 등급과 백분위는 자동으로 나옵니다." },
  { icon: Calculator, title: "의대별 환산", body: "대학마다 다른 반영 비율과 가산점으로 내 점수를 다시 계산합니다." },
  { icon: Target, title: "예상컷과 비교", body: "최초컷과 추합컷에 견줘 위험도를 봅니다." },
  { icon: Layers, title: "세 장 조합", body: "가·나·다군 후보를 좁히고 조합을 바꿔 봅니다." },
];

const FEATURES = [
  {
    icon: Calculator,
    title: "의대별 환산점수",
    body: "수학과 탐구를 얼마나 보는지, 과탐 가산점이 있는지, 영어를 얼마나 깎는지까지 요강대로 계산합니다.",
  },
  {
    icon: Scale,
    title: "환산 득실",
    body: "같은 성적이 이 의대에서는 몇 점 이득이고 저 의대에서는 몇 점 손해인지, 1,000점 기준 점수로 보여 줍니다.",
  },
  {
    icon: LineChart,
    title: "예상 최초컷 · 추합컷",
    body: "작년 합격선과 모집·충원 인원으로 추정합니다. 계산에 쓴 숫자도 화면에 같이 나옵니다.",
  },
  {
    icon: History,
    title: "의대별 지난 입결",
    body: "2022~2026학년도 합격선과 경쟁률, 충원 인원을 누적 백분위로 바꿔 한 줄에 놓고 봅니다.",
  },
  {
    icon: Activity,
    title: "원서접수 기간 경쟁률",
    body: "대학이 공개하는 경쟁률을 모아 작년 최종과 나란히 봅니다. 마지막 공개는 대학별 마감 3시간 전입니다.",
  },
  {
    icon: Layers,
    title: "가·나·다 조합",
    body: "단계별로 후보를 좁히고 세 장을 바꿔 가며 비교합니다. 부모님과 같은 화면을 볼 수 있습니다.",
  },
];

const top = [...DAGUN_2026].find((r) => r.univ === "순천향대") ?? DAGUN_2026[0];

const FAQ = [
  {
    q: "T메디에서 바로 합격예측을 하나요?",
    a: "합격예측 계산은 자매 서비스 T정시(tjungsi.kr)에서 합니다. 이 페이지의 버튼을 누르면 T정시로 이동하고, T스쿨 계정으로 로그인해 이용합니다.",
  },
  {
    q: "정시 합격예측은 무료인가요?",
    a: "T정시는 유료 이용권 서비스입니다. 가격과 이용 기간은 T정시에서 확인하세요. 모의지원 순위와 작년 입결 비교만 필요하면 같은 회사의 무료 앱 T모지로 시작할 수 있습니다.",
  },
  {
    q: "의대도 예측이 정확한가요?",
    a: `의대는 합격선이 아주 좁은 구간에 몰려 있어 조심해서 읽어야 합니다. 상위 5% 안 모집단위 ${TOP.n}건을 되짚어 보면 작년 합격선과 다음 해 합격선의 차이는 가운데값이 누적 백분위 ${TOP.medianPp}%p였지만, 작년 값의 20% 안에 들어온 비율은 ${TOP.within20}%였습니다. 숫자 하나가 아니라 범위로 보고, 환산 득실과 올해 경쟁률을 함께 확인하세요. 합격·불합격 적중률은 아직 집계 전입니다.`,
  },
  {
    q: "치대·한의대·약대·수의대도 볼 수 있나요?",
    a: "됩니다. T정시에 의예·치의예·한의예·약학·수의예 정시 입결 페이지가 따로 있고, 이용권으로 같은 화면에서 의약계열과 다른 자연계열을 함께 비교할 수 있습니다.",
  },
  {
    q: "합격예측과 정시 컨설팅은 무엇이 다른가요?",
    a: "합격예측은 내 점수의 위치를 스스로 확인하는 도구입니다. 컨설팅은 그 숫자에 학생부·면접·지역 자격과 가족의 우선순위를 더해 세 장을 사람과 함께 정하는 상담입니다. 둘은 별도 상품입니다.",
  },
];

export default function JungsiPredictionPage() {
  return (
    <>
      <JsonLdAll
        items={[
          breadcrumb([
            { name: "의대 정시", path: JUNGSI_PATH },
            { name: "정시 합격예측", path: JUNGSI_PREDICTION_PATH },
          ]),
          faqPage(FAQ),
        ]}
      />

      <JungsiClosedNotice />
      <PromoHero
        badge="정시 합격예측 · T정시 연결"
        title="내 점수로 갈 수 있는"
        highlight="의대를 숫자로 봅니다"
        body="표준점수 합이 같아도 의대마다 환산점수가 다릅니다. T정시가 의대별 환산점수와 예상 합격선을 계산합니다. 수능 성적표만 있으면 시작할 수 있습니다."
        primaryHref={tj("/")}
        primaryLabel="T정시에서 합격예측 시작"
        secondaryHref={tj("/promo/major/medicine")}
        secondaryLabel="의예과 정시 입결 보기"
        Icon={LineChart}
        stats={[
          { icon: Calculator, label: "의대별 환산점수" },
          { icon: Target, label: "예상 최초컷 · 추합컷" },
          { icon: Layers, label: "가·나·다 조합" },
        ]}
      />

      <PromoSection
        eyebrow="HOW"
        EyebrowIcon={Compass}
        title="성적표에서 세 장까지, 네 단계"
        subtitle="아래 과정은 모두 T정시 화면에서 이어집니다."
      >
        <ol className="grid border-l border-t border-hair-strong bg-paper-50 sm:grid-cols-2 lg:grid-cols-4">
          {FLOW.map((f, i) => {
            const Icon = f.icon;
            return (
              <li key={f.title} className="flex gap-4 border-b border-r border-hair-strong px-6 py-6 lg:flex-col lg:gap-0 lg:py-8">
                <div className="flex shrink-0 items-start justify-between lg:w-full">
                  <Icon className="h-6 w-6 text-jade-600" strokeWidth={1.5} />
                  <span className="display tnum hidden text-sm text-brass-600 lg:block">{i + 1}</span>
                </div>
                <div className="lg:mt-6">
                  <h3 className="display text-[1.0625rem] leading-snug text-ink-900">{f.title}</h3>
                  <p className="mt-2 text-[14px] font-light leading-[1.75] text-ink-600">{f.body}</p>
                </div>
              </li>
            );
          })}
        </ol>
        <div className="mt-10">
          <InkButton href={tj("/")} label="T정시 바로 가기" />
        </div>
      </PromoSection>

      <PromoSection
        eyebrow="READ THE NUMBER"
        EyebrowIcon={BarChart3}
        title={`경쟁률 ${top.shown.toFixed(1)} : 1이 실제로는 ${top.real.toFixed(1)} : 1`}
        subtitle="다군 의대는 경쟁률이 높아 보여 포기하기 쉽습니다. 하지만 합격하고 빠져나가는 학생이 많아 충원까지 넣어 계산하면 전혀 다른 숫자가 됩니다. 2026학년도 다군 의대 일반전형입니다."
        tone="muted"
      >
        <RealRateBars />
        <p className="mt-6 max-w-2xl text-[14px] font-light leading-[1.85] text-ink-600">
          실질 경쟁률이 낮다고 합격선이 낮은 것은 아닙니다. 점수가 닿는 의대끼리 견줄 때 쓰는 숫자입니다. T정시는
          의대마다 이 값을 해마다 보여 줍니다.
        </p>
      </PromoSection>

      <PromoSection
        eyebrow="WHAT YOU SEE"
        EyebrowIcon={LineChart}
        title="T정시에서 보는 여섯 가지"
      >
        <FeatureGrid items={FEATURES} columns={3} />
      </PromoSection>

      <PromoSection
        eyebrow="BY FIELD"
        EyebrowIcon={History}
        title="계열별 정시 입결"
        subtitle="대학마다 다른 합격선을 같은 잣대로 바꿔 놓은 T정시 페이지입니다."
        tone="muted"
      >
        <ul className="grid border-l border-t border-hair-strong bg-paper-50 sm:grid-cols-3 lg:grid-cols-5">
          {TJUNGSI_FIELDS.map((f) => (
            <li key={f.path} className="border-b border-r border-hair-strong">
              <OutLink
                href={tj(f.path)}
                className="w-full justify-between px-5 py-5 text-[15px] font-semibold text-ink-900 transition-colors hover:bg-white hover:text-jade-700"
              >
                {f.label} 정시
              </OutLink>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[13.5px] font-light text-ink-600">
          모의지원 순위부터 보고 싶다면{" "}
          <OutLink href="https://www.tskool.kr/tmoji" className="font-semibold text-jade-700">
            무료 앱 T모지
          </OutLink>
        </p>
      </PromoSection>

      <PromoSection eyebrow="HONESTLY" EyebrowIcon={ShieldAlert} title="예측을 읽을 때 알아 둘 것">
        <div className="[&>div]:mx-0 [&>div]:max-w-none">
          <NoteBox
            title="예측은 판단의 출발점입니다"
            tone="warn"
            Icon={ShieldAlert}
            items={[
              "예상컷은 작년 합격선으로 추정한 값입니다. 합격을 보장하지 않습니다.",
              `의대는 합격선이 촘촘합니다. 상위 5% 안 모집단위에서 다음 해 합격선이 작년의 20% 안에 들어온 비율은 ${TOP.within20}%였습니다. 범위로 보세요.`,
              "수시에서 넘어오는 인원이 원서접수 직전에 더해집니다. 인원이 적은 의대일수록 영향이 큽니다.",
              `2027학년도 원서접수는 ${APPLY_LABEL}입니다. 대학마다 마감 시각이 다르니 요강을 확인하세요.`,
            ]}
          />
        </div>
      </PromoSection>

      <PromoSection eyebrow="FAQ" EyebrowIcon={CircleHelp} title="자주 묻는 질문" tone="muted">
        <QnaList items={FAQ} />
      </PromoSection>

      <PromoSection eyebrow="NEXT" EyebrowIcon={Compass} title="숫자를 봤다면, 다음은">
        <LinkCards
          items={[
            {
              href: JUNGSI_CONSULTING_PATH,
              icon: MessagesSquare,
              title: "의대 정시 컨설팅",
              body: "점수가 비슷한 의대 사이에서 어디를 쓸지, 학생부와 면접까지 넣어 세 장을 함께 정합니다.",
            },
            {
              href: JUNGSI_PATH,
              icon: BarChart3,
              title: `의대 ${UIDAE_COUNT}곳 군별 지도`,
              body: "가군·나군·다군에 어떤 의대가 몇 명을 뽑는지, 정시 일정과 함께 봅니다.",
            },
          ]}
        />
      </PromoSection>

      <SourceNote
        lines={[
          "실질 경쟁률 = 지원 인원 ÷ (모집 인원 + 충원 인원). 모집·지원은 2026학년도 정시 원서접수 최종 경쟁률, 충원은 대입정보포털 어디가의 2026학년도 수능위주 전형결과입니다. 일반전형 기준이며, 단국대(천안)는 두 자료의 전형 구분이 달라 뺐습니다.",
          `합격선 비교는 T정시 정확도 공개 페이지의 '상위 5% 안' 구간(${TOP.years}, ${TOP.n}건)입니다. 70%컷의 누적 백분위를 작년과 다음 해로 견준 값이며 합격·불합격 적중률이 아닙니다.`,
          "T정시(tjungsi.kr)와 T모지는 T메디와 같은 T스쿨이 운영합니다. 기능과 가격은 T정시 안내가 우선합니다.",
        ]}
      />

      <FinalCTA
        title="내 점수부터 넣어 보세요"
        body="어느 의대에서 유리한지 알아야 세 장을 짤 수 있습니다."
        Icon={LineChart}
        primaryHref={tj("/")}
        primaryLabel="T정시에서 합격예측 시작"
      />
    </>
  );
}
