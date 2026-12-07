"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Stethoscope,
  Baby,
  Eye,
  HeartHandshake,
  Syringe,
  Scan,
  Droplets,
  HeartPulse,
} from "lucide-react";

interface ProgrammeRow {
  specialty: string;
  programme: string;
  slug: string;
  level: string;
  duration: string;
  seats: string;
  entrance: string;
  icon: React.ComponentType<{ className?: string }>;
}

const PROGRAMMES_DATA: ProgrammeRow[] = [
  {
    specialty: "General Medicine",
    programme: "DNB General Medicine",
    slug: "/education/dnb-drnb/general-medicine",
    level: "Broad (Post-MBBS)",
    duration: "3 years",
    seats: "[seats]",
    entrance: "NEET-PG",
    icon: Stethoscope,
  },
  {
    specialty: "Paediatrics",
    programme: "DNB Paediatrics",
    slug: "/education/dnb-drnb/paediatrics",
    level: "Broad (Post-MBBS)",
    duration: "3 years",
    seats: "[seats]",
    entrance: "NEET-PG",
    icon: Baby,
  },
  {
    specialty: "Ophthalmology",
    programme: "DNB Ophthalmology",
    slug: "/education/dnb-drnb/ophthalmology",
    level: "Broad (Post-MBBS)",
    duration: "3 years",
    seats: "[seats]",
    entrance: "NEET-PG",
    icon: Eye,
  },
  {
    specialty: "Obstetrics & Gynaecology",
    programme: "DNB Obstetrics & Gynaecology",
    slug: "/education/dnb-drnb/obstetrics-gynaecology",
    level: "Broad (Post-MBBS)",
    duration: "3 years",
    seats: "[seats]",
    entrance: "NEET-PG",
    icon: HeartHandshake,
  },
  {
    specialty: "Anaesthesiology",
    programme: "DNB Anaesthesiology",
    slug: "/education/dnb-drnb/anaesthesiology",
    level: "Broad (Post-MBBS)",
    duration: "3 years",
    seats: "[seats]",
    entrance: "NEET-PG",
    icon: Syringe,
  },
  {
    specialty: "Radio Diagnosis",
    programme: "Diploma in Radio Diagnosis (DRD)",
    slug: "/education/dnb-drnb/radio-diagnosis",
    level: "Diploma",
    duration: "2 years",
    seats: "[seats]",
    entrance: "NEET-PG",
    icon: Scan,
  },
  {
    specialty: "Urology",
    programme: "DrNB Urology",
    slug: "/education/dnb-drnb/urology",
    level: "Super-specialty",
    duration: "3 years",
    seats: "[seats]",
    entrance: "NEET-SS",
    icon: Droplets,
  },
  {
    specialty: "Cardiology",
    programme: "DrNB Cardiology",
    slug: "/education/dnb-drnb/cardiology",
    level: "Super-specialty",
    duration: "3 years",
    seats: "[seats]",
    entrance: "NEET-SS",
    icon: HeartPulse,
  },
];

export default function ProgrammesTable() {
  const router = useRouter();

  return (
    <section id="programmes" className="py-16 sm:py-20 bg-white scroll-mt-20 border-b border-[#dfe3ec]">
      <div className="w-full px-6 sm:px-10 lg:px-12">
        <div>
          {/* Section Header */}
          <div className="mb-8">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
              Programmes at a Glance
            </h2>
            <span className="bvh-rule" />
          </div>

          {/* Desktop Responsive Table (hidden on mobile) */}
          <div className="hidden md:block overflow-hidden bg-white rounded-xl border border-[#dfe3ec]">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="bg-[#2D4387] text-white text-sm sm:text-[15px] font-sans">
                    <th className="py-3.5 px-5 font-semibold">Specialty</th>
                    <th className="py-3.5 px-5 font-semibold">Programme</th>
                    <th className="py-3.5 px-5 font-semibold">Level</th>
                    <th className="py-3.5 px-5 font-semibold">Duration</th>
                    <th className="py-3.5 px-5 font-semibold">Seats</th>
                    <th className="py-3.5 px-5 font-semibold">Entrance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#dfe3ec] text-sm sm:text-[15px] text-[#1A1A1A]">
                  {PROGRAMMES_DATA.map((row) => {
                    const Icon = row.icon;
                    return (
                      <tr
                        key={row.slug}
                        onClick={() => router.push(row.slug)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            router.push(row.slug);
                          }
                        }}
                        tabIndex={0}
                        className="even:bg-[#f6f7fb] hover:bg-[#EAEDF5] transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3C84C1]"
                      >
                        <td className="py-3.5 px-5 font-semibold text-[#2D4387]">
                          <Link
                            href={row.slug}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-3 hover:underline text-[#2D4387]"
                          >
                            <span className="bvh-ring w-9 h-9 flex-shrink-0">
                              <Icon className="w-4 h-4 text-[#2D4387]" />
                            </span>
                            <span>{row.specialty}</span>
                          </Link>
                        </td>
                        <td className="py-3.5 px-5 font-normal text-[#1A1A1A]">
                          {row.programme}
                        </td>
                        <td className="py-3.5 px-5 text-[#1A1A1A]">
                          {row.level}
                        </td>
                        <td className="py-3.5 px-5 text-[#1A1A1A] whitespace-nowrap">
                          {row.duration}
                        </td>
                        <td className="py-3.5 px-5 whitespace-nowrap">
                          <span className="text-[#8E201A] bg-[#f8e9e7] px-2 py-0.5 rounded text-sm">
                            {row.seats}
                          </span>
                        </td>
                        <td className="py-3.5 px-5 text-[#1A1A1A] whitespace-nowrap">
                          {row.entrance}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Collapsible Stacked Cards (Spec 5.2: Collapses to stacked cards, one card per programme) */}
          <div className="md:hidden space-y-4">
            {PROGRAMMES_DATA.map((row) => {
              const Icon = row.icon;
              return (
                <Link
                  key={row.slug}
                  href={row.slug}
                  className="block bg-white rounded-xl border border-[#dfe3ec] p-5 shadow-sm hover:bg-[#EAEDF5] transition"
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-3">
                      <span className="bvh-ring w-9 h-9 flex-shrink-0">
                        <Icon className="w-4 h-4 text-[#2D4387]" />
                      </span>
                      <span className="font-serif font-semibold text-base text-[#2D4387]">
                        {row.programme}
                      </span>
                    </div>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#EAEDF5] text-[#2D4387] whitespace-nowrap">
                      {row.entrance}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs text-[#1A1A1A] mt-3 pt-3 border-t border-[#dfe3ec]">
                    <div>
                      <span className="text-[#5A5A5A] block text-[11px]">Specialty:</span>
                      <span className="font-medium text-[#2D4387]">{row.specialty}</span>
                    </div>
                    <div>
                      <span className="text-[#5A5A5A] block text-[11px]">Level:</span>
                      <span>{row.level}</span>
                    </div>
                    <div>
                      <span className="text-[#5A5A5A] block text-[11px]">Duration:</span>
                      <span>{row.duration}</span>
                    </div>
                    <div>
                      <span className="text-[#5A5A5A] block text-[11px]">Seats:</span>
                      <span className="text-[#8E201A] bg-[#f8e9e7] px-1.5 py-0.5 rounded">{row.seats}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Exact Note from the document below the table */}
          <p className="mt-4 text-sm sm:text-[15px] text-[#5A5A5A] italic leading-relaxed">
            Note: A post-diploma route (2-year DNB for candidates already holding a recognised diploma) may also be available where seats are accredited; admission for that route is through the DNB-PDCET.{" "}
            <span className="not-italic text-[#8E201A] bg-[#f8e9e7] px-1.5 py-0.5 rounded text-sm">
              [ Confirm whether BVH offers any post-diploma seats. ]
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
