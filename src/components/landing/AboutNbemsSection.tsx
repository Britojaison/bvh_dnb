import { Award, BookOpen, ShieldCheck, GraduationCap, CheckCircle2 } from "lucide-react";

export default function AboutNbemsSection() {
  return (
    <section id="about-nbems" className="py-16 sm:py-20 bg-[#F7F0E8] scroll-mt-20 border-b border-[#dfe3ec]">
      <div className="w-full px-6 sm:px-10 lg:px-12">
        <div>
          {/* Section Header */}
          <div className="max-w-4xl mb-10">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
              About NBEMS &amp; What the Qualification Means
            </h2>
            <span className="bvh-rule" />
            <p className="text-base sm:text-[17px] text-[#1A1A1A] mt-4 leading-relaxed font-normal">
              The <strong>National Board of Examinations in Medical Sciences (NBEMS)</strong> is an autonomous body under the Ministry of Health &amp; Family Welfare, Government of India, established to set high and uniform national standards for postgraduate and post-doctoral medical education. Qualifications are awarded on successful completion of prescribed training and examinations:
            </p>
          </div>

          {/* 3 Qualification Cards + Bottom Recognition Strip (HUB-EQV-01 style) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
            {/* DNB */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#dfe3ec] text-center flex flex-col items-center gap-2 hover:border-[#3C84C1] transition">
              <div className="w-14 h-14 bvh-ring mb-2">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-semibold text-2xl sm:text-[28px] text-[#2D4387] leading-tight">
                DNB (Diplomate of National Board)
              </h3>
              <p className="text-sm text-[#5A5A5A] leading-relaxed">
                Broad-specialty postgraduate qualification.
              </p>
              <span className="mt-2 px-2.5 py-0.5 rounded bg-[#EAEDF5] text-[#2D4387] font-semibold text-[11px] uppercase tracking-wider">
                Postgraduate
              </span>
            </div>

            {/* DrNB */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#dfe3ec] text-center flex flex-col items-center gap-2 hover:border-[#3C84C1] transition">
              <div className="w-14 h-14 bvh-ring mb-2">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-semibold text-2xl sm:text-[28px] text-[#2D4387] leading-tight">
                DrNB (Doctorate of National Board)
              </h3>
              <p className="text-sm text-[#5A5A5A] leading-relaxed">
                Super-specialty post-doctoral qualification.
              </p>
              <span className="mt-2 px-2.5 py-0.5 rounded bg-[#EAEDF5] text-[#2D4387] font-semibold text-[11px] uppercase tracking-wider">
                Super-Specialty
              </span>
            </div>

            {/* Diploma */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#dfe3ec] text-center flex flex-col items-center gap-2 hover:border-[#3C84C1] transition">
              <div className="w-14 h-14 bvh-ring mb-2">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-semibold text-2xl sm:text-[28px] text-[#2D4387] leading-tight">
                Diploma
              </h3>
              <p className="text-sm text-[#5A5A5A] leading-relaxed">
                A two-year broad-specialty diploma (e.g. Diploma in Radio Diagnosis).
              </p>
              <span className="mt-2 px-2.5 py-0.5 rounded bg-[#EAEDF5] text-[#B4581A] font-semibold text-[11px] uppercase tracking-wider">
                DRD Diploma
              </span>
            </div>
          </div>

          {/* Statutory Equivalence & Accreditation Standards Strip */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10 pt-2 text-xs sm:text-sm">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#2D4387] flex-shrink-0 mt-0.5" />
              <p className="text-[#1A1A1A] leading-relaxed">
                <strong className="text-[#2D4387] font-semibold block mb-0.5">Statutory Equivalence:</strong>
                NBEMS qualifications are recognised nationally; the DNB/DrNB is treated as equivalent to the corresponding MD/MS or DM/MCh for the purposes prescribed by the Government of India, including eligibility for teaching and specialist posts.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#3C84C1] flex-shrink-0 mt-0.5" />
              <p className="text-[#1A1A1A] leading-relaxed">
                <strong className="text-[#2D4387] font-semibold block mb-0.5">Accreditation Standards:</strong>
                Accreditation is granted only to institutions that meet NBEMS&apos;s infrastructure, faculty and clinical-workload criteria following inspection.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
