import type { Metadata } from "next";
import {
  CalendarCheck,
  CircleHelp,
  ClipboardList,
  FileText,
  GraduationCap,
  Layers,
  MapPin,
  Scale,
  Sigma,
  Stethoscope,
  Target,
} from "lucide-react";
import { FinalCTA, LinkCards, NoteBox, PromoHero, PromoSection, SourceNote } from "../../_site/components";
import { JsonLdAll } from "@/components/json-ld";
import { article, breadcrumb, faqPage } from "@/lib/jsonld";
import {
  PENDING_2028,
  SUSI_2028,
  SUSI_2028_AS_OF,
  SUSI_2028_SOURCES,
  TOTALS_2028,
  byGroup,
  byKind,
  byMinimum,
  insideTracks,
  seatsOf,
} from "@/lib/susi-2028";
import { CONSULTING_2028_PATH, CONSULTING_2028_SESSIONS, CONSULTING_2028_SESSION_COUNT } from "@/lib/consulting-2028";
import { DetailsTools } from "./_details-tools";
import { AreaFinder, MinimumLadder, PendingList, SplitBars, UNIV_LIST_ID, UnivDetails, UnivOverview } from "./_infographics";

/** =========================================================================
 *  /susi/2028 — 2028학년도 의대 수시 전형, 대학별 (2027-01-01 사용자: "2028 전형 수시 전형을 대학마다 붙여 달라")
 *
 *  · 숫자는 lib/susi-2028.ts 에서만. 시행계획 원문에서 읽은 값이고, 모르는 값은 비워 둔다.
 *  · 학종 변화의 해설은 /susi/jonghap/2028, 여기는 대학별 전형표다.
 *  · 2027학년도 전형과 섞지 않는다. 합격률 · 합격 보장 문구 금지.
 *  · FAQ 는 본문에 그대로 보이고 FAQPage 스키마로도 나간다.
 *  ========================================================================= */

const PATH = "/susi/2028";
const T = TOTALS_2028;
const fmt = (n: number) => n.toLocaleString("ko-KR");

const regionalDoctor = byGroup.find((g) => g.key === "지역의사")!;
const nonsul = byKind.find((k) => k.key === "논술")!;
const nonsulUnivs = SUSI_2028.map((u) => ({ univ: u.univ, n: seatsOf(insideTracks(u).filter((t) => t.kind === "논술")) })).filter((x) => x.n > 0);
const nonsulNoMin = SUSI_2028.flatMap((u) => insideTracks(u).filter((t) => t.kind === "논술" && t.min === "없음").map((t) => ({ univ: u.univ, name: t.name, seats: t.seats })));
const noMinUnivs = SUSI_2028.map((u) => ({ univ: u.univ, n: seatsOf(insideTracks(u).filter((t) => t.min === "없음")) })).filter((x) => x.n > 0);
const topMin = [...byMinimum.rows].sort((a, b) => b.seats - a.seats)[0];

const TITLE = "2028 의대 수시 전형 — 대학별 모집인원 · 수능최저 · 1단계 배수 (현 고2) | T Medi";
const DESCRIPTION = `현 고2가 치르는 2028학년도 의대 수시 전형을 ${T.univs}개 대학 시행계획 원문에서 옮겼습니다. ${T.tracks}개 전형, 정원 내 ${fmt(T.seats)}명의 모집인원 · 1단계 배수 · 면접 비율 · 수능최저 · 지원 자격과 지역의사 ${regionalDoctor.seats}명의 진료권별 인원까지 대학별로 펼쳐 볼 수 있습니다.`;

export const metadata: Metadata = {
  alternates: { canonical: PATH },
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: "2028 의대 수시 전형, 대학별 (현 고2) | T Medi", description: DESCRIPTION, url: PATH, type: "article" },
};

const FAQ: { q: string; a: string }[] = [
  {
    q: "2028학년도 의대 수시에서 수능최저가 없는 대학은 어디인가요?",
    a: `시행계획 원문을 확인한 ${T.univs}개 대학 가운데 정원 내에서 수능최저 없이 뽑는 인원은 ${T.noMin}명입니다. ${noMinUnivs.map((x) => `${x.univ} ${x.n}명`).join(", ")}입니다. ${T.partialUnivs.join(" · ")}는 시행계획만으로 일부 전형을 확인하지 못했고, 그 밖의 대학은 정원 내 전형에 모두 수능최저가 있습니다.`,
  },
  {
    q: "2028학년도에 논술로 의대를 뽑는 대학은 어디인가요?",
    a: `확인한 대학 중 ${nonsulUnivs.length}곳, ${nonsul.seats}명입니다. ${nonsulUnivs.map((x) => `${x.univ} ${x.n}명`).join(", ")}입니다. ${nonsulNoMin.map((x) => `${x.univ} ${x.name} ${x.seats}명`).join(", ")}만 수능최저가 없고 나머지는 모두 수능최저를 봅니다.`,
  },
  {
    q: "지역의사 전형은 어디에서 몇 명을 뽑나요?",
    a: `확인한 대학 중 ${regionalDoctor.univs}곳에서 ${regionalDoctor.seats}명입니다. 진료권마다 인원이 정해져 있고, 그 진료권에 있는 고등학교를 입학부터 졸업까지 다니고 그동안 그 지역에 살아야 합니다. 중학교는 대개 같은 도 · 권역 안에서 나오면 되지만 경기 · 인천은 고등학교와 같은 진료권이어야 합니다. 합격하면 의사 면허를 받은 뒤 정해진 지역에서 10년 동안 일해야 합니다.`,
  },
  {
    q: "현 고2가 지역인재로 지원하려면 중학교도 지방에서 나와야 하나요?",
    a: "네. 2022학년도 이후 중학교에 입학한 학생이 지방 의대 지역인재 전형에 지원하려면, 수도권이 아닌 곳의 중학교와 그 권역의 고등학교를 모두 입학부터 졸업까지 다니고 재학 중 그 지역에 살아야 합니다. 현 고2는 2022년에 중학교에 들어갔으므로 이 조건이 적용됩니다.",
  },
  {
    q: "이 표의 인원이 그대로 확정인가요?",
    a: "아닙니다. 2026년 4월에 대학이 발표한 시행계획의 숫자입니다. 지역의사 배정이나 정원 조정에 따라 바뀔 수 있고, 2027년 상반기에 나오는 수시 모집요강이 최종입니다.",
  },
];

const CAUTION = [
  "‘확인 전’은 그 전형이 없다는 뜻이 아니라, 시행계획 본문에서 의예과 인원을 찾지 못했다는 뜻입니다.",
  "전형 이름이 2027학년도와 같아도 반영 비율과 최저가 바뀐 곳이 많습니다. 작년 표를 이어서 쓰지 마십시오.",
  "1단계 배수와 면접 비율은 반영 비율(명목)입니다. 기본 점수를 둔 대학은 실제로 벌어지는 차이가 다를 수 있습니다.",
  "정원 외 농어촌 · 저소득 전형은 표에 넣었지만 합계에서는 뺐습니다. 재외국민 · 외국인 전형은 싣지 않았습니다.",
];

const RELATED = [
  {
    href: CONSULTING_2028_PATH,
    icon: CalendarCheck,
    title: "2028 수시 컨설팅",
    body: `내신과 모의고사를 이 표에 대고 여섯 장의 후보를 좁힙니다. 상담 ${CONSULTING_2028_SESSION_COUNT}회 — ${CONSULTING_2028_SESSIONS.susi.join(", ")}.`,
  },
  {
    href: "/susi/jonghap/2028",
    icon: FileText,
    title: "2028 의대 학종 변화",
    body: "서울대 지역균형 최저 폐지, 고려대 계열적합 면접 폐지, 내신 5등급제를 그림으로 풀었습니다.",
  },
  {
    href: "/uidae-class/2028",
    icon: Stethoscope,
    title: "2028 의대반 (현 고2)",
    body: "이 전형을 처음 치르는 학년의 반입니다.",
  },
  {
    href: "/univ",
    icon: GraduationCap,
    title: "대학별 의대 안내",
    body: "대학 페이지마다 2027 전형과 2028 전형을 학년도를 나눠 실었습니다.",
  },
];

export default function Susi2028Page() {
  return (
    <>
      <JsonLdAll
        items={[
          breadcrumb([
            { name: "수시", path: "/susi" },
            { name: "2028 의대 수시 전형", path: PATH },
          ]),
          article({ path: PATH, headline: "2028학년도 의대 수시 전형, 대학별 정리", description: DESCRIPTION, modified: SUSI_2028_AS_OF }),
          faqPage(FAQ),
        ]}
      />

      <PromoHero
        badge="2028학년도 · 현 고2가 치르는 수시"
        title="2028 의대 수시,"
        highlight={`${T.univs}개 대학 ${T.tracks}개 전형`}
        body={`대학 시행계획 원문을 한 쪽씩 읽어 모집인원, 1단계 배수, 면접 비율, 수능최저, 지원 자격을 옮겼습니다. 값마다 원문 쪽수를 달았고, 원문에서 찾지 못한 칸은 비워 두었습니다.`}
        primaryHref="#univs"
        primaryLabel="대학별 전형 보기"
        secondaryHref="#area"
        secondaryLabel="내 고교 지역으로 찾기"
        Icon={ClipboardList}
        stats={[
          { icon: Sigma, label: `정원 내 ${fmt(T.seats)}명` },
          { icon: Target, label: `최저 없음 ${T.noMin}명` },
          { icon: MapPin, label: `지역의사 ${regionalDoctor.seats}명` },
          { icon: FileText, label: `논술 ${nonsul.seats}명` },
        ]}
      />

      <PromoSection
        eyebrow="인원"
        EyebrowIcon={Sigma}
        title={`${fmt(T.seats)}명을 나누면`}
        subtitle={`지역인재와 지역의사를 더하면 ${fmt(byGroup.filter((g) => g.key === "지역인재" || g.key === "지역의사").reduce((s, g) => s + g.seats, 0))}명입니다. 고등학교가 어디에 있는지가 먼저 정해져야 낼 수 있는 자리입니다.`}
        tone="muted"
      >
        <SplitBars />
      </PromoSection>

      <PromoSection
        eyebrow="수능최저"
        EyebrowIcon={Scale}
        title={`가장 많이 걸린 기준은 ${topMin.areas}개 영역 합 ${topMin.sum}`}
        subtitle={`${topMin.seats}명이 이 기준입니다. 모의고사에서 어느 줄까지 꾸준히 맞추는지 보면 낼 수 있는 대학이 나뉩니다.`}
      >
        <MinimumLadder />
      </PromoSection>

      <div id="area" className="scroll-mt-28">
        <PromoSection
          eyebrow="지역의사"
          EyebrowIcon={MapPin}
          title="내 고등학교 지역에서 낼 수 있는 곳"
          subtitle="지역의사 전형은 진료권마다 정원이 따로 있습니다. 진료권은 그 시 · 군의 고등학교 졸업자만, 광역권은 도 전체나 이웃 시 · 도까지 받습니다."
          tone="muted"
        >
          <AreaFinder />
        </PromoSection>
      </div>

      <PromoSection
        eyebrow="대학 한눈에"
        EyebrowIcon={Layers}
        title="대학마다 몇 명을, 무엇으로"
        subtitle="막대 길이가 정원 내 수시 인원입니다."
      >
        <UnivOverview />
      </PromoSection>

      <div id="univs" className="scroll-mt-28">
        <PromoSection
          eyebrow="2028학년도 전형표"
          EyebrowIcon={ClipboardList}
          title="대학별 전형"
          subtitle="인원이 많은 전형부터 놓았고, 정원 외 전형은 맨 아래에 있습니다."
          tone="muted"
        >
          <div className="mx-auto mb-6 flex max-w-6xl items-center justify-between gap-4">
            <p className="text-[13px] font-light text-ink-500">대학 이름을 누르면 전형이 펼쳐집니다.</p>
            <DetailsTools rootId={UNIV_LIST_ID} />
          </div>
          <UnivDetails />
          <PendingList />
        </PromoSection>
      </div>

      <PromoSection eyebrow="질문" EyebrowIcon={CircleHelp} title="자주 묻는 질문">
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
      </PromoSection>

      <PromoSection eyebrow="이어서" EyebrowIcon={Layers} title="함께 볼 페이지" tone="muted">
        <LinkCards items={RELATED} columns={2} />
        <div className="mt-12">
          <NoteBox title="표를 읽을 때" items={CAUTION} Icon={Scale} />
        </div>
      </PromoSection>

      <SourceNote lines={SUSI_2028_SOURCES} />

      <FinalCTA
        title="지금 성적이면 이 표에서 어디까지 남을까요?"
        body="고등학교 이름, 내신, 최근 모의고사 등급을 알려 주세요. 자격이 되는 전형과 최저를 맞출 수 있는 전형을 먼저 가려 드립니다."
        Icon={Stethoscope}
        primaryHref="#contact"
        primaryLabel="상담 신청하기"
      />
    </>
  );
}
