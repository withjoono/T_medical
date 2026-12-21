import type { Metadata } from "next";
import { TeukryePage } from "./_teukrye";
import { JsonLdAll } from "@/components/json-ld";
import { article, breadcrumb, faqPage } from "@/lib/jsonld";
import { AS_OF, FAQ, UNIVS, YEAR, fieldCount } from "@/lib/teukrye";

const TITLE = "재외국민 특례 의대 · 해외고 의치한약수 전형 | T Medi";
const DESCRIPTION = `해외고 졸업생·재외국민 특례생의 의대·치대·한의대·약대·수의대 입시. ${YEAR}학년도 특례로 의치한약수를 뽑은 ${UNIVS.length}개 대학(의예 ${fieldCount("의예")}곳)의 선발 방식·고사일·2028 변경점을 한눈에 보고, 3년 특례·12년 특례·해외고 졸업 중 어디에 해당하는지 확인하세요. 대학별 상세와 상담은 T특례(teukrye.kr). tmedi.kr`;

export const metadata: Metadata = {
  alternates: { canonical: "/teukrye" },
  title: TITLE,
  description: DESCRIPTION,
};

export default function Page() {
  return (
    <>
      <JsonLdAll
        items={[
          breadcrumb([{ name: "해외고·특례 의치한약수", path: "/teukrye" }]),
          article({
            path: "/teukrye",
            headline: "재외국민 특례 의대 · 해외고 의치한약수 전형 한눈에",
            description: DESCRIPTION,
            modified: AS_OF,
          }),
          faqPage(FAQ),
        ]}
      />
      <TeukryePage />
    </>
  );
}
