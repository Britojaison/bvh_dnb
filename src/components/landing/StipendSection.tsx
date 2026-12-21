import { GraduationCap, Layers, Award, FileText } from "lucide-react";

const STIPEND_ROWS = [
  {
    programme: "Primary DNB (post-MBBS)",
    year1: "Rs 82,769",
    year2: "Rs 83,303",
    year3: "Rs 83,837",
    icon: GraduationCap,
  },
  {
    programme: "Secondary DNB (post-diploma)",
    year1: "Rs 83,303",
    year2: "Rs 83,837",
    year3: "-",
    icon: Layers,
  },
  {
    programme: "Diploma",
    year1: "Rs 82,769",
    year2: "Rs 83,303",
    year3: "-",
    icon: FileText,
  },
  {
    programme: "DrNB (super-specialty)",
    year1: "Rs 95,000",
    year2: "Rs 97,000",
    year3: "Rs 1,00,000",
    icon: Award,
  },
];

export default function StipendSection() {
  return (
    <section id="stipend" className="py-16 sm:py-20 bg-[#F7F0E8] scroll-mt-20 border-b border-[#dfe3ec]">
      <div className="w-full px-6 sm:px-10 lg:px-12">
        <div>
          {/* Section Heading */}
          <div className="max-w-4xl mb-8">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
              Stipend
            </h2>
            <span className="bvh-rule" />
            <p className="text-base sm:text-[17px] text-[#1A1A1A] mt-4 leading-relaxed">
              Payment of stipend to NBEMS trainees is compulsory. As per NBEMS policy, the hospital pays at least the prescribed national minimum, or the applicable State Government rate, whichever is higher. The trainee is paid for the entire duration of training, including eligible leave.
            </p>
          </div>

          {/* Caption above table */}
          <h3 className="font-serif font-semibold text-sm sm:text-base text-[#2D4387] mb-2.5">
            Monthly Stipend
          </h3>

          {/* Stipend Table */}
          <div className="bg-white rounded-xl border border-[#dfe3ec] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[600px] text-sm sm:text-[15px]">
                <thead>
                  <tr className="bg-[#2D4387] text-white font-sans font-semibold">
                    <th className="py-3.5 px-5">Course</th>
                    <th className="py-3.5 px-5 text-right">1st Year</th>
                    <th className="py-3.5 px-5 text-right">2nd Year</th>
                    <th className="py-3.5 px-5 text-right">3rd Year</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#dfe3ec] text-[#1A1A1A]">
                  {STIPEND_ROWS.map((row, idx) => {
                    const Icon = row.icon;
                    const isNa = row.year3 === "-";
                    return (
                      <tr key={idx} className="even:bg-[#f6f7fb] hover:bg-[#EAEDF5] transition">
                        <td className="py-3.5 px-5 font-semibold text-[#2D4387]">
                          <div className="flex items-center gap-3">
                            <span className="bvh-ring w-9 h-9 flex-shrink-0">
                              <Icon className="w-4 h-4 text-[#2D4387]" />
                            </span>
                            <span>{row.programme}</span>
                          </div>
                        </td>
                        <td className="py-3.5 px-5 text-right font-bold text-[#1A1A1A] whitespace-nowrap">
                          {row.year1}
                        </td>
                        <td className="py-3.5 px-5 text-right font-bold text-[#1A1A1A] whitespace-nowrap">
                          {row.year2}
                        </td>
                        <td
                          className={`py-3.5 px-5 text-right whitespace-nowrap ${
                            isNa ? "text-[#5A5A5A] font-normal text-sm" : "font-bold text-[#1A1A1A]"
                          }`}
                        >
                          {row.year3}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
