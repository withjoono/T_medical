import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  BarChart3,
  BookOpenCheck,
  CalendarDays,
  ClipboardCheck,
  GraduationCap,
  History,
  Image as ImageIcon,
  Clock,
  ListChecks,
  MessagesSquare,
  Repeat,
  Scale,
  Target,
  Users,
  Building2,
  Stethoscope,
} from "lucide-react";
import {
  PromoHero,
  PromoSection,
  NoteBox,
  LinkCards,
  FinalCTA,
  SourceNote,
} from "@/app/_site/components";
import {
  InterviewTable,
  FactList,
  UnivStatRow,
  UnverifiedNotice,
  InterviewDates,
} from "@/app/univ/_univ";
import { UNIV_PAGES, getUnivPage, quotaByType } from "@/lib/univ";
import { CrossFieldLinks } from "../../_crossfield";
import { ClassStory, type ClassKind } from "../../_class-story";
import { WaitCalendar } from "../../_wait-calendar";
import { INTERVIEW_SEASON_OPEN } from "@/lib/season";
import { crossFieldLinks } from "@/lib/field-crosslinks";
import { JsonLdAll } from "@/components/json-ld";
import { article, breadcrumb, course } from "@/lib/jsonld";
import {
  formatKo,
  getUniv as getMmiUniv,
  classPlanFor,
  minutesLabel,
} from "@/lib/mmi-schedule";
import { profile, teachersForField } from "@/lib/teachers";
import { univAssign, univTeacherKeys } from "@/lib/interview-types";
import { gachonGichulFor } from "@/lib/gachon-gichul";
import { GachonGichul } from "../../_gichul";
import { univGichulFor } from "@/lib/univ-gichul";
import { UnivGichulBlock } from "../../_univ-gichul";
import { ClassCurriculum } from "../../_curriculum";
import { HomeworkSteps } from "../../_ai-homework";
import { curriculumFor } from "@/lib/class-curriculum";
import { homeworkSubtitle } from "@/lib/ai-homework";
import {
  interviewShifts,
  SHIFTS_BY_TYPE,
  UNIV_SHIFT_NOTES,
  univHistoryFor,
} from "@/lib/uidae-interview-history";
import { UnivHistoryBlock, UnivShiftBox } from "../../_history";

/** =========================================================================
 *  /interview/uidae/[slug] — 대학별 의대 **면접** 페이지 (2026-10-23 분리)
 *
 *  전형 소개는 /univ/[slug], 면접·면접 수업·예약은 여기. 두 페이지는 서로 링크한다.
 *  옛 주소 /mmi/:slug · /promo/mmi/:slug 는 firebase.json 301 로 이 페이지에 온다.
 *  데이터는 /univ 와 같은 SSOT(lib/univ, lib/mmi-schedule)를 쓴다.
 *  ========================================================================= */

/** 정적 export(output: 'export')라 동적 라우트에는 generateStaticParams 가 필수다. */
export function generateStaticParams() {
  return UNIV_PAGES.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const u = getUnivPage(slug);
  if (!u) return { title: "대학별 의대 면접 | T Medi" };

  const tracks = u.interview?.tracks ?? [];
  const first = tracks.find((t) => t.interview);
  const noInterview = u.hasInterview === false;

  const search = u.interview?.search;
  const sentences = [
    search?.lead ?? "",
    noInterview
      ? `${u.name} 2027학년도 수시는 면접을 실시하지 않습니다. 면접 대신 준비할 것을 정리했습니다.`
      : `${u.name} 2027학년도 수시 면접 안내.`,
    !noInterview && u.interview?.styleLabel ? `${u.interview.styleLabel}.` : "",
    !noInterview && tracks.length > 0 ? `면접 실시 ${tracks.length}개 전형.` : "",
    first?.interview ? `면접 ${formatKo(first.interview)}.` : "",
    noInterview ? "" : "면접 방식·일정과 대학별 대비 포인트, 1:1 면접 수업 일정까지 정리했습니다.",
  ].filter(Boolean);
  const description = u.interview?.resultNotice && search?.lead ? search.lead : sentences.join(" ");

  // 실제 검색어는 "○○대 의대 면접" — 제목 앞머리에 그대로 둔다(2026-10-21 노출 점검).
  const title =
    search?.title ??
    (noInterview
      ? `${u.short} 의대 면접 2027 — 면접 미실시 | T Medi`
      : `${u.short} 의대 면접 2027 — 방식·일정·대비 | T Medi`);
  const url = `/interview/uidae/${u.slug}`;

  return {
    alternates: { canonical: url },
    title,
    description,
    // openGraph 는 layout 과 얕게 병합된다 — 하위에서 쓰면 통째로 바뀌므로 images 등도 다시 적는다.
    openGraph: {
      type: "website",
      siteName: "T메디",
      locale: "ko_KR",
      title,
      description,
      url,
      images: [
        {
          url: `https://tmedi.kr/og/univ/${u.slug}.png`,
          width: 1200,
          height: 630,
          alt: `${u.short} 의예과 2027학년도 면접 요약 — ${
            noInterview ? "면접 미실시" : u.interview?.styleLabel ?? "면접 실시"
          }`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.png?v=2"],
    },
  };
}

export default async function UidaeInterviewUnivPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const u = getUnivPage(slug);
  if (!u) notFound();

  const iv = u.interview;
  const tracks = iv?.tracks ?? [];
  const notice = iv?.resultNotice;
  const announcedTrack = notice && tracks.find((t) => t.id === notice.trackId);
  const groups = quotaByType(u);
  const noInterview = u.hasInterview === false;
  /** 특강 일정·예약 블록은 mmi-schedule SSOT 에 데이터가 있는 대학만 렌더한다. */
  const mmiUniv = u.hasClassPage ? getMmiUniv(u.slug) : undefined;
  const unverified = u.confidence === "low";

  const interviewDays = [
    ...new Set(tracks.map((t) => t.interview).filter((d): d is string => Boolean(d))),
  ].sort();
  /** 같은 대학의 치·한·약·수 면접 페이지 — 색인된 의대 면접 페이지에서 건너가는 길 */
  const cross = crossFieldLinks(u.short, "uidae");

  /** 공개 기출 분석이 있는 대학인가(가천대) */
  const gichul = gachonGichulFor("uidae", u.slug);
  /** 가천대 외 대학의 공개 기출 분석(lib/univ-gichul.ts) */
  const univGichul = univGichulFor("uidae", u.slug);
  /** 수업 조건 — 모든 대학 동일(lib/mmi-schedule.ts DEFAULT_CLASS_PLAN · CLASS_PLAN_OVERRIDES) */
  const plan = classPlanFor(`/interview/uidae/${u.slug}`);

  /** 이 대학 면접을 누가 맡는가 — lib/interview-types.ts 가 판단한다 */
  const teacherKeys = univTeacherKeys(u.slug);

  /** 담당 선생님은 lib/teachers.ts 한 곳이 정한다 — 계열 전담이 등록되면 자동 반영.
   *  제시문 면접을 보는 대학은 제시문 전담이 맡는다(univTeacherKeys 가 판단). */
  const classTeachers = noInterview
    ? []
    : (() => {
        const list = (teacherKeys.length > 0 ? teacherKeys : ["uidae"]).flatMap((k) =>
          teachersForField("uidae", k === "jesimun" ? "jesimun" : undefined),
        );
        return list.filter((t, i) => list.findIndex((x) => x.id === t.id) === i);
      })();
  /** 띠 문구에 이 대학에만 성립하는 조각을 붙인다(39개 띠가 같은 문장이 되지 않게) */
  const classContext = [
    interviewDays.length > 0 ? `면접 ${formatKo(announcedTrack?.interview ?? interviewDays[0])}` : null,
    iv?.styleLabel ?? null,
  ]
    .filter(Boolean)
    .join(" · ");
  /** 수업 섹션(ClassStory)에 넘길 담당 선생님 — 대학별 지정(plan.teacherIds)이 있으면 그것 */
  const storyTeacherIds = plan.teacherIds ?? classTeachers.map((t) => t.id);
  const hasMedicalPro = storyTeacherIds.some((id) => profile(id)?.medicalPro);
  /** 수업 섹션의 '왜 다른가'를 이 대학 면접 형식에 맞춘다 — 생기부 / 상황(MMI) / 제시문 / 교과 개념 */
  const assign = univAssign(u.slug);
  const classKind: ClassKind = !plan.withAi
    ? "concept"
    : assign?.story
      ? assign.story
      : assign?.primary === "mmi"
      ? "mmi"
      : assign?.primary === "jesimun"
        ? "jesimun"
        : "document";

  /** 면접 변천 — 연도별 변천사가 있는 대학(서울대)은 그것을, 나머지는 '흐름 속 이 대학' 상자를 싣는다
   *  (lib/uidae-interview-history.ts). 상자는 이 대학에만 성립하는 문장 또는 유형이 있을 때만 그린다. */
  const history = univHistoryFor(u.slug);
  const shiftNotes = UNIV_SHIFT_NOTES[u.slug] ?? [];
  const allShifts = interviewShifts();
  const shiftIds = [
    ...(!noInterview && assign ? SHIFTS_BY_TYPE[assign.primary] : []),
    // 지역의사 전형이 면접 전형에 있으면 '전형마다 다르다' 줄 — 대학 고유 문장이 이미 그 얘기를 하면 뺀다
    ...(!noInterview &&
    tracks.some((t) => /지역의사/.test(t.name)) &&
    !shiftNotes.some((n) => /지역의사/.test(n))
      ? (["track"] as const)
      : []),
  ];
  const boxShifts = allShifts.filter((s) => shiftIds.includes(s.id));
  const showShiftBox = !history && (shiftNotes.length > 0 || boxShifts.length > 0);

  const stats = [
    u.admission
      ? { label: "수시 모집", value: String(u.admission.quota), unit: "명", sub: `${u.admission.units.length}개 전형` }
      : { label: "수시 모집", value: "—", sub: "전형 데이터 준비 중" },
    groups.length > 0
      ? {
          label: "전형 구성",
          value: String(groups.length),
          unit: "종",
          sub: groups.map((g) => `${g.type} ${g.quota}`).join(" · "),
        }
      : { label: "전형 구성", value: "—", sub: "—" },
    noInterview
      ? { label: "면접", value: "없음", sub: "2027학년도 전 전형 미실시" }
      : { label: "면접 실시", value: String(tracks.length), unit: "개 전형", sub: iv?.styleLabel ?? "확인 필요" },
    interviewDays.length > 0
      ? { label: "면접일", value: formatKo(announcedTrack?.interview ?? interviewDays[0]).replace(/\(.\)$/, ""), sub: announcedTrack?.name ?? (interviewDays.length > 1 ? `외 ${interviewDays.length - 1}일` : "단일 일정") }
      : { label: "면접일", value: "—", sub: noInterview ? "면접 없음" : "미공지" },
  ];

  return (
    <>
      <JsonLdAll
        items={[
          breadcrumb([
            { name: "의약학 면접", path: "/interview" },
            { name: "의대 면접", path: "/interview/uidae" },
            { name: `${u.short} 의예과 면접`, path: `/interview/uidae/${u.slug}` },
          ]),
          article({
            path: `/interview/uidae/${u.slug}`,
            headline: notice ? `${u.short} 의대 면접, ${iv?.headline}` : `${u.short} 의대 면접 2027 — 방식·일정·대비`,
            description: iv?.search?.lead ?? `${u.name} 2027학년도 수시 면접. ${
              noInterview ? "면접 미실시" : iv?.styleLabel ?? "면접 실시"
            }.`,
          }),
          // 가격은 본문 수업 섹션(ClassStory, #class)에 실제로 보이므로 마크업한다
          // (안 보이는 것을 넣지 않는 규칙 — lib/jsonld.ts 머리말).
          ...(noInterview
            ? []
            : [
                course({
                  path: `/interview/uidae/${u.slug}`,
                  name: `${u.short} 의예과 면접 1:1 수업`,
                  description: `${u.name} 의대 면접에 맞춘 줌 1:1 수업. ${
                    classContext || iv?.styleLabel || "면접 실시"
                  }. ${
                    plan.withAi
                      ? `AI 모의면접을 먼저 보고 그 기록으로 선생님이 수업합니다. 1회 ${minutesLabel(plan.minutes)} · ${plan.priceLabel}, ${plan.pack?.sessions ?? 3}회 선결제 ${plan.pack?.priceLabel ?? ""}.`
                      : `한 선생님이 회차를 이어서 맡는 1:1 수업. 1회 ${minutesLabel(plan.minutes)} · ${plan.priceLabel}, ${plan.pack?.sessions ?? 3}회 선결제 ${plan.pack?.priceLabel ?? ""}.`
                  }`,
                  price: plan.price,
                  packPrice: plan.pack?.price,
                  packSessions: plan.pack?.sessions,
                  minutes: plan.minutes,
                  withAi: plan.withAi,
                }),
              ]),
        ]}
      />

      <PromoHero
        badge={`2027 ${u.short} 의예과 면접 · ${u.region}`}
        title={`${u.short} 의대 면접,`}
        highlight={iv?.headline ?? (noInterview ? "올해는 면접이 없습니다" : "방식부터 확인하세요")}
        body={
          iv?.lede ??
          `${u.name}의 2027학년도 수시 면접을 정리했습니다. 면접 방식과 일정, 이 대학을 겨냥한 대비 포인트를 확인하세요.`
        }
        primaryHref={notice?.url ?? (noInterview ? "#contact" : "#class")}
        primaryLabel={notice ? "입학처에서 면접대상자 조회" : noInterview ? `${u.short} 면접 수업 문의` : `${u.short} 면접 수업 안내`}
        secondaryHref={notice ? "#class" : `/univ/${u.slug}`}
        secondaryLabel={notice ? "면접 수업 안내" : "전형 안내 보기"}
        Icon={MessagesSquare}
        stats={[
          { icon: MessagesSquare, label: noInterview ? "면접 미실시" : `면접 ${tracks.length}개 전형` },
          ...(interviewDays.length > 0 ? [{ icon: CalendarDays, label: `면접 ${formatKo(announcedTrack?.interview ?? interviewDays[0])}` }] : []),
          ...(u.hasClassPage ? [{ icon: Users, label: "면접 특강 개설" }] : []),
        ]}
      />

      {notice && announcedTrack && (
        <PromoSection title={`${announcedTrack.name} 1단계 발표 후 확인할 사항`}>
          <div className="mx-auto max-w-3xl space-y-4 leading-relaxed text-ink-700">
            <p><time dateTime={notice.published}>{formatKo(notice.published)}</time> 발표에서 면접대상자로 선정됐다면, {notice.details}</p>
            <ul className="list-disc space-y-2 pl-5 text-jade-700">
              {iv?.sources.map((s) => <li key={s.url}><a className="underline underline-offset-4" href={s.url}>{s.label}</a></li>)}
            </ul>
            {univGichul && <a className="inline-block underline underline-offset-4" href="#gichul">{u.short} 의예과 기출 해설 보기</a>}
          </div>
        </PromoSection>
      )}

      <UnivStatRow
        items={stats}
        caption="2027학년도 수시 모집요강 및 T스쿨 수시 DB 기준. 최종 수치는 각 대학 모집요강에서 확정됩니다."
      />

      <PromoSection
        eyebrow="SUMMARY"
        EyebrowIcon={ImageIcon}
        title={`${u.short} 의예과 면접 한 장 요약`}
        subtitle="저장하거나 공유해서 쓰십시오. 요강에서 확인된 값만 담았습니다."
      >
        <figure className="mx-auto max-w-4xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/og/univ/${u.slug}.png`}
            alt={`${u.short} 의예과 2027학년도 면접 요약 — ${
              noInterview ? "면접 미실시" : u.interview?.styleLabel ?? "면접 실시"
            }, 면접 ${tracks.length}개 전형`}
            width={1200}
            height={630}
            className="w-full border border-hair-strong"
          />
          <figcaption className="mt-4 text-center text-[12px] font-light leading-relaxed text-ink-400">
            {u.name} · 2027학년도 수시 모집요강 기준
          </figcaption>
        </figure>
      </PromoSection>

      {unverified && (
        <PromoSection>
          <UnverifiedNotice univ={u} />
        </PromoSection>
      )}

      {/* ===== 2. 면접 안내 ===== */}
      <div id="interview" className="scroll-mt-24" />
      <PromoSection
        eyebrow="INTERVIEW"
        EyebrowIcon={MessagesSquare}
        title={noInterview ? "면접을 실시하지 않습니다" : "면접 안내"}
        subtitle={
          noInterview
            ? `${u.short} 의예과는 2027학년도 수시 전 전형에서 면접을 실시하지 않습니다. 준비의 무게중심이 달라집니다.`
            : iv
              ? `${iv.styleLabel} — 요강에서 확인된 사실만 옮겼습니다.`
              : "면접 정보를 준비 중입니다."
        }
        tone="muted"
      >
        {iv ? (
          <div className="space-y-12">
            <FactList items={iv.format} />
            {tracks.length > 0 && (
              <>
                <InterviewDates univ={u} />
                <InterviewTable univ={u} />
              </>
            )}
            {iv.notes && iv.notes.length > 0 && (
              <NoteBox
                title="이 대학에서 특히 헷갈리는 지점"
                tone="warn"
                Icon={ListChecks}
                items={iv.notes}
              />
            )}
            {showShiftBox && (
              <UnivShiftBox
                univShort={u.short}
                tag={noInterview ? null : assign?.tag ?? iv.styleLabel ?? null}
                notes={shiftNotes}
                shifts={boxShifts}
              />
            )}
          </div>
        ) : (
          <p className="mx-auto max-w-2xl text-center text-sm font-light leading-[1.9] text-ink-500">
            이 대학의 면접 정보는 아직 정리되지 않았습니다. 상담으로 문의해 주세요.
          </p>
        )}
      </PromoSection>

      {/* ===== 면접 변천사 (2026-11-23) — 연도별 자료가 있는 대학만(현재 서울대). lib/uidae-interview-history.ts ===== */}
      {history && (
        <div id="history" className="scroll-mt-24">
          <PromoSection
            eyebrow="HISTORY"
            EyebrowIcon={History}
            title={history.title}
            subtitle="2013년 MMI 도입부터 2028학년도 예고까지. 어느 해 자료가 지금 형식과 같은지 알아야 기출을 제대로 씁니다 — 해마다 무엇이 바뀌었는지와 근거의 등급을 함께 적었습니다."
          >
            <UnivHistoryBlock h={history} />
          </PromoSection>
        </div>
      )}

      {/* ===== 3. 면접 수업 안내 ===== */}
      <PromoSection
        eyebrow="CLASS"
        EyebrowIcon={Target}
        title={noInterview ? `${u.short} 지원자는 무엇을 준비하나` : `${u.short} 대비 훈련 포인트`}
        subtitle={
          noInterview
            ? "면접이 없는 대학은 준비 시간을 다른 곳에 씁니다. 그 방향을 정리했습니다."
            : "대학마다 묻는 방식이 다릅니다. 이 대학을 겨냥한 훈련만 적었습니다."
        }
      >
        {iv ? (
          <div className="space-y-12">
            <FactList items={iv.drills} />

            {u.hasClassPage && mmiUniv ? (
              <div className="mx-auto max-w-3xl border border-hair-strong bg-paper-50 p-8 text-center">
                <p className="eyebrow text-brass-600">대학별 1:1 특강</p>
                <h3 className="display mt-4 text-[1.375rem] leading-snug text-ink-900">
                  {u.short} 전용 커리큘럼이 열려 있습니다
                </h3>
                <p className="mt-3 text-[14px] font-light leading-[1.85] text-ink-500">
                  1단계 발표일부터 면접 전날까지의 구간에 맞춰 짜인 커리큘럼입니다. 아래에 이 대학의
                  수업 캘린더와 남은 자리를 그대로 공개합니다.
                </p>
              </div>
            ) : noInterview ? (
              <NoteBox
                title="면접이 없는 대학의 준비 순서"
                tone="info"
                Icon={BookOpenCheck}
                items={[
                  "교과 성적과 서류가 최종 점수다 — 제출 시점의 학생부가 곧 결과다.",
                  "수능 최저 충족이 실질 관문이 된다. 모의고사 기준으로 충족 가능성을 먼저 계산한다.",
                  "면접으로 뒤집을 구간이 없으므로 지원 위치를 보수적으로 잡는다.",
                  "면접 준비에 쓸 시간을 최저 과목과 생기부 마무리에 재배치한다.",
                ]}
              />
            ) : null}
          </div>
        ) : null}
      </PromoSection>

      {/* ===== T메디 수업 — 왜 다른가 · 강사 · 절차 · 수업료 · 상담 (2026-11-07) =====
          제목·부제만 대학마다 다르게 서버에서 그리고, 공통 본문은 ClassStory 가 마운트 뒤에 그린다
          (정적 HTML 에 같은 본문이 39개 깔리지 않게 — app/interview/_class-story.tsx 머리말). */}
      {!noInterview && (
        <div id="class" className="scroll-mt-32">
          <PromoSection
            eyebrow="T메디 수업"
            EyebrowIcon={Stethoscope}
            title={`${u.short} 면접, T메디는 이렇게 준비합니다`}
            subtitle={`${classContext ? `${classContext}. ` : ""}${hasMedicalPro ? "의료전문인 선생님" : "담당 선생님"} · 줌 1:1 · 1회 ${plan.priceLabel}`}
            tone="muted"
          >
            <ClassStory
              univShort={u.short}
              kind={classKind}
              fact={assign?.tag ?? iv?.styleLabel ?? null}
              profession="의사"
              format={iv?.styleLabel ?? null}
              plan={plan}
              teacherIds={storyTeacherIds}
            />
          </PromoSection>
        </div>
      )}

      {/* 수업 회차 구성 — 고려대·가천대처럼 교과 기반 면접이라 회차가 정해진 대학만(lib/class-curriculum.ts) */}
      {!noInterview && <ClassCurriculum path={`/interview/uidae/${u.slug}`} />}

      {/* ===== 숙제로 보는 AI 모의면접 — 짐작 · 복기 · 다시 답하기 (2026-11-19, lib/ai-homework.ts).
          서울대 의대는 위 ClassCurriculum(aiLoop)이 자세히 그린다. 가천대(concept)는 수업에 AI 가 없어 뺀다.
          제목·부제만 서버에서, 공통 본문은 HomeworkSteps 가 마운트 뒤에 그린다 ===== */}
      {!noInterview && classKind !== "concept" && !curriculumFor(`/interview/uidae/${u.slug}`)?.aiLoop && (
        <div id="ai-loop" className="scroll-mt-24">
          <PromoSection
            eyebrow="AI HOMEWORK"
            EyebrowIcon={Repeat}
            title={`${u.short} 면접 숙제 — AI 모의면접 한 번이 이렇게 돕니다`}
            subtitle={homeworkSubtitle(classKind)}
          >
            <HomeworkSteps kind={classKind} />
          </PromoSection>
        </div>
      )}

      {/* ===== 공개 기출 분석 — 가천대(lib/gachon-gichul.ts) · 나머지 대학(lib/univ-gichul.ts).
          같은 대학의 여러 계열 페이지가 겹치지 않게 나눠 싣는다 ===== */}
      {gichul && <GachonGichul page={gichul} />}
      {univGichul && <div id="gichul" className="scroll-mt-24"><UnivGichulBlock u={univGichul.u} field={univGichul.field} /></div>}

      {cross.length > 0 && (
        <PromoSection
          eyebrow="SAME UNIVERSITY"
          EyebrowIcon={Building2}
          title={`${u.short}의 다른 계열 면접`}
          subtitle={`${u.short}에 함께 지원한다면 — 치·한·약·수 면접은 방식과 날짜가 의예과와 다릅니다.`}
        >
          <CrossFieldLinks links={cross} mine={interviewDays[0] ?? null} univShort={u.short} />
        </PromoSection>
      )}

      {/* 예약 안내 달력 — 모든 면접 대학에서 한 번만 표시. 내용은 클라이언트에서 오늘 기준으로 그린다 */}
      {!noInterview && INTERVIEW_SEASON_OPEN && (
        <PromoSection eyebrow="BOOKING" EyebrowIcon={CalendarDays} title="면접 수업 예약 현황">
          <WaitCalendar univShort={u.short} interviewDays={interviewDays} />
        </PromoSection>
      )}

      <PromoSection eyebrow="MORE" EyebrowIcon={BarChart3} title="이어서 보기" tone="muted">
        <LinkCards
          items={[
            {
              href: `/univ/${u.slug}`,
              icon: ClipboardCheck,
              title: `${u.short} 의예과 전형 안내`,
              body: "전형별 모집인원·수능최저·선발모형을 유형별로 정리했습니다. 면접이 몇 단계에 들어가는지도 여기서 확인하세요.",
            },
            ...(u.admission
              ? [
                  {
                    href: `/ipkyul/uiye/${u.slug}`,
                    icon: BarChart3,
                    title: `${u.short} 입시결과`,
                    body: "전형별 최종등록자 등급컷(50%·70%)을 공시된 값만 정리했습니다.",
                  },
                ]
              : []),
            {
              href: "/interview/uidae",
              icon: GraduationCap,
              title: "다른 의대 면접 보기",
              body: "전국 의대 면접을 방식·일정별로 모아 두었습니다.",
            },
          ]}
          columns={3}
        />
      </PromoSection>

      <SourceNote
        lines={[
          `면접 데이터는 ${u.short} 2027학년도 수시 모집요강에서 정리했습니다.`,
          ...(iv?.sources ?? []).map((s) => `출처 — ${s.label}: ${s.url}`),
          "면접 일정·방식은 대학 사정에 따라 변경될 수 있습니다. 반드시 해당 대학 최종 모집요강과 입학처 공지를 확인하세요.",
          ...(unverified
            ? ["⚠️ 이 대학은 입학처 요강 원문을 확인하지 못했습니다. 페이지의 수치를 그대로 신뢰하지 마세요."]
            : []),
        ]}
      />

      <FinalCTA
        title={noInterview ? `${u.short} 지원, 면접 대신 무엇을 채울지 정해 드립니다` : `${u.short} 면접, 이 대학 방식으로 연습하세요`}
        body={
          noInterview
            ? "면접이 없는 대학은 교과·서류·수능최저가 전부입니다. 지금 성적과 생기부로 어디에 시간을 쓸지 함께 정리합니다."
            : "1단계 발표일과 면접일에 맞춰 이 대학 면접 방식 그대로 모의면접을 반복합니다. 일정과 남은 자리를 상담에서 바로 확인하세요."
        }
        Icon={MessagesSquare}
        primaryHref="#contact"
        primaryLabel={`${u.short} 면접 상담하기`}
      />

      <div className="border-t border-hair bg-paper px-6 py-10 sm:px-12">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/interview/uidae"
            className="inline-flex items-center gap-2 text-sm font-light text-ink-500 transition-colors hover:text-ink-900"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            의대 면접 전체 보기
          </Link>
        </div>
      </div>
    </>
  );
}
