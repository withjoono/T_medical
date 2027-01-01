import { ArrowRight } from "lucide-react";
import { teacherPhoto, TEACHER_PROFILES, type TeacherId } from "@/lib/teachers";

/** 지원하는 면접 → 담당 선생님. 배정과 대학 수는 page.tsx 가 데이터에서 계산해 넘긴다 */
export type CoverageRow = { what: string; detail: string; ids: TeacherId[]; note?: string };

function Face({ id }: { id: TeacherId }) {
  const t = TEACHER_PROFILES[id];
  const photo = teacherPhoto(id);
  return (
    <span className="flex items-center gap-2.5">
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={photo} alt="" width={40} height={40} loading="lazy" className="h-10 w-10 rounded-full border border-hair-strong object-cover object-top" />
      ) : (
        <span aria-hidden="true" className="display flex h-10 w-10 items-center justify-center rounded-full border border-hair-strong bg-paper-200 text-[14px] text-ink-700">
          {t.name.slice(0, 1)}
        </span>
      )}
      <span className="text-[15px] font-medium text-ink-900">{t.name}</span>
    </span>
  );
}

export function Coverage({ rows }: { rows: CoverageRow[] }) {
  return (
    <ul className="mx-auto max-w-4xl border-t border-hair-strong">
      {rows.map((r) => (
        <li
          key={r.what}
          className="grid gap-4 border-b border-hair-strong py-6 sm:grid-cols-[1fr_auto_1.1fr] sm:items-center sm:gap-8"
        >
          <div>
            <p className="display text-[1.125rem] text-ink-900">{r.what}</p>
            <p className="mt-1.5 text-[13px] leading-[1.75] text-ink-500">{r.detail}</p>
          </div>
          <ArrowRight className="hidden h-5 w-5 text-jade-600 sm:block" strokeWidth={1.5} aria-hidden="true" />
          <div>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {r.ids.map((id) => (
                <Face key={id} id={id} />
              ))}
            </div>
            {r.note && <p className="mt-2.5 text-[13px] leading-[1.75] text-ink-500">{r.note}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
