"use client";

import { useEffect, useState, type ReactNode } from "react";

/** 정해진 시각이 지나면 감춘다 — 정적 사이트라 다시 배포하지 않아도 지난 시즌 안내가 남지 않게 한다.
 *  서버 HTML 에는 늘 들어 있다(검색용). until 은 시간대까지 적은 ISO 문자열. */
export function HideAfter({ until, children }: { until: string; children: ReactNode }) {
  const [gone, setGone] = useState(false);
  useEffect(() => setGone(Date.now() >= Date.parse(until)), [until]);
  return gone ? null : <>{children}</>;
}
