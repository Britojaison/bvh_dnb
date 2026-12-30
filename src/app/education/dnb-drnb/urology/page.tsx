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
  Stethoscope,
  Microscope,
  Droplet,
  MoveUpRight,
  Globe,
  ChartNoAxesCombined,
  Waves,
  Bot,
  PenLine,
  Ribbon,
  CalendarDays,
  LampCeiling,
  MonitorActivity,
  Presentation,
  HeartPulse,
  Bed,
  CircleDot,
} from 'lucide-react';

interface AcademicScheduleItem {
  day: string;
  activity: string;
}

const academicSchedule: AcademicScheduleItem[] = [
  {
    day: 'Monday',
    activity: 'Bedside clinics; basic rounds; OT',
  },
  {
    day: 'Tuesday',
    activity: 'Bedside clinics; basic rounds; OT',
  },
  {
    day: 'Wednesday',
    activity: 'Case presentation (mortality meet on the 1st Wednesday of the month)',
  },
  {
    day: 'Thursday',
    activity: 'Basic rounds; seminar / symposia',
  },
  {
    day: 'Friday',
    activity: 'Basic rounds; interdepartmental meeting (once a month)',
  },
  {
    day: '2nd & 4th Saturday',
    activity: 'Thesis update; clinical audit',
  },
  {
    day: '1st & 3rd Saturday',
    activity: 'Journal club',
  },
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
  name: 'Dr. Vikash Kumar',
  photo: '/images/faculty/dr-vikash-kumar.webp',
  designation: 'Consultant & Head',
  qualification: 'MBBS, MS (General Surgery), MCh (Urology)',
  experience: '18+ years',
  isHod: true,
};

const facultyList: FacultyMember[] = [
  {
    name: 'Dr. Siva Prasad Gourabathini',
    photo: '/images/faculty/dr-siva-prasad-gourabathini.webp',
    designation: 'Senior Consultant',
    qualification: 'MBBS, MS (General Surgery), MCh (Urology)',
    experience: '21+ years',
  },
  {
    name: 'Dr. Ajaykumar Gajengi',
    photo: '/images/faculty/dr-ajaykumar-gajengi.webp',
    designation: 'Consultant',
    qualification: 'MBBS, MS (General Surgery), MCh (Urology)',
    experience: '12+ years',
  },
];

export default function UrologyPage() {
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.querySelector('input[type="text"]') as HTMLInputElement)?.value || "";
    const email = (form.querySelector('input[type="email"]') as HTMLInputElement)?.value || "";
    const phone = (form.querySelector('input[type="tel"]') as HTMLInputElement)?.value || "";
    const specialty = (form.querySelector("select") as HTMLSelectElement)?.value || "urology";
    const message = (form.querySelector("textarea") as HTMLTextAreaElement)?.value || "";
    await submitEnquiry({ name, email, phone, specialty, message, source: "urology" });
    setFormSubmitted(true);
  };

  const toggleAccordion = (index: number) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-grow">
        <SpecialtyPageHero title={"DrNB Urology"} description={"Three-year, NBEMS-accredited super-specialty training at a centre of excellence equipped for the full spectrum of urology and transplantation."} image="/images/Banners/Urology - banner image.webp" meta="3 years · 1 seat · NBEMS accredited" />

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
                    The Urology Centre at Bhaktivedanta Hospital & Research Institute is a super-specialty centre of excellence, equipped with state-of-the-art technology under one roof to diagnose and treat the full spectrum of urological disease, including transplantation. All advanced treatment modalities are available at this highly specialised centre.
                  </p>
                  <p>
                    The Centre is supported by a team of qualified, experienced consultants, doctors, nurses and paramedical staff who keep abreast of the latest procedures and advances through regular participation in conferences and workshops, both in India and abroad.
                  </p>
                  <p>
                    BVH is a 300-bedded multi-specialty hospital with an NBEMS-accredited urology training programme.
                  </p>
                </div>
              </div>

              {/* Right: Department Photo Card */}
              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden shadow-lg border border-[#dfe3ec] bg-gray-100 aspect-[4/3]">
                  <Image
                    src="/images/Urology - About photo Urology department.webp"
                    alt="Urology Department - Bhaktivedanta Hospital"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#22336a]/85 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4 text-white p-3.5 bg-black/40 backdrop-blur-md rounded-xl border border-white/20">
                    <span className="text-xs uppercase tracking-wider font-semibold text-[#dfe3ec] block">
                      Urology Department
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
              programme="DrNB Urology"
              level="Super-specialty (Post-MS/MCh/DNB feeder)"
              duration="3 years"
              seats="1"
              entrance="NEET-SS"
              accreditationStatus="Accredited since June 2023. Valid up to June 2028"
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
                      <td className="py-4 px-6 text-[#1A1A1A]">DrNB Urology</td>
                    </tr>
                    <tr className="hover:bg-gray-50/70 transition bg-gray-50/30">
                      <td className="py-4 px-6 font-semibold text-[#2D4387]">Level</td>
                      <td className="py-4 px-6 text-[#1A1A1A]">Super-specialty (Post-MS/MCh/DNB feeder)</td>
                    </tr>
                    <tr className="hover:bg-gray-50/70 transition">
                      <td className="py-4 px-6 font-semibold text-[#2D4387]">Duration</td>
                      <td className="py-4 px-6 text-[#1A1A1A]">3 years</td>
                    </tr>
                    <tr className="hover:bg-gray-50/70 transition bg-gray-50/30">
                      <td className="py-4 px-6 font-semibold text-[#2D4387]">Seats per session</td>
                      <td className="py-4 px-6 text-[#1A1A1A]">1</td>
                    </tr>
                    <tr className="hover:bg-gray-50/70 transition">
                      <td className="py-4 px-6 font-semibold text-[#2D4387]">Entrance</td>
                      <td className="py-4 px-6 text-[#1A1A1A]">NEET-SS</td>
                    </tr>
                    <tr className="hover:bg-gray-50/70 transition bg-gray-50/30">
                      <td className="py-4 px-6 font-semibold text-[#2D4387]">NBEMS accreditation status</td>
                      <td className="py-4 px-6 text-[#1A1A1A]">Accredited since June 2023; valid until June 2028</td>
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

        {/* SECTION 4: Why Train in Urology at BVH */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#dfe3ec]">
          <div className="w-full px-6 sm:px-10 lg:px-12">
            <div className="mb-12">
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
                Why Train in Urology at BVH
              </h2>
              <span className="bvh-rule" />
              <p className="text-base sm:text-lg text-[#5A5A5A] max-w-3xl">
                Distinguishing surgical, operative, and academic pillars that define our super-specialty urological training.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-[#EAEDF5]/60 border border-[#dfe3ec] rounded-xl p-6 hover:shadow-md transition">
                <div className="w-12 h-12 rounded-lg bg-[#2D4387] text-white flex items-center justify-center mb-5">
                  <Droplet className="w-6 h-6 text-[#E08538]" />
                </div>
                <p className="text-sm sm:text-base text-[#1A1A1A] font-medium leading-relaxed">
                  A dedicated super-specialty centre with the full spectrum of urological care, including transplantation.
                </p>
              </div>

              <div className="bg-[#EAEDF5]/60 border border-[#dfe3ec] rounded-xl p-6 hover:shadow-md transition">
                <div className="w-12 h-12 rounded-lg bg-[#2D4387] text-white flex items-center justify-center mb-5">
                  <MoveUpRight className="w-6 h-6 text-[#E08538]" />
                </div>
                <p className="text-sm sm:text-base text-[#1A1A1A] font-medium leading-relaxed">
                  Exposure to advanced endourology, laparoscopic/minimally invasive urology and reconstructive procedures.
                </p>
              </div>

              <div className="bg-[#EAEDF5]/60 border border-[#dfe3ec] rounded-xl p-6 hover:shadow-md transition">
                <div className="w-12 h-12 rounded-lg bg-[#2D4387] text-white flex items-center justify-center mb-5">
                  <Building2 className="w-6 h-6 text-[#E08538]" />
                </div>
                <p className="text-sm sm:text-base text-[#1A1A1A] font-medium leading-relaxed">
                  Multi-specialty hospital setting enabling rich peri-operative and interdisciplinary exposure.
                </p>
              </div>

              <div className="bg-[#EAEDF5]/60 border border-[#dfe3ec] rounded-xl p-6 hover:shadow-md transition">
                <div className="w-12 h-12 rounded-lg bg-[#2D4387] text-white flex items-center justify-center mb-5">
                  <Globe className="w-6 h-6 text-[#E08538]" />
                </div>
                <p className="text-sm sm:text-base text-[#1A1A1A] font-medium leading-relaxed">
                  Active academic culture with national and international conference and workshop participation.
                </p>
              </div>
            </div>

            <div className="mt-8 p-4 bg-gray-50 border border-dashed border-[#dfe3ec] rounded-lg text-xs sm:text-sm text-[#2D4387] font-medium">
              650+ major surgeries a year | 1,000+ minor surgeries a year | 11 kidney transplants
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
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-[#dfe3ec]"><h3 className="font-serif font-bold text-lg text-[#2D4387]">Clinical volume</h3><p className="text-sm text-[#1A1A1A] font-medium mt-2">OPD: 8,400+ | IPD: 1,000+ | Major surgeries: 650+ | Minor surgeries: 1,000+ | Kidney transplants: 11</p></div>
              <div className="bg-white p-5 rounded-2xl border border-[#dfe3ec]"><h3 className="font-serif font-bold text-lg text-[#2D4387]">Procedural exposure</h3><p className="text-sm text-[#1A1A1A] mt-2 leading-relaxed">DJ stenting; URSL; RIRS; PCNL; TURP; TURBT; PCN insertion; Laser cystolithotripsy; HoLEP assistance; Percutaneous cystolithotripsy; Open cystolithotomy; Circumcision; Orchiectomy; Hydrocele surgeries; Oncological surgeries assistance; Radical cystoprostatectomy with ileal conduit; Ureteroileal anastomosis; Pelvic lymph node dissections; Millin&apos;s prostatectomy assistance; Open nephrectomy; Open nephroureterectomy; Bladder cuff excisions; Ureteric reimplantation; Open pyeloplasty assistance; Penectomy assistance; All laparoscopic surgeries assistance; Port insertions; All robotic surgeries assistance; Suprapubic catheterisations; Difficult Foley catheterisations via flexible cystoscopy; VVF repair surgeries assistance; BMG urethroplasty assistance; BMG harvesting; Andrology surgeries; Microscopic varicocelectomy; TURED; Priapism aspirations; Renal transplant surgeries; Donor nephrectomy and recipient surgery assistance</p></div>
              <div className="bg-white p-5 rounded-2xl border border-[#dfe3ec]"><h3 className="font-serif font-bold text-lg text-[#2D4387]">Resident participation</h3><p className="text-sm text-[#1A1A1A] font-medium mt-2">Supervised by teaching faculty</p></div>
            </div>
          </div>
        </section>
        <SpecialtyScopeSection
          title="Scope of practice wheel"
          code="URO-SUB-01"
          description="Scope diagram in wheel form showing the breadth of urology practice."
          centerTitle="Urology"
          centerCaption="Scope of practice"
          items={[
            { label: "Endourology and|stone treatment", icon: MoveUpRight }, { label: "Lithotripsy", icon: Waves },
            { label: "Laparoscopic and|robotic urology", icon: Bot }, { label: "Open and|reconstructive urology", icon: PenLine },
            { label: "Uro-oncology", icon: Ribbon }, { label: "Kidney transplantation", icon: Droplet },
            { label: "Urodynamics and|uroflowmetry", icon: ChartNoAxesCombined },
          ]}
        />

        {/* SECTION 6: Facilities & Infrastructure */}
        <SpecialtyFacilitiesSection
          code="URO-EQP-01"
          description="Facilities and equipment board: icon tiles built in HTML. Bracketed items render visibly, never filled with an invented figure."
          columns={3}
          videoId="eo3T7hrLpZg"
          videoTitle="Urology facilities at Bhaktivedanta Hospital"
          note="Lithotripsy, laser, laparoscopy / robotic surgery and transplant facilities available"
          approvedCopy={["Facility specifications and counts are pending departmental confirmation."]}
          equipment={[
            { icon: LampCeiling, label: "Kidney Care Centre theatres with the latest technology" },
            { icon: MoveUpRight, label: "Endourology" },
            { icon: Waves, label: "Lithotripsy" },
            { icon: Bot, label: "A live robotic and laparoscopic programme" },
            { icon: Droplet, label: "Kidney transplantation" },
            { icon: ChartNoAxesCombined, label: "Uroflowmetry and urodynamic studies" },
            { icon: FileText, label: "Dialysis unit" },
            { icon: CircleDot, label: "Imaging and interventional support" },
            { icon: Bed, label: "ICU and peri-operative care" }
          ]}
          gallery={["Urology operation theatre", "Endourology or lithotripsy suite", "Robotic or laparoscopic console in use", "Uroflowmetry or dialysis unit"]} galleryImages={[undefined, "/images/Vendor_photos/33 Urology - Endourology - lithotripsy suite.webp", "/images/Urology - Robotic or laparoscopic console in use.webp", "/images/Urology - Uroflowmetry or dialysis unit.webp"]} representativeImages={[false, true, false, false]}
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
                Structured bedside teaching, seminar symposia, mortality meets, and journal clubs.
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
                    <tr key={idx} className={idx % 2 === 1 ? 'bg-gray-50/50 hover:bg-gray-50 transition' : 'hover:bg-gray-50 transition'}>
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
                { year: "Year 2 - Consolidation", description: "Sub-specialty rotations, increasing clinical responsibility, thesis data collection and formative assessment.", marker: "NBEMS Formative Assessment Test (FAT)" },
                { year: "Year 3 - Mastery", description: "Supervised independent specialty management, thesis completion and submission, preparation for the final exit examination.", marker: "Final Exit Examination" },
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
                  <div className="flex items-center gap-2.5"><span className="w-7 h-7 rounded-full bg-[#2D4387] text-white text-sm font-bold flex items-center justify-center flex-shrink-0">{item.step}</span><span className="w-11 h-11 bvh-ring flex-shrink-0">{index === 0 ? <MoveUpRight className="w-5 h-5 text-[#2D4387]" aria-hidden="true" /> : index === 1 ? <PenLine className="w-5 h-5 text-[#2D4387]" aria-hidden="true" /> : <Bot className="w-5 h-5 text-[#2D4387]" aria-hidden="true" />}</span><p className="font-semibold text-sm text-[#2D4387] leading-snug">{item.text}</p></div>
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
              <p className="text-base sm:text-[17px] text-[#3B3B3B] leading-relaxed max-w-4xl mb-5">
                  A thesis is a mandatory component of this programme. Residents are supported end-to-end by the Medical Research Department and a faculty guide - from research methodology training and Ethics Committee approval to analysis, writing, timely submission to NBEMS, and publication of thesis-based work.
                </p>
              <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-[#1A1A1A] bg-gray-50 border border-[#dfe3ec] rounded-lg p-4 leading-relaxed">
                <li>
                  Dr. Samit Doshi: Rare, rapid and resolved: a case of primary aggressive testicular non-Hodgkin&apos;s lymphoma. International Surgery Journal, 2026.
                </li>
                <li>
                  Dr. Samit Doshi: A rare remnant causing roadblock: obstructive azoospermia by a giant prostatic utricle cyst. International Journal of Scientific Research, 2026.
                </li>
                <li>
                  Dr. Samit Doshi: Pelvi-ureteric junction obstruction caused by an aberrant left renal vein: laparoscopic management. Global Journal for Research Analysis, 2025.
                </li>
                <li>
                  Dr. Samit Doshi: A Prospective, Observational Study to compare the effectiveness of self-administered patient questionnaires, the International Prostate Symptom Score (IPSS) and the Visual Prostate Symptom Score (VPSS), in evaluating lower urinary tract symptoms in patients with Benign Prostatic Enlargement. International Journal of Medical Science and Current Research (IJMSCR), 2025.
                </li>
                <li>
                  Dr. Samit Doshi: An Unusual Presentation Of Pheochromocytoma Induced Cardiomyopathy. International Journal of Medical Science and Current Research, 2024.
                </li>
                <li>
                  Dr. Samit Doshi: Female paraurethral leiomyoma: a rare entity. International Journal of Scientific Research, 2024.
                </li>
              </ul>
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
                { type: "video", videoId: "qcJFDPhzkcE", name: "Dr Harshad Kavad", title: "DrNB resident, Urology", kind: "YouTube video", quote: "My mentors are accomplished urologists who know me by name and invest in my growth." },
                { type: "video", videoId: "QptoOkmyvUA", name: "Dr Samit Doshi", title: "DrNB resident, Urology", kind: "YouTube video", quote: "Training on a robotic platform at this stage of my career is a genuine privilege, and it is shaping me into a modern urologist." },
                { type: "video", videoId: "EYU2VvwESBA", name: "Dr Vikash Kumar", title: "HOD, Urology", kind: "YouTube video", quote: "More than technique, we teach judgment: when to operate, which approach to choose and how to keep a patient safe." },
                { type: "video", videoId: "T5DKbEScdjE", name: "Dr Ajaykumar Gajengi", title: "Consultant, Urology", kind: "YouTube video", quote: "A complete urologist is a skilled operator and a thoughtful clinician scientist, and we develop both deliberately." },
                { type: "video", videoId: "", videoSrc: "/video/UROLOGY.webm", name: "Facility & Department Overview", title: "", kind: "Facility overview film - about 3 min" },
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
                    <li>Participate in the centralised counselling and select DrNB Urology at BVH.</li>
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
                      <div><label className="block text-sm font-semibold mb-1">Specialty of interest</label><select defaultValue="DrNB Urology" className="w-full px-3 py-2.5 rounded-lg border border-[#cbd3e6] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#3C84C1]"><option>DrNB Urology</option></select></div>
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
