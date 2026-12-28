import Image from "next/image";
import { PLACEHOLDER_IMAGE, LOGO_IMAGE } from "@/lib/constants";
import { ChevronRight, FileDown, Play } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative w-full lg:h-[85vh] lg:max-h-[700px] text-white overflow-hidden border-b-4 border-[#E08538] bg-[#2D4387] flex">
      <div className="grid grid-cols-1 lg:grid-cols-12 w-full lg:h-full">
        {/* Left Panel: Deep Royal Navy Prospectus Block */}
        <div className="lg:col-span-6 xl:col-span-5 bg-[#2D4387] px-6 sm:px-10 lg:px-12 pt-14 pb-8 sm:pt-14 sm:pb-10 lg:py-8 flex flex-col justify-center">
          <div className="max-w-xl mx-auto lg:mx-0 w-full">
            {/* Headline */}
            <h1 className="text-2xl sm:text-3xl lg:text-[2.1rem] font-serif font-semibold !text-white tracking-tight leading-[1.22] mb-3">
              Train Where Medicine Meets Compassion
            </h1>
            <p className="text-base sm:text-lg font-medium text-[#F5C597] leading-snug mb-4">
              NBEMS-accredited DNB &amp; DrNB programmes at Bhaktivedanta Hospital &amp; Research Institute, Mumbai.
            </p>
            <span className="bvh-grule mb-4" />

            {/* Sub-headline */}
            <p className="text-sm sm:text-[15px] text-[#e6ebf7] font-normal leading-[1.6] mb-6 max-w-[56ch]">
              A NABH-accredited tertiary-care teaching institute offering structured, competency-based postgraduate training across broad specialties, super-specialties and diploma programmes - with high clinical volumes, an active research ecosystem, and dedicated resident support.
            </p>

            {/* Primary and Secondary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              {/* Primary CTA */}
              <a
                href="#enquiry-form"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-lg bg-[#B4581A] hover:bg-[#9c4a14] text-white font-semibold text-sm sm:text-base shadow-sm transition group"
              >
                <span>Apply / Enquire about DNB &amp; DrNB Admissions</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              {/* Secondary Button 1: Download Prospectus */}
              <div className="relative group/btn">
                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 rounded-lg border-[1.5px] border-white text-white hover:bg-white/10 text-sm font-semibold transition"
                  title="Prospectus will be available for download once finalised by BVH"
                >
                  <FileDown className="w-4 h-4 text-[#E08538]" />
                  <span>Download Prospectus</span>
                  <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-white/15 text-[#dfe5f5] ml-1">
                    Soon
                  </span>
                </button>
              </div>

              {/* Secondary Button 2: Watch our Programmes */}
              <a
                href="#testimonials"
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 rounded-lg border-[1.5px] border-white text-white hover:bg-white/10 text-sm font-semibold transition"
              >
                <Play className="w-4 h-4 text-[#E08538] fill-[#E08538]" />
                <span>Watch our Programmes</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Panel: Campus / Facility Photography */}
        <div className="lg:col-span-6 xl:col-span-7 relative min-h-[260px] md:min-h-[360px] lg:min-h-full bg-[#EAEDF5]">
          <Image
            src="/images/Vendor_photos/01 Main page - Hero banner image.webp"
            alt="Bhaktivedanta Hospital Tertiary Care & Teaching Infrastructure"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover object-center"
          />
          <span className="absolute bottom-2.5 right-3 z-10 rounded bg-black/55 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
            Representative image
          </span>
        </div>
      </div>
    </section>
  );
}
