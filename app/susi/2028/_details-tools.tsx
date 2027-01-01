"use client";

import { useEffect, useState } from "react";

/** 대학별 접힘(<details>) 도우미 — 주소의 #대학 으로 들어오면 그 대학을 펴고, 전체 펼치기 · 접기를 준다.
 *  스크립트가 없어도 접힘은 그대로 동작한다. */
export function DetailsTools({ rootId }: { rootId: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const openFromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const el = document.getElementById(id);
      if (el instanceof HTMLDetailsElement) {
        el.open = true;
        el.scrollIntoView({ block: "start" });
      }
    };
    /** 같은 #대학 을 다시 누르면 hashchange 가 나지 않는다 — 클릭도 함께 듣는다. */
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a[href^="#"]');
      const el = a && document.getElementById(decodeURIComponent(a.getAttribute("href")!.slice(1)));
      if (el instanceof HTMLDetailsElement) el.open = true;
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", openFromHash);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const toggleAll = () => {
    const next = !open;
    document.querySelectorAll<HTMLDetailsElement>(`#${rootId} > details`).forEach((d) => {
      d.open = next;
    });
    setOpen(next);
  };

  return (
    <button
      type="button"
      onClick={toggleAll}
      className="border border-hair-strong bg-paper-50 px-4 py-2 text-[13px] font-medium text-ink-700 transition-colors hover:border-ink-400"
    >
      {open ? "모두 접기" : "모두 펼치기"}
    </button>
  );
}
