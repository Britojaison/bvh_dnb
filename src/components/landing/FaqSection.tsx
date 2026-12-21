"use client";

import { useState } from "react";
import { ChevronDown, MessageSquare } from "lucide-react";

interface FaqItem {
  q: string;
  a: string;
}

const FAQS: FaqItem[] = [
  {
    q: "Is the DNB/DrNB equivalent to MD/MS or DM/MCh?",
    a: "Yes - NBEMS qualifications are recognised nationally and treated as equivalent to the corresponding MD/MS or DM/MCh for the purposes prescribed by the Government of India, including specialist and teaching posts.",
  },
  {
    q: "How are admissions decided?",
    a: "Purely on merit, through NEET-PG / NEET-SS / DNB-PDCET and centralised counselling. There is no institutional entrance test and no management quota.",
  },
  {
    q: "Is a stipend paid?",
    a: "Yes - a stipend is compulsory and paid for the full duration of training. See the Stipend section above for the year-wise monthly stipend.",
  },
  {
    q: "Can the hospital charge a bond or capitation fee?",
    a: "No. NBEMS rules prohibit any capitation fee, security deposit or bond at accredited institutions.",
  },
  {
    q: "Is accommodation provided?",
    a: "Yes. Shared hostel accommodation is available near the hospital premises. Hostel fees are included in the academic fees, and no additional charges are applicable.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 sm:py-20 bg-[#F7F0E8] scroll-mt-20 border-b border-[#dfe3ec]">
      <div className="w-full px-6 sm:px-10 lg:px-12">
        <div>
          {/* Section Heading */}
          <div className="mb-8">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
              Frequently Asked Questions
            </h2>
            <span className="bvh-rule" />
            <p className="text-sm text-[#5A5A5A] mt-3">
              Common queries from prospective residents regarding admissions, qualifications, stipends, and policies.
            </p>
          </div>

          {/* Unified Accordion Card matching ss1 */}
          <div className="bg-white rounded-2xl border border-[#dfe3ec] overflow-hidden divide-y divide-[#dfe3ec]">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={idx}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full py-3.5 px-5 sm:px-6 text-left flex items-center justify-between hover:bg-[#EAEDF5]/40 transition focus-visible:outline-2 focus-visible:outline-[#3C84C1]"
                  >
                    <span className="font-sans font-semibold text-[15px] sm:text-base text-[#2D4387] pr-4 flex items-center gap-3.5">
                      <MessageSquare className="w-4 h-4 text-[#2D4387] flex-shrink-0" />
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#2D4387] flex-shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#3C84C1]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 sm:px-14 pb-5 pt-4 text-sm sm:text-[15px] text-[#1A1A1A] leading-relaxed bg-[#EAEDF5]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
