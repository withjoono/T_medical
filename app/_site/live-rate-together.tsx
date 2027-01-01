import { BarChart3, PhoneCall, Repeat } from "lucide-react";
import { TJUNGSI_RATE_URL } from "@/lib/jungsi";
import { OutLink } from "./jungsi-infographics";

/** 접수 기간 긴급 상담 — T정시 「실시간 경쟁률」을 함께 보며 통화한다 (2027-01-01 사용자)
 *  "내가 만든 정시 경쟁률 현황 페이지를 내가 상담하는 애들은 다 같이 보면서 … 긴급 상담을 하는 이런 거를 넣어줘"
 *
 *  화면은 2027-01-01 에 T정시에서 그대로 캡처한 것이다(경희대 의예과 — 오차가 보통 수준인 곳을 골랐다.
 *  잘 맞은 대학만 골라 보여 주지 않는다). 올해 숫자는 접수가 시작돼야 나오므로 작년 기록 화면이다.
 *  ⚠️ 경쟁률은 마감 3시간 전까지만 공개된다. '마지막 1분까지 경쟁률을 본다'고 쓰지 말 것. */
const STEPS = [
  { icon: BarChart3, title: "지금 경쟁률을 봅니다", body: "대학이 공개하는 경쟁률이 한 화면에 모입니다. 작년 최종이 바로 옆에 있습니다." },
  { icon: Repeat, title: "예상 최종을 봅니다", body: "작년 이 시각부터 마감까지 얼마나 늘었는지로 올해 최종 경쟁률을 추정합니다." },
  { icon: PhoneCall, title: "통화로 정합니다", body: "학생과 상담자가 같은 줄을 보면서, 그대로 갈지 바꿀지를 그 자리에서 정합니다." },
];

export function LiveRateTogether() {
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-14">
      <div>
        <ol>
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <li key={s.title} className={`flex gap-5 py-6 ${i > 0 ? "border-t border-hair-strong" : "pt-0"}`}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-hair-strong bg-white text-jade-600">
                  <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="display text-[1.0625rem] leading-snug text-ink-900">{s.title}</h3>
                  <p className="mt-2 text-[14px] leading-[1.8] text-ink-600">{s.body}</p>
                </div>
              </li>
            );
          })}
        </ol>
        <p className="border-t border-hair-strong pt-6 text-[13.5px] leading-[1.8] text-ink-600">
          경쟁률은 마감 3시간 전까지만 공개됩니다. 그래서 마지막 공개 숫자를 보고 정할 카드를 미리 준비해 둡니다.
        </p>
        <OutLink href={TJUNGSI_RATE_URL} className="mt-6 min-h-11 border-b border-jade-600 text-[15px] font-semibold text-jade-700">
          T정시 실시간 경쟁률 화면 열기
        </OutLink>
      </div>
      <figure>
        <a href={TJUNGSI_RATE_URL} className="block border border-hair-strong bg-white p-2 transition-colors hover:border-jade-600">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/jungsi/rate-forecast-khu.webp"
            alt="T정시 실시간 경쟁률 화면 — 경희대 의예과의 작년 시간대별 경쟁률 곡선과, 같은 방법으로 작년 최종 경쟁률을 추정해 본 표"
            width={996}
            height={952}
            loading="lazy"
            className="h-auto w-full"
          />
        </a>
        <figcaption className="mt-3 text-[13px] leading-[1.75] text-ink-600">
          T정시 실제 화면 (경희대 의예과, 2026학년도 기록). 추정이 늘 맞지는 않습니다. 작년 전체 학과의 오차 가운데값은 마감일
          오후 2시 기준 18.6%였습니다.
        </figcaption>
      </figure>
    </div>
  );
}
