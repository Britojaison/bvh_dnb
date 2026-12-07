"use client";

import { useEffect, useRef, useState } from "react";
import {
  Award,
  ClipboardList,
  CheckCircle,
  Hospital,
  ShieldCheck,
  ArrowRight,
  ChevronRight,
} from "lucide-react";

interface PathwayStepCardProps {
  num: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  showArrow?: boolean;
  delayMs: number;
  arrowDelayMs?: number;
  revealed: boolean;
}

function PathwayStepCard({
  num,
  icon: Icon,
  label,
  showArrow,
  delayMs,
  arrowDelayMs = 0,
  revealed,
}: PathwayStepCardProps) {
  return (
    <div
      style={{ transitionDelay: revealed ? `${delayMs}ms` : "0ms" }}
      className={`relative bg-[#F7F0E8] rounded-xl p-4 flex flex-col items-start gap-2.5 h-full min-h-[124px] transition-all duration-[450ms] ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
        revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2.5"
      }`}
    >
      <span className="absolute -top-2.5 -left-2.5 w-6 h-6 rounded-full bg-[#2D4387] text-white text-xs font-bold flex items-center justify-center shadow-sm">
        {num}
      </span>
      <span className="bvh-ring w-9 h-9 flex-shrink-0">
        <Icon className="w-4 h-4 text-[#2D4387]" />
      </span>
      <p className="font-semibold text-[#2D4387] text-[13.5px] leading-snug">
        {label}
      </p>
      {showArrow && (
        <span
          style={{ transitionDelay: revealed ? `${arrowDelayMs}ms` : "0ms" }}
          className={`hidden lg:flex absolute -right-5 top-1/2 -translate-y-1/2 text-[#3C84C1] pointer-events-none transition-opacity duration-300 ease-out motion-reduce:transition-none motion-reduce:opacity-100 ${
            revealed ? "opacity-100" : "opacity-0"
          }`}
        >
          <ArrowRight className="w-4 h-4 stroke-[2.2]" />
        </span>
      )}
    </div>
  );
}

export default function AdmissionPathway() {
  const [revealed, setRevealed] = useState(false);
  const pathwayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = pathwayRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const raf = requestAnimationFrame(() => setRevealed(true));
      return () => cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const track1 = [
    { num: "1", icon: Award, label: "Qualify NEET-PG", showArrow: true, delayMs: 0, arrowDelayMs: 150 },
    {
      num: "2",
      icon: ClipboardList,
      label: "Register for centralised counselling (MCC of DGHS)",
      showArrow: true,
      delayMs: 150,
      arrowDelayMs: 300,
    },
    { num: "3", icon: CheckCircle, label: "Seat allotment", showArrow: false, delayMs: 300 },
  ];

  const track2 = [
    { num: "1", icon: Award, label: "Qualify NEET-SS", showArrow: true, delayMs: 0, arrowDelayMs: 150 },
    {
      num: "2",
      icon: ClipboardList,
      label: "Common MCC counselling for super-specialty seats",
      showArrow: true,
      delayMs: 150,
      arrowDelayMs: 300,
    },
    { num: "3", icon: CheckCircle, label: "Seat allotment", showArrow: false, delayMs: 300 },
  ];

  const converged = [
    {
      num: "4",
      icon: Hospital,
      label: "Report to Bhaktivedanta Hospital with original documents",
      showArrow: true,
      delayMs: 450,
      arrowDelayMs: 600,
    },
    {
      num: "5",
      icon: ShieldCheck,
      label: "Document verification and joining",
      showArrow: false,
      delayMs: 600,
    },
  ];

  return (
    <section id="admissions" className="py-16 sm:py-20 bg-[#F7F0E8] scroll-mt-20 border-b border-[#dfe3ec]">
      <div className="w-full px-6 sm:px-10 lg:px-12">
        <div>
          {/* Section Heading */}
          <div className="max-w-4xl mb-8">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
              Admission &amp; Counselling
            </h2>
            <span className="bvh-rule" />
            <p className="text-base sm:text-[17px] text-[#1A1A1A] mt-4 leading-relaxed">
              Admissions are entirely merit-based, through national entrance examinations and centralised counselling - there is no separate institutional entrance test and no management quota.
            </p>
          </div>

          {/* Two-Track Admission Stepper Card matching ss1 & HUB-ANI-02 */}
          <div ref={pathwayRef} className="bg-white p-6 sm:p-8 rounded-2xl border border-[#dfe3ec]">
            {/* Desktop Two-Track Converging Diagram */}
            <div className="hidden lg:grid lg:grid-cols-[minmax(0,3.2fr)_56px_minmax(0,1.7fr)] lg:grid-rows-2 gap-y-5 items-center">
              {/* Row 1: Track 1 */}
              <div className="col-start-1 row-start-1 grid grid-cols-[160px_minmax(0,1fr)] gap-4 items-center">
                <div>
                  <span className="block text-[11px] font-bold tracking-wider uppercase text-[#3C84C1]">
                    Track 1
                  </span>
                  <strong className="text-[15px] text-[#2D4387] leading-snug block">
                    Broad-specialty DNB and Diploma
                  </strong>
                </div>
                <div className="grid grid-cols-3 gap-6 items-stretch">
                  {track1.map((step) => (
                    <PathwayStepCard key={step.num} {...step} revealed={revealed} />
                  ))}
                </div>
              </div>

              {/* Row 2: Track 2 */}
              <div className="col-start-1 row-start-2 grid grid-cols-[160px_minmax(0,1fr)] gap-4 items-center">
                <div>
                  <span className="block text-[11px] font-bold tracking-wider uppercase text-[#3C84C1]">
                    Track 2
                  </span>
                  <strong className="text-[15px] text-[#2D4387] leading-snug block">
                    Super-specialty (Urology, Cardiology)
                  </strong>
                </div>
                <div className="grid grid-cols-3 gap-6 items-stretch">
                  {track2.map((step) => (
                    <PathwayStepCard key={step.num} {...step} revealed={revealed} />
                  ))}
                </div>
              </div>

              {/* Merge Y-Curve (draws in ahead of Step 4 at 400ms) */}
              <svg
                className="col-start-2 row-start-1 row-span-2 w-14 h-full min-h-[220px] motion-reduce:opacity-100"
                viewBox="0 0 60 200"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M0 50C35 50 25 100 60 100M0 150C35 150 25 100 60 100"
                  fill="none"
                  stroke="#3C84C1"
                  strokeWidth="2.5"
                  strokeDasharray="160"
                  strokeDashoffset={revealed ? 0 : 160}
                  style={{
                    transition: revealed
                      ? "stroke-dashoffset 350ms ease-out 380ms, opacity 200ms ease-out 380ms"
                      : "none",
                    opacity: revealed ? 1 : 0,
                  }}
                />
              </svg>

              {/* Converged Steps 4 & 5 */}
              <div className="col-start-3 row-start-1 row-span-2 grid grid-cols-2 gap-6 items-stretch">
                {converged.map((step) => (
                  <PathwayStepCard key={step.num} {...step} revealed={revealed} />
                ))}
              </div>
            </div>

            {/* Mobile / Tablet Stacked Two-Track Stepper */}
            <div className="lg:hidden space-y-6">
              <div>
                <span className="block text-[11px] font-bold tracking-wider uppercase text-[#3C84C1]">
                  Track 1
                </span>
                <strong className="text-[15px] text-[#2D4387] block mb-4">
                  Broad-specialty DNB and Diploma
                </strong>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {track1.map((step) => (
                    <PathwayStepCard key={step.num} {...step} showArrow={false} revealed={revealed} />
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-[11px] font-bold tracking-wider uppercase text-[#3C84C1]">
                  Track 2
                </span>
                <strong className="text-[15px] text-[#2D4387] block mb-4">
                  Super-specialty (Urology, Cardiology)
                </strong>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {track2.map((step) => (
                    <PathwayStepCard key={step.num} {...step} showArrow={false} revealed={revealed} />
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-[#dfe3ec]">
                <span className="block text-[11px] font-bold tracking-wider uppercase text-[#3C84C1] mb-4">
                  Verification &amp; Joining
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {converged.map((step) => (
                    <PathwayStepCard key={step.num} {...step} showArrow={false} revealed={revealed} />
                  ))}
                </div>
              </div>
            </div>

            {/* Merit Assurance Strip (reveals at 1.3s) */}
            <p
              style={{ transitionDelay: revealed ? "1300ms" : "0ms" }}
              className={`mt-6 bg-[#EAEDF5] rounded-xl text-center font-semibold text-[#2D4387] py-3.5 px-4 text-sm sm:text-[15px] transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
                revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1.5"
              }`}
            >
              Entirely merit-based. No institutional entrance test. No management quota. No capitation fee, security deposit or bond.
            </p>
          </div>

          {/* Collapsible Detailed Text matching ss1 bottom disclosure */}
          <details className="mt-4 group">
            <summary className="cursor-pointer font-semibold text-sm sm:text-[15px] text-[#2D4387] hover:text-[#3C84C1] list-none inline-flex items-center gap-1.5 select-none">
              <ChevronRight className="w-4 h-4 transition-transform group-open:rotate-90" />
              <span>Full admission &amp; counselling text</span>
            </summary>

            <div className="mt-4 space-y-6 bg-white p-6 sm:p-7 rounded-2xl border border-[#dfe3ec] text-sm text-[#1A1A1A]">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h3 className="font-serif font-semibold text-base text-[#2D4387] mb-2.5">
                    Broad-specialty DNB &amp; Diploma
                  </h3>
                  <ul className="list-disc pl-5 space-y-2 text-[#1A1A1A] leading-relaxed">
                    <li>Appear for and qualify NEET-PG.</li>
                    <li>
                      Participate in the centralised counselling conducted by the Medical Counselling Committee (MCC) of the DGHS, Ministry of Health &amp; Family Welfare - All-India Open NBEMS seats are allotted alongside the 50% All-India-Quota MD/MS/Diploma seats.
                    </li>
                    <li>
                      On allotment, report to BVH and join after verification of original documents.
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-serif font-semibold text-base text-[#2D4387] mb-2.5">
                    Super-specialty DrNB
                  </h3>
                  <ul className="list-disc pl-5 space-y-2 text-[#1A1A1A] leading-relaxed">
                    <li>Appear for and qualify NEET-SS.</li>
                    <li>
                      Participate in the common counselling conducted by the MCC of DGHS for DrNB and DM/MCh seats. DrNB super-specialty seats are All-India Open with no reservation.
                    </li>
                    <li>
                      On allotment, report to BVH for document verification and joining.
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-serif font-semibold text-base text-[#2D4387] mb-2.5">
                    Post-diploma DNB
                  </h3>
                  <ul className="list-disc pl-5 space-y-2 text-[#1A1A1A] leading-relaxed">
                    <li>
                      Appear for and qualify DNB-PDCET, followed by the counselling conducted by NBEMS.
                    </li>
                    <li>
                      Report to BVH on official allotment for credential verification.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-5 border-t border-[#dfe3ec]">
                <h4 className="font-serif font-semibold text-base text-[#2D4387] mb-3">
                  Seat categories (for awareness)
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-[#1A1A1A]">
                  <div className="p-4 rounded-xl bg-[#EAEDF5] border border-[#d3d9e8]">
                    <span className="font-semibold text-[#2D4387] block mb-1">All-India Open seats:</span>
                    <span className="text-[#333333]">The route applicable to candidates joining a private accredited institution such as BVH.</span>
                  </div>
                  <div className="p-4 rounded-xl bg-[#EAEDF5] border border-[#d3d9e8]">
                    <span className="font-semibold text-[#2D4387] block mb-1">In-service and Sponsored seats:</span>
                    <span className="text-[#333333]">Applicable at eligible Government / PSU / Railway / ESIC institutions for their in-service candidates.</span>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[#5A5A5A] pt-3 mt-3 leading-relaxed">
                  Reservation, where applicable, follows the Government of India&apos;s policy; the seat matrix and the detailed counselling handbook are published by MCC/NBEMS at the time of each counselling cycle.
                </p>
              </div>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
