import Link from "next/link";
import { ArrowRight, ArrowUpRight, BarChart3, CalendarCheck, ClipboardList, Pencil, Repeat2 } from "lucide-react";
import { CONTACT_ANCHOR } from "./chrome";
import { KakaoLink } from "./kakao-button";
import { InkButton } from "./components";
import { HideAfter, ShowAfter } from "./hide-after";
import { WeeksLeft } from "./days-left";
import { JungsiBand } from "./jungsi-band";
import { SiteRecommendation } from "./ai-recommend";
import { ClassBoard, GradeClasses, SlotPlan, SusiSessions, TrackSample } from "./home-class";
import { consultAttrs } from "@/lib/contact";
import { SCHOOL_START, WINTER_CLASS_UNTIL } from "@/lib/season";
import { CONSULTING_2028_PATH, CONSULTING_2028_PRICE, CONSULTING_2028_SESSION_COUNT } from "@/lib/consulting-2028";
import { UIDAE_CONSULTING, UIDAE_CONSULTING_PATH, UIDAE_CONSULTING_PERIOD, UIDAE_CONSULTING_PRICE } from "@/lib/consulting";
import { AI_TIERS, TUITION } from "@/lib/mmi-schedule";
import { SESSION_HOURS_LABEL, univsOfType } from "@/lib/interview-types";
import { firstPlaceHolds, SITE_RECOMMENDATION } from "@/lib/ai-recommend";
import { LIBRARY_PATH, LIBRARY_TOTALS } from "@/lib/library";

/** =========================================================================
 *  메인 — 수업만 이야기한다 (2027-01-01 사용자와 정한 구성, 처음부터 새로 만듦)
 *
 *  · 맨 위는 겨울방학 의치한약수반 모집. 개학하면 의대 수시 컨설팅이 첫 화면이 된다(lib/season.ts)
 *  · 그다음 의대 수시 컨설팅. **정시 컨설팅은 메인에 올리지 않는다** — 2027 정시 밴드만 원서접수까지 둔다
 *  · 생기부 컨설팅과 면접 수업
 *  · 전형·입결 같은 정보는 여기 늘어놓지 않고 입시 자료실(/jaryosil) 한 줄로 보낸다
 *  ⚠️ 통념적인 구호("꿈", "가능성", "함께 그려 가는")를 쓰지 않는다. 실제로 하는 일과 숫자를 적는다.
 *  ========================================================================= */

/** 퀵 메뉴 (2027-01-01 사용자: 수시 전략 → 수시 컨설팅, 해외 의대 대신 생기부 컨설팅) */
const QUICK = [
  { href: CONSULTING_2028_PATH, title: "의약학 수시 컨설팅", sub: `상담 ${CONSULTING_2028_SESSION_COUNT}회 · ${CONSULTING_2028_PRICE}` },
  { href: UIDAE_CONSULTING_PATH, title: "생기부 컨설팅", sub: `${UIDAE_CONSULTING_PERIOD} · ${UIDAE_CONSULTING_PRICE}` },
  { href: "/interview", title: "면접 · MMI", sub: "대학별 1:1 수업" },
  { href: "/jungsi", title: "의약학 정시", sub: "군별 지도 · 합격예측" },
];

const WEEK = [
  { icon: Pencil, title: "계획", body: "선생님이 과목별 주간 계획을 짜 줍니다" },
  { icon: ClipboardList, title: "실행", body: "학생이 플래너 앱에 기록합니다" },
  { icon: CalendarCheck, title: `${UIDAE_CONSULTING.plannerCheck} 검사`, body: "밀린 까닭을 같이 찾습니다" },
  { icon: BarChart3, title: "성적", body: "내신과 모의고사 흐름을 봅니다" },
  { icon: Repeat2, title: "조정", body: "다음 주 계획에 바로 반영합니다" },
];

function Head({ title, body, id }: { title: string; body?: string; id?: string }) {
  return (
    <div className="max-w-3xl">
      <h2 id={id} className="display text-[1.625rem] leading-[1.4] text-ink-900 sm:text-[2.125rem]">{title}</h2>
      {body && <p className="mt-4 text-[15.5px] leading-[1.85] text-ink-700">{body}</p>}
    </div>
  );
}

function Block({ children, tone }: { children: React.ReactNode; tone?: "white" }) {
  return (
    <section className={`border-t border-hair-strong px-6 py-16 sm:px-12 sm:py-24 ${tone === "white" ? "bg-paper-50" : ""}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

function ContactButtons({ label }: { label: string }) {
  return (
    <div className="mt-9 flex flex-wrap gap-3">
      <InkButton href={CONTACT_ANCHOR} label={label} />
      <KakaoLink />
    </div>
  );
}

/** 첫 화면 — 겨울방학 */
function WinterHero() {
  return (
    <section className="px-6 pb-16 pt-12 sm:px-12 sm:pb-20 sm:pt-16" aria-labelledby="winter-title">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
        <div>
          <p className="inline-flex items-center bg-ink px-3.5 py-2 text-[13.5px] font-semibold text-white">
            모집 중 <span className="ml-2.5 text-brass-300">현 고1 · 현 고2</span>
          </p>
          <h1 id="winter-title" className="display mt-7 text-[2.125rem] leading-[1.35] text-ink-900 sm:text-[3rem] sm:leading-[1.28]">
            겨울방학
            <br />
            의치한약수반
          </h1>
          <p className="mt-6 max-w-xl text-[16.5px] leading-[1.85] text-ink-800">
            의대·치대·한의대·약대·수의대를 목표로 하는 학생끼리 반을 만들어, 방학 내내 <b>매일 끝낸 학습량을 비교합니다.</b>{" "}
            학원과 인강은 다니던 대로 두고, 계획과 생기부 방향은 선생님이 잡습니다.
          </p>
          <dl className="mt-9 grid max-w-xl grid-cols-3 border-y border-hair-strong">
            {[
              { k: "개학까지", v: <><WeeksLeft to={SCHOOL_START} builtAt={Date.now()} />주</> },
              { k: "현 고2 남은 학기", v: "1개" },
              { k: "현 고1 남은 학기", v: "3개" },
            ].map((x, i) => (
              <div key={x.k} className={`py-5 ${i > 0 ? "border-l border-hair-strong pl-4 sm:pl-6" : ""}`}>
                <dt className="text-[12.5px] text-ink-600 sm:text-[13.5px]">{x.k}</dt>
                <dd className="display tnum mt-1.5 text-[1.75rem] leading-none text-jade-700 sm:text-[2.125rem]">{x.v}</dd>
              </div>
            ))}
          </dl>
          <ContactButtons label="반 상담 신청" />
        </div>
        <ClassBoard />
      </div>
    </section>
  );
}

/** 첫 화면 — 개학 뒤에는 수시 컨설팅이 앞에 선다 */
function SusiHero() {
  return (
    <section className="px-6 pb-16 pt-12 sm:px-12 sm:pb-20 sm:pt-16">
      <div className="mx-auto max-w-6xl">
        <h1 className="display text-[2.125rem] leading-[1.35] text-ink-900 sm:text-[3rem] sm:leading-[1.28]">
          의대 수시 컨설팅,
          <br />
          성적이 나올 때마다 한 번씩
        </h1>
        <ContactButtons label="수시 상담 신청" />
      </div>
    </section>
  );
}

export default function Home() {
  const mmi = univsOfType("mmi").length;
  const inseong = univsOfType("injeokseong").length;
  const jesimun = univsOfType("jesimun").length;
  const pack = AI_TIERS.find((t) => t.key === "p3");

  return (
    <>
      <HideAfter until={WINTER_CLASS_UNTIL}>
        <WinterHero />
      </HideAfter>
      <ShowAfter from={WINTER_CLASS_UNTIL}>
        <SusiHero />
      </ShowAfter>

      <nav aria-label="빠른 메뉴" className="border-y border-hair-strong bg-paper-50 px-6 sm:px-12">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 lg:grid-cols-4">
          {QUICK.map((q, i) => (
            <li key={q.href} className={`${i % 2 === 1 ? "border-l border-hair" : ""} ${i > 1 ? "border-t border-hair lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
              <Link href={q.href} className="group flex h-full items-center justify-between gap-3 px-3 py-6 sm:px-6">
                <span>
                  <span className="block text-[15px] font-semibold text-ink-900 sm:text-[16.5px]">{q.title}</span>
                  <span className="mt-1 block text-[13px] text-ink-600">{q.sub}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-400 transition-colors group-hover:text-jade-600" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <HideAfter until={WINTER_CLASS_UNTIL}>
        <Block>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
            <div>
              <Head
                title="첫 주에 방학 전체를 셉니다"
                body="방학 계획은 보통 2주 차에 무너집니다. 쓸 수 있는 시간을 세지 않고 교재부터 쌓기 때문입니다. 그래서 오전·오후·저녁 칸부터 세고, 그 안에 들어가는 만큼만 담습니다."
              />
              <ul className="mt-7 border-t border-hair-strong text-[15px] leading-[1.7] text-ink-800">
                {[
                  "여행, 설 연휴, 학원 특강이 있는 날은 칸을 빼고 셉니다",
                  "덜 한 날이 있으면 남은 분량을 남은 칸으로 다시 나눕니다",
                  "일주일에 하루는 비워 두고 밀린 것만 따라잡습니다",
                ].map((t) => (
                  <li key={t} className="border-b border-hair-strong py-3.5">{t}</li>
                ))}
              </ul>
              <Link href="/winter-planner" className="mt-6 inline-flex min-h-11 items-center gap-1.5 text-[14.5px] font-semibold text-jade-700 hover:underline">
                겨울방학 플래너 보기
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
            <div className="lg:pt-2">
              <SlotPlan />
            </div>
          </div>
        </Block>

        <Block tone="white">
          <Head title="학년마다 이번 겨울에 정할 것이 다릅니다" />
          <div className="mt-10">
            <GradeClasses />
          </div>
          <p className="mt-6 text-[14px] leading-[1.8] text-ink-600">
            반 편성과 개강일, 정원, 수강료는 상담에서 안내합니다.
          </p>
        </Block>
      </HideAfter>

      <Block>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Head
            title="의대 수시 컨설팅, 성적이 나올 때마다 한 번씩"
            body={`원서철에 처음 만나면 바꿀 수 있는 것이 많지 않습니다. 상담 ${CONSULTING_2028_SESSION_COUNT}회를 지금, 중간고사 뒤, 1학기 성적이 나온 뒤로 나눕니다.`}
          />
          <p className="shrink-0 text-ink-700">
            <span className="display tnum text-[2.25rem] text-jade-700">{CONSULTING_2028_PRICE}</span>
            <span className="ml-2 text-[14px]">원서 접수 기간 긴급 상담 포함</span>
          </p>
        </div>
        <div className="mt-10">
          <SusiSessions />
        </div>
        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:items-center lg:gap-16">
          <div>
            <h3 className="display text-[1.25rem] leading-snug text-ink-900">첫 상담에서 이런 표를 같이 봅니다</h3>
            <p className="mt-3 text-[15px] leading-[1.85] text-ink-700">
              현 고2가 치르는 2028학년도 기준입니다. 최저가 없는 전형과 있는 전형 가운데 어디에 무게를 둘지부터 정합니다.
            </p>
            <div className="mt-7">
              <InkButton href={CONSULTING_2028_PATH} label="수시 컨설팅 자세히" />
            </div>
            <Link href="/susi/2028" className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-jade-700">
              대학별 2028 전형 전체 보기 <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <TrackSample />
        </div>
      </Block>

      {/* 2027 정시 — 원서접수가 끝나는 1/8 0시에 저절로 사라진다 */}
      <JungsiBand />

      <Block tone="white">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Head
            title="생기부 컨설팅은 매주 돌아갑니다"
            body="활동은 학생이 하고 기록은 학교 선생님이 씁니다. 저희는 무엇을 언제 할지 정하고, 그 계획이 실제로 지켜지는지 매주 봅니다."
          />
          <p className="shrink-0 text-ink-700">
            <span className="display tnum text-[2.25rem] text-jade-700">{UIDAE_CONSULTING_PRICE}</span>
            <span className="ml-2 text-[14px]">
              {UIDAE_CONSULTING_PERIOD} · 컨설팅 {UIDAE_CONSULTING.sessions}회
            </span>
          </p>
        </div>
        <ol className="mt-10 grid border-l border-t border-hair-strong bg-white sm:grid-cols-5">
          {WEEK.map((w, i) => {
            const Icon = w.icon;
            return (
              <li key={w.title} className="relative flex items-center gap-4 border-b border-r border-hair-strong px-5 py-5 sm:block sm:py-7">
                <Icon className="h-6 w-6 shrink-0 text-jade-600" strokeWidth={1.5} aria-hidden="true" />
                <div className="sm:mt-5">
                  <p className="text-[15.5px] font-semibold text-ink-900">{w.title}</p>
                  <p className="mt-1 text-[13.5px] leading-[1.65] text-ink-600">{w.body}</p>
                </div>
                {i < WEEK.length - 1 && <ArrowRight className="absolute right-4 top-7 hidden h-4 w-4 text-ink-300 sm:block" strokeWidth={1.75} aria-hidden="true" />}
              </li>
            );
          })}
        </ol>
        <div className="mt-8">
          <InkButton href={UIDAE_CONSULTING_PATH} label="생기부 컨설팅 자세히" />
        </div>
      </Block>

      <Block>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div>
            <Head
              title="면접은 AI로 먼저 보고, 그 기록으로 수업합니다"
              body={`수업 시간에 모의면접을 돌리면 절반이 지나갑니다. AI 모의면접을 미리 보고 오면 선생님은 답이 막힌 곳만 짚습니다. 1:1 줌, 한 번에 ${SESSION_HOURS_LABEL}입니다.`}
            />
            <dl className="mt-8 border-t border-hair-strong text-[15px]">
              {[
                ["AI 모의면접 첫 1회", "무료"],
                ["AI 모의면접 3회", pack?.priceLabel ?? ""],
                ["선생님 1:1 수업 1회", TUITION.perSessionLabel],
                [`선생님 1:1 수업 ${TUITION.pack.sessions}회`, TUITION.pack.priceLabel],
              ].map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between border-b border-hair-strong py-3.5">
                  <dt className="text-ink-700">{k}</dt>
                  <dd className="tnum font-semibold text-ink-900">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <p className="text-[15px] font-semibold text-ink-900">의대 면접은 세 가지이고, 연습 방법이 다릅니다</p>
            <ul className="mt-5 grid gap-4">
              {[
                { n: inseong, t: "인·적성 · 서류 면접", b: "생기부에 적은 활동을 되묻습니다. 기록을 말로 다시 설명하는 연습을 합니다.", h: "/interview/injeokseong" },
                { n: mmi, t: "MMI", b: "방을 옮겨 다니며 상황마다 답합니다. 처음 보는 상황에서 판단의 근거를 대는 연습을 합니다.", h: "/interview/mmi" },
                { n: jesimun, t: "제시문 면접", b: "자료를 읽고 해석합니다. 제한 시간 안에 요지를 잡는 연습을 합니다.", h: "/interview/jesimun" },
              ].map((x) => (
                <li key={x.t}>
                  <Link href={x.h} className="group grid grid-cols-[5rem_1fr_auto] items-center gap-4 border border-hair-strong bg-white px-5 py-5 transition-colors hover:border-jade-600 sm:grid-cols-[6.5rem_1fr_auto] sm:px-7">
                    <span className="display tnum text-[1.75rem] leading-none text-jade-700">
                      {x.n}
                      <span className="ml-0.5 text-[1rem]">곳</span>
                    </span>
                    <span>
                      <span className="block text-[16px] font-semibold text-ink-900">{x.t}</span>
                      <span className="mt-1 block text-[14px] leading-[1.7] text-ink-600">{x.b}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-ink-400 group-hover:text-jade-600" strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[13px] text-ink-600">2027학년도 의대 수시 기준, 면접 방식이 섞인 대학은 대표 방식으로 셌습니다.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <InkButton href="/interview/ai" label="AI 모의면접 무료로 해 보기" />
              <Link href="/teachers" className="inline-flex min-h-[3.25rem] items-center px-2 text-[15px] font-semibold text-jade-700 hover:underline">
                면접 선생님 약력
              </Link>
            </div>
          </div>
        </div>
      </Block>

      {/* 정보는 자료실로 — 메인에 늘어놓지 않는다 */}
      <Block tone="white">
        <div className={`grid gap-12 lg:gap-16 ${firstPlaceHolds(SITE_RECOMMENDATION) ? "lg:grid-cols-[1fr_1fr]" : ""}`}>
          <div>
            <Head
              title="입시 자료실"
              body="수업에서 쓰는 자료를 공개합니다. 대학별 전형과 입시결과, 면접 기출까지 로그인 없이 볼 수 있습니다."
            />
            <dl className="mt-8 grid grid-cols-2 border-l border-t border-hair-strong bg-white">
              {LIBRARY_TOTALS.map((t) => (
                <div key={t.label} className="border-b border-r border-hair-strong px-5 py-6 sm:px-7">
                  <dd className="display tnum text-[1.875rem] leading-none text-ink-900">
                    {t.value.toLocaleString("ko-KR")}
                    <span className="ml-1 text-[1rem]">{t.unit}</span>
                  </dd>
                  <dt className="mt-2.5 text-[13.5px] text-ink-600">{t.label}</dt>
                </div>
              ))}
            </dl>
            <div className="mt-8">
              <InkButton href={LIBRARY_PATH} label="자료실 열기" />
            </div>
          </div>
          {firstPlaceHolds(SITE_RECOMMENDATION) && <SiteRecommendation />}
        </div>
      </Block>

      <section className="border-t border-hair-strong bg-ink px-6 py-16 sm:px-12 sm:py-20">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="display text-[1.5rem] leading-[1.5] text-white sm:text-[1.875rem]">
            어느 반, 어느 상담이 맞는지 모르겠다면
            <br />
            학년과 최근 성적만 보내 주세요
          </p>
          <div className="flex flex-wrap gap-3">
            <KakaoLink />
            <Link
              href={CONTACT_ANCHOR}
              {...consultAttrs(CONTACT_ANCHOR)}
              className="inline-flex items-center rounded-sm border border-white/40 px-7 py-4 text-[15px] font-semibold text-white transition-colors hover:bg-white hover:text-ink-900"
            >
              전화로 상담받기
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
