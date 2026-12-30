'use client';

import { submitEnquiry } from "@/lib/submitEnquiry";
import React, { useState } from 'react';
import Link from 'next/link';
import { PLACEHOLDER_IMAGE } from '@/lib/constants';
import Image from 'next/image';
import Header from '@/components/Header';
import SpecialtyPageHero from "@/components/SpecialtyPageHero";
import SpecialtyScopeSection from "@/components/SpecialtyScopeSection";
import SpecialtyFacilitiesSection from "@/components/SpecialtyFacilitiesSection";
import ProgrammeFactsGrid from "@/components/ProgrammeFactsGrid";
import Footer from '@/components/Footer';

import {
  ChevronRight,
  ChevronDown,
  Quote,
  Award,
  CheckCircle2,
  FileText,
  UserCheck,
  Building2,
  ArrowRight,
  BookOpen,
  GraduationCap,
  Play,
  Phone,
  Mail,
  User,
  ExternalLink,
  ShieldCheck,
  Layers,
  Sparkles,
  Zap,
  Activity,
  Heart,
  Stethoscope,
  Microscope,
  HeartPulse,
  MoveUpRight,
  Presentation,
  MonitorActivity,
  PenLine,
  ChartNoAxesCombined,
  CircleDot,
  Bed,
} from 'lucide-react';

interface AcademicScheduleItem {
  day: string;
  activity: string;
}

const academicSchedule: AcademicScheduleItem[] = [
  { day: 'Monday', activity: 'Case presentation & discussion' },
  { day: 'Wednesday', activity: 'Faculty tutorial / lecture' },
  { day: 'Thursday', activity: 'Seminar' },
  { day: 'Friday', activity: 'Journal club' },
  { day: 'Once a week', activity: 'Grand rounds' },
  { day: 'Once a month', activity: 'Clinical audit' },
];

interface FacultyMember {
  name: string;
  designation: string;
  qualification: string;
  experience: string;
  photo?: string;
  isHod?: boolean;
}

const hodData: FacultyMember = {
  name: 'Dr. Sandeep Patil',
  photo: '/images/faculty/dr-sandeep-patil.webp',
  designation: 'Consultant & Head',
  qualification: 'MBBS, MD (General Medicine), DM (Cardiology)',
  experience: '17+ years',
  isHod: true,
};

const facultyList: FacultyMember[] = [
  {
    name: 'Dr. Harminder Singh',
    photo: '/images/faculty/dr-harminder-singh.webp',
    designation: 'Senior Consultant',
    qualification: 'MBBS, MD (General Medicine), DM (Cardiology-AIIMS), FACC',
    experience: '26+ years',
  },
  {
    name: 'Dr. Nitinkumar Abdagire',
    photo: '/images/faculty/dr-nitinkumar-abdagire.webp',
    designation: 'Consultant',
    qualification: 'MBBS, MD (Pediatrics), DM (Cardiology), DNB (Cardiology)',
    experience: '8+ years',
  },
];

export default function CardiologyPage() {
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.querySelector('input[type="text"]') as HTMLInputElement)?.value || "";
    const email = (form.querySelector('input[type="email"]') as HTMLInputElement)?.value || "";
    const phone = (form.querySelector('input[type="tel"]') as HTMLInputElement)?.value || "";
    const specialty = (form.querySelector("select") as HTMLSelectElement)?.value || "cardiology";
    const message = (form.querySelector("textarea") as HTMLTextAreaElement)?.value || "";
    await submitEnquiry({ name, email, phone, specialty, message, source: "cardiology" });
    setFormSubmitted(true);
  };

  const toggleAccordion = (index: number) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-grow">
        <SpecialtyPageHero title={"DrNB Cardiology"} description={"Three-year, NBEMS-accredited super-specialty training in a high-volume interventional cardiology department serving since 1998."} image="/images/Banners/Cardiology - banner image.webp" meta="3 years · 1 seat · NBEMS accredited" />

        {/* 2. About the Department */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#dfe3ec]">
        <div className="w-full px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
                About the Department
              </h2>
              <span className="bvh-rule" />
              <div className="space-y-4 text-base sm:text-lg text-[#1A1A1A] leading-relaxed">
                <p>
                The Department of Cardiology at Bhaktivedanta Hospital & Research Institute has been serving since 1998, with its cath-lab inaugurated in 2013. Cardiology services are delivered at BVH, Mira Road (E), with an additional OPD at Sheth P. V. Doshi Hospital, Mira Road (E).
              </p>
                  <p>
                The department offers a full spectrum of interventional cardiology in a high-volume setting, supported by modern catheterisation, diagnostic and critical-care infrastructure and an academically active faculty.
              </p>
              </div>
            </div>

            {/* Right: Department Photo Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-lg border border-[#dfe3ec] bg-gray-100 aspect-[4/3]">
                <Image
                  src="/images/Cardiology - About photo Cardiology department - cath lab.webp"
                  alt="Cardiology Department - Bhaktivedanta Hospital"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#22336a]/85 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white p-3.5 bg-black/40 backdrop-blur-md rounded-xl border border-white/20">
                  <span className="text-xs uppercase tracking-wider font-semibold text-[#dfe3ec] block">
                    Cardiology Department
                  </span>
                  <span className="font-serif font-bold text-sm block">
                    Advanced Clinical Care &amp; Resident Teaching
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: The Programme at BVH */}
      <section id="programme-details" className="programme-reference py-8 sm:py-9 bg-[#F7F0E8] border-b border-[#dfe3ec]">
        <div className="w-full px-6 sm:px-10 lg:px-12">
          <div className="mb-4">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
              The Programme at Bhaktivedanta Hospital
            </h2>
            <span className="bvh-rule" />
          </div>

          <ProgrammeFactsGrid
            programme="DrNB Cardiology"
            level="Super-specialty (Post-MD/DNB feeder)"
            duration="3 years"
            seats="1"
            entrance="NEET-SS"
            accreditationStatus="Accredited since February 2025. Valid up to June 2029"
            commencementSession="After MCC allotment process"
          />
          <div style={{ display: "none" }} className="bg-white rounded-xl shadow-sm border border-[#dfe3ec] overflow-hidden mb-8">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#2D4387] text-white text-sm sm:text-base font-semibold">
                    <th className="py-4 px-6 w-1/3">Attribute</th>
                    <th className="py-4 px-6 w-2/3">Detail</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#dfe3ec] text-sm sm:text-base">
                  <tr className="hover:bg-gray-50/70 transition">
                    <td className="py-4 px-6 font-semibold text-[#2D4387]">Programme</td>
                    <td className="py-4 px-6 text-[#1A1A1A]">DrNB Cardiology</td>
                  </tr>
                  <tr className="hover:bg-gray-50/70 transition bg-gray-50/30">
                    <td className="py-4 px-6 font-semibold text-[#2D4387]">Level</td>
                    <td className="py-4 px-6 text-[#1A1A1A]">Super-specialty (Post-MD/DNB feeder)</td>
                  </tr>
                  <tr className="hover:bg-gray-50/70 transition">
                    <td className="py-4 px-6 font-semibold text-[#2D4387]">Duration</td>
                    <td className="py-4 px-6 text-[#1A1A1A]">3 years</td>
                  </tr>
                  <tr className="hover:bg-gray-50/70 transition bg-gray-50/30">
                    <td className="py-4 px-6 font-semibold text-[#2D4387]">Seats per session</td>
                    <td className="py-4 px-6 text-[#1A1A1A]">[seats - placeholder]</td>
                  </tr>
                  <tr className="hover:bg-gray-50/70 transition">
                    <td className="py-4 px-6 font-semibold text-[#2D4387]">Entrance</td>
                    <td className="py-4 px-6 text-[#1A1A1A]">NEET-SS</td>
                  </tr>
                  <tr className="hover:bg-gray-50/70 transition bg-gray-50/30">
                    <td className="py-4 px-6 font-semibold text-[#2D4387]">NBEMS accreditation status</td>
                    <td className="py-4 px-6 text-[#1A1A1A]">[accredited last year - confirm exact date/validity]</td>
                  </tr>
                  <tr className="hover:bg-gray-50/70 transition">
                    <td className="py-4 px-6 font-semibold text-[#2D4387]">Commencement session</td>
                    <td className="py-4 px-6 text-[#1A1A1A]">After MCC Allotment Process</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-blue-50/80 border-l-4 border-[#2D4387] p-5 rounded-r-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-sm sm:text-base text-[#1A1A1A] font-medium">
              Admission is merit-based through NEET-SS and centralised counselling (MCC of DGHS). See the main DNB & DrNB page for the full pathway, stipend, fees and welfare.
            </p>
            <Link
              href="/education/dnb-drnb"
              className="inline-flex items-center text-sm font-semibold text-[#2D4387] hover:text-[#E08538] whitespace-nowrap transition"
            >
              View main landing page
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 4: Why Train in Cardiology at BVH */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#dfe3ec]">
        <div className="w-full px-6 sm:px-10 lg:px-12">
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
              Why Train in Cardiology at BVH
            </h2>
            <span className="bvh-rule" />
            <p className="text-base sm:text-lg text-[#5A5A5A] max-w-3xl">
              Distinguishing clinical, interventional, and academic pillars that define our super-specialty training.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#EAEDF5]/60 border border-[#dfe3ec] rounded-xl p-6 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-lg bg-[#2D4387] text-white flex items-center justify-center mb-5">
                <HeartPulse className="w-5 h-5 text-[#E08538]" />
              </div>
              <p className="text-sm sm:text-base text-[#1A1A1A] font-medium leading-relaxed">
                High-volume interventional cardiology exposure, including complex PCI and CTO work.
              </p>
            </div>

            <div className="bg-[#EAEDF5]/60 border border-[#dfe3ec] rounded-xl p-6 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-lg bg-[#2D4387] text-white flex items-center justify-center mb-5">
                <MoveUpRight className="w-5 h-5 text-[#E08538]" />
              </div>
              <p className="text-sm sm:text-base text-[#1A1A1A] font-medium leading-relaxed">
                Two Siemens Artis One cardiac cath labs in service.
              </p>
            </div>

            <div className="bg-[#EAEDF5]/60 border border-[#dfe3ec] rounded-xl p-6 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-lg bg-[#2D4387] text-white flex items-center justify-center mb-5">
                <Stethoscope className="w-5 h-5 text-[#E08538]" />
              </div>
              <p className="text-sm sm:text-base text-[#1A1A1A] font-medium leading-relaxed">
                Comprehensive non-invasive diagnostics - multiple 2D-echo/colour-Doppler systems, TMT, Holter and ABPM.
              </p>
            </div>

            <div className="bg-[#EAEDF5]/60 border border-[#dfe3ec] rounded-xl p-6 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-lg bg-[#2D4387] text-white flex items-center justify-center mb-5">
                <Presentation className="w-5 h-5 text-[#E08538]" />
              </div>
              <p className="text-sm sm:text-base text-[#1A1A1A] font-medium leading-relaxed">
                An academically vibrant department hosting workshops with international proctors and CME programmes.
              </p>
            </div>
          </div>

          <div className="mt-8 p-4 bg-gray-50 border border-dashed border-[#dfe3ec] rounded-lg text-xs sm:text-sm text-[#2D4387] font-medium">
            1,293 angiographies | 580 angioplasties | 40 device implants
          </div>
        </div>
      </section>

      {/* SECTION 5: Clinical Exposure & Caseload */}
            <section className="py-16 sm:py-20 bg-[#F7F0E8] border-b border-[#dfe3ec]">
        <div className="w-full px-6 sm:px-10 lg:px-12">
          <div className="max-w-4xl mb-8">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">Clinical Exposure &amp; Caseload</h2>
            <span className="bvh-rule" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-[#dfe3ec]"><h3 className="font-serif font-bold text-lg text-[#2D4387]">Clinical volume</h3><p className="text-sm text-[#1A1A1A] font-medium mt-2">OPD: 8,600+ | IPD: 1,700+</p></div>
            <div className="bg-white p-5 rounded-2xl border border-[#dfe3ec]"><h3 className="font-serif font-bold text-lg text-[#2D4387]">Procedural exposure</h3><p className="text-sm text-[#1A1A1A] font-medium mt-2">Major surgeries: 600+ | Minor surgeries: 1,200+</p></div>
            <div className="bg-white p-5 rounded-2xl border border-[#dfe3ec]"><h3 className="font-serif font-bold text-lg text-[#2D4387]">Resident participation</h3><p className="text-sm text-[#1A1A1A] font-medium mt-2">Supervised by teaching faculty</p></div>
          </div>
        </div>
      </section>
<SpecialtyScopeSection
  title="Cardiology training scope"
  code="CAR-SUB-01"
  description="A scope map of the department’s clinical, diagnostic and interventional training areas. Confirm case volumes and resident-specific exposure before publication."
  centerTitle="DrNB Cardiology"
  centerCaption="Training scope"
  layout="map"
  items={[
    { label: "Interventional cardiology", icon: MoveUpRight },
    { label: "Complex PCI and CTO work", icon: HeartPulse },
    { label: "Coronary care and ICCU", icon: MonitorActivity },
    { label: "Echocardiography and Doppler", icon: Stethoscope },
    { label: "TMT, Holter and ABPM", icon: Activity },
    { label: "Academic workshops and CME", icon: GraduationCap },
  ]}
/>

{/* SECTION 6: Facilities & Infrastructure */}
      <SpecialtyFacilitiesSection
          code="CAR-EQP-01"
          description="Facilities and equipment board: icon tiles built in HTML. Bracketed items render visibly, never filled with an invented figure."
          columns={4}
          videoId="LkMViIL9f8E"
          videoTitle="Cardiology facilities at Bhaktivedanta Hospital"
          note=""
          approvedCopy={["Facility specifications and counts are pending departmental confirmation."]}
          equipment={[
      { icon: MoveUpRight, label: "2 Siemens Artis One cardiac cath labs" },
      { icon: Activity, label: "Two Datascope intra-aortic balloon pumps" },
      { icon: HeartPulse, label: "Temporary pacemakers" },
      { icon: MonitorActivity, label: "BPL Eflo-6D anaesthesia machine" },
      { icon: Stethoscope, label: "Philips AFFINITY CVX 2D echo with TEE" },
      { icon: Stethoscope, label: "Two Samsung and one Siemens ACUSON NX echo and colour Doppler" },
      { icon: Stethoscope, label: "GE LOGIQ portable echo" },
      { icon: Activity, label: "Wipro GE Cardiosoft TMT" },
      { icon: MonitorActivity, label: "Holter" },
      { icon: Activity, label: "ABPM" },
      { icon: CircleDot, label: "Siemens SOMATOM go.Top CT" },
      { icon: Zap, label: "Nihon Kohden defibrillators" },
      { icon: MonitorActivity, label: "Drager and Philips monitors" },
      { icon: Bed, label: "ICCU 11 beds" }
          ]}
          gallery={["Cath lab with Siemens Artis One", "ICCU", "Non-invasive laboratory - echo or TMT in progress", "Cardiac ambulance"]} galleryImages={[undefined, "/images/Cardiology - ICCU.webp", "/images/Cardiology - Echo or TMT lab.webp", "/images/Cardiology - Cardiac ambulance.webp"]}
        />

      {/* SECTION 7: Faculty */}
              <section className="py-16 sm:py-20 bg-white border-b border-[#dfe3ec]">
          <div className="w-full px-6 sm:px-10 lg:px-12">
            <div className="max-w-4xl mb-8">
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">Faculty</h2>
              <span className="bvh-rule" />
            </div>
            <div className="mb-4 p-5 sm:p-6 bg-[#F7F0E8] rounded-2xl border border-[#efe6da] border-t-4 border-t-[#E08538] flex flex-col sm:flex-row items-center gap-4">
              <div className="relative w-28 h-28 rounded-full bg-[#dbe1ee] text-[#8795b2] flex items-center justify-center flex-shrink-0 overflow-hidden">{(hodData as { photo?: string }).photo && (hodData as { photo?: string }).photo !== PLACEHOLDER_IMAGE ? <Image src={(hodData as { photo?: string }).photo!} alt={hodData.name} fill sizes="112px" className="object-cover object-top" /> : <User className="w-10 h-10 stroke-[1.8]" aria-hidden="true" />}</div>
              <div className="text-center sm:text-left flex-1">
                <span className="inline-block px-2 py-0.5 rounded bg-[#2D4387] text-white text-xs font-bold mb-1">Head of Department</span>
                <h3 className="text-lg font-serif font-bold text-[#2D4387]">{hodData.name}</h3>
                <p className="text-sm text-[#1A1A1A]">{hodData.designation}</p>
                <div className="text-sm text-[#5A5A5A]"><p>{hodData.qualification}</p><p>{hodData.experience}</p></div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {facultyList.map((f, idx) => (
                <article key={idx} className="bg-[#EAEDF5] p-5 rounded-2xl flex flex-col items-center text-center">
                  <div className="relative w-28 h-28 rounded-full bg-[#dbe1ee] text-[#8795b2] mb-3 flex items-center justify-center flex-shrink-0 overflow-hidden">{(f as { photo?: string }).photo && (f as { photo?: string }).photo !== PLACEHOLDER_IMAGE ? <Image src={(f as { photo?: string }).photo!} alt={f.name} fill sizes="112px" className="object-cover object-top" /> : <User className="w-10 h-10 stroke-[1.8]" aria-hidden="true" />}</div>
                  <h3 className="font-serif font-bold text-base text-[#2D4387] leading-snug">{f.name}</h3>
                  <p className="text-sm text-[#1A1A1A] mt-1">{f.designation}</p>
                  <div className="mt-1 text-sm text-[#5A5A5A]"><p>{f.qualification}</p><p>{f.experience}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

      {/* SECTION 8: Weekly Academic Schedule */}
      <section className="schedule-reference py-8 sm:py-9 bg-[#F7F0E8] border-b border-[#dfe3ec]">
        <div className="w-full px-6 sm:px-10 lg:px-12">
          <div className="mb-10">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
              Weekly Academic Schedule
            </h2>
            <span className="bvh-rule" />
            <p className="text-base sm:text-lg text-[#5A5A5A] max-w-3xl">
              Curricular schedule of didactic teaching, cath-lab discussions, and clinical reviews.
            </p>
          </div>

            {/* Week-at-a-glance strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-4">
              {academicSchedule.map((item) => (
                <div key={item.day} className="min-h-28 p-3.5 bg-white rounded-2xl border-t-[3px] border-[#E08538]">
                  <h3 className="font-serif font-bold text-base text-[#2D4387] mb-1">{item.day}</h3>
                  <p className="text-sm text-[#3b3b3b] leading-snug">{item.activity}</p>
                </div>
              ))}
            </div>
          {/* Desktop Table View */}
          <div className="hidden sm:block bg-white rounded-xl shadow-sm border border-[#dfe3ec] overflow-hidden mb-6">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#2D4387] text-white text-sm sm:text-base font-semibold">
                  <th className="py-4 px-6 w-1/3">Day / Frequency</th>
                  <th className="py-4 px-6 w-2/3">Academic activities</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#dfe3ec] text-sm sm:text-base">
                {academicSchedule.map((item, idx) => (
                  <tr key={idx} className="hover:bg-gray-50 transition">
                    <td className="py-4 px-6 font-semibold text-[#2D4387] whitespace-nowrap">
                      {item.day}
                    </td>
                    <td className="py-4 px-6 text-[#1A1A1A]">
                      {item.activity}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Accordion View */}
          <div className="sm:hidden space-y-3 mb-6">
            {academicSchedule.map((item, idx) => {
              const isOpen = activeAccordion === idx;
              return (
                <div
                  key={idx}
                  className="border border-[#dfe3ec] rounded-lg overflow-hidden bg-white shadow-sm"
                >
                  <button
                    onClick={() => toggleAccordion(idx)}
                    className="w-full flex items-center justify-between p-4 text-left font-semibold text-[#2D4387] bg-[#EAEDF5]/60 hover:bg-[#EAEDF5]/70 transition"
                  >
                    <span>{item.day}</span>
                    <ChevronDown className={`w-4 h-4 text-[#2D4387] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="p-4 bg-white text-sm text-[#1A1A1A] border-t border-[#dfe3ec]">
                      <p className="font-medium text-[#2D4387] mb-1">Academic activities:</p>
                      <p>{item.activity}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          </div>
      </section>

      {/* SECTION 9: Your Training Journey (Figure 6 - 3 Nodes for DrNB) */}
              <section className="py-16 sm:py-24 bg-white border-b border-[#dfe3ec]">
          <div className="w-full px-6 sm:px-10 lg:px-12">
            <div className="mb-6">
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">Your Training Journey</h2>
              <span className="bvh-rule" />
            </div>
            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-4">
              <div aria-hidden="true" className="hidden md:block absolute top-[22px] left-[16%] right-[16%] h-0.5 bg-[#3C84C1]" />
              {[
                { year: "Year 1 - Foundation", description: "Core specialty postings, supervised clinical and procedural exposure, logbook initiation, research methodology and protocol development." },
                { year: "Year 2 - Consolidation", description: "Sub-specialty rotations, increasing clinical responsibility, thesis data collection and formative assessment." , marker: "NBEMS Formative Assessment Test (FAT)"},
                { year: "Year 3 - Mastery", description: "Supervised independent specialty management, thesis completion and submission, preparation for the final exit examination.", marker: "Final Exit Examination"},
              ].map((stage) => (
                <article key={stage.year} className="relative z-10 min-h-64 p-5 pt-14 bg-[#F7F0E8] rounded-2xl">
                  <span className="absolute -top-0.5 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 bvh-ring">{stage.year.startsWith("Year 1") ? <Stethoscope className="w-5 h-5 text-[#2D4387]" aria-hidden="true" /> : stage.year.startsWith("Year 2") ? <ChartNoAxesCombined className="w-5 h-5 text-[#2D4387]" aria-hidden="true" /> : <GraduationCap className="w-5 h-5 text-[#2D4387]" aria-hidden="true" />}</span>
                  <h3 className="font-serif font-bold text-lg text-[#2D4387] mb-2">{stage.year}</h3>
                  <p className="text-sm text-[#1A1A1A] leading-relaxed">{stage.description}</p>
                  {stage.marker && <span className="inline-flex items-center gap-1.5 mt-3 px-3 py-1 rounded-full border border-[#2D4387] bg-white text-xs font-semibold text-[#2D4387] leading-tight"><span className="w-1.5 h-1.5 rounded-full bg-[#E08538] flex-shrink-0" />{stage.marker}</span>}
                </article>
              ))}
            </div>
            <h3 className="font-serif font-bold text-xl text-[#2D4387] mt-7 mb-2">How Your Responsibility Grows</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              {[
                { step: "1", text: "Observe and assist under a consultant" },
                { step: "2", text: "Manage assigned cases under supervision" },
                { step: "3", text: "Lead the care team under supervision" },
              ].map((item, index) => (
                <div key={item.step} className={`relative p-4 bg-[#EAEDF5] rounded-2xl ${index === 0 ? "md:mb-0" : index === 1 ? "md:mb-5" : "md:mb-10"}`}>
                  <div className="flex items-center gap-2.5"><span className="w-7 h-7 rounded-full bg-[#2D4387] text-white text-sm font-bold flex items-center justify-center flex-shrink-0">{item.step}</span><span className="w-11 h-11 bvh-ring flex-shrink-0">{index === 0 ? <HeartPulse className="w-5 h-5 text-[#2D4387]" aria-hidden="true" /> : index === 1 ? <PenLine className="w-5 h-5 text-[#2D4387]" aria-hidden="true" /> : <MonitorActivity className="w-5 h-5 text-[#2D4387]" aria-hidden="true" />}</span><p className="font-semibold text-sm text-[#2D4387] leading-snug">{item.text}</p></div>
                  <span className="inline-flex items-center gap-1.5 mt-3 ml-9 px-3 py-1 rounded-full border border-[#2D4387] bg-white text-xs font-semibold text-[#2D4387]">Logbook checkpoint</span>
                  {index < 2 && <span aria-hidden="true" className="hidden md:block absolute -right-3 top-1/2 z-20 w-2 h-0.5 bg-[#3C84C1] rotate-[-25deg]" />}
                </div>
              ))}
            </div>
            <div className="mt-4 p-4 bg-[#F7F0E8] rounded-2xl flex items-center gap-3"><span className="w-11 h-11 bvh-ring flex-shrink-0"><BookOpen className="w-5 h-5 text-[#2D4387]" aria-hidden="true" /></span><p className="text-sm sm:text-base text-[#1A1A1A]">Supervised at every stage, and recorded in the Logbook for guide review.</p></div>
          </div>
        </section>

      {/* SECTION 10: Thesis & Research */}
      <section className="py-10 sm:py-12 bg-[#F7F0E8] border-b border-[#dfe3ec]">
        <div className="w-full px-6 sm:px-10 lg:px-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
              Thesis & Research
            </h2>
            <span className="bvh-rule" />
            <p className="text-base sm:text-[17px] text-[#3B3B3B] leading-relaxed max-w-4xl">
                A thesis is a mandatory component of this programme. Residents are supported end-to-end by the Medical Research Department and a faculty guide - from research methodology training and Ethics Committee approval to analysis, writing, timely submission to NBEMS, and publication of thesis-based work.
              </p>
          </div>
        </div>
      </section>


      {/* SECTION 12: Resident & Faculty Voices */}
              <section className="py-12 sm:py-16 bg-[#F7F0E8] border-b border-[#dfe3ec]">
          <div className="w-full px-6 sm:px-10 lg:px-12">
            <div className="mb-3">
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">Resident &amp; Faculty Voices</h2>
              <span className="bvh-rule" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { type: "video", videoId: "9yjKrPEJ15w", name: "Dr Dharmesh Upadhyay", title: "DrNB resident, Cardiology", kind: "YouTube video", quote: "As a super speciality trainee, I am given graded responsibility, real involvement in procedures and decisions, but never without a senior beside me." },
                { type: "video", videoId: "scaF9vy-XUw", name: "Dr Sandeep Patil", title: "HOD, Cardiology", kind: "YouTube video", quote: "Above all, we teach calm, decisive judgment, because in cardiology that is what saves the life." },
                { type: "video", videoId: "Kh4Vwr8qgVg", name: "Dr Nitinkumar Abdagire", title: "Consultant, Cardiology", kind: "YouTube video", quote: "A fine cardiologist is decisive in crisis and rigorous in thought. At Bhaktivedanta, we deliberately cultivate both qualities." },
                { type: "video", videoId: "", videoSrc: "/video/CARDIOLOGY .webm", name: "Facility & Department Overview", title: "", kind: "Facility overview film - about 3 min" },
              ].map((item, index) => item.type === "quote" ? (
                <article key={index} className="min-h-64 p-4 bg-white rounded-2xl flex flex-col">
                  <Quote className="w-5 h-5 text-[#8E201A] fill-current mb-5" aria-hidden="true" />
                  <p className="text-sm text-[#3B3B3B] leading-relaxed">{item.quote}</p>
                  <div className="mt-auto"><p className="font-serif font-bold text-sm text-[#8E201A]">{item.name}</p><p className="text-sm text-[#5A5A5A] mt-1">{item.title}</p></div>
                </article>
              ) : (
                <article key={index} className="overflow-hidden rounded-2xl bg-[#EAEDF5] self-start">
                  <div className="relative aspect-video flex items-center justify-center bg-[repeating-linear-gradient(135deg,#d9e0ed_0px,#d9e0ed_12px,#e8edf5_12px,#e8edf5_24px)]">
                    <div aria-hidden="true" className="w-14 h-14 rounded-full bg-[#2D4387] text-white flex items-center justify-center"><Play className="w-6 h-6 fill-current ml-1" /></div>
                    <div className="absolute bottom-0 left-0 right-0 px-2.5 py-1.5 bg-[#dfe5f0] flex items-center justify-between text-[10px] font-semibold text-[#4c5872]"><span>{item.kind}</span><span className="px-1 border border-[#5A5A5A] rounded bg-white text-[9px]">CC</span></div>
                    {"videoSrc" in item && item.videoSrc && (<video controls preload="metadata" className="absolute inset-0 z-10 h-full w-full object-cover bg-black" src={item.videoSrc} />)}
                    {item.videoId && (
                      <iframe
                        className="absolute inset-0 z-10 h-full w-full"
                        src={`https://www.youtube-nocookie.com/embed/${item.videoId}`}
                        title={`${item.name} - ${item.title}`}
                        loading="lazy"
                        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                      />
                    )}
                  </div>
                  <div className="p-3"><p className="font-serif font-bold text-sm text-[#8E201A] leading-snug">{item.name}</p><p className="text-sm text-[#5A5A5A] mt-1">{item.title}</p>{item.quote && <p className="mt-2 pt-2 border-t border-[#dfe3ec] text-xs italic text-[#3B3B3B] leading-relaxed">&ldquo;{item.quote}&rdquo;</p>}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

      {/* SECTION 13: How to Apply / Enquire */}
                <section id="enquiry-form" className="py-12 sm:py-16 bg-white text-[#1A1A1A] scroll-mt-20 border-b border-[#dfe3ec]">
          <div className="w-full px-6 sm:px-10 lg:px-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight mb-3">How to Apply / Enquire</h2>
              <span className="bvh-rule mb-5" />
              <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.92fr] gap-6 items-start">
                <div>
                  <ol className="list-decimal pl-10 space-y-4 text-base sm:text-lg text-[#1A1A1A] mb-5">
                    <li>Qualify NEET-SS for the relevant session.</li>
                    <li>Participate in the centralised counselling and select DrNB Cardiology at BVH.</li>
                    <li>Report to BVH with original documents for verification and joining.</li>
                  </ol>
                  <div className="p-4 bg-[#F7F0E8] rounded-xl">
                    <h3 className="font-serif font-bold text-lg text-[#2D4387] mb-3">Contact - Academic Cell / DNB Coordinator</h3>
                    <ul className="list-disc pl-10 space-y-4 text-base">
                      <li>Name &amp; designation: Dr. Bhakti Bhatt, Manager Medical Administration</li>
                      <li>Academic enquiry email: dnb@bhaktivedantahospital.com | Phone: 9920203950</li>
                    </ul>
                  </div>
                </div>
                <div className="p-5 bg-[#EAEDF5] rounded-2xl">
                  {formSubmitted ? (
                    <div className="text-center py-8"><CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-3" /><h3 className="font-serif font-bold text-xl text-[#2D4387]">Enquiry submitted</h3><p className="text-sm text-[#5A5A5A] mt-2">The Academic Cell will respond to your enquiry.</p><button type="button" onClick={() => setFormSubmitted(false)} className="mt-4 text-sm font-semibold text-[#2D4387] underline">Submit another enquiry</button></div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="space-y-3">
                      <h3 className="font-serif font-bold text-xl text-[#2D4387] mb-1">Apply / Enquire</h3>
                      <div><label className="block text-sm font-semibold mb-1">Name</label><input type="text" required placeholder="Your full name" className="w-full px-3 py-2.5 rounded-lg border border-[#cbd3e6] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#3C84C1]" /></div>
                      <div><label className="block text-sm font-semibold mb-1">Email</label><input type="email" required placeholder="name@example.com" className="w-full px-3 py-2.5 rounded-lg border border-[#cbd3e6] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#3C84C1]" /></div>
                      <div><label className="block text-sm font-semibold mb-1">Phone</label><input type="tel" required placeholder="+91" className="w-full px-3 py-2.5 rounded-lg border border-[#cbd3e6] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#3C84C1]" /></div>
                      <div><label className="block text-sm font-semibold mb-1">Specialty of interest</label><select defaultValue="DrNB Cardiology" className="w-full px-3 py-2.5 rounded-lg border border-[#cbd3e6] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#3C84C1]"><option>DrNB Cardiology</option></select></div>
                      <div><label className="block text-sm font-semibold mb-1">Message</label><textarea rows={3} required placeholder="Your message" className="w-full px-3 py-2.5 rounded-lg border border-[#cbd3e6] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#3C84C1]" /></div>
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
