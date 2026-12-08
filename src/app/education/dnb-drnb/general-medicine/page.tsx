"use client";

import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import SpecialtyPageHero from "@/components/SpecialtyPageHero";
import SpecialtyScopeSection from "@/components/SpecialtyScopeSection";
import Footer from "@/components/Footer";
import { PLACEHOLDER_IMAGE, DNB_PROGRAMMES } from "@/lib/constants";
import {
  Stethoscope,
  Award,
  Users,
  Calendar,
  Clock,
  BookOpen,
  Microscope,
  CheckCircle2,
  ChevronRight,
  User,
  Mail,
  Phone,
  MapPin,
  Building,
  Heart,
  Activity,
  Layers,
  Bed,
  Sparkles,
  FileText,
  Send,
  Video,
  Play,
  ChevronDown,
  Quote,
  ShieldCheck
} from "lucide-react";
import { useState } from "react";

// Section 7 Faculty Data from document
const HOD_DATA = {
  name: "Dr. Dhaval Dalal",
  designation: "HOD & Senior Consultant, Internal Medicine",
  qualification: "MD (Internal Medicine)",
  experience: "32 years+",
  photo: PLACEHOLDER_IMAGE,
};

const FACULTY_MEMBERS = [
  {
    name: "Dr. Suraj Purushotthaman",
    designation: "Consultant Internal Medicine and Chief Intensivist",
    qualification: "MD, DNB, EDIC (European Diploma in Intensive Care)",
    experience: "18 years+",
    photo: PLACEHOLDER_IMAGE,
  },
  {
    name: "Dr. Falguni Parikh",
    designation: "Senior Consultant, General Medicine",
    qualification: "MBBS, MD (General Medicine), DNB (General Medicine)",
    experience: "29 years+",
    photo: PLACEHOLDER_IMAGE,
  },
  {
    name: "Dr. Prashant Patil",
    designation: "Consultant Physician & Intensivist",
    qualification: "MBBS, DNB (Internal Medicine), FCPS, MD; Fellowship in General Infectious Diseases (CMC Vellore)",
    experience: "15 years+",
    photo: PLACEHOLDER_IMAGE,
  },
  {
    name: "Dr. Priyank Dumade",
    designation: "Consultant Physician & Intensivist",
    qualification: "MD (Medicine)",
    experience: "5 years+",
    photo: PLACEHOLDER_IMAGE,
  },
  {
    name: "Dr. Namrata Rao",
    designation: "Consultant, Internal Medicine",
    qualification: "MD (Internal Medicine)",
    experience: "12 years+",
    photo: PLACEHOLDER_IMAGE,
  },
  {
    name: "Dr. Swapnil Gautam",
    designation: "Consultant, General Medicine; Infectious Disease Specialist & Intensivist",
    qualification: "MD, DNB, MRCP (London), MRCPE (Edinburgh), MRCPS (Glasgow), PG Diploma in Infectious Diseases",
    experience: "14 years+",
    photo: PLACEHOLDER_IMAGE,
  },
  {
    name: "Dr. Pramodini Shankaran",
    designation: "Consultant Rheumatologist",
    qualification: "MD, Rheumatologist",
    experience: "25 years+",
    photo: PLACEHOLDER_IMAGE,
  },
];

// Section 8 Weekly Academic Schedule
const ACADEMIC_SCHEDULE = [
  { day: "Monday", activity: "Bedside clinics; basic rounds" },
  { day: "Tuesday", activity: "Intra-departmental meet; grand rounds; case presentation" },
  { day: "Wednesday", activity: "Faculty teaching; central session; guest lecture; mortality meet; clinical audit" },
  { day: "Thursday", activity: "Basic rounds" },
  { day: "Friday", activity: "Journal club; seminar / symposia" },
  { day: "Saturday", activity: "Thesis update; skills and procedures" },
];

export default function GeneralMedicineSpokePage() {
  const [activeTab, setActiveTab] = useState("all");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [openScheduleDay, setOpenScheduleDay] = useState<number | null>(0);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-grow">
        <SpecialtyPageHero title={"DNB General Medicine"} description={"Three-year, NBEMS-accredited broad-specialty training in Internal Medicine, blending evidence-based practice with comprehensive, patient-centred care."} />

        {/* 2. About the Department */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#dfe3ec]">
          <div className="w-full px-6 sm:px-10 lg:px-12">
            {/* Top 2-Col Prose + 16:9 Department Photo */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-7">
                <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
                  About the Department
                </h2>
                <span className="bvh-rule" />

                <div className="space-y-4 text-base sm:text-[17px] text-[#1A1A1A] leading-relaxed mt-5">
                  <p>
                    The Department of Internal Medicine at Bhaktivedanta Hospital &amp; Research Institute treats each patient as an individual, harmonising mainstream medical protocols with scientifically validated complementary modalities to achieve the best possible curative, promotive and rehabilitative outcomes. This integrative approach is particularly valuable in complex multi-organ disorders and chronic conditions, and is well received by patients.
                  </p>
                  <p>
                    The department brings together a strong blend of accomplished senior physicians with over three decades of experience and academically excellent younger physicians. The team provides comprehensive in-patient care for a broad range of medical conditions, with close interaction across the hospital&apos;s specialties and super-specialties.
                  </p>
                </div>

                <h3 className="font-serif font-semibold text-xl text-[#2D4387] mt-7 mb-3">
                  Integrated Medicine
                </h3>
                <p className="text-base sm:text-[17px] text-[#1A1A1A] leading-relaxed">
                  BVH offers an integrated, whole-person approach to care that recognises the connection between physical, mental, emotional and spiritual well-being. Conventional medical treatment is combined, where appropriate and evidence-based, with modalities such as Ayurveda, Yoga, Naturopathy, Homeopathy and Nutrition, tailored to the individual. By addressing root causes and recommending personalised lifestyle modification, the goal is durable improvement, especially in chronic disease - always prioritising patient safety.
                </p>
              </div>

              {/* Right: 16:9 Department Photo Card */}
              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden border border-[#dfe3ec] bg-[#EAEDF5] aspect-video">
                  <Image
                    src={PLACEHOLDER_IMAGE}
                    alt="Medical ward or medical ICU, showing scale and activity"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover opacity-40"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-5 bg-[#EAEDF5]/50">
                    <strong className="text-sm sm:text-base font-semibold text-[#2D4387] mb-1">
                      Medical ward or medical ICU, showing scale and activity
                    </strong>
                    <span className="text-xs text-[#5A5A5A]">
                      Photograph supplied by Bhaktivedanta Hospital &amp; Research Institute
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Integrated Medicine Wheel Diagram + Note matching ss2 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mt-12">
              <div className="lg:col-span-6 max-w-[460px] w-full mx-auto">
                <svg
                  viewBox="0 0 800 800"
                  className="w-full h-auto block font-sans"
                  role="img"
                  aria-label="Nutrition, Ayurveda, Yoga, Naturopathy, Homeopathy around Conventional care"
                >
                  <circle cx="400" cy="400" r="386" fill="none" stroke="#dfe3ec" strokeWidth="2" />

                  {/* Nutrition */}
                  <g>
                    <path d="M184.2,97.0 A372,372 0 0 1 615.8,97.0 L494.3,263.4 A166,166 0 0 0 305.7,263.4 Z" fill="#F7F0E8" stroke="#ffffff" strokeWidth="6" />
                    <circle cx="400" cy="108" r="28" fill="#ffffff" stroke="#E08538" strokeWidth="1.75" />
                    <g transform="translate(388, 96)">
                      <Heart className="w-6 h-6 text-[#2D4387]" />
                    </g>
                    <text x="400" y="168" textAnchor="middle" fill="#2D4387" fontSize="22" fontWeight="700">Nutrition</text>
                  </g>

                  {/* Ayurveda */}
                  <g>
                    <path d="M621.5,101.2 A372,372 0 0 1 754.9,511.6 L559.1,447.5 A166,166 0 0 0 500.8,268.1 Z" fill="#EAEDF5" stroke="#ffffff" strokeWidth="6" />
                    <circle cx="660.6" cy="297.3" r="28" fill="#ffffff" stroke="#E08538" strokeWidth="1.75" />
                    <g transform="translate(648.6, 285.3)">
                      <BookOpen className="w-6 h-6 text-[#2D4387]" />
                    </g>
                    <text x="660.6" y="357.3" textAnchor="middle" fill="#2D4387" fontSize="22" fontWeight="700">Ayurveda</text>
                  </g>

                  {/* Yoga */}
                  <g>
                    <path d="M752.7,518.3 A372,372 0 0 1 403.6,772.0 L404.0,566.0 A166,166 0 0 0 556.6,455.1 Z" fill="#F7F0E8" stroke="#ffffff" strokeWidth="6" />
                    <circle cx="561.1" cy="603.7" r="28" fill="#ffffff" stroke="#E08538" strokeWidth="1.75" />
                    <g transform="translate(549.1, 591.7)">
                      <Activity className="w-6 h-6 text-[#2D4387]" />
                    </g>
                    <text x="561.1" y="663.7" textAnchor="middle" fill="#2D4387" fontSize="22" fontWeight="700">Yoga</text>
                  </g>

                  {/* Naturopathy */}
                  <g>
                    <path d="M396.4,772.0 A372,372 0 0 1 47.3,518.3 L243.4,455.1 A166,166 0 0 0 396.0,566.0 Z" fill="#EAEDF5" stroke="#ffffff" strokeWidth="6" />
                    <circle cx="238.9" cy="603.7" r="28" fill="#ffffff" stroke="#E08538" strokeWidth="1.75" />
                    <g transform="translate(226.9, 591.7)">
                      <Sparkles className="w-6 h-6 text-[#2D4387]" />
                    </g>
                    <text x="238.9" y="663.7" textAnchor="middle" fill="#2D4387" fontSize="22" fontWeight="700">Naturopathy</text>
                  </g>

                  {/* Homeopathy */}
                  <g>
                    <path d="M45.1,511.6 A372,372 0 0 1 178.5,101.2 L299.2,268.1 A166,166 0 0 0 240.9,447.5 Z" fill="#F7F0E8" stroke="#ffffff" strokeWidth="6" />
                    <circle cx="139.4" cy="297.3" r="28" fill="#ffffff" stroke="#E08538" strokeWidth="1.75" />
                    <g transform="translate(127.4, 285.3)">
                      <Microscope className="w-6 h-6 text-[#2D4387]" />
                    </g>
                    <text x="139.4" y="357.3" textAnchor="middle" fill="#2D4387" fontSize="22" fontWeight="700">Homeopathy</text>
                  </g>

                  {/* Center Conventional Care */}
                  <circle cx="400" cy="400" r="154" fill="#2D4387" />
                  <circle cx="400" cy="400" r="142" fill="none" stroke="#E08538" strokeWidth="2.5" />
                  <text x="400" y="388" textAnchor="middle" fill="#ffffff" fontSize="28" fontWeight="700" style={{ fontFamily: "var(--font-serif)" }}>
                    Conventional
                  </text>
                  <text x="400" y="422" textAnchor="middle" fill="#ffffff" fontSize="28" fontWeight="700" style={{ fontFamily: "var(--font-serif)" }}>
                    care
                  </text>
                </svg>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <p className="p-5 sm:p-6 bg-[#EAEDF5] rounded-2xl text-sm sm:text-base text-[#1A1A1A] leading-relaxed">
                  A whole-person approach combining conventional treatment with evidence-based Ayurveda, Yoga, Naturopathy, Homeopathy and Nutrition, tailored to the individual.
                </p>
                <div className="p-4 sm:p-5 bg-[#F7F0E8] rounded-xl flex items-center gap-3.5">
                  <span className="w-10 h-10 bvh-ring flex-shrink-0">
                    <ShieldCheck className="w-4 h-4 text-[#2D4387]" />
                  </span>
                  <p className="font-semibold text-sm sm:text-[15px] text-[#2D4387]">
                    Patient safety governs every combination.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. The Programme at BVH (§3) */}
        <section id="programme-details" className="py-16 sm:py-20 bg-[#F7F0E8] scroll-mt-20 border-b border-[#dfe3ec]">
          <div className="w-full px-6 sm:px-10 lg:px-12">
            <div className="max-w-4xl mb-8">
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
                The Programme at BVH
              </h2>
            <span className="bvh-rule" />
            </div>

            {/* 7-Card Definition Grid matching ss1 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
              <div className="bg-white rounded-xl p-4 sm:p-5 border border-[#dfe3ec] border-t-[3px] border-t-[#E08538]">
                <span className="block text-xs text-[#5A5A5A] mb-1">Programme</span>
                <strong className="text-[15px] font-semibold text-[#2D4387]">DNB General Medicine</strong>
              </div>
              <div className="bg-white rounded-xl p-4 sm:p-5 border border-[#dfe3ec] border-t-[3px] border-t-[#E08538]">
                <span className="block text-xs text-[#5A5A5A] mb-1">Level</span>
                <strong className="text-[15px] font-semibold text-[#2D4387]">Broad specialty (Post-MBBS)</strong>
              </div>
              <div className="bg-white rounded-xl p-4 sm:p-5 border border-[#dfe3ec] border-t-[3px] border-t-[#E08538]">
                <span className="block text-xs text-[#5A5A5A] mb-1">Duration</span>
                <strong className="text-[15px] font-semibold text-[#2D4387]">3 years</strong>
              </div>
              <div className="bg-white rounded-xl p-4 sm:p-5 border border-[#dfe3ec] border-t-[3px] border-t-[#2D4387]">
                <span className="block text-xs text-[#5A5A5A] mb-1">Seats per session</span>
                <span className="inline-block text-sm font-semibold text-[#8E201A] bg-[#f8e9e7] px-1.5 py-0.5 rounded">[seats - placeholder]</span>
              </div>
              <div className="bg-white rounded-xl p-4 sm:p-5 border border-[#dfe3ec] border-t-[3px] border-t-[#2D4387]">
                <span className="block text-xs text-[#5A5A5A] mb-1">Entrance</span>
                <strong className="text-[15px] font-semibold text-[#2D4387]">NEET-PG</strong>
              </div>
              <div className="bg-white rounded-xl p-4 sm:p-5 border border-[#dfe3ec] border-t-[3px] border-t-[#2D4387]">
                <span className="block text-xs text-[#5A5A5A] mb-1">NBEMS accreditation status</span>
                <span className="inline-block text-sm font-semibold text-[#8E201A] bg-[#f8e9e7] px-1.5 py-0.5 rounded">[accredited since / validity - placeholder]</span>
              </div>
              <div className="bg-white rounded-xl p-4 sm:p-5 border border-[#dfe3ec] border-t-[3px] border-t-[#2D4387]">
                <span className="block text-xs text-[#5A5A5A] mb-1">Commencement session</span>
                <span className="inline-block text-sm font-semibold text-[#8E201A] bg-[#f8e9e7] px-1.5 py-0.5 rounded">[January / July - confirm]</span>
              </div>
            </div>

            {/* Note text */}
            <p className="text-sm sm:text-[15px] text-[#5A5A5A] italic leading-relaxed max-w-4xl">
              Admission is entirely merit-based through NEET-PG and centralised counselling (MCC of DGHS). See the main <Link href="/education/dnb-drnb" className="text-[#3C84C1] hover:underline font-semibold not-italic">DNB &amp; DrNB page</Link> for the full admission pathway, stipend, fees and welfare details.
            </p>
          </div>
        </section>

        {/* 4. Why Train in General Medicine at BVH (§4) */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#dfe3ec]">
          <div className="w-full px-6 sm:px-10 lg:px-12">
            <div className="max-w-4xl mb-12">
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
                Why Train in General Medicine at BVH
              </h2>
            <span className="bvh-rule" />
            </div>

            {/* 3-Column Card Grid (Spec 5.3: Line icon + 3-5 word heading + one supporting line) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
              {/* Card 1 */}
              <div className="p-6 bg-[#F7F0E8] rounded-xl border border-[#dfe3ec] hover:border-[#3C84C1]/50 transition group shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-lg bg-white text-[#3C84C1] flex items-center justify-center mb-4 shadow-sm border border-[#dfe3ec] group-hover:bg-[#2D4387] group-hover:text-white transition">
                    <Activity className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-[#2D4387] mb-2 leading-snug">
                    High-Volume In-Patient Exposure
                  </h3>
                  <p className="text-sm leading-relaxed text-[#1A1A1A]">
                    Broad, high-volume in-patient exposure across the full spectrum of general medicine and its sub-specialties.
                  </p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="p-6 bg-[#F7F0E8] rounded-xl border border-[#dfe3ec] hover:border-[#3C84C1]/50 transition group shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-lg bg-white text-[#3C84C1] flex items-center justify-center mb-4 shadow-sm border border-[#dfe3ec] group-hover:bg-[#2D4387] group-hover:text-white transition">
                    <Users className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-[#2D4387] mb-2 leading-snug">
                    Senior Physician Mentorship
                  </h3>
                  <p className="text-sm leading-relaxed text-[#1A1A1A]">
                    Mentorship by senior physicians with 30+ years of clinical and teaching experience.
                  </p>
                </div>
              </div>

              {/* Card 3 */}
              <div className="p-6 bg-[#F7F0E8] rounded-xl border border-[#dfe3ec] hover:border-[#3C84C1]/50 transition group shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-lg bg-white text-[#3C84C1] flex items-center justify-center mb-4 shadow-sm border border-[#dfe3ec] group-hover:bg-[#2D4387] group-hover:text-white transition">
                    <Layers className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-[#2D4387] mb-2 leading-snug">
                    Super-Specialty Rotations
                  </h3>
                  <p className="text-sm leading-relaxed text-[#1A1A1A]">
                    Structured rotations through allied super-specialties (e.g. pulmonology, critical care, gastroenterology, cardiology, neurology, endocrinology, infectious diseases).
                  </p>
                </div>
              </div>

              {/* Card 4 */}
              <div className="p-6 bg-[#F7F0E8] rounded-xl border border-[#dfe3ec] hover:border-[#3C84C1]/50 transition group shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-lg bg-white text-[#3C84C1] flex items-center justify-center mb-4 shadow-sm border border-[#dfe3ec] group-hover:bg-[#2D4387] group-hover:text-white transition">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-[#2D4387] mb-2 leading-snug">
                    Fixed Academic Calendar
                  </h3>
                  <p className="text-sm leading-relaxed text-[#1A1A1A]">
                    A fixed weekly academic calendar - rounds, case presentations, journal clubs, clinical audit and mortality meets.
                  </p>
                </div>
              </div>

              {/* Card 5 */}
              <div className="p-6 bg-[#F7F0E8] rounded-xl border border-[#dfe3ec] hover:border-[#3C84C1]/50 transition group shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-lg bg-white text-[#3C84C1] flex items-center justify-center mb-4 shadow-sm border border-[#dfe3ec] group-hover:bg-[#2D4387] group-hover:text-white transition">
                    <Microscope className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-[#2D4387] mb-2 leading-snug">
                    Dedicated Research Support
                  </h3>
                  <p className="text-sm leading-relaxed text-[#1A1A1A]">
                    Strong research support for thesis work and publications via the Medical Research Department.
                  </p>
                </div>
              </div>

              {/* Card 6 */}
              <div className="p-6 bg-[#F7F0E8] rounded-xl border border-[#dfe3ec] hover:border-[#3C84C1]/50 transition group shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-lg bg-white text-[#3C84C1] flex items-center justify-center mb-4 shadow-sm border border-[#dfe3ec] group-hover:bg-[#2D4387] group-hover:text-white transition">
                    <Heart className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-[#2D4387] mb-2 leading-snug">
                    Integrative Medicine Environment
                  </h3>
                  <p className="text-sm leading-relaxed text-[#1A1A1A]">
                    A distinctive integrative-medicine environment that broadens clinical perspective.
                  </p>
                </div>
              </div>
            </div>

            {/* Numbers to confirm */}
            <div className="p-6 bg-[#EAEDF5] rounded-xl border border-[#dfe3ec] shadow-sm">
              <h3 className="font-serif font-bold text-sm sm:text-base text-[#2D4387] mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#E08538]" />
                <span>Numbers to confirm</span>
              </h3>
              <p className="text-xs sm:text-sm font-mono text-[#5A5A5A] bg-white p-3.5 rounded-lg border border-[#dfe3ec]">
                [ Add 2-3 department metrics - annual medical admissions, ICU exposure, OPD footfall - placeholders. ]
              </p>
            </div>
          </div>
        </section>

        {/* 5. Clinical Exposure & Caseload (§5) */}
        {/* Render as a compact stat strip if figures are supplied. */}
        <section className="py-16 sm:py-20 bg-[#F7F0E8] border-b border-[#dfe3ec]">
          <div className="w-full px-6 sm:px-10 lg:px-12">
            <div className="max-w-4xl mb-10">
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
                Clinical Exposure &amp; Caseload
              </h2>
            <span className="bvh-rule" />
            </div>

            {/* Dashed Clinical Exposure Strip matching ss1 */}
            <div className="bg-[#fffaf4] rounded-2xl p-6 border border-dashed border-[#c9b28f] mb-6">
              <span className="inline-block text-[11px] font-semibold text-[#8E201A] bg-white border border-dashed border-[#c9b28f] px-2.5 py-0.5 rounded mb-2">
                Data pending
              </span>
              <h3 className="font-serif font-semibold text-base text-[#2D4387] mb-4">
                Clinical exposure strip
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 bg-white rounded-xl border border-[#dfe3ec]">
                  <span className="block text-xl font-bold text-[#5A5A5A] mb-1">-</span>
                  <p className="text-sm text-[#1A1A1A]">
                    Annual medical in-patient admissions:{" "}
                    <span className="text-[#8E201A] bg-[#f8e9e7] px-1.5 py-0.5 rounded text-xs">[ placeholder ]</span>
                  </p>
                </div>
                <div className="p-4 bg-white rounded-xl border border-[#dfe3ec]">
                  <span className="block text-xl font-bold text-[#5A5A5A] mb-1">-</span>
                  <p className="text-sm text-[#1A1A1A]">
                    Medical ICU / HDU beds and exposure:{" "}
                    <span className="text-[#8E201A] bg-[#f8e9e7] px-1.5 py-0.5 rounded text-xs">[ placeholder ]</span>
                  </p>
                </div>
                <div className="p-4 bg-white rounded-xl border border-[#dfe3ec]">
                  <span className="block text-xl font-bold text-[#5A5A5A] mb-1">-</span>
                  <p className="text-sm text-[#1A1A1A]">
                    General Medicine OPD footfall / year:{" "}
                    <span className="text-[#8E201A] bg-[#f8e9e7] px-1.5 py-0.5 rounded text-xs">[ placeholder ]</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Clean Bullet List below strip matching ss1 */}
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[#1A1A1A] leading-relaxed max-w-4xl">
              <li>
                Annual medical in-patient admissions:{" "}
                <span className="text-[#8E201A] bg-[#f8e9e7] px-1.5 py-0.5 rounded text-xs">[ placeholder ]</span>
              </li>
              <li>
                Medical ICU / HDU beds and exposure:{" "}
                <span className="text-[#8E201A] bg-[#f8e9e7] px-1.5 py-0.5 rounded text-xs">[ placeholder ]</span>
              </li>
              <li>
                General Medicine OPD footfall / year:{" "}
                <span className="text-[#8E201A] bg-[#f8e9e7] px-1.5 py-0.5 rounded text-xs">[ placeholder ]</span>
              </li>
              <li>
                Sub-specialty rotations available: pulmonology, critical care, gastroenterology, cardiology, neurology, oncology, endocrinology, emergency medicine, infectious diseases.
              </li>
              <li>
                Common procedures residents are trained in:{" "}
                <span className="text-[#8E201A] bg-[#f8e9e7] px-1.5 py-0.5 rounded text-xs">[ list - placeholder ]</span>
              </li>
            </ul>
          </div>
        </section>

        <SpecialtyScopeSection
          title="Sub-specialty rotation map"
          code="GEN-SUB-01"
          description="Scope diagram (map form) built as live HTML; the rotation areas below preserve the approved General Medicine exposure list."
          centerTitle="DNB General Medicine"
          centerCaption="Sub-specialty rotation map"
          layout="map"
          items={[
            { label: "Pulmonology", icon: Activity },
            { label: "Critical care", icon: Heart },
            { label: "Gastroenterology", icon: Activity },
            { label: "Cardiology", icon: Heart },
            { label: "Neurology", icon: Activity },
            { label: "Oncology", icon: Activity },
            { label: "Endocrinology", icon: Activity },
            { label: "Emergency medicine", icon: Activity },
            { label: "Infectious diseases", icon: Activity },
          ]}
        />

        {/* 6. Facilities & Infrastructure (§6) */}
        {/* Use department/ward/ICU photographs from the 10 July shoot. NBEMS accreditation is judged on infrastructure, so showcase it well. */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#dfe3ec]">
          <div className="w-full px-6 sm:px-10 lg:px-12">
            <div className="max-w-4xl mb-12">
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
                Facilities &amp; Infrastructure
              </h2>
            <span className="bvh-rule" />
            </div>

            {/* 5 Icon Tiles matching ss1 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-3">
              {[
                { icon: Bed, label: "Medical wards" },
                { icon: Activity, label: "Medical ICU and HDU" },
                { icon: FileText, label: "24x7 pathology and radiology support" },
                { icon: Building, label: "Seminar room" },
                { icon: BookOpen, label: "Library and e-resources" },
              ].map((tile, idx) => {
                const Icon = tile.icon;
                return (
                  <div
                    key={idx}
                    className="bg-[#F7F0E8] rounded-2xl p-6 border border-[#efe6da] flex flex-col items-center text-center gap-3"
                  >
                    <span className="w-11 h-11 bvh-ring flex-shrink-0">
                      <Icon className="w-5 h-5 text-[#2D4387]" />
                    </span>
                    <span className="font-semibold text-[15px] text-[#2D4387]">
                      {tile.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <p className="text-xs sm:text-sm mb-2">
              <span className="text-[#8E201A] bg-[#f8e9e7] px-1.5 py-0.5 rounded">
                [bed strength and unit detail to be supplied]
              </span>
            </p>

            <details className="mb-8 group">
              <summary className="cursor-pointer font-semibold text-sm text-[#2D4387] hover:text-[#3C84C1] list-none inline-flex items-center gap-1.5 select-none">
                <ChevronRight className="w-4 h-4 transition-transform group-open:rotate-90" />
                <span>Approved copy behind this board</span>
              </summary>
              <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-[#1A1A1A] mt-3">
                <li><span className="text-[#8E201A] bg-[#f8e9e7] px-1.5 py-0.5 rounded">[ Medical wards &amp; bed strength - placeholder ]</span></li>
                <li><span className="text-[#8E201A] bg-[#f8e9e7] px-1.5 py-0.5 rounded">[ Medical ICU / HDU - placeholder ]</span></li>
                <li><span className="text-[#8E201A] bg-[#f8e9e7] px-1.5 py-0.5 rounded">[ Diagnostic support: 24x7 pathology and radiology - confirm/expand ]</span></li>
                <li><span className="text-[#8E201A] bg-[#f8e9e7] px-1.5 py-0.5 rounded">[ Seminar room - placeholder ]</span></li>
                <li>Library and e-resources access for all residents. <span className="text-[#8E201A] bg-[#f8e9e7] px-1.5 py-0.5 rounded">[ confirm details ]</span></li>
              </ul>
            </details>

            {/* 4-Photo Gallery Strip matching ss1 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                "Medical ward",
                "Medical ICU or HDU",
                "Seminar room in use",
                "Library reading area",
              ].map((title, idx) => (
                <div
                  key={idx}
                  className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#dfe3ec] bg-[#EAEDF5]"
                >
                  <Image
                    src={PLACEHOLDER_IMAGE}
                    alt={`${title} - Bhaktivedanta Hospital`}
                    fill
                    className="object-cover opacity-35"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 bg-[#EAEDF5]/55">
                    <strong className="text-sm font-semibold text-[#2D4387] mb-1">
                      {title}
                    </strong>
                    <span className="text-[11px] sm:text-xs text-[#5A5A5A] leading-snug">
                      Photograph supplied by Bhaktivedanta Hospital &amp; Research Institute
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Faculty Grid (§7 - Spec 5.6: HOD highlighted/first, then faculty) */}
        {/* Render as a faculty grid with photographs. Data below carried over from current site - verify and add photos. */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#dfe3ec]">
          <div className="w-full px-6 sm:px-10 lg:px-12">
            <div className="max-w-4xl mb-8">
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
                Faculty
              </h2>
            <span className="bvh-rule" />
            </div>

            {/* Head of Department Highlighted Card */}
            <div className="mb-4 p-5 sm:p-6 bg-[#F7F0E8] rounded-2xl border border-[#efe6da] border-t-4 border-t-[#E08538] flex flex-col sm:flex-row items-center gap-4">
              <div className="w-24 h-24 rounded-full bg-[#dbe1ee] text-[#8795b2] flex items-center justify-center flex-shrink-0">
                <User className="w-10 h-10 stroke-[1.8]" aria-hidden="true" />
              </div>
              <div className="text-center sm:text-left flex-1">
                <span className="inline-block px-2 py-0.5 rounded bg-[#2D4387] text-white text-xs font-bold mb-1">
                  Head of Department
                </span>
                <h4 className="text-lg font-serif font-bold text-[#2D4387]">
                  {HOD_DATA.name}
                </h4>
                <p className="text-sm text-[#1A1A1A]">
                  {HOD_DATA.designation}
                </p>
                <div className="text-sm text-[#5A5A5A]">
                  <p>{HOD_DATA.qualification}</p>
                  <p>{HOD_DATA.experience}</p>
                </div>
              </div>
            </div>

            {/* Faculty Members Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {FACULTY_MEMBERS.map((f, idx) => (
                <div
                  key={idx}
                  className="bg-[#EAEDF5] p-5 rounded-2xl flex flex-col items-center text-center"
                >
                  <div className="w-24 h-24 rounded-full bg-[#dbe1ee] text-[#8795b2] mb-3 flex items-center justify-center flex-shrink-0">
                    <User className="w-10 h-10 stroke-[1.8]" aria-hidden="true" />
                  </div>
                  <h4 className="font-serif font-bold text-base text-[#2D4387] leading-snug">
                    {f.name}
                  </h4>
                  <p className="text-sm text-[#1A1A1A] mt-1">
                    {f.designation}
                  </p>
                  <div className="mt-1 text-sm text-[#5A5A5A]">
                    <p>{f.qualification}</p>
                    <p>{f.experience}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Verification prompt banner */}
            <div className="p-4 bg-white rounded-xl border border-dashed border-[#dfe3ec] text-center">
              <p className="text-xs sm:text-sm font-mono text-[#5A5A5A] italic">
                [ Verify the full, current faculty list, designations, qualifications and years of experience; add or remove members as needed. ]
              </p>
            </div>
          </div>
        </section>

        {/* 8. Weekly Academic Schedule (§8 - Spec 5.7) */}
        <section className="py-16 sm:py-20 bg-[#F7F0E8] border-b border-[#dfe3ec]">
          <div className="w-full px-6 sm:px-10 lg:px-12">
            <div className="mb-6">
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
                Weekly Academic Schedule
              </h2>
            <span className="bvh-rule" />
            </div>

            {/* Week-at-a-glance strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-4">
              {ACADEMIC_SCHEDULE.map((s) => (
                <div key={s.day} className="min-h-28 p-3.5 bg-white rounded-2xl border-t-[3px] border-[#E08538]">
                  <h3 className="font-serif font-bold text-base text-[#2D4387] mb-1">{s.day}</h3>
                  <p className="text-sm text-[#3b3b3b] leading-snug">{s.activity}</p>
                </div>
              ))}
            </div>

            {/* Desktop Table (hidden on mobile) */}
            <div className="hidden sm:block overflow-hidden bg-white rounded-xl border border-[#dfe3ec] mb-4">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#2D4387] text-white font-serif font-bold">
                    <th className="py-3 px-4 border-r border-white/20 w-[17%]">Day</th>
                    <th className="py-3 px-4">Academic activities</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#dfe3ec] text-gray-900">
                  {ACADEMIC_SCHEDULE.map((s, idx) => (
                    <tr key={idx} className="even:bg-[#f6f7fb] hover:bg-[#EAEDF5] transition">
                      <td className="py-3 px-4 font-semibold text-[#2D4387] border-r border-[#dfe3ec]">
                        {s.day}
                      </td>
                      <td className="py-3 px-4 text-gray-800">
                        {s.activity}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked Accordion (Spec 5.7: Day-wise stacked accordion on mobile) */}
            <div className="sm:hidden space-y-2.5 mb-6">
              {ACADEMIC_SCHEDULE.map((s, idx) => {
                const isOpen = openScheduleDay === idx;
                return (
                  <div key={idx} className="bg-white rounded-xl border border-[#dfe3ec] shadow-sm overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenScheduleDay(isOpen ? null : idx)}
                      className="w-full p-4 text-left flex items-center justify-between font-serif font-bold text-sm text-[#2D4387] hover:bg-[#EAEDF5]/45 transition"
                    >
                      <span>{s.day}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#3C84C1] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 pt-1 border-t border-[#dfe3ec] text-xs text-gray-700 leading-relaxed bg-[#EAEDF5]/35">
                        {s.activity}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Confirmation cue */}
            <div>
              <p className="text-xs sm:text-sm text-[#8E201A] italic">
                [ Confirm the current schedule. ]
              </p>
            </div>
          </div>
        </section>

        {/* 9. Your Training Journey (§9 - Spec 5.5 / Figure 6: Training-journey timeline) */}
        <section className="py-16 sm:py-24 bg-white border-b border-[#dfe3ec]">
          <div className="w-full px-6 sm:px-10 lg:px-12">
            <div className="mb-6">
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
                Your Training Journey
              </h2>
            <span className="bvh-rule" />
            </div>

            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-4">
              <div aria-hidden="true" className="hidden md:block absolute top-[22px] left-[16%] right-[16%] h-0.5 bg-[#3C84C1]" />
              {[
                {
                  year: "Year 1 - Foundation",
                  icon: Stethoscope,
                  description: "Core clinical postings, ward and ICU exposure, log-book initiation, research methodology and protocol development.",
                },
                {
                  year: "Year 2 - Consolidation",
                  icon: Activity,
                  description: "Sub-specialty rotations, increasing clinical responsibility, thesis data collection, NBEMS Formative Assessment Test (FAT).",
                  marker: "NBEMS Formative Assessment Test (FAT)",
                },
                {
                  year: "Year 3 - Mastery",
                  icon: Award,
                  description: "Independent clinical management under supervision, thesis completion and submission, preparation for the DNB Final (Exit) Examination.",
                  marker: "DNB Final (Exit) Examination",
                },
              ].map((stage) => {
                const Icon = stage.icon;
                return (
                  <article key={stage.year} className="relative z-10 min-h-64 p-5 pt-14 bg-[#F7F0E8] rounded-2xl">
                    <span className="absolute -top-0.5 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 bvh-ring">
                      <Icon className="w-5 h-5 text-[#2D4387]" aria-hidden="true" />
                    </span>
                    <h3 className="font-serif font-bold text-lg text-[#2D4387] mb-2">{stage.year}</h3>
                    <p className="text-sm text-[#1A1A1A] leading-relaxed">{stage.description}</p>
                    {stage.marker && (
                      <span className="inline-flex items-center gap-1.5 mt-3 px-3 py-1 rounded-full border border-[#2D4387] bg-white text-xs font-semibold text-[#2D4387] leading-tight">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E08538] flex-shrink-0" />
                        {stage.marker}
                      </span>
                    )}
                  </article>
                );
              })}
            </div>

            <h3 className="font-serif font-bold text-xl text-[#2D4387] mt-7 mb-2">How Your Responsibility Grows</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              {[
                { step: "1", icon: FileText, text: "Observe and clerk under a consultant" },
                { step: "2", icon: Bed, text: "Manage assigned beds under supervision" },
                { step: "3", icon: Users, text: "Lead the bedside team under supervision" },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={item.step} className={`relative p-4 bg-[#EAEDF5] rounded-2xl ${index === 0 ? "md:mb-0" : index === 1 ? "md:mb-5" : "md:mb-10"}`}>
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-[#2D4387] text-white text-sm font-bold flex items-center justify-center flex-shrink-0">{item.step}</span>
                      <span className="w-11 h-11 bvh-ring flex-shrink-0"><Icon className="w-5 h-5 text-[#2D4387]" aria-hidden="true" /></span>
                      <p className="font-semibold text-sm text-[#2D4387] leading-snug">{item.text}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 mt-3 ml-9 px-3 py-1 rounded-full border border-[#2D4387] bg-white text-xs font-semibold text-[#2D4387]"><BookOpen className="w-3.5 h-3.5" />Logbook checkpoint</span>
                    {index < 2 && (
                      <span aria-hidden="true" className="hidden md:block absolute -right-5 top-1/2 z-20 w-6 h-0.5 bg-[#3C84C1] rotate-[-25deg]" />
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-4 p-4 bg-[#F7F0E8] rounded-2xl flex items-center gap-3">
              <span className="w-11 h-11 bvh-ring flex-shrink-0"><BookOpen className="w-5 h-5 text-[#2D4387]" aria-hidden="true" /></span>
              <p className="text-sm sm:text-base text-[#1A1A1A]">Supervised at every stage, and logged in the e-Doctor Logbook for guide review.</p>
            </div>
          </div>
        </section>

        {/* 10. Thesis & Research (§10) */}
        <section className="py-10 sm:py-12 bg-[#F7F0E8] border-b border-[#dfe3ec]">
          <div className="w-full px-6 sm:px-10 lg:px-12">
            <div>
              <div className="mb-3 rounded-md border-l-4 border-[#3C84C1] bg-[#E8F1FA] px-3 py-2 text-xs sm:text-sm text-[#24466b]">
                Copy only — the full HUB-WRK-01 workflow lives on the hub; this page links to it.
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
                Thesis &amp; Research
              </h2>
              <span className="bvh-rule" />
              <p className="text-base sm:text-lg text-[#1A1A1A] leading-relaxed mt-5">
                A thesis is mandatory for DNB General Medicine. Residents are supported end-to-end by the Medical Research Department and a faculty guide — from research methodology training and Ethics Committee approval to analysis, writing, timely submission to NBEMS, and publication of thesis-based work.
              </p>
              <p className="text-sm sm:text-base italic text-[#8E201A] mt-4">
                [ Add department-specific research highlights — recent resident publications/presentations — placeholders. ]
              </p>
              <Link href="/education/dnb-drnb" className="inline-block mt-5 text-base font-semibold text-[#3C84C1] underline underline-offset-2 hover:text-[#2D4387]">
                See the nine-step thesis workflow on the overview page →
              </Link>
            </div>
          </div>
        </section>

        {/* 11. Outcomes (§11 - Spec 5.9: Headline result figures + alumni highlight strip) */}
        <section className="py-10 sm:py-12 bg-white border-b border-[#dfe3ec]">
          <div className="w-full px-6 sm:px-10 lg:px-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
                Outcomes
              </h2>
              <span className="bvh-rule" />
            </div>

            <div className="mt-5">
              <div className="mb-3 p-2.5 rounded-md border-l-4 border-[#E08538] bg-[#FFF2DC] text-xs sm:text-sm text-[#704b18]">
                <strong className="mr-2">BLOCKED · GEN-DSH-01</strong>
                Outcomes mini-dashboard — Phase 2, NOT FOR RELEASE. Build the slot; leave unpopulated.
              </div>
              <div className="p-4 sm:p-5 rounded-2xl border-2 border-dashed border-[#d7b785] bg-[#fffdfa]">
                <span className="inline-block px-2 py-0.5 border border-dashed border-[#E08538] rounded text-[11px] font-semibold text-[#9a5a08]">
                  Phase 2 — not for release · awaiting BVH data
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5 text-center">
                  {[
                    { value: "00%", label: "DNB Final (Exit) Examination pass rate — General Medicine:", placeholder: "[ % — placeholder ]" },
                    { value: "000", label: "Alumni trained & current positions:", placeholder: "[ placeholder ]" },
                    { value: "000", label: "Resident awards / achievements:", placeholder: "[ placeholder ]" },
                  ].map((metric) => (
                    <div key={metric.label} className="flex flex-col items-center">
                      <div className="w-32 h-32 rounded-full border-2 border-dashed border-[#8291af] bg-[#dbe1ee] flex flex-col items-center justify-center text-[#5a5a5a]">
                        <strong className="text-3xl leading-none">{metric.value}</strong>
                        <span className="text-[10px] font-bold tracking-wider mt-1">PLACEHOLDER</span>
                      </div>
                      <p className="mt-2 text-sm font-semibold text-[#2D4387]">{metric.label} <span className="text-[#8E201A] bg-[#f8e9e7] px-1 rounded">{metric.placeholder}</span></p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 12. Resident & Faculty Voices (§12 - Spec 5.8: Video cards + text pull quotes) */}
        <section className="py-12 sm:py-16 bg-[#F7F0E8] border-b border-[#dfe3ec]">
          <div className="w-full px-6 sm:px-10 lg:px-12">
            <div className="mb-3">
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
                Resident &amp; Faculty Voices
              </h2>
            <span className="bvh-rule" />
            </div>

            <div className="mb-3 rounded-md border-l-4 border-[#3C84C1] bg-[#E8F1FA] px-3 py-2 text-xs sm:text-sm text-[#24466b]">
              <strong className="mr-2">GEN-CRD-01</strong>
              Testimonial wall: Resident and faculty films exist from the earlier General Medicine shoot — <span className="text-[#8E201A]">[counts to be confirmed]</span>. Cards open a lightbox player with captions and a downloadable transcript; one text pull-quote card for visitors who do not play video. No autoplay.
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { type: "video", name: "[Resident name — General Medicine resident, batch]", title: "Resident testimonial film", kind: "Film supplied by BVH · 16:9 · under 2 min" },
                { type: "quote", name: "[Resident name — General Medicine resident, batch]", title: "Resident · text pull-quote fallback", kind: "" },
                { type: "video", name: "[Resident name — General Medicine resident, batch]", title: "Resident testimonial film", kind: "Film supplied by BVH · 16:9 · under 2 min" },
                { type: "video", name: "[Faculty name — designation]", title: "Faculty testimonial film", kind: "Film supplied by BVH · 16:9 · under 2 min" },
                { type: "video", name: "[Faculty name — designation]", title: "Faculty testimonial film", kind: "Film supplied by BVH · 16:9 · under 2 min" },
                { type: "video", name: "Facility & Department Overview", title: "Voice-over film from the 10 July shoot", kind: "Facility overview film · about 3 min" },
              ].map((item, index) => item.type === "quote" ? (
                <article key={index} className="min-h-64 p-4 bg-white rounded-2xl flex flex-col">
                  <Quote className="w-5 h-5 text-[#8E201A] fill-current mb-5" aria-hidden="true" />
                  <p className="text-sm text-[#8E201A] bg-[#f8e9e7] px-1 py-0.5 rounded self-start">[Short pull-quote supplied by BVH and attributed with consent]</p>
                  <div className="mt-auto">
                    <p className="font-serif font-bold text-sm text-[#8E201A] bg-[#f8e9e7] px-1 py-0.5 rounded inline">[Resident name — General Medicine resident, batch]</p>
                    <p className="text-sm text-[#5A5A5A] mt-1">Resident · text pull-quote fallback</p>
                  </div>
                </article>
              ) : (
                <article key={index} className="overflow-hidden rounded-2xl bg-[#EAEDF5]">
                  <div className="relative aspect-video flex items-center justify-center bg-[repeating-linear-gradient(135deg,#d9e0ed_0px,#d9e0ed_12px,#e8edf5_12px,#e8edf5_24px)]">
                    <div aria-hidden="true" className="w-14 h-14 rounded-full bg-[#2D4387] text-white flex items-center justify-center">
                      <Play className="w-6 h-6 fill-current ml-1" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 px-2.5 py-1.5 bg-[#dfe5f0] flex items-center justify-between text-[10px] font-semibold text-[#4c5872]">
                      <span>{item.kind}</span><span className="px-1 border border-[#5A5A5A] rounded bg-white text-[9px]">CC</span>
                    </div>
                  </div>
                  <div className="p-3">
                    <p className="font-serif font-bold text-sm text-[#8E201A] leading-snug">{item.name}</p>
                    <p className="text-sm text-[#5A5A5A] mt-1">{item.title}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 13. How to Apply / Enquire */}
        <section id="enquiry-form" className="py-12 sm:py-16 bg-white text-[#1A1A1A] scroll-mt-20 border-b border-[#dfe3ec]">
          <div className="w-full px-6 sm:px-10 lg:px-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight mb-3">
                How to Apply / Enquire
              </h2>
              <span className="bvh-rule mb-5" />
              <div className="mb-3 rounded-md border-l-4 border-[#3C84C1] bg-[#E8F1FA] px-3 py-2 text-xs sm:text-sm text-[#24466b]">
                <strong className="mr-2">GEN-CTA-01</strong>
                Academic Apply / Enquire block and form — replaces the clinical “Book Appointment” button. Routes to the academic email.
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.92fr] gap-6 items-start">
                <div>
                  <ol className="list-decimal pl-10 space-y-4 text-base sm:text-lg text-[#1A1A1A] mb-5">
                    <li>Qualify NEET-PG for the relevant session.</li>
                    <li>Participate in the centralised counselling (MCC of DGHS) and select DNB General Medicine at BVH.</li>
                    <li>Report to BVH with original documents for verification and joining.</li>
                  </ol>

                  <div className="p-4 bg-[#F7F0E8] rounded-xl">
                    <h3 className="font-serif font-bold text-lg text-[#2D4387] mb-3">Contact - Academic Cell / DNB Coordinator</h3>
                    <ul className="list-disc pl-10 space-y-4 text-base">
                      <li>Name &amp; designation: <span className="text-[#8E201A] bg-[#f8e9e7] px-1 rounded">[ placeholder ]</span></li>
                      <li>Academic enquiry email: <span className="text-[#8E201A] bg-[#f8e9e7] px-1 rounded">[ placeholder ]</span> | Phone: <span className="text-[#8E201A] bg-[#f8e9e7] px-1 rounded">[ placeholder ]</span></li>
                    </ul>
                  </div>
                </div>

                <div className="p-5 bg-[#EAEDF5] rounded-2xl">
                  {formSubmitted ? (
                    <div className="text-center py-8">
                      <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-3" />
                      <h3 className="font-serif font-bold text-xl text-[#2D4387]">Enquiry submitted</h3>
                      <p className="text-sm text-[#5A5A5A] mt-2">The Academic Cell will respond to your enquiry.</p>
                      <button type="button" onClick={() => setFormSubmitted(false)} className="mt-4 text-sm font-semibold text-[#2D4387] underline">Submit another enquiry</button>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="space-y-3">
                      <h3 className="font-serif font-bold text-xl text-[#2D4387] mb-1">Apply / Enquire</h3>
                      <div>
                        <label className="block text-sm font-semibold mb-1">Name</label>
                        <input type="text" required placeholder="Your full name" className="w-full px-3 py-2.5 rounded-lg border border-[#cbd3e6] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#3C84C1]" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-1">Email</label>
                        <input type="email" required placeholder="name@example.com" className="w-full px-3 py-2.5 rounded-lg border border-[#cbd3e6] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#3C84C1]" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-1">Phone</label>
                        <input type="tel" required placeholder="+91" className="w-full px-3 py-2.5 rounded-lg border border-[#cbd3e6] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#3C84C1]" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-1">Specialty of interest</label>
                        <select defaultValue="DNB General Medicine" className="w-full px-3 py-2.5 rounded-lg border border-[#cbd3e6] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#3C84C1]">
                          <option>DNB General Medicine</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-1">Message</label>
                        <textarea rows={3} required placeholder="Your message" className="w-full px-3 py-2.5 rounded-lg border border-[#cbd3e6] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#3C84C1]" />
                      </div>
                      <button type="submit" className="w-full px-4 py-3 rounded-lg bg-[#B4581A] text-white font-bold text-sm hover:brightness-105 transition">Apply / Enquire</button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
