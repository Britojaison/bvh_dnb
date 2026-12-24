import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { ChevronRight, Search } from "lucide-react";

type FacilityTile = { label: string; icon: LucideIcon };

type SpecialtyFacilitiesSectionProps = {
  code: string;
  description: string;
  equipment: FacilityTile[];
  gallery: string[];
  galleryImages?: (string | undefined)[];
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
  galleryImages,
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
          <span className="bvh-rule mb-4" />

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
                ) : galleryImages?.[index] ? (
                  <>
                    <Image
                      src={galleryImages[index]!}
                      alt={`${title} - Bhaktivedanta Hospital`}
                      fill
                      sizes="(max-width: 640px) 50vw, 25vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/75 via-black/35 to-transparent">
                      <strong className="text-[11px] leading-snug text-white block">{title}</strong>
                    </div>
                  </>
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
