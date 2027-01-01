import { CalendarCheck } from "lucide-react";
import { JUNGSI_BAND_UNTIL, JUNGSI_SCHEDULE } from "@/lib/jungsi";
import { CONSULTING_2028, CONSULTING_2028_PATH } from "@/lib/consulting-2028";
import { InkButton } from "./components";
import { ShowAfter } from "./hide-after";

/** 2027 정시 원서접수가 끝난 뒤의 안내 (2027-01-01)
 *
 *  정시 세 페이지 맨 위에 둔다. 1/8 0시(JUNGSI_BAND_UNTIL)부터 브라우저에서 저절로 나타나므로
 *  그날 다시 배포하지 않아도 된다. 날짜는 lib/jungsi.ts 일정에서만 읽는다.
 *  추가모집 날짜는 자료에 없어 적지 않는다 — 대학 공고로 확인하게 한다. */
const by = (key: string) => JUNGSI_SCHEDULE.find((s) => s.key === key)!;
const korDate = (iso: string) => {
  const [, m, d] = iso.split("-").map(Number);
  return `${m}월 ${d}일`;
};

export function JungsiClosedNotice() {
  return (
    <ShowAfter from={JUNGSI_BAND_UNTIL}>
      <aside className="border-b border-hair-strong bg-jade-50 px-6 py-7 sm:px-12" aria-label="2027 정시 원서접수 마감 안내">
        <div className="mx-auto flex max-w-5xl flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-4">
            <CalendarCheck className="mt-0.5 h-5 w-5 shrink-0 text-jade-600" strokeWidth={1.75} aria-hidden="true" />
            <div>
              <p className="text-[15.5px] font-semibold text-ink-900">
                2027학년도 정시 원서접수는 {korDate(by("apply").end)}에 끝났습니다
              </p>
              <p className="mt-1.5 text-[14px] leading-[1.8] text-ink-700">
                합격 발표는 {korDate(by("result").start)}까지, 추가 합격 통보는 {korDate(by("extra").end)}까지 이어집니다.{" "}
                {CONSULTING_2028.audience}이라면 2028 컨설팅을 지금 시작할 수 있습니다.
              </p>
            </div>
          </div>
          <InkButton href={CONSULTING_2028_PATH} label="2028 의대 컨설팅 보기" className="shrink-0" />
        </div>
      </aside>
    </ShowAfter>
  );
}
