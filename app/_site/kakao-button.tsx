import { MessageCircle } from "lucide-react";
import { CONTACT_KAKAO } from "@/lib/contact";

/** 카카오톡 상담 버튼 — 2027-01-01 사용자: "T메디에 카카오톡이 없네" (풋터 맨 아래 글자뿐이라 보이지 않았다) */

/** 화면 오른쪽 아래에 떠 있는 버튼. 거북이 안내 데스크(layout.tsx data-bottom=93, 높이 약 64px) 바로 위에 둔다.
 *  data-bottom 을 바꾸면 아래 bottom 값도 함께 고친다. */
export function KakaoFloat() {
  return (
    <a
      href={CONTACT_KAKAO}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="카카오톡으로 상담하기 (새 창)"
      data-cb-hide
      className="fixed bottom-[10.75rem] right-[1.125rem] z-40 flex h-14 w-14 flex-col items-center justify-center rounded-full bg-[#FEE500] text-[#191600] sm:h-16 sm:w-16 shadow-[0_6px_20px_rgba(15,23,42,.18)] transition-transform duration-200 hover:scale-105"
    >
      <MessageCircle className="h-6 w-6" fill="currentColor" strokeWidth={0} aria-hidden="true" />
      <span className="mt-0.5 text-[11px] font-semibold leading-none">카톡 상담</span>
    </a>
  );
}

/** 본문 안에 놓는 큰 버튼 */
export function KakaoLink({ className = "" }: { className?: string }) {
  return (
    <a
      href={CONTACT_KAKAO}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 rounded-sm bg-[#FEE500] px-7 py-4 text-[15px] font-semibold text-[#191600] transition-opacity hover:opacity-90 ${className}`}
    >
      <MessageCircle className="h-5 w-5" fill="currentColor" strokeWidth={0} aria-hidden="true" />
      카카오톡 상담
    </a>
  );
}
