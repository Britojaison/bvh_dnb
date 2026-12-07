import {
  ClipboardList,
  FileText,
  CheckSquare,
  GraduationCap,
  ArrowRight,
  ChevronRight,
} from "lucide-react";

const ASSESSMENT_STAGES = [
  {
    icon: ClipboardList,
    title: "Internal assessment",
    desc: "Conducted by the institute on lines similar to the Formative Assessment Test, in the years the FAT does not fall.",
  },
  {
    icon: FileText,
    title: "Formative Assessment Test (FAT)",
    desc: "Centralised, conducted by NBEMS; second year for three-year courses, first year for two-year courses; a theory examination followed by workplace-based assessment.",
  },
  {
    icon: CheckSquare,
    title: "Thesis acceptance",
    desc: "The thesis is assessed by NBEMS subject experts; acceptance is a prerequisite for the Final Examination.",
    note: "Diploma programmes excepted.",
  },
  {
    icon: GraduationCap,
    title: "Final (Exit) Examination",
    desc: "Theory papers plus a practical examination of clinical cases, OSCE and viva-voce, conducted by NBEMS on a standardised national pattern.",
  },
];

export default function AssessmentSection() {
  return (
    <section id="assessment" className="py-16 sm:py-20 bg-[#F7F0E8] scroll-mt-20 border-b border-[#dfe3ec]">
      <div className="w-full px-6 sm:px-10 lg:px-12">
        <div>
          {/* Section Heading */}
          <div className="max-w-4xl mb-8">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
              Assessment &amp; Examinations
            </h2>
            <span className="bvh-rule" />
          </div>

          {/* Four-Stage Assessment Chain matching ss1 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 mb-6">
            {ASSESSMENT_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              return (
                <div
                  key={idx}
                  className="relative bg-white p-5 sm:p-6 rounded-2xl border border-[#dfe3ec] flex flex-col items-start gap-2.5"
                >
                  <span className="w-10 h-10 bvh-ring flex-shrink-0 mb-1">
                    <Icon className="w-4 h-4 text-[#2D4387]" />
                  </span>
                  <h3 className="font-sans font-semibold text-[16px] text-[#2D4387] leading-snug">
                    {stage.title}
                  </h3>
                  <p className="text-sm text-[#333333] leading-relaxed">
                    {stage.desc}
                    {stage.note && (
                      <>
                        {" "}
                        <em>{stage.note}</em>
                      </>
                    )}
                  </p>

                  {idx < ASSESSMENT_STAGES.length - 1 && (
                    <span className="hidden lg:flex absolute -right-5 top-1/2 -translate-y-1/2 text-[#3C84C1] pointer-events-none z-10">
                      <ArrowRight className="w-4 h-4 stroke-[2.2]" />
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Open Collapsible Copy matching ss1 */}
          <details open className="group">
            <summary className="cursor-pointer font-semibold text-sm sm:text-[15px] text-[#2D4387] hover:text-[#3C84C1] list-none inline-flex items-center gap-1.5 select-none mb-4">
              <ChevronRight className="w-4 h-4 transition-transform group-open:rotate-90" />
              <span>Assessment &amp; examinations</span>
            </summary>

            <div className="space-y-6 max-w-5xl">
              <div>
                <h3 className="font-serif font-semibold text-xl sm:text-[22px] text-[#2D4387] mb-3">
                  Formative assessment
                </h3>
                <ul className="list-disc pl-5 space-y-2.5 text-base sm:text-[17px] text-[#1A1A1A] leading-relaxed">
                  <li>
                    A centralised Formative Assessment Test (FAT) is conducted by NBEMS - during the 2nd year for 3-year courses and the 1st year for 2-year courses - comprising a theory examination followed by workplace-based assessment.
                  </li>
                  <li>
                    In the other years of training, the institute conducts internal assessments on lines similar to the FAT.
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-serif font-semibold text-xl sm:text-[22px] text-[#2D4387] mb-3">
                  Summative assessment (exit examination)
                </h3>
                <ul className="list-disc pl-5 space-y-2.5 text-base sm:text-[17px] text-[#1A1A1A] leading-relaxed">
                  <li>
                    The DNB/DrNB Final Examination comprises a theory examination and a practical/clinical examination, conducted by NBEMS on a standardised national pattern using multiple assessment tools.
                  </li>
                  <li>
                    For applicable Direct 6-year DrNB courses, a Part-I and a Part-II (Final) examination structure applies.
                  </li>
                </ul>
              </div>

              <p className="text-base sm:text-[17px] text-[#1A1A1A] leading-relaxed">
                Eligibility to appear for the Final Examination depends on satisfactory completion of training, the logbook, and acceptance of the thesis (see below).
              </p>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
