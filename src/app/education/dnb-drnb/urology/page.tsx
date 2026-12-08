'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PLACEHOLDER_IMAGE } from '@/lib/constants';
import Image from 'next/image';
import Header from '@/components/Header';
import SpecialtyPageHero from "@/components/SpecialtyPageHero";
import SpecialtyScopeSection from "@/components/SpecialtyScopeSection";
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
} from 'lucide-react';

interface AcademicScheduleItem {
  day: string;
  activity: string;
}

const academicSchedule: AcademicScheduleItem[] = [
  {
    day: 'Monday',
    activity: 'Bedside clinics; basic rounds',
  },
  {
    day: 'Tuesday',
    activity: 'Bedside clinics; basic rounds',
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
  designation: 'HOD & Consultant Urologist',
  qualification: 'MS (General Surgery), DNB (Surgery), MCh (Urology)',
  experience: '14 years+',
  isHod: true,
};

const facultyList: FacultyMember[] = [
  {
    name: 'Dr. Siva Prasad Gourabathini',
    designation: 'Consultant Urologist',
    qualification: 'MS (General Surgery), MCh (Urology)',
    experience: '20 years+',
  },
  {
    name: 'Dr. Ajaykumar Gajengi',
    designation: 'Consultant Urologist',
    qualification: 'MS (General Surgery), MCh (Urology)',
    experience: '7 years+',
  },
];

export default function UrologyPage() {
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const toggleAccordion = (index: number) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-grow">
        <SpecialtyPageHero title={"DrNB Urology"} description={"Three-year, NBEMS-accredited super-specialty training at a centre of excellence equipped for the full spectrum of urology and transplantation."} />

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
                BVH is a 300-bedded multi-specialty hospital with an NBEMS-accredited urology training programme. <span className="text-gray-500 text-sm font-normal">[ Confirm current seat intake - the site notes one trainee per year. ]</span>
              </p>
              </div>
            </div>

            {/* Right: Department Photo Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-lg border border-[#dfe3ec] bg-gray-100 aspect-[4/3]">
                <Image
                  src={PLACEHOLDER_IMAGE}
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
      <section id="programme-details" className="py-16 sm:py-20 bg-[#F7F0E8] border-b border-[#dfe3ec]">
        <div className="w-full px-6 sm:px-10 lg:px-12">
          <div className="mb-10">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
              The Programme at BVH
            </h2>
            <span className="bvh-rule" />
            <p className="text-base sm:text-lg text-[#5A5A5A] max-w-3xl">
              Key administrative, accreditation, and curriculum attributes of the DrNB Urology super-specialty programme.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-[#dfe3ec] overflow-hidden mb-8">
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
                    <td className="py-4 px-6 text-[#1A1A1A]">[seats - placeholder]</td>
                  </tr>
                  <tr className="hover:bg-gray-50/70 transition">
                    <td className="py-4 px-6 font-semibold text-[#2D4387]">Entrance</td>
                    <td className="py-4 px-6 text-[#1A1A1A]">NEET-SS</td>
                  </tr>
                  <tr className="hover:bg-gray-50/70 transition bg-gray-50/30">
                    <td className="py-4 px-6 font-semibold text-[#2D4387]">NBEMS accreditation status</td>
                    <td className="py-4 px-6 text-[#1A1A1A]">[accredited since / validity - placeholder]</td>
                  </tr>
                  <tr className="hover:bg-gray-50/70 transition">
                    <td className="py-4 px-6 font-semibold text-[#2D4387]">Commencement session</td>
                    <td className="py-4 px-6 text-[#1A1A1A]">[confirm session]</td>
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
                <Stethoscope className="w-6 h-6 text-[#E08538]" />
              </div>
              <p className="text-sm sm:text-base text-[#1A1A1A] font-medium leading-relaxed">
                A dedicated super-specialty centre with the full spectrum of urological care, including transplantation.
              </p>
            </div>

            <div className="bg-[#EAEDF5]/60 border border-[#dfe3ec] rounded-xl p-6 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-lg bg-[#2D4387] text-white flex items-center justify-center mb-5">
                <Activity className="w-6 h-6 text-[#E08538]" />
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
                <GraduationCap className="w-6 h-6 text-[#E08538]" />
              </div>
              <p className="text-sm sm:text-base text-[#1A1A1A] font-medium leading-relaxed">
                Active academic culture with national and international conference and workshop participation.
              </p>
            </div>
          </div>

          <div className="mt-8 p-4 bg-gray-50 border border-dashed border-[#dfe3ec] rounded-lg text-xs sm:text-sm text-gray-600">
            <span className="font-semibold text-[#2D4387]">Numbers to confirm: </span>
            [ Add metrics - major/minor urological procedures per year, endourology & transplant volumes - placeholders. ]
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
            <div className="bg-white p-5 rounded-2xl border border-[#dfe3ec]"><h3 className="font-serif font-bold text-lg text-[#2D4387]">Clinical volume</h3><p className="text-sm text-[#8E201A] mt-2">[ Department-specific annual case volume to be supplied ]</p></div>
            <div className="bg-white p-5 rounded-2xl border border-[#dfe3ec]"><h3 className="font-serif font-bold text-lg text-[#2D4387]">Procedural exposure</h3><p className="text-sm text-[#8E201A] mt-2">[ Procedures and resident exposure to be supplied ]</p></div>
            <div className="bg-white p-5 rounded-2xl border border-[#dfe3ec]"><h3 className="font-serif font-bold text-lg text-[#2D4387]">Resident participation</h3><p className="text-sm text-[#8E201A] mt-2">[ Supervised responsibilities to be confirmed ]</p></div>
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
    { label: "Endourology and|stone treatment" }, { label: "Lithotripsy" },
    { label: "Laparoscopic and|robotic urology" }, { label: "Open and|reconstructive urology" },
    { label: "Uro-oncology" }, { label: "Kidney transplantation" },
    { label: "Urodynamics and|uroflowmetry" },
  ]}
  panel={{
    title: "End-to-End Kidney Care",
    notice: "The full kidney-care pathway and confirmed availability of robotic surgery need departmental approval.",
    cards: [
      { label: "Nephrology and dialysis" }, { label: "Work-up and urodynamics" },
      { label: "Transplantation" }, { label: "Follow-up" },
    ],
    closing: "A coordinated pathway can connect nephrology, urology, transplantation and follow-up. Confirm pathway details before publication.",
  }}
/>

{/* SECTION 6: Facilities & Infrastructure */}
      <section className="py-16 sm:py-20 bg-[#F7F0E8] border-b border-[#dfe3ec]">
        <div className="w-full px-6 sm:px-10 lg:px-12">
          <div className="max-w-4xl mb-12">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
              Facilities &amp; Infrastructure
            </h2>
            <span className="bvh-rule" />
            <p className="text-base sm:text-lg text-[#5A5A5A] max-w-3xl mt-3">
              Advanced operating suites, specialized diagnostic infrastructure, and multi-specialty tertiary care support.
            </p>
          </div>

          {/* Showcase Grid with Photographic Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {/* Facility 1 */}
            <div className="bg-white rounded-2xl border border-[#dfe3ec] overflow-hidden shadow-sm hover:shadow-md transition group">
              <div className="relative aspect-[16/10] bg-gray-100 overflow-hidden">
                <iframe
                    className="absolute inset-0 h-full w-full"
                    src="https://www.youtube-nocookie.com/embed/eo3T7hrLpZg"
                    title="Urology facilities video"
                    loading="lazy"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-3 left-3 right-3 text-white flex items-center gap-2">
                  <Activity className="w-5 h-5 text-[#E08538]" />
                  <span className="font-semibold text-sm drop-shadow">Urology Operating & Endourology Suites</span>
                </div>
              </div>
              <div className="p-5">
                <span className="text-xs font-semibold text-[#2D4387] block mb-1 uppercase tracking-wider">Urology Operating & Endourology Suites</span>
                <p className="text-sm font-mono text-[#5A5A5A] bg-[#EAEDF5]/60 p-3 rounded-lg border border-[#dfe3ec]">
                  [ Urology operating and endourology suites - placeholder ]
                </p>
              </div>
            </div>

            {/* Facility 2 */}
            <div className="bg-white rounded-2xl border border-[#dfe3ec] overflow-hidden shadow-sm hover:shadow-md transition group">
              <div className="relative aspect-[16/10] bg-gray-100 overflow-hidden">
                <Image
                  src={PLACEHOLDER_IMAGE}
                  alt="Renal Transplant Infrastructure - Bhaktivedanta Hospital"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-3 left-3 right-3 text-white flex items-center gap-2">
                  <Activity className="w-5 h-5 text-[#E08538]" />
                  <span className="font-semibold text-sm drop-shadow">Renal Transplant Infrastructure</span>
                </div>
              </div>
              <div className="p-5">
                <span className="text-xs font-semibold text-[#2D4387] block mb-1 uppercase tracking-wider">Renal Transplant Infrastructure</span>
                <p className="text-sm font-mono text-[#5A5A5A] bg-[#EAEDF5]/60 p-3 rounded-lg border border-[#dfe3ec]">
                  [ Kidney transplant OT, ICU and isolation beds - placeholder ]
                </p>
              </div>
            </div>

            {/* Facility 3 */}
            <div className="bg-white rounded-2xl border border-[#dfe3ec] overflow-hidden shadow-sm hover:shadow-md transition group">
              <div className="relative aspect-[16/10] bg-gray-100 overflow-hidden">
                <Image
                  src={PLACEHOLDER_IMAGE}
                  alt="24x7 Diagnostic & Critical Care - Bhaktivedanta Hospital"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-3 left-3 right-3 text-white flex items-center gap-2">
                  <Activity className="w-5 h-5 text-[#E08538]" />
                  <span className="font-semibold text-sm drop-shadow">24x7 Diagnostic & Critical Care</span>
                </div>
              </div>
              <div className="p-5">
                <span className="text-xs font-semibold text-[#2D4387] block mb-1 uppercase tracking-wider">24x7 Diagnostic & Critical Care</span>
                <p className="text-sm font-mono text-[#5A5A5A] bg-[#EAEDF5]/60 p-3 rounded-lg border border-[#dfe3ec]">
                  [ 24x7 diagnostic pathology, radiology, HDU & ICU support ]
                </p>
              </div>
            </div>
          </div>

          {/* Academic Infrastructure: Simulation, Seminar Room & Library */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-[#F7F0E8] rounded-2xl border border-[#dfe3ec] shadow-sm flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-white text-[#3C84C1] flex items-center justify-center flex-shrink-0 shadow-sm border border-[#dfe3ec]">
                <Sparkles className="w-6 h-6 text-[#E08538]" />
              </div>
              <div className="flex-grow">
                <h3 className="font-serif font-bold text-base text-[#2D4387] mb-1">
                  Skills / Simulation Facilities &amp; Seminar Room
                </h3>
                <p className="text-sm font-mono text-[#5A5A5A] bg-white p-3 rounded-lg border border-[#dfe3ec] mt-2">
                  [ Skills / simulation facilities, seminar room - placeholder ]
                </p>
              </div>
            </div>

            <div className="p-6 bg-[#F7F0E8] rounded-2xl border border-[#dfe3ec] shadow-sm flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-white text-[#3C84C1] flex items-center justify-center flex-shrink-0 shadow-sm border border-[#dfe3ec]">
                <BookOpen className="w-6 h-6 text-[#3C84C1]" />
              </div>
              <div className="flex-grow">
                <h3 className="font-serif font-bold text-base text-[#2D4387] mb-1">
                  Library &amp; E-Resources Access
                </h3>
                <p className="text-sm text-gray-800 leading-relaxed mt-1">
                  Library and e-resources access for all residents. <span className="font-mono text-xs text-[#5A5A5A] bg-white px-2 py-0.5 rounded border border-[#dfe3ec]">[ confirm details ]</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: Faculty */}
              <section className="py-16 sm:py-20 bg-white border-b border-[#dfe3ec]">
          <div className="w-full px-6 sm:px-10 lg:px-12">
            <div className="max-w-4xl mb-8">
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">Faculty</h2>
              <span className="bvh-rule" />
            </div>
            <div className="mb-4 p-5 sm:p-6 bg-[#F7F0E8] rounded-2xl border border-[#efe6da] border-t-4 border-t-[#E08538] flex flex-col sm:flex-row items-center gap-4">
              <div className="w-24 h-24 rounded-full bg-[#dbe1ee] text-[#8795b2] flex items-center justify-center flex-shrink-0"><User className="w-10 h-10 stroke-[1.8]" aria-hidden="true" /></div>
              <div className="text-center sm:text-left flex-1">
                <span className="inline-block px-2 py-0.5 rounded bg-[#2D4387] text-white text-xs font-bold mb-1">Head of Department</span>
                <h3 className="text-lg font-serif font-bold text-[#2D4387]">hodData.name</h3>
                <p className="text-sm text-[#1A1A1A]">hodData.designation</p>
                <div className="text-sm text-[#5A5A5A]"><p>{hodData.qualification}</p><p>{hodData.experience}</p></div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {facultyList.map((f, idx) => (
                <article key={idx} className="bg-[#EAEDF5] p-5 rounded-2xl flex flex-col items-center text-center">
                  <div className="w-24 h-24 rounded-full bg-[#dbe1ee] text-[#8795b2] mb-3 flex items-center justify-center flex-shrink-0"><User className="w-10 h-10 stroke-[1.8]" aria-hidden="true" /></div>
                  <h3 className="font-serif font-bold text-base text-[#2D4387] leading-snug">{f.name}</h3>
                  <p className="text-sm text-[#1A1A1A] mt-1">{f.designation}</p>
                  <div className="mt-1 text-sm text-[#5A5A5A]"><p>{f.qualification}</p><p>{f.experience}</p></div>
                </article>
              ))}
            </div>
            <p className="text-xs sm:text-sm italic text-[#8E201A]">[ Verify the current faculty roster and credentials. ]</p>
          </div>
        </section>

      {/* SECTION 8: Weekly Academic Schedule */}
      <section className="py-16 sm:py-20 bg-[#F7F0E8] border-b border-[#dfe3ec]">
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

          <div className="p-4 bg-gray-50 border border-dashed border-[#dfe3ec] rounded-lg text-xs sm:text-sm text-gray-600">
            [ Confirm the current schedule. ]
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
                  <span className="absolute -top-0.5 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 bvh-ring"><Activity className="w-5 h-5 text-[#2D4387]" aria-hidden="true" /></span>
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
                  <div className="flex items-center gap-2.5"><span className="w-7 h-7 rounded-full bg-[#2D4387] text-white text-sm font-bold flex items-center justify-center flex-shrink-0">{item.step}</span><span className="w-11 h-11 bvh-ring flex-shrink-0"><Activity className="w-5 h-5 text-[#2D4387]" aria-hidden="true" /></span><p className="font-semibold text-sm text-[#2D4387] leading-snug">{item.text}</p></div>
                  <span className="inline-flex items-center gap-1.5 mt-3 ml-9 px-3 py-1 rounded-full border border-[#2D4387] bg-white text-xs font-semibold text-[#2D4387]">Logbook checkpoint</span>
                  {index < 2 && <span aria-hidden="true" className="hidden md:block absolute -right-5 top-1/2 z-20 w-6 h-0.5 bg-[#3C84C1] rotate-[-25deg]" />}
                </div>
              ))}
            </div>
            <div className="mt-4 p-4 bg-[#F7F0E8] rounded-2xl flex items-center gap-3"><span className="w-11 h-11 bvh-ring flex-shrink-0"><Activity className="w-5 h-5 text-[#2D4387]" aria-hidden="true" /></span><p className="text-sm sm:text-base text-[#1A1A1A]">Supervised at every stage, and recorded in the e-Doctor Logbook for guide review.</p></div>
          </div>
        </section>

      {/* SECTION 10: Thesis & Research */}
      <section className="py-10 sm:py-12 bg-[#F7F0E8] border-b border-[#dfe3ec]">
        <div className="w-full px-6 sm:px-10 lg:px-12">
          <div className="max-w-4xl">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
              Thesis & Research
            </h2>
            <span className="bvh-rule" />
            <div className="bg-[#EAEDF5]/60 border-l-4 border-[#2D4387] p-6 rounded-r-xl mb-6">
              <p className="text-base sm:text-lg text-[#1A1A1A] font-medium leading-relaxed">
                A thesis is a mandatory component of this programme. Residents are supported end-to-end by the Medical Research Department and a faculty guide - from research methodology training and Ethics Committee approval to analysis, writing, timely submission to NBEMS, and publication of thesis-based work.
              </p>
            </div>
            <div className="p-4 bg-gray-50 border border-dashed border-[#dfe3ec] rounded-lg text-xs sm:text-sm text-gray-600">
              [ Add department-specific research highlights - recent resident publications/presentations - placeholders. ]
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: Outcomes (Spec 5.9 Dashboard) */
              <section className="py-10 sm:py-12 bg-white border-b border-[#dfe3ec]">
          <div className="w-full px-6 sm:px-10 lg:px-12">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">Outcomes</h2>
            <span className="bvh-rule" />
            <div className="mt-5">
              <div className="mb-3 p-2.5 rounded-md border-l-4 border-[#E08538] bg-[#FFF2DC] text-xs sm:text-sm text-[#704b18]"><strong className="mr-2">BLOCKED - GEN-DSH-01</strong>Outcomes mini-dashboard - Phase 2, NOT FOR RELEASE. Build the slot; leave unpopulated.</div>
              <div className="p-4 sm:p-5 rounded-2xl border-2 border-dashed border-[#d7b785] bg-[#fffdfa]">
                <span className="inline-block px-2 py-0.5 border border-dashed border-[#E08538] rounded text-[11px] font-semibold text-[#9a5a08]">Phase 2 - not for release; awaiting BVH data</span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5 text-center">
                  {[
                    { value: "00%", label: "DrNB Urology final examination pass rate", placeholder: "[ % - placeholder ]" },
                    { value: "000", label: "Alumni trained and current positions", placeholder: "[ placeholder ]" },
                    { value: "000", label: "Resident awards and achievements", placeholder: "[ placeholder ]" },
                  ].map((metric) => (
                    <div key={metric.label} className="flex flex-col items-center">
                      <div className="w-32 h-32 rounded-full border-2 border-dashed border-[#8291af] bg-[#dbe1ee] flex flex-col items-center justify-center text-[#5a5a5a]"><strong className="text-3xl leading-none">{metric.value}</strong><span className="text-[10px] font-bold tracking-wider mt-1">PLACEHOLDER</span></div>
                      <p className="mt-2 text-sm font-semibold text-[#2D4387]">{metric.label}: <span className="text-[#8E201A] bg-[#f8e9e7] px-1 rounded">{metric.placeholder}</span></p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
}
      {/* SECTION 12: Resident & Faculty Voices */}
              <section className="py-12 sm:py-16 bg-[#F7F0E8] border-b border-[#dfe3ec]">
          <div className="w-full px-6 sm:px-10 lg:px-12">
            <div className="mb-3">
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">Resident &amp; Faculty Voices</h2>
              <span className="bvh-rule" />
            </div>
            <div className="mb-3 rounded-md border-l-4 border-[#3C84C1] bg-[#E8F1FA] px-3 py-2 text-xs sm:text-sm text-[#24466b]"><strong className="mr-2">GEN-CRD-01</strong>Testimonial wall: resident and faculty films, captions, and transcript placeholders. No autoplay.</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { type: "video", videoId: "qcJFDPhzkcE", name: "Urology resident", title: "Resident testimonial", kind: "YouTube video" },
                { type: "quote", name: "[Resident name - Urology resident, batch]", title: "Resident - text pull-quote fallback", kind: "" },
                { type: "video", videoId: "QptoOkmyvUA", name: "Urology resident", title: "Resident testimonial", kind: "YouTube video" },
                { type: "video", videoId: "EYU2VvwESBA", name: "Head of Department, Urology", title: "HOD testimonial", kind: "YouTube video" },
                { type: "video", videoId: "T5DKbEScdjE", name: "Urology consultant", title: "Consultant testimonial", kind: "YouTube video" },
                { type: "video", videoId: "", name: "Facility & Department Overview", title: "Voice-over film from the 10 July shoot", kind: "Facility overview film - about 3 min" },
              ].map((item, index) => item.type === "quote" ? (
                <article key={index} className="min-h-64 p-4 bg-white rounded-2xl flex flex-col">
                  <Quote className="w-5 h-5 text-[#8E201A] fill-current mb-5" aria-hidden="true" />
                  <p className="text-sm text-[#8E201A] bg-[#f8e9e7] px-1 py-0.5 rounded self-start">[Short pull-quote supplied by BVH and attributed with consent]</p>
                  <div className="mt-auto"><p className="font-serif font-bold text-sm text-[#8E201A] bg-[#f8e9e7] px-1 py-0.5 rounded inline">{item.name}</p><p className="text-sm text-[#5A5A5A] mt-1">{item.title}</p></div>
                </article>
              ) : (
                <article key={index} className="overflow-hidden rounded-2xl bg-[#EAEDF5]">
                  <div className="relative aspect-video flex items-center justify-center bg-[repeating-linear-gradient(135deg,#d9e0ed_0px,#d9e0ed_12px,#e8edf5_12px,#e8edf5_24px)]">
                    <div aria-hidden="true" className="w-14 h-14 rounded-full bg-[#2D4387] text-white flex items-center justify-center"><Play className="w-6 h-6 fill-current ml-1" /></div>
                    <div className="absolute bottom-0 left-0 right-0 px-2.5 py-1.5 bg-[#dfe5f0] flex items-center justify-between text-[10px] font-semibold text-[#4c5872]"><span>{item.kind}</span><span className="px-1 border border-[#5A5A5A] rounded bg-white text-[9px]">CC</span></div>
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
                  <div className="p-3"><p className="font-serif font-bold text-sm text-[#8E201A] leading-snug">{item.name}</p><p className="text-sm text-[#5A5A5A] mt-1">{item.title}</p></div>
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
              <div className="mb-3 rounded-md border-l-4 border-[#3C84C1] bg-[#E8F1FA] px-3 py-2 text-xs sm:text-sm text-[#24466b]"><strong className="mr-2">GEN-CTA-01</strong>Academic Apply / Enquire block and form - replaces the clinical "Book Appointment" button. Routes to the academic email.</div>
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
                      <li>Name &amp; designation: <span className="text-[#8E201A] bg-[#f8e9e7] px-1 rounded">[ placeholder ]</span></li>
                      <li>Academic enquiry email: <span className="text-[#8E201A] bg-[#f8e9e7] px-1 rounded">[ placeholder ]</span> | Phone: <span className="text-[#8E201A] bg-[#f8e9e7] px-1 rounded">[ placeholder ]</span></li>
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
