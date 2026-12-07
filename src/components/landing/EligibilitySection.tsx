"use client";

import { useState, useRef } from "react";

const ELIGIBILITY_TABS = [
  {
    id: "broad-specialty",
    label: "Broad-specialty DNB and Diploma (Post-MBBS)",
    points: [
      "MBBS degree recognised under the NMC Act, 2019 / the erstwhile Indian Medical Council Act, 1956.",
      "Valid permanent or provisional registration with the NMC / State Medical Council.",
      "Completion of the compulsory rotating internship.",
      "A qualifying rank in NEET-PG for the relevant admission session.",
    ],
  },
  {
    id: "super-specialty",
    label: "Super-specialty DrNB (Urology, Cardiology)",
    points: [
      "A recognised postgraduate qualification (MD / MS / DNB) in the prescribed feeder specialty, with permanent MBBS registration.",
      "A qualifying rank in NEET-SS for the relevant admission session.",
    ],
  },
  {
    id: "post-diploma",
    label: "Post-diploma DNB (where offered)",
    points: [
      "A recognised diploma in the relevant specialty, with valid registration.",
      "A qualifying rank in DNB-PDCET for the relevant admission session.",
    ],
  },
];

export default function EligibilitySection() {
  const [activeTab, setActiveTab] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = (idx + 1) % ELIGIBILITY_TABS.length;
      setActiveTab(next);
      tabRefs.current[next]?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = (idx - 1 + ELIGIBILITY_TABS.length) % ELIGIBILITY_TABS.length;
      setActiveTab(prev);
      tabRefs.current[prev]?.focus();
    }
  };

  const current = ELIGIBILITY_TABS[activeTab];

  return (
    <section id="eligibility" className="py-16 sm:py-20 bg-white scroll-mt-20 border-b border-[#dfe3ec]">
      <div className="w-full px-6 sm:px-10 lg:px-12">
        <div>
          {/* Section Heading */}
          <div className="max-w-3xl mb-8">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
              Eligibility
            </h2>
            <span className="bvh-rule" />
          </div>

          {/* 3-Tab Eligibility Selector matching ss1 */}
          <div
            role="tablist"
            aria-label="Eligibility categories"
            className="flex flex-wrap gap-2 sm:gap-4 border-b-2 border-[#dfe3ec] mb-6"
          >
            {ELIGIBILITY_TABS.map((tab, idx) => {
              const isSelected = activeTab === idx;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`eligibility-panel-${tab.id}`}
                  id={`eligibility-tab-${tab.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveTab(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={`py-3 px-3 sm:px-4 text-sm sm:text-[15px] font-semibold border-b-[3px] -mb-[2px] transition cursor-pointer ${
                    isSelected
                      ? "text-[#2D4387] border-[#E08538]"
                      : "text-[#5A5A5A] border-transparent hover:text-[#2D4387]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Active Tab Panel Bullet List */}
          <div
            role="tabpanel"
            id={`eligibility-panel-${current.id}`}
            aria-labelledby={`eligibility-tab-${current.id}`}
            className="mb-6"
          >
            <ul className="list-disc pl-5 space-y-2.5 text-base sm:text-[17px] text-[#1A1A1A] leading-relaxed">
              {current.points.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
          </div>

          {/* Exact Note from the document below the bullets */}
          <p className="text-sm sm:text-base text-[#5A5A5A] italic leading-relaxed max-w-5xl">
            Note: Candidates already pursuing a DrNB/DM/MCh are not eligible to take up another super-specialty seat for the duration of the course already joined. Age and other criteria are as per the prevailing NBEMS bulletin.{" "}
            <span className="not-italic text-[#8E201A] bg-[#f8e9e7] px-1.5 py-0.5 rounded text-sm">
              [ Confirm any institute-specific eligibility notes. ]
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
