import {
  Building,
  Bed,
  Award,
  GraduationCap
} from "lucide-react";
import Image from "next/image";

interface WhyItem {
  icon: string;
  heading: string;
  line: React.ReactNode;
}

const WHY_POINTS: WhyItem[] = [
  {
    icon: "/icons/HUB-ICN-01a.svg",
    heading: "Comprehensive NBEMS Breadth",
    line: "NBEMS-accredited programmes across broad specialties, super-specialties and a diploma - a wide academic spread in one institution.",
  },
  {
    icon: "/icons/HUB-ICN-01b.svg",
    heading: "High Clinical Volumes",
    line: (
      <span>
        High clinical volumes that translate into rich hands-on exposure for every trainee.{" "}
        <a href="#stats-band" className="text-[#3C84C1] font-semibold underline hover:text-[#2D4387]">
          View clinical stats &darr;
        </a>
      </span>
    ),
  },
  {
    icon: "/icons/HUB-ICN-01c.svg",
    heading: "NABH Referral Centre",
    line: "NABH-accredited tertiary-care referral centre serving the Borivali-Dahanu belt of North Mumbai.",
  },
  {
    icon: "/icons/HUB-ICN-01d.svg",
    heading: "Active Research Ecosystem",
    line: "A strong, well-resourced research ecosystem - dedicated Medical Research Department, dual registered Ethics Committees, and extensive clinical-trial experience - giving residents real research training as per NBEMS requirements.",
  },
  {
    icon: "/icons/HUB-ICN-01e.svg",
    heading: "Structured Academics",
    line: "Structured, mentor-led academics with a fixed weekly teaching calendar in every department.",
  },
  {
    icon: "/icons/HUB-ICN-01f.svg",
    heading: "Resident-First Support",
    line: "Resident-first support: stipend as per (or above) NBEMS norms, accommodation, library and learning resources, and robust welfare and grievance mechanisms.",
  },
  {
    icon: "/icons/HUB-ICN-01g.svg",
    heading: "Compassionate Holistic Care",
    line: "A values-driven, patient-centred environment that integrates compassionate, holistic care alongside modern medicine.",
  },
];

export default function WhyTrainSection() {
  return (
    <section id="why-train" className="py-16 sm:py-20 bg-white scroll-mt-20 border-b border-[#dfe3ec]">
      <div className="w-full px-6 sm:px-10 lg:px-12">
        <div>
          {/* Section Header */}
          <div className="max-w-4xl mb-10">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
              Why Train at BVH
            </h2>
            <span className="bvh-rule" />
          </div>

          {/* Grid of Icon Cards: Gold-ringed circular icons on warm cream surface */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {WHY_POINTS.map((pt, idx) => {
              return (
                <div
                  key={idx}
                  className={`p-6 sm:p-7 bg-[#F7F0E8] rounded-2xl border border-[#efe6da] hover:bg-[#EAEDF5] transition group flex items-start gap-5 ${
                    idx === WHY_POINTS.length - 1 && WHY_POINTS.length % 3 === 1 ? "lg:col-start-2" : ""
                  }`}
                >
                  <Image src={pt.icon} alt="" width={48} height={48} className="h-12 w-12 flex-shrink-0" />
                  <div className="max-w-[38ch]">
                    <h3 className="font-serif font-semibold text-lg text-[#2D4387] mb-2 leading-snug">
                      {pt.heading}
                    </h3>
                    <div className="text-[15px] sm:text-base leading-[1.65] text-[#333333]">
                      {pt.line}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Numeric Claims to Confirm (Spec §3) */}
          <div className="mt-10 p-6 bg-[#EAEDF5] rounded-2xl border border-[#dfe3ec]">
            <h4 className="font-serif font-semibold text-base text-[#2D4387] mb-3 flex items-center gap-2">
              <Building className="w-5 h-5 text-[#E08538]" />
              Numeric Claims
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-[#d3d9e8] text-xs text-[#5A5A5A]">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-[#dfe3ec]">
                <Bed className="w-4 h-4 text-[#2D4387] flex-shrink-0" />
                <span><strong className="text-[#2D4387]">Hospital Beds:</strong> [ Total beds - to be confirmed by BVH ]</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-[#dfe3ec]">
                <Award className="w-4 h-4 text-[#2D4387] flex-shrink-0" />
                <span><strong className="text-[#2D4387]">Accredited Specialties:</strong> [ 8 DNB/DrNB/DRD Spokes ]</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-[#dfe3ec]">
                <GraduationCap className="w-4 h-4 text-[#2D4387] flex-shrink-0" />
                <span><strong className="text-[#2D4387]">Teaching Experience:</strong> [ Years of PG Teaching - to be supplied ]</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
