import {
  BookOpen,
  MessageSquare,
  FileText,
  Scale,
  Upload,
  Globe,
  Calendar,
  CheckSquare,
  Pencil,
  FlaskConical,
  Users,
  Award,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  ArrowDown,
} from "lucide-react";

const SERPENTINE_STEPS = [
  { num: "1", icon: BookOpen, label: "Research methodology and thesis-guidelines training", gridPos: "lg:col-start-1 lg:row-start-1", arrow: "right" as const },
  { num: "2", icon: MessageSquare, label: "Guide-led follow-up on progress", gridPos: "lg:col-start-2 lg:row-start-1", arrow: "right" as const },
  { num: "3", icon: FileText, label: "Study documents submitted to the Ethics Committee", gridPos: "lg:col-start-3 lg:row-start-1", arrow: "right" as const },
  { num: "4", icon: Scale, label: "Scientific Research Committee and Biomedical Ethics Committee review", gridPos: "lg:col-start-4 lg:row-start-1", arrow: "right" as const },
  { num: "5", icon: Upload, label: "Thesis submitted on the NBEMS portal", gridPos: "lg:col-start-5 lg:row-start-1", arrow: "down" as const },
  { num: "6", icon: Globe, label: "CTRI registration of the study", gridPos: "lg:col-start-5 lg:row-start-2", arrow: "left" as const },
  { num: "7", icon: Calendar, label: "Progress review with the guide", gridPos: "lg:col-start-4 lg:row-start-2", arrow: "left" as const },
  { num: "8", icon: CheckSquare, label: "Final thesis submission", gridPos: "lg:col-start-3 lg:row-start-2", arrow: "left" as const },
  { num: "9", icon: Pencil, label: "Manuscript-writing training for publication", gridPos: "lg:col-start-2 lg:row-start-2", arrow: null },
];

const TIER_1: { icon: typeof ShieldCheck; label: string; sublabel?: string }[] = [
  { icon: FlaskConical, label: "Medical Research Department" },
  { icon: Scale, label: "Registered Ethics Committees" },
  { icon: Users, label: "Scientific Research Committee" },
  { icon: Award, label: "GCP-trained investigators" },
];

const TIER_2: { icon: typeof ShieldCheck; label: string; sublabel?: string }[] = [
  {
    icon: ShieldCheck,
    label: "Recognised as a Scientific and Industrial Research Organisation (SIRO)",
    sublabel: "Valid up to 31 March 2029",
  },
  {
    icon: CheckSquare,
    label: "Ethics Committee registered with the Drugs Controller General of India",
    sublabel: "Registration No. ECR/396/Inst/MH/2013/RR-24",
  },
  {
    icon: Award,
    label: "NABH Ethics Committee accreditation",
    sublabel: "Valid up to 4 March 2027",
  },
  { icon: Globe, label: "Registered with the US Food and Drug Administration" },
];

const TIER_3: { icon: typeof ShieldCheck; label: string; sublabel?: string }[] = [
  { icon: FileText, label: "Protocol development" },
  { icon: Scale, label: "Ethics approval" },
  { icon: Globe, label: "CTRI registration" },
  { icon: Pencil, label: "Analysis and writing" },
  { icon: BookOpen, label: "Publication in indexed journals" },
];

export default function ThesisResearchSection() {
  return (
    <section id="thesis" className="py-16 sm:py-20 bg-white scroll-mt-20 border-b border-[#dfe3ec]">
      <div className="w-full px-6 sm:px-10 lg:px-12">
        <div>
          {/* Section Heading */}
          <div className="max-w-4xl mb-6">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
              Thesis &amp; Research
            </h2>
            <span className="bvh-rule" />
          </div>

          {/* Approved Intro Prose + Bullet List matching ss1 */}
          <div className="max-w-4xl text-base sm:text-[17px] text-[#1A1A1A] leading-relaxed mb-10">
            <p className="mb-4">
              A thesis is an integral, mandatory component of DNB and DrNB training (diploma and FNB programmes excepted). At BVH, residents are supported through every stage by a dedicated team and the institute&apos;s Medical Research Department:
            </p>
            <ul className="list-disc pl-5 space-y-2.5 mb-5">
              <li>Structured training in research methodology and biostatistics as part of the academic calendar.</li>
              <li>Protocol development and review, with approval from BVH&apos;s registered Ethics Committee(s).</li>
              <li>Guidance on data, documentation, analysis and writing, leading to timely submission of the thesis to NBEMS.</li>
              <li>Theses are assessed by NBEMS subject experts; an accepted thesis receives a Thesis Acceptance (TAC), which is a prerequisite for eligibility for the Final Examination.</li>
              <li>Support for publishing thesis-based work in indexed journals - building each resident&apos;s academic profile.</li>
            </ul>
            <p>
              Bhaktivedanta Hospital &amp; Research Institute has contributed 268 research publications (181 international), with 10 sponsored clinical trials and 10 investigator-initiated trials currently ongoing, and a research team of 11 employees and 21 students/interns.
            </p>
          </div>

          {/* 9-Step Serpentine Workflow matching ss1 & ss2 */}
          <div className="mb-12">
            <h3 className="font-serif font-semibold text-xl sm:text-[22px] text-[#2D4387] mb-6">
              From Protocol to Publication - Thesis Support at Bhaktivedanta Hospital
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 lg:grid-rows-2 gap-4 lg:gap-x-7 lg:gap-y-8">
              {SERPENTINE_STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.num}
                    className={`relative bg-[#F7F0E8] rounded-xl p-4 sm:p-5 flex flex-col items-start gap-2.5 h-full min-h-[124px] ${step.gridPos}`}
                  >
                    <span className="absolute -top-2.5 -left-2.5 w-6 h-6 rounded-full bg-[#2D4387] text-white text-xs font-bold flex items-center justify-center shadow-sm">
                      {step.num}
                    </span>
                    <span className="bvh-ring w-9 h-9 flex-shrink-0">
                      <Icon className="w-4 h-4 text-[#2D4387]" />
                    </span>
                    <p className="font-semibold text-[#2D4387] text-[13.5px] leading-snug">
                      {step.label}
                    </p>

                    {step.arrow === "right" && (
                      <span className="hidden lg:flex absolute -right-5 top-1/2 -translate-y-1/2 text-[#3C84C1] pointer-events-none">
                        <ArrowRight className="w-4 h-4 stroke-[2.2]" />
                      </span>
                    )}
                    {step.arrow === "left" && (
                      <span className="hidden lg:flex absolute -left-5 top-1/2 -translate-y-1/2 text-[#3C84C1] pointer-events-none">
                        <ArrowLeft className="w-4 h-4 stroke-[2.2]" />
                      </span>
                    )}
                    {step.arrow === "down" && (
                      <span className="hidden lg:flex absolute left-1/2 -bottom-6 -translate-x-1/2 text-[#3C84C1] pointer-events-none">
                        <ArrowDown className="w-4 h-4 stroke-[2.2]" />
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-6 bg-[#F7F0E8] rounded-xl px-5 py-3.5 text-center text-sm sm:text-[15px] text-[#1A1A1A] border border-[#efe6da]">
              Supported end to end by the Medical Research Department and a faculty guide. An accepted thesis receives NBEMS Thesis Acceptance, which is a prerequisite for the Final Examination.
            </div>
          </div>

          {/* 3-Tier Research Environment matching ss2 & ss3 */}
          <div>
            <h3 className="font-serif font-semibold text-xl sm:text-[22px] text-[#2D4387] mb-5">
              The Research Environment You Will Train In
            </h3>

            {/* Tier 1 */}
            <div>
              <span className="block text-[11px] font-bold tracking-wider uppercase text-[#3C84C1] mb-2.5">
                Tier 1 &middot; The People and Structures
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {TIER_1.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="bg-[#F7F0E8] rounded-xl p-4 flex items-center gap-3"
                    >
                      <span className="bvh-ring w-10 h-10 flex-shrink-0">
                        <Icon className="w-4 h-4 text-[#2D4387]" />
                      </span>
                      <div>
                        <span className="font-semibold text-[#2D4387] text-sm leading-snug block">
                          {item.label}
                        </span>
                        {item.sublabel && (
                          <span className="text-xs text-[#5A5A5A] mt-0.5 block">
                            {item.sublabel}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-center my-3">
              <ArrowDown className="w-5 h-5 text-[#3C84C1]" />
            </div>

            {/* Tier 2 */}
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <span className="text-[11px] font-bold tracking-wider uppercase text-[#3C84C1]">
                  Tier 2 &middot; The Recognitions
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {TIER_2.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="bg-white rounded-xl p-4 border border-[#2D4387]/35 flex items-center gap-3"
                    >
                      <span className="bvh-ring w-10 h-10 flex-shrink-0">
                        <Icon className="w-4 h-4 text-[#2D4387]" />
                      </span>
                      <div>
                        <span className="font-semibold text-[#2D4387] text-sm leading-snug block">
                          {item.label}
                        </span>
                        {item.sublabel && (
                          <span className="text-xs text-[#5A5A5A] mt-0.5 block">
                            {item.sublabel}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-center my-3">
              <ArrowDown className="w-5 h-5 text-[#3C84C1]" />
            </div>

            {/* Tier 3 */}
            <div>
              <span className="block text-[11px] font-bold tracking-wider uppercase text-[#3C84C1] mb-2.5">
                Tier 3 &middot; What It Gives a Resident
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {TIER_3.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="bg-[#EAEDF5] rounded-xl p-4 flex items-center gap-3"
                    >
                      <span className="bvh-ring w-10 h-10 flex-shrink-0">
                        <Icon className="w-4 h-4 text-[#2D4387]" />
                      </span>
                      <div>
                        <span className="font-semibold text-[#2D4387] text-sm leading-snug block">
                          {item.label}
                        </span>
                        {item.sublabel && (
                          <span className="text-xs text-[#5A5A5A] mt-0.5 block">
                            {item.sublabel}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
