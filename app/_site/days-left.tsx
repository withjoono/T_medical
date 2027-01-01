"use client";

import { useEffect, useState } from "react";

const DAY = 86400000;
const weeksLeft = (to: string, now: number) => Math.max(0, Math.ceil((Date.parse(to) - now) / (7 * DAY)));

/** 남은 주 수 — 빌드 때 값으로 먼저 그리고, 브라우저에서 오늘 날짜로 다시 센다 */
export function WeeksLeft({ to, builtAt }: { to: string; builtAt: number }) {
  const [n, setN] = useState(() => weeksLeft(to, builtAt));
  useEffect(() => setN(weeksLeft(to, Date.now())), [to]);
  return <>{n}</>;
}
