"use client";

import dynamic from "next/dynamic";
import type { CobrowseMode } from "@/lib/cobrowse/config";

/** 함께 보기 본체는 켠 빌드에서 렌더될 때만 따로 받아 온다.
 *  꺼진 빌드(기본·프로덕션)에서는 app/layout.tsx 가 이 컴포넌트를 그리지 않으므로 본체 코드를 내려받지 않는다. */
const CobrowseRoot = dynamic(() => import("./cobrowse-root").then((m) => m.CobrowseRoot), { ssr: false });

export function Cobrowse({ mode }: { mode: CobrowseMode }) {
  return <CobrowseRoot mode={mode} />;
}
