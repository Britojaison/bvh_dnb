export default function ProgrammeOutcomesSection() {
  const outcomeSlots = [
    {
      figure: "95%",
      label: "Exit (Final) examination pass rate:",
      placeholder: "",
    },
    {
      figure: "39",
      label: "DNB / DrNB alumni trained to date:",
      placeholder: "",
    },
    {
      figure: "icon",
      label: "Resident research output: Thesis publications & presentations",
      placeholder: "",
    },
  ];

  return (
    <section id="outcomes" className="py-16 sm:py-20 bg-white scroll-mt-20 border-b border-[#dfe3ec]">
      <div className="w-full px-6 sm:px-10 lg:px-12">
        <div>
          {/* Section Heading */}
          <div className="max-w-4xl mb-8">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
              Programme Outcomes
            </h2>
            <span className="bvh-rule" />
            <p className="text-base sm:text-[17px] text-[#1A1A1A] mt-4 leading-relaxed">
              Our results speak to the quality of training at BVH.
            </p>
          </div>

          {/* Results Dashboard Slot matching ss1 */}
          <div className="bg-[#fffaf4] rounded-2xl p-6 sm:p-8 border border-dashed border-[#c9b28f] mb-8">
            <div className="mb-6">
              <span className="inline-block text-[11px] font-semibold text-[#8E201A] bg-white border border-dashed border-[#c9b28f] px-2.5 py-0.5 rounded">
                Institution-wide outcomes (to be supplied) &middot; [ BVH verified figures to be supplied ]
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
              {outcomeSlots.map((slot, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <div className={`w-28 h-28 rounded-full flex flex-col items-center justify-center mb-3.5 ${slot.placeholder ? "bg-[#D9DEEB] border-2 border-dashed border-[#2D4387]/50" : "bg-[#EAEDF5] border-2 border-[#2D4387]/30"}`}>
                    {slot.figure === "icon" ? (
                      <svg className="w-10 h-10 text-[#2D4387]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                      </svg>
                    ) : (
                      <span className="font-sans font-bold text-2xl text-[#2D4387] leading-none">
                        {slot.figure}
                      </span>
                    )}
                    {slot.placeholder && (
                      <span className="text-[10px] font-semibold tracking-wider uppercase text-[#5A5A5A] mt-1">
                        Placeholder
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-[#1A1A1A] leading-relaxed max-w-[28ch]">
                    <span className="font-semibold text-[#2D4387]">{slot.label}</span>
                    {slot.placeholder && (
                      <>
                        {" "}
                        <span className="text-[#8E201A] bg-[#f8e9e7] px-1.5 py-0.5 rounded text-xs">
                          {slot.placeholder}
                        </span>
                      </>
                    )}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Resident Achievements Card */}
          <div id="resident-achievements" className="p-6 bg-[#F7F0E8] rounded-2xl border border-[#efe6da] scroll-mt-24">
            <h3 className="font-serif font-semibold text-base sm:text-lg text-[#2D4387] mb-3">
              Resident achievements
            </h3>

            <div className="p-4 rounded-xl bg-white border border-[#dfe3ec] text-xs sm:text-sm text-[#1A1A1A]">
              <ul className="list-disc pl-5 space-y-2 leading-relaxed">
                <li>
                  Dr. Makbool Ali Agharia won 3rd prize for poster presentation at the Nephrology Semiweek Conference, 7-9 July 2023.
                </li>
                <li>
                  Dr. Samit Doshi won 2nd prize in the Bi-Monthly Scientific Meeting of Mumbai Urological Society, 25 February 2024.
                </li>
                <li>
                  Dr. Riddhi Jadhav received a Certificate of Commendation from NBEMS for her thesis, &ldquo;Study of Dyslipidemia in Overweight and Obese Children in Age Group 5-18 Years and its Correlation with Anthropometric Parameters and Visceral Fat&rdquo;, submitted towards the DNB Paediatrics degree.
                </li>
                <li>
                  Dr. Ashwath Vasudevan won 2nd prize for poster presentation at the MARDCON Conference, 13 June 2024.
                </li>
                <li>
                  Dr. Neha Nemani won 3rd prize in the IRA S. D. Deodhar Rheumatology Quiz 2026.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
