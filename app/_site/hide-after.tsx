"use client";

import { useEffect, useState, type ReactNode } from "react";

/** 정해진 시각이 지나면 감춘다 — 정적 사이트라 다시 배포하지 않아도 지난 시즌 안내가 남지 않게 한다.
 *  서버 HTML 에는 늘 들어 있다(검색용). until 은 시간대까지 적은 ISO 문자열. */
export function HideAfter({ until, children }: { until: string; children: ReactNode }) {
  const [gone, setGone] = useState(false);
  useEffect(() => setGone(Date.now() >= Date.parse(until)), [until]);
  return gone ? null : <>{children}</>;
}

/** 정해진 시각이 지나면 나타난다 — HideAfter 의 짝. 서버 HTML 에는 들어가지 않는다. */
export function ShowAfter({ from, children }: { from: string; children: ReactNode }) {
  const [on, setOn] = useState(false);
  useEffect(() => setOn(Date.now() >= Date.parse(from)), [from]);
  return on ? <>{children}</> : null;
}
