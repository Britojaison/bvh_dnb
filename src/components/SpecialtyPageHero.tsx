import Image from "next/image";
import Link from "next/link";
import { PLACEHOLDER_IMAGE } from "@/lib/constants";

type SpecialtyPageHeroProps = {
  title: string;
  description: string;
  meta?: string;
  image?: string;
};

export default function SpecialtyPageHero({ title, description, meta, image }: SpecialtyPageHeroProps) {
  return (
    <section className="w-full overflow-hidden bg-[#F4F7FB] border-b-4 border-[#E08538]">
      <div className="relative grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[420px] lg:min-h-[540px]">
        {/* Left: Live Text */}
        <div className="lg:col-span-5 relative z-10 flex flex-col justify-center px-6 sm:px-10 lg:pl-12 lg:pr-6 py-10 sm:py-12">
          <p className="text-xs text-[#5A6680] mb-4 flex flex-wrap items-center gap-1.5">
            <Link href="/education/dnb-drnb" className="text-[#28468F] hover:underline">Home</Link>
            <span aria-hidden="true">›</span>
            <span>Education</span>
            <span aria-hidden="true">›</span>
            <Link href="/education/dnb-drnb" className="text-[#28468F] hover:underline">DNB &amp; DrNB</Link>
            <span aria-hidden="true">›</span>
            <span className="font-medium text-[#28468F]">{title}</span>
          </p>

          <span className="text-xs font-bold tracking-wider uppercase text-[#E08538]">
            POSTGRADUATE MEDICAL EDUCATION
          </span>
          <span className="mt-1.5 mb-3 block h-[3px] w-14 bg-[#E08538] rounded-full" />

          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-serif font-bold text-[#28468F] tracking-tight leading-tight">
            {title}
          </h1>

          {meta && (
            <p className="mt-2 text-base sm:text-lg font-bold text-[#28468F]">
              {meta}
            </p>
          )}

          <p className="mt-3 text-sm sm:text-base text-[#1A1A1A] leading-relaxed max-w-xl">
            {description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#enquiry-form"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#28468F] hover:bg-[#1f3773] text-white font-semibold text-sm transition"
            >
              Apply / Enquire
            </a>
            <Link
              href="/education/dnb-drnb"
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg border-[1.5px] border-[#28468F] bg-white text-[#28468F] hover:bg-[#28468F]/5 font-semibold text-sm transition"
            >
              All DNB &amp; DrNB programmes
            </Link>
          </div>
        </div>

        {/* Right: Banner Image */}
        <div className="lg:col-span-7 relative min-h-[240px] sm:min-h-[300px] lg:min-h-full">
          <Image
            src={image ?? PLACEHOLDER_IMAGE}
            alt={`${title} department at Bhaktivedanta Hospital & Research Institute`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
          <div className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#F4F7FB] to-transparent pointer-events-none" />
        </div>
      </div>
    </section>
  );
}
