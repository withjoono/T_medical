/** 함께 보기 화면 스타일 — 함께 보기가 켜진 빌드에서만 <style> 로 그린다(꺼진 빌드에는 한 줄도 들어가지 않게).
 *  색은 app/globals.css 팔레트(jade·ink·paper·hair)를 그대로 쓴다.
 *  허브 SDK의 상단 띠가 나오면 .cb-band 는 그것으로 바뀐다. */
export const BAND_HEIGHT = 44;

export const COBROWSE_CSS = `
html[data-cb-session]:not([data-cb-tv]) body { padding-top: ${BAND_HEIGHT}px; }
html[data-cb-session]:not([data-cb-tv]) .tskool-satellite-header { top: ${BAND_HEIGHT}px; }
html[data-cb-session]:not([data-cb-tv]) .scroll-mt-32 { scroll-margin-top: calc(8rem + ${BAND_HEIGHT}px); }

.cb-band { position: fixed; inset: 0 0 auto 0; z-index: 70; height: ${BAND_HEIGHT}px; display: flex; align-items: center; gap: 10px;
  padding: 0 12px 0 16px; background: #0a5649; color: #fff; font-size: 13px; line-height: 1; white-space: nowrap; overflow: hidden; }
.cb-band .cb-info { flex: 1; min-width: 0; display: flex; align-items: center; gap: 8px; overflow: hidden; }
.cb-band .cb-info > * { flex: none; }
.cb-band strong { font-weight: 700; }
.cb-band .cb-dot { flex: none; width: 8px; height: 8px; border-radius: 50%; background: #7ee0c6; box-shadow: 0 0 0 3px rgba(126,224,198,.25); }
.cb-band .cb-code { font-variant-numeric: tabular-nums; letter-spacing: .08em; opacity: .8; }
.cb-band .cb-sep { opacity: .45; }
.cb-band .cb-who { opacity: .8; }
.cb-band .cb-info > .cb-status { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; font-weight: 600; }
.cb-band .cb-warn { padding: 4px 8px; border-radius: 6px; background: #a8894c; font-weight: 600; }
.cb-band .cb-actions { flex: none; margin-left: auto; display: flex; align-items: center; gap: 6px; }
.cb-band button { height: 30px; padding: 0 12px; border: 1px solid rgba(255,255,255,.4); border-radius: 6px; background: transparent;
  color: #fff; font-size: 12.5px; font-weight: 600; cursor: pointer; }
.cb-band button:hover { background: rgba(255,255,255,.12); }
.cb-band button.cb-primary { background: #fff; border-color: #fff; color: #0a5649; }
.cb-band button.cb-primary:hover { background: #eef6f4; }
.cb-band .cb-pending { opacity: .75; font-size: 12.5px; }
@media (max-width: 1023px) { .cb-band .cb-who, .cb-band .cb-wide { display: none; } }
/* 휴대폰: 누가 조작 중인지와 버튼만. 코드는 연 사람에게만(다른 사람에게 알려 줘야 하니까) */
@media (max-width: 639px) {
  .cb-band { gap: 8px; padding: 0 8px 0 12px; }
  .cb-band .cb-label, .cb-band .cb-count, .cb-band .cb-sep, .cb-band .cb-code:not(.cb-host-code) { display: none; }
  .cb-band button { padding: 0 10px; }
}

.cb-pill-wrap { position: fixed; left: 16px; bottom: calc(env(safe-area-inset-bottom) + 93px); z-index: 45; }
@media (min-width: 1024px) { .cb-pill-wrap { left: 24px; bottom: 24px; } }
.cb-pill { display: inline-flex; align-items: center; gap: 8px; height: 40px; padding: 0 16px; border: 1px solid #cfc8b8; border-radius: 999px;
  background: #fdfcfa; color: #0a5649; font-size: 13.5px; font-weight: 600; box-shadow: 0 6px 20px rgba(39,42,39,.12); cursor: pointer; }
.cb-pill:hover { background: #fff; border-color: #0a5649; }
.cb-pill svg { width: 18px; height: 18px; }
.cb-panel { position: absolute; left: 0; bottom: 52px; width: min(330px, calc(100vw - 32px)); padding: 18px; border: 1px solid #e3ded3; border-radius: 12px;
  background: #fffdfa; color: #272a27; font-size: 13.5px; line-height: 1.6; box-shadow: 0 16px 45px rgba(36,39,32,.18); }
.cb-panel h2 { margin: 0 0 6px; font-size: 15px; font-weight: 700; }
.cb-panel p { margin: 0 0 12px; color: #5c6056; }
.cb-panel .cb-start { width: 100%; height: 40px; border-radius: 8px; background: #0a5649; color: #fff; font-weight: 600; cursor: pointer; }
.cb-panel .cb-start:disabled { opacity: .6; cursor: default; }
.cb-panel .cb-join { display: flex; gap: 6px; margin-top: 12px; }
.cb-panel .cb-join input { flex: 1; min-width: 0; height: 38px; padding: 0 10px; border: 1px solid #cfc8b8; border-radius: 8px; background: #fff;
  font-size: 15px; letter-spacing: .15em; font-variant-numeric: tabular-nums; }
.cb-panel .cb-join button { height: 38px; padding: 0 14px; border: 1px solid #0a5649; border-radius: 8px; color: #0a5649; font-weight: 600; cursor: pointer; }
.cb-panel .cb-note { margin: 12px 0 0; padding-top: 10px; border-top: 1px solid #e3ded3; color: #75786c; font-size: 12px; }

.cb-toast { position: fixed; top: 16px; left: 50%; z-index: 80; transform: translateX(-50%); max-width: min(520px, calc(100vw - 24px));
  padding: 10px 16px; border-radius: 10px; background: #272a27; color: #fff; font-size: 13px; line-height: 1.5; box-shadow: 0 10px 30px rgba(0,0,0,.2); }
html[data-cb-session]:not([data-cb-tv]) .cb-toast { top: ${BAND_HEIGHT + 12}px; }

/* TV 화면 모드 — 보기 전용. 메뉴·풋터·상담창을 숨기고 글씨를 키운다. 입력은 잠금이 막는다. */
html[data-cb-tv] .tskool-satellite-header,
html[data-cb-tv] .tskool-footer,
html[data-cb-tv] #contact,
html[data-cb-tv] #tskool-consult,
html[data-cb-tv] .skip-link { display: none !important; }
html[data-cb-tv] { scrollbar-width: none; }
html[data-cb-tv] body { cursor: none; }
@media (min-width: 1200px) { html[data-cb-tv] body { zoom: 1.3; } }
.cb-tv-tag { position: fixed; top: 16px; right: 16px; z-index: 70; display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px;
  border-radius: 999px; background: rgba(10,86,73,.92); color: #fff; font-size: 14px; font-weight: 600; }
.cb-tv-tag .cb-dot { width: 8px; height: 8px; border-radius: 50%; background: #7ee0c6; }
`;
