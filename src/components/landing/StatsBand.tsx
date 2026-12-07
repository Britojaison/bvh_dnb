"use client";

import { useEffect, useRef, useState } from "react";
import {
  Eye,
  Activity,
  Syringe,
  Baby,
  Bed,
  GraduationCap,
  Layers,
  Users,
  Building2,
  Calendar,
  Search
} from "lucide-react";

interface SpecStatItem {
  icon: React.ComponentType<{ className?: string }>;
  value: number | null;
  suffix: string;
  displayText?: string;
  label: string;
}

// 6 stats exactly per Spec 5.1:
// Layout: 6 circular icon counters in 1 row (desktop); 2-per-row grid (mobile)
// Each item: Icon + bold number + short label
// Behaviour: Count-up animation on scroll into view
const SPEC_STATS: SpecStatItem[] = [
  {
    icon: Eye,
    value: 28600,
    suffix: "+",
    label: "Eye OPD / yr",
  },
  {
    icon: Activity,
    value: 15400,
    suffix: "+",
    label: "Eye surgeries",
  },
  {
    icon: Syringe,
    value: 7700,
    suffix: "+",
    label: "Anaesthesia cases",
  },
  {
    icon: Baby,
    value: 1100,
    suffix: "+",
    label: "Newborns / yr",
  },
  {
    icon: Bed,
    value: null,
    suffix: "",
    displayText: "[  ]",
    label: "Total beds",
  },
  {
    icon: GraduationCap,
    value: 8,
    suffix: "",
    label: "Programmes",
  },
];

// Supplementary figures to be supplied by BVH (Spec §4)
const BVH_SUPPLIED_PLACEHOLDERS = [
  { icon: Bed, label: "Total Hospital Beds", placeholder: "[ Total beds ]" },
  { icon: Layers, label: "ICU / NICU / PICU Beds", placeholder: "[ ICU/NICU/PICU beds ]" },
  { icon: Activity, label: "Operation Theatres", placeholder: "[ Number of OTs ]" },
  { icon: Users, label: "Total DNB/DrNB/DRD Seats", placeholder: "[ Total seats / session ]" },
  { icon: Building2, label: "Accredited Specialties", placeholder: "[ 8 DNB/DrNB/DRD Spokes ]" },
  { icon: Calendar, label: "PG Teaching Experience", placeholder: "[ Years of PG teaching ]" },
];

export default function StatsBand() {
  const [isVisible, setIsVisible] = useState(false);
  const bandRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );
    if (bandRef.current) {
      observer.observe(bandRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="stats-band"
      ref={bandRef}
      className="py-16 sm:py-20 bg-[#F7F0E8] relative overflow-hidden scroll-mt-20 border-b border-[#dfe3ec]"
    >
      <div className="w-full px-6 sm:px-10 lg:px-12 relative z-10">
        <div>
          {/* Section Heading */}
          <div className="max-w-4xl mb-10">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
              Clinical Stats &amp; Infrastructure
            </h2>
            <span className="bvh-rule" />
          </div>

          {/* 5.1 Stats Band (Cool tint rounded strip with hairline dividers like HUB-STA-01) */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 bg-[#EAEDF5] rounded-2xl py-6 px-3 sm:py-7 sm:px-4 mb-4 border border-[#dfe3ec] gap-y-6">
            {SPEC_STATS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className={`flex flex-col items-center text-center group px-3 ${
                    idx > 0 ? "lg:border-l lg:border-[#d3d9e8]" : ""
                  }`}
                >
                  {/* Gold-ringed circle icon */}
                  <div className="w-13 h-13 bvh-ring mb-2.5 transition-transform duration-300 group-hover:scale-105">
                    <Icon className="w-5 h-5 text-[#2D4387]" />
                  </div>
                  <span className="font-sans font-bold text-2xl sm:text-[28px] text-[#2D4387] tracking-tight leading-none">
                    {item.value !== null ? (
                      isVisible ? (
                        <AnimatedCounter end={item.value} suffix={item.suffix} />
                      ) : (
                        `0${item.suffix}`
                      )
                    ) : (
                      item.displayText
                    )}
                  </span>
                  <span className="mt-1.5 text-xs sm:text-[13px] font-medium text-[#5A5A5A] leading-snug max-w-[16ch]">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Bottom Strip: Supplementary Figures to be supplied by BVH (compact dashed strip matching ss1) */}
          <div className="bg-[#fffaf4] rounded-xl px-5 py-3.5 border border-dashed border-[#cfc3b5] flex items-start gap-3">
            <Search className="w-4 h-4 text-[#5A5A5A] flex-shrink-0 mt-1" />
            <div className="text-xs sm:text-sm text-[#5A5A5A] leading-relaxed flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <span className="font-semibold text-[#2D4387] uppercase tracking-wider text-xs">
                Figures to be supplied by BVH:
              </span>
              {BVH_SUPPLIED_PLACEHOLDERS.map((pl, idx) => (
                <span key={idx} className="inline-flex items-center gap-1.5">
                  <span className="font-medium text-[#1A1A1A]">{pl.label}:</span>
                  <span className="font-mono text-xs text-[#8E201A] bg-[#f8e9e7] px-1.5 py-0.5 rounded font-semibold">
                    {pl.placeholder}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AnimatedCounter({ end, suffix }: { end: number; suffix: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1400;
    const stepTime = 20;
    const totalSteps = duration / stepTime;
    const increment = end / totalSteps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [end]);

  return <span>{count.toLocaleString()}{suffix}</span>;
}
