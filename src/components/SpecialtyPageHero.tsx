import Image from "next/image";
import Link from "next/link";
import SpecialtyIcon from "@/components/SpecialtyIcon";
import { PLACEHOLDER_IMAGE } from "@/lib/constants";

type SpecialtyPageHeroProps = {
  title: string;
  description: string;
};

export default function SpecialtyPageHero({ title, description }: SpecialtyPageHeroProps) {
  return (
    <section className="w-full overflow-hidden border-b-4 border-[#E08538]">
      <div className="relative w-full h-[260px] sm:h-[340px] lg:h-[420px] bg-[#EAEDF5]">
        <Image
          src={PLACEHOLDER_IMAGE}
          alt={`${title} department at Bhaktivedanta Hospital & Research Institute`}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      <div className="bg-[#2D4387] text-white py-8 sm:py-10">
        <div className="w-full px-6 sm:px-10 lg:px-12">
          <p className="text-xs sm:text-[13px] text-[#cfd8ef] mb-3.5 flex flex-wrap items-center gap-1.5">
            <Link href="/education/dnb-drnb" className="text-white hover:underline">Home</Link>
            <span aria-hidden="true">›</span>
            <span>Education</span>
            <span aria-hidden="true">›</span>
            <Link href="/education/dnb-drnb" className="text-white hover:underline">DNB &amp; DrNB</Link>
            <span aria-hidden="true">›</span>
            <span>{title}</span>
          </p>

          <div className="flex items-center gap-3.5 mb-2">
            <span className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-full">
              <SpecialtyIcon name={title} className="h-full w-full" />
            </span>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-semibold !text-white tracking-tight leading-tight">
              {title}
            </h1>
          </div>
          <span className="bvh-grule mb-4" />
          <p className="text-base sm:text-[17px] text-[#e6ebf7] font-normal leading-relaxed max-w-3xl mb-5">
            {description}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a href="#enquiry-form" className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#B4581A] hover:bg-[#9c4a14] text-white font-semibold text-sm sm:text-[15px] transition">
              Apply / Enquire
            </a>
            <Link href="/education/dnb-drnb" className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg border-[1.5px] border-white text-white hover:bg-white/10 font-semibold text-sm transition">
              All DNB &amp; DrNB programmes
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
