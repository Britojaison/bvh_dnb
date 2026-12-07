import Image from "next/image";
import { PLACEHOLDER_IMAGE } from "@/lib/constants";

const PHOTO_STRIP = [
  { title: "Hostel room" },
  { title: "Duty room" },
  { title: "Canteen" },
  { title: "Library reading area" },
  { title: "Auditorium in session" },
];

export default function LifeAtBvhSection() {
  return (
    <section id="life-at-bvh" className="py-16 sm:py-20 bg-white scroll-mt-20 border-b border-[#dfe3ec]">
      <div className="w-full px-6 sm:px-10 lg:px-12">
        <div>
          {/* Section Heading & Compact Preamble */}
          <div className="max-w-4xl mb-8">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
              Life at BVH
            </h2>
            <span className="bvh-rule" />
            <p className="text-base sm:text-[17px] text-[#1A1A1A] mt-4 leading-relaxed mb-4">
              Beyond clinical training, BVH offers a supportive, values-driven community. Alongside modern, evidence-based medicine, the institute is known for its compassionate, patient-centred ethos and an integrative approach to care - an environment many residents find uniquely grounding.
            </p>
            <ul className="list-disc pl-5 text-sm">
              <li>
                <span className="text-[#8E201A] bg-[#f8e9e7] px-1.5 py-0.5 rounded">
                  [ Add 2-3 short lines on campus life, community/outreach involvement, and the institute&apos;s culture - placeholders. ]
                </span>
              </li>
            </ul>
          </div>

          {/* 5-Photo Horizontal Strip matching ss1 */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {PHOTO_STRIP.map((item, idx) => (
              <div
                key={idx}
                className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#dfe3ec] bg-[#EAEDF5] group"
              >
                <Image
                  src={PLACEHOLDER_IMAGE}
                  alt={`${item.title} - Bhaktivedanta Hospital`}
                  fill
                  className="object-cover opacity-35 group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 bg-[#EAEDF5]/55">
                  <strong className="text-sm font-semibold text-[#2D4387] mb-1">
                    {item.title}
                  </strong>
                  <span className="text-[11px] sm:text-xs text-[#5A5A5A] leading-snug">
                    Photograph supplied by Bhaktivedanta Hospital &amp; Research Institute
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
