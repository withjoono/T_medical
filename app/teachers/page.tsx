import type { Metadata } from "next";
import { BotMessageSquare, MessagesSquare, MonitorPlay, Quote, Scale, Users } from "lucide-react";
import { FinalCTA, LinkCards, PromoHero, PromoSection } from "../_site/components";
import { TeacherCards } from "../univ/_booking";
import { Coverage, type CoverageRow } from "./_coverage";
import { JsonLdAll } from "@/components/json-ld";
import { breadcrumb, person } from "@/lib/jsonld";
import { UNIV_TEACHER_GROUPS } from "@/lib/mmi-schedule";
import { SESSION_HOURS_LABEL, univsOfType, univTeacherKeys } from "@/lib/interview-types";
import { DEFAULT_TEACHER, FIELD_TEACHERS, JESIMUN_TEACHER } from "@/lib/teachers";
import { UNIV_PAGES } from "@/lib/univ";
import { CLASS_REVIEWS } from "@/lib/reviews";

/** =========================================================================
 *  강사진 — 약력의 정본 (/teachers, 2026-12-28)
 *
 *  제미나이가 T메디를 설명하며 '강사진 이력 등 공개 정보가 제한적'이라고 짚었다.
 *  약력이 /interview 중간과 수업 팝업에만 있어 검색엔진이 따로 읽을 페이지가 없었다.
 *
 *  ⚠️ 이름·학력·약력은 lib/teachers.ts 에서만 온다. 본인이 준 문장을 다듬거나 보태지 않는다.
 *  ⚠️ '현직 의사'·'의사'라고 쓰지 않는다. 표기는 '의료전문인'(lib/teachers.ts medicalPro 주석).
 *  ⚠️ 대학 수는 데이터에서 센다. 숫자를 문장에 직접 적지 말 것.
 *  ========================================================================= */

const DESCRIPTION =
  "T메디 의약학 면접 수업을 맡는 선생님의 학력과 약력, 맡는 면접 형식을 공개합니다. 의대 면접은 의료전문인 류지연·이세인 선생님, 제시문 면접은 박은우 선생님이 1:1 줌으로 수업합니다. tmedi.kr";

export const metadata: Metadata = {
  alternates: { canonical: "/teachers" },
  title: "의약학 면접 강사진 | T Medi — 류지연·이세인·박은우 선생님 약력",
  description: DESCRIPTION,
};

const TEACHERS = [...UNIV_TEACHER_GROUPS.uidae, ...UNIV_TEACHER_GROUPS.jesimun];

export default function Page() {
  const mmi = univsOfType("mmi").length;
  const inseong = univsOfType("injeokseong").length;
  const jesimun = UNIV_PAGES.filter((u) => univTeacherKeys(u.slug).includes("jesimun")).map((u) => u.short);

  const rows: CoverageRow[] = [
    {
      what: "의대 인·적성 · 서류 기반 면접",
      detail: `생활기록부를 놓고 묻는 면접 · 의대 ${inseong}곳`,
      ids: FIELD_TEACHERS.uidae,
    },
    {
      what: "의대 MMI",
      detail: `면접실을 옮겨 다니는 다중미니면접 · 의대 ${mmi}곳`,
      ids: FIELD_TEACHERS.uidae,
    },
    {
      what: "의대 제시문 면접",
      detail: jesimun.join(" · "),
      ids: [JESIMUN_TEACHER, ...FIELD_TEACHERS.uidae],
      note: "제시문은 박은우 선생님이, 인성·상황 문항은 류지연·이세인 선생님이 맡습니다.",
    },
    {
      what: "치대 · 한의대 · 약대 · 수의대 면접",
      detail: "인성·서류 기반·MMI 면접",
      ids: [DEFAULT_TEACHER],
      note: "제시문 면접을 보는 대학은 박은우 선생님이 맡습니다.",
    },
  ];

  return (
    <>
      <JsonLdAll
        items={[
          breadcrumb([
            { name: "의약학 면접", path: "/interview" },
            { name: "강사진", path: "/teachers" },
          ]),
          ...TEACHERS.map((t) => person(t)),
        ]}
      />
      <PromoHero
        badge="의약학 면접 수업 강사진"
        title="누가 가르치는지"
        highlight="먼저 확인하세요"
        body="의대 면접은 의료전문인 류지연·이세인 선생님이, 제시문 면접은 박은우 선생님이 맡습니다. 학력과 약력, 맡는 면접 형식을 모두 공개합니다."
        primaryHref="#contact"
        primaryLabel="면접 수업 문의하기"
        secondaryHref="/interview"
        secondaryLabel="수업 방식 · 비용 보기"
        Icon={Users}
        stats={[
          { icon: Users, label: "강사 1명 : 학생 1명" },
          { icon: MonitorPlay, label: `줌 온라인 · 1회 ${SESSION_HOURS_LABEL}` },
          { icon: BotMessageSquare, label: "AI 모의면접 기록으로 수업" },
        ]}
      />

      <PromoSection
        eyebrow="WHO TEACHES"
        EyebrowIcon={Scale}
        title="지원하는 면접에 따라 담당이 다릅니다"
        subtitle="대학 수는 2027학년도 수시 모집요강 기준입니다."
      >
        <Coverage rows={rows} />
      </PromoSection>

      <PromoSection eyebrow="PROFILE" EyebrowIcon={Users} title="학력과 약력" tone="muted">
        <TeacherCards teachers={TEACHERS} detailed />
      </PromoSection>

      {CLASS_REVIEWS.length > 0 && (
        <PromoSection
          eyebrow="REVIEWS"
          EyebrowIcon={Quote}
          title="수업을 받은 학생과 학부모의 글"
          subtitle="게시에 동의한 분의 글만, 쓰신 그대로 싣습니다."
        >
          <ul className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2">
            {CLASS_REVIEWS.map((r) => (
              <li key={r.id} className="border border-hair-strong bg-paper-50 p-7">
                <blockquote className="text-[15px] leading-[1.85] text-ink-800">{r.body}</blockquote>
                <p className="mt-5 border-t border-hair pt-4 text-[13px] leading-[1.75] text-ink-500">
                  {r.writer} · {r.course} · {r.writtenOn.replace("-", "년 ")}월
                  {r.reward ? ` · ${r.reward}을(를) 받고 쓴 글입니다` : ""}
                </p>
              </li>
            ))}
          </ul>
        </PromoSection>
      )}

      <PromoSection eyebrow="MORE" EyebrowIcon={MessagesSquare} title="함께 보기">
        <LinkCards
          columns={3}
          items={[
            {
              href: "/interview",
              icon: MonitorPlay,
              title: "면접 수업 안내",
              body: "예약부터 과제까지의 순서, 비용과 환불 기준을 한 페이지에.",
            },
            {
              href: "/interview/mmi",
              icon: Users,
              title: "MMI 면접 대비",
              body: "MMI를 보는 의대와 대학별 방식, 이 면접에서 훈련할 것.",
            },
            {
              href: "/interview/ai",
              icon: BotMessageSquare,
              title: "AI 모의면접",
              body: "수업 전에 먼저 보는 모의면접. 실전 모의 1회는 무료입니다.",
            },
          ]}
        />
      </PromoSection>

      <FinalCTA
        title="지원 대학을 알려 주시면 담당 선생님부터 안내합니다"
        body={`대학과 전형, 면접일을 들려주세요. 1회 ${SESSION_HOURS_LABEL}, 줌 1:1 수업입니다.`}
        Icon={Users}
        primaryHref="#contact"
        primaryLabel="면접 수업 문의하기"
      />
    </>
  );
}
