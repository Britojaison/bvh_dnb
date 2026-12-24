import Image from "next/image";
import { PLACEHOLDER_IMAGE, LOGO_IMAGE } from "@/lib/constants";
import { ChevronRight, FileDown, Play } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-[90vh] text-white overflow-hidden border-b-4 border-[#E08538] bg-[#2D4387] flex">
      <div className="grid grid-cols-1 lg:grid-cols-12 w-full min-h-[90vh]">
        {/* Left Panel: Deep Royal Navy Prospectus Block */}
        <div className="lg:col-span-6 xl:col-span-5 bg-[#2D4387] px-6 sm:px-10 lg:px-12 pt-12 sm:pt-14 lg:pt-16 pb-14 flex flex-col justify-start">
          <div className="max-w-xl mx-auto lg:mx-0 w-full">
            {/* Bhaktivedanta Hospital Logo */}
            <div className="mb-10 sm:mb-12 bg-white px-3.5 py-2 rounded-lg inline-block shadow-sm">
              <Image
                src={LOGO_IMAGE}
                alt="Bhaktivedanta Hospital &amp; Research Institute Logo"
                width={240}
                height={56}
                priority
                className="h-10 sm:h-12 w-auto object-contain"
              />
            </div>

            {/* Headline */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.35rem] font-serif font-semibold !text-white tracking-tight leading-[1.32] mb-6 sm:mb-7">
              Train Where Medicine Meets Compassion - NBEMS-Accredited DNB &amp; DrNB Programmes at Bhaktivedanta Hospital &amp; Research Institute, Mumbai.
            </h1>
            <span className="bvh-grule mb-8 sm:mb-9" />

            {/* Sub-headline */}
            <p className="text-base sm:text-[17px] text-[#e6ebf7] font-normal leading-[1.8] mb-10 sm:mb-12 max-w-[56ch]">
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
        <div className="lg:col-span-6 xl:col-span-7 relative min-h-[260px] lg:min-h-full bg-[#EAEDF5]">
          <Image
            src="/images/Main page - Top banner (full, for vendor to crop).jpg"
            alt="Bhaktivedanta Hospital Tertiary Care & Teaching Infrastructure"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
