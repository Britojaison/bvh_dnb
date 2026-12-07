export default function ProgrammeOutcomesSection() {
  const outcomeSlots = [
    {
      figure: "00%",
      label: "Exit (Final) examination pass rate:",
      placeholder: "[ % - placeholder ]",
    },
    {
      figure: "000",
      label: "DNB / DrNB alumni trained to date:",
      placeholder: "[ number - placeholder ]",
    },
    {
      figure: "000",
      label: "Where our alumni are now:",
      placeholder: "[ notable placements, fellowships, faculty/consultant positions - placeholders ]",
    },
    {
      figure: "000",
      label: "Resident research output:",
      placeholder: "[ thesis publications / presentations - placeholder ]",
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

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              {outcomeSlots.map((slot, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <div className="w-28 h-28 rounded-full bg-[#D9DEEB] border-2 border-dashed border-[#2D4387]/50 flex flex-col items-center justify-center mb-3.5">
                    <span className="font-sans font-bold text-2xl text-[#2D4387] leading-none">
                      {slot.figure}
                    </span>
                    <span className="text-[10px] font-semibold tracking-wider uppercase text-[#5A5A5A] mt-1">
                      Placeholder
                    </span>
                  </div>
                  <p className="text-sm text-[#1A1A1A] leading-relaxed max-w-[28ch]">
                    <span className="font-semibold text-[#2D4387]">{slot.label}</span>{" "}
                    <span className="text-[#8E201A] bg-[#f8e9e7] px-1.5 py-0.5 rounded text-xs">
                      {slot.placeholder}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Resident Achievements Card (Seed Examples to be Expanded) */}
          <div className="p-6 bg-[#F7F0E8] rounded-2xl border border-[#efe6da]">
            <h3 className="font-serif font-semibold text-base sm:text-lg text-[#2D4387] mb-3">
              Resident achievements (seed examples to be expanded)
            </h3>

            <div className="p-4 rounded-xl bg-white border border-[#dfe3ec] space-y-2 text-xs sm:text-sm text-[#1A1A1A]">
              <p className="leading-relaxed">
                <strong className="text-[#2D4387]">Dr. [name]</strong> - <span>[award/recognition], [conference/year].</span>{" "}
                <span className="text-[#8E201A] italic">[ Replace and expand with the current, complete list. ]</span>
              </p>
              <p className="text-xs text-[#3C84C1] italic pt-2 border-t border-[#dfe3ec]">
                <em>[[ Pull forward the strongest, most recent achievements; refresh annually. ]]</em>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
