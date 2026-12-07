import { FileText, Tag, ShieldCheck, ClipboardList } from "lucide-react";

const FEE_BADGES = [
  { icon: FileText, label: "Fees are fixed and collected by NBEMS" },
  { icon: Tag, label: "Uniform across all accredited institutions" },
  { icon: ShieldCheck, label: "No capitation fee, security deposit or bond" },
  { icon: ClipboardList, label: "No management quota, no institutional entrance test" },
];

export default function FeesSection() {
  return (
    <section id="fees" className="py-16 sm:py-20 bg-white scroll-mt-20 border-b border-[#dfe3ec]">
      <div className="w-full px-6 sm:px-10 lg:px-12">
        <div>
          {/* Section Heading */}
          <div className="max-w-4xl mb-8">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
              Fees &amp; Financial Transparency
            </h2>
            <span className="bvh-rule" />
          </div>

          {/* 4-Card Transparency Badge Row matching ss1 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {FEE_BADGES.map((badge, idx) => {
              const Icon = badge.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#F7F0E8] rounded-2xl p-5 border border-[#efe6da] flex flex-col items-center text-center gap-3"
                >
                  <span className="w-11 h-11 bvh-ring flex-shrink-0">
                    <Icon className="w-4 h-4 text-[#2D4387]" />
                  </span>
                  <p className="font-semibold text-[#2D4387] text-sm sm:text-[15px] leading-snug max-w-[24ch]">
                    {badge.label}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Intro Prose + Bullet List matching ss1 */}
          <div className="max-w-4xl mb-8 text-base sm:text-[17px] text-[#1A1A1A] font-normal leading-relaxed">
            <p className="mb-4">
              Course fees for NBEMS programmes are standardised nationally, fixed and collected by NBEMS - they are uniform across accredited institutions for a given session.
            </p>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                Fee heads comprise tuition, library and annual appraisal charges, plus accommodation charges (only where accommodation is provided) and GST at the prevailing rate.
              </li>
              <li>
                Indicative amounts:{" "}
                <span className="text-[#8E201A] bg-[#f8e9e7] px-1.5 py-0.5 rounded text-sm">
                  [ insert current figures as per the latest NBEMS bulletin - verify. The NBEMS manuals in our project quote differing tuition figures, so the published number must be confirmed before going live. ]
                </span>
              </li>
              <li>
                Accredited hospitals cannot charge any capitation fee, security deposit, security bond or caution deposit in any form - an important assurance of fair, transparent admission.
              </li>
            </ul>
          </div>

          {/* Caption above table matching ss1 */}
          <h3 className="font-serif font-semibold text-sm sm:text-base text-[#2D4387] mb-2.5">
            Fees as fixed by NBEMS
          </h3>

          {/* Clean Striped Fees Table matching ss1 */}
          <div className="bg-white rounded-xl border border-[#dfe3ec] overflow-hidden mb-3">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm sm:text-[15px] min-w-[500px]">
                <thead>
                  <tr className="bg-[#2D4387] text-white font-sans font-semibold">
                    <th className="py-3.5 px-5">Fee Head</th>
                    <th className="py-3.5 px-5 text-right">Amount (Per Annum)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#dfe3ec] text-[#1A1A1A]">
                  <tr className="even:bg-[#f6f7fb] hover:bg-[#EAEDF5] transition">
                    <td className="py-3.5 px-5 font-medium text-[#1A1A1A]">Tuition Fees</td>
                    <td className="py-3.5 px-5 text-right">
                      <span className="text-[#8E201A] bg-[#f8e9e7] px-2 py-0.5 rounded text-sm">
                        [ To be confirmed - as fixed by NBEMS ]
                      </span>
                    </td>
                  </tr>
                  <tr className="even:bg-[#f6f7fb] hover:bg-[#EAEDF5] transition">
                    <td className="py-3.5 px-5 font-medium text-[#1A1A1A]">Library &amp; Learning Resources</td>
                    <td className="py-3.5 px-5 text-right">
                      <span className="text-[#8E201A] bg-[#f8e9e7] px-2 py-0.5 rounded text-sm">
                        [ Standard NBEMS head ]
                      </span>
                    </td>
                  </tr>
                  <tr className="even:bg-[#f6f7fb] hover:bg-[#EAEDF5] transition">
                    <td className="py-3.5 px-5 font-medium text-[#1A1A1A]">Annual Appraisal Charges</td>
                    <td className="py-3.5 px-5 text-right">
                      <span className="text-[#8E201A] bg-[#f8e9e7] px-2 py-0.5 rounded text-sm">
                        [ Standard NBEMS head ]
                      </span>
                    </td>
                  </tr>
                  <tr className="even:bg-[#f6f7fb] hover:bg-[#EAEDF5] transition">
                    <td className="py-3.5 px-5 font-medium text-[#1A1A1A]">Accommodation Charges</td>
                    <td className="py-3.5 px-5 text-right">
                      <span className="text-[#8E201A] bg-[#f8e9e7] px-2 py-0.5 rounded text-sm">
                        [ Where provided; strictly capped per NBEMS ]
                      </span>
                    </td>
                  </tr>
                  <tr className="even:bg-[#f6f7fb] hover:bg-[#EAEDF5] transition">
                    <td className="py-3.5 px-5 font-medium text-[#1A1A1A]">GST</td>
                    <td className="py-3.5 px-5 text-right text-[#5A5A5A]">
                      At prevailing statutory rate
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-xs text-[#5A5A5A] italic text-right">
            * Note: fees as fixed by NBEMS.
          </p>
        </div>
      </div>
    </section>
  );
}
