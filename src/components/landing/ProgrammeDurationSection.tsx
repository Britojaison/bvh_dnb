import {
  Stethoscope,
  FileText,
  Monitor,
  HeartPulse,
  ChevronRight,
} from "lucide-react";

const DURATION_ROWS = [
  { type: "Broad-specialty DNB (Post-MBBS)", duration: "3 years", icon: Stethoscope },
  { type: "Broad-specialty DNB (Post-diploma)", duration: "2 years", icon: FileText },
  { type: "Diploma (e.g. Radio Diagnosis)", duration: "2 years", icon: Monitor },
  { type: "Super-specialty DrNB (Post-MD/MS/DNB)", duration: "3 years", icon: HeartPulse },
];

export default function ProgrammeDurationSection() {
  return (
    <section id="training-structure" className="py-16 sm:py-20 bg-white scroll-mt-20 border-b border-[#dfe3ec]">
      <div className="w-full px-6 sm:px-10 lg:px-12">
        <div>
          {/* Section Heading */}
          <div className="max-w-4xl mb-8">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
              Programme Duration &amp; Training Structure
            </h2>
            <span className="bvh-rule" />
            <p className="text-sm sm:text-base text-[#5A5A5A] mt-3">
              National standard durations and competency-based academic delivery prescribed by NBEMS.
            </p>
          </div>

          {/* Full-width Proportional Duration Bars matching ss1 */}
          <div className="bg-[#F7F0E8] rounded-2xl p-5 sm:p-7 border border-[#efe6da] space-y-3.5 mb-4">
            {DURATION_ROWS.map((row, idx) => {
              const Icon = row.icon;
              const isTwoYear = row.duration.startsWith("2");
              return (
                <div
                  key={idx}
                  className="grid grid-cols-1 md:grid-cols-[44px_minmax(0,280px)_minmax(0,1fr)] gap-3 md:gap-4 items-center"
                >
                  <span className="hidden md:inline-flex w-11 h-11 bvh-ring flex-shrink-0">
                    <Icon className="w-4 h-4 text-[#2D4387]" />
                  </span>
                  <span className="font-semibold text-[#1A1A1A] text-sm sm:text-[15px] leading-snug">
                    {row.type}
                  </span>
                  <div className="w-full bg-white rounded-lg h-9 overflow-hidden">
                    <div
                      className={`h-full bg-[#2D4387] rounded-lg flex items-center justify-end px-3.5 text-white font-semibold text-sm ${
                        isTwoYear ? "w-2/3" : "w-full"
                      }`}
                    >
                      {row.duration}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-xs sm:text-sm text-[#5A5A5A] italic leading-relaxed mb-6">
            Note: Training period is counted from the date of joining. Excess leave beyond prescribed NBEMS guidelines extends the course duration accordingly.
          </p>

          {/* How training is delivered matching ss2 */}
          <details open className="group">
            <summary className="cursor-pointer font-semibold text-sm sm:text-[15px] text-[#2D4387] hover:text-[#3C84C1] list-none inline-flex items-center gap-1.5 select-none mb-4">
              <ChevronRight className="w-4 h-4 transition-transform group-open:rotate-90" />
              <span>How training is delivered</span>
            </summary>

            <div className="mt-2">
              <h3 className="font-serif font-semibold text-2xl sm:text-[26px] text-[#2D4387] mb-4">
                How training is delivered
              </h3>
              <ul className="list-disc pl-5 space-y-3 text-base sm:text-[17px] text-[#1A1A1A] leading-relaxed max-w-5xl">
                <li>
                  Training follows the NBEMS-prescribed, competency-based curriculum for each specialty, with structured clinical postings and rotations.
                </li>
                <li>
                  A fixed weekly academic calendar in every department - bedside clinics, basic and grand rounds, case presentations, seminars and symposia, journal clubs, faculty teaching, central sessions, guest lectures, clinical audit, mortality meets and interdepartmental meetings.
                </li>
                <li>
                  Cross-cutting central sessions on basic sciences, biostatistics, research methodology, teaching methodology, health economics, and medical ethics and legal issues.
                </li>
                <li>
                  Every trainee maintains the mandatory e-Doctor Logbook of cases and academic activities, reviewed regularly by the assigned guide/mentor.
                </li>
              </ul>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
