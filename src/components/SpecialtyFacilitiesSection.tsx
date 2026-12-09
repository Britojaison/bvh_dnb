import type { LucideIcon } from "lucide-react";
import { ChevronRight, Search } from "lucide-react";

type FacilityTile = { label: string; icon: LucideIcon };

type SpecialtyFacilitiesSectionProps = {
  code: string;
  description: string;
  equipment: FacilityTile[];
  gallery: string[];
  videoId?: string;
  videoTitle?: string;
  columns?: 3 | 4 | 5;
  note?: string;
  approvedCopy?: string[];
};

export default function SpecialtyFacilitiesSection({
  code,
  description,
  equipment,
  gallery,
  videoId,
  videoTitle,
  columns = 4,
  note,
  approvedCopy,
}: SpecialtyFacilitiesSectionProps) {
  const columnClass = {
    3: "sm:grid-cols-3",
    4: "sm:grid-cols-4",
    5: "sm:grid-cols-5",
  }[columns];
  return (
    <section className="border-b border-[#dfe3ec] bg-[#F7F0E8] py-10 sm:py-12">
      <div className="w-full px-4 sm:px-10 lg:px-12">
        <div className="w-full">
          <h2 className="text-2xl font-serif font-semibold tracking-tight text-[#2D4387] sm:text-3xl">
            Facilities &amp; Infrastructure
          </h2>
          <span className="bvh-rule" />
          <div className="mb-3 mt-4 rounded-md border-l-[3px] border-[#3C84C1] bg-[#E8F1FA] px-3 py-2 text-[11px] leading-snug text-[#24466b]">
            <strong className="mr-1.5">{code}</strong>{description}
          </div>

          <div className={`grid grid-cols-2 gap-2.5 ${columnClass}`}>
            {equipment.map(({ label, icon: Icon }) => (
              <article key={label} className="flex min-h-[124px] flex-col items-center justify-center rounded-xl border border-[#efe6da] bg-white px-3 py-4 text-center">
                <span className="mb-2 flex h-11 w-11 items-center justify-center rounded-full border border-[#e8792e] text-[#2D4387]">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <strong className="text-xs leading-snug text-[#2D4387]">{label}</strong>
              </article>
            ))}
          </div>

          {note && <p className="mt-2 text-[11px] text-[#8E201A]">{note}</p>}
          {approvedCopy?.length ? (
            <details className="group mb-5 mt-2">
              <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 text-xs font-semibold text-[#2D4387]">
                <ChevronRight className="h-3.5 w-3.5 transition-transform group-open:rotate-90" aria-hidden="true" />
                <span>Approved copy behind this board</span>
              </summary>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-[#333]">
                {approvedCopy.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </details>
          ) : <div className="mb-5" />}

          <div className="mb-2 rounded-md border-l-[3px] border-[#3C84C1] bg-[#E8F1FA] px-3 py-2 text-[11px] leading-snug text-[#24466b]">
            <strong className="mr-1.5">{code.replace("EQP", "FAC")} to 04</strong>
            Facilities gallery - four real photographs, 4:3, captioned, graded warm. Equipment correctly identified in every caption. No stock imagery.
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {gallery.slice(0, 4).map((title, index) => (
              <div key={title} className="relative aspect-[4/3] overflow-hidden rounded-xl border border-dashed border-[#c6d1e4] bg-[repeating-linear-gradient(135deg,#e4e9f2_0px,#e4e9f2_12px,#edf0f6_12px,#edf0f6_24px)]">
                {videoId && index === 0 ? (
                  <iframe
                    className="absolute inset-0 h-full w-full border-0"
                    src={`https://www.youtube-nocookie.com/embed/${videoId}`}
                    title={videoTitle ?? `${title} facilities video`}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-3 text-center">
                    <Search className="mb-2 h-6 w-6 text-[#8291af]" aria-hidden="true" />
                    <strong className="mb-1 text-[11px] leading-snug text-[#2D4387]">{title}</strong>
                    <span className="text-[9px] leading-snug text-[#5A6680]">Photograph supplied by Bhaktivedanta Hospital &amp; Research Institute</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
