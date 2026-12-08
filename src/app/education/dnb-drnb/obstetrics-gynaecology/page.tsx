"use client";

import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import SpecialtyPageHero from "@/components/SpecialtyPageHero";
import SpecialtyScopeSection from "@/components/SpecialtyScopeSection";
import Footer from "@/components/Footer";
import { PLACEHOLDER_IMAGE } from "@/lib/constants";
import {
  Heart,
  Activity,
  Calendar,
  Building,
  Microscope,
  CheckCircle2,
  ChevronRight,
  ChevronDown,
  User,
  Mail,
  Phone,
  MapPin,
  Bed,
  Sparkles,
  Send,
  Play,
  Quote,
  Shield,
  Users
} from "lucide-react";
import { useState } from "react";

// Section 7 Faculty Data from document
const HOD_DATA = {
  name: "Dr. Yogini Patil",
  designation: "HOD & Consultant Obstetrician & Gynaecologist",
  qualification: "MS (OBG), DGO, FCPS (Obstetrics & Gynaecology)",
  experience: "20 years+",
  photo: PLACEHOLDER_IMAGE,
};

const FACULTY_MEMBERS = [
  {
    name: "Dr. Kamalapriya Thiyagarajan",
    designation: "Consultant Obstetrician & Gynaecologist",
    qualification: "MD (Obstetrics & Gynaecology), DGO",
    experience: "20 years+",
    photo: PLACEHOLDER_IMAGE,
  },
  {
    name: "Dr. Vaishali Choudhari",
    designation: "Consultant Obstetrician & Gynaecologist",
    qualification: "MD (Obstetrics & Gynaecology)",
    experience: "17 years+",
    photo: PLACEHOLDER_IMAGE,
  },
  {
    name: "Dr. Prashant Bhamre",
    designation: "Consultant Gynaecologist & Laparoscopic Surgeon",
    qualification: "MBBS, MD (Obstetrics & Gynaecology), DGO; Dip. Endoscopic Gynaecology",
    experience: "29 years+",
    photo: PLACEHOLDER_IMAGE,
  },
];

// Section 8 Weekly Academic Schedule
const ACADEMIC_SCHEDULE = [
  { day: "Monday", activity: "Bedside clinics; basic rounds" },
  { day: "Tuesday", activity: "Case presentation" },
  { day: "Wednesday", activity: "Faculty teaching; mortality meet; clinical audit" },
  { day: "Thursday", activity: "Basic rounds; journal club; seminar / symposia" },
  { day: "Friday", activity: "Interdepartmental meeting (once a month)" },
  { day: "Saturday", activity: "Thesis update; research methodology / biostatistics" },
];

export default function ObstetricsGynaecologySpokePage() {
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
        <SpecialtyPageHero title={"DNB Obstetrics \u0026 Gynaecology"} description={"Three-year, NBEMS-accredited training in one of BVH\u0027s oldest and finest departments - a leading destination for maternity and women\u0027s healthcare in Mumbai."} />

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
                    The Department of Obstetrics &amp; Gynaecology at Bhaktivedanta Hospital &amp; Research Institute is among the oldest and finest departments of the hospital, known for delivering high-quality, positive birth experiences that combine modern technology with compassionate care.
                  </p>
                  <p>
                    A committed, experienced team of obstetricians and gynaecologists provides the full continuum of women&apos;s healthcare - from preconception planning through pregnancy, childbirth and postpartum care - making the department a sought-after, one-stop centre for women&apos;s health.
                  </p>
                  <p className="text-sm sm:text-base text-gray-700">
                    A dedicated mother-and-child floor with spacious wards, modern operation theatres and excellent NICU and ICU support underpins safe maternity care. Comprehensive medical and surgical services are offered at affordable rates, with expertise in managing high-risk pregnancies to safeguard both mother and child.
                  </p>
                </div>

                {/* Sub-Specialty Callout: Gynaecological & Minimal-Access Surgery */}
                <div className="mt-8 p-6 bg-[#EAEDF5] rounded-xl border border-[#dfe3ec] shadow-sm">
                  <h3 className="font-serif font-bold text-lg text-[#2D4387] mb-3 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-[#E08538]" />
                    <span>Gynaecological &amp; Minimal-Access Surgery</span>
                  </h3>
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                    The department offers a broad spectrum of gynaecological surgery, with a strong focus on advanced laparoscopic and minimally invasive procedures - from diagnostic laparoscopy to hysterectomy, myomectomy and ovarian cystectomy - giving residents structured exposure to modern operative gynaecology.
                  </p>
                </div>
              </div>

              {/* Right: Department Photo Card */}
              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden shadow-lg border border-[#dfe3ec] bg-gray-100 aspect-[4/3]">
                  <Image
                    src={PLACEHOLDER_IMAGE}
                    alt="Mother and Child Centre Labour Suite - Bhaktivedanta Hospital"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#22336a]/85 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4 text-white p-3.5 bg-black/40 backdrop-blur-md rounded-xl border border-white/20">
                    <span className="text-xs uppercase tracking-wider font-semibold text-[#dfe3ec] block">
                      Dedicated Mother-and-Child Floor
                    </span>
                    <span className="font-serif font-bold text-sm block">
                      Comprehensive Maternity &amp; Operative Gynaecology
                    </span>
                  </div>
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

            {/* Week-at-a-glance strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-4">
              {ACADEMIC_SCHEDULE.map((s) => (
                <div key={s.day} className="min-h-28 p-3.5 bg-white rounded-2xl border-t-[3px] border-[#E08538]">
                  <h3 className="font-serif font-bold text-base text-[#2D4387] mb-1">{s.day}</h3>
                  <p className="text-sm text-[#3b3b3b] leading-snug">{s.activity}</p>
                </div>
              ))}
            </div>
            {/* Desktop Table View */}
            <div className="bg-white rounded-2xl border border-[#dfe3ec] shadow-sm overflow-hidden mb-6 hidden md:block">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#2D4387] text-white font-serif font-bold text-sm">
                      <th className="py-4 px-6 border-r border-white/20 w-1/3">Attribute</th>
                      <th className="py-4 px-6">Detail</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#dfe3ec] text-gray-900">
                    <tr className="even:bg-[#f6f7fb] hover:bg-[#EAEDF5] transition">
                      <td className="py-3.5 px-6 font-semibold text-[#2D4387] border-r border-[#dfe3ec]">Programme</td>
                      <td className="py-3.5 px-6 font-medium">DNB Obstetrics &amp; Gynaecology</td>
                    </tr>
                    <tr className="even:bg-[#f6f7fb] hover:bg-[#EAEDF5] transition">
                      <td className="py-3.5 px-6 font-semibold text-[#2D4387] border-r border-[#dfe3ec]">Level</td>
                      <td className="py-3.5 px-6">Broad specialty (Post-MBBS)</td>
                    </tr>
                    <tr className="even:bg-[#f6f7fb] hover:bg-[#EAEDF5] transition">
                      <td className="py-3.5 px-6 font-semibold text-[#2D4387] border-r border-[#dfe3ec]">Duration</td>
                      <td className="py-3.5 px-6 font-mono font-bold text-[#3C84C1]">3 years</td>
                    </tr>
                    <tr className="even:bg-[#f6f7fb] hover:bg-[#EAEDF5] transition">
                      <td className="py-3.5 px-6 font-semibold text-[#2D4387] border-r border-[#dfe3ec]">Seats per session</td>
                      <td className="py-3.5 px-6 font-mono text-[#5A5A5A]">[seats - placeholder]</td>
                    </tr>
                    <tr className="even:bg-[#f6f7fb] hover:bg-[#EAEDF5] transition">
                      <td className="py-3.5 px-6 font-semibold text-[#2D4387] border-r border-[#dfe3ec]">Entrance</td>
                      <td className="py-3.5 px-6 font-semibold text-[#2D4387]">NEET-PG</td>
                    </tr>
                    <tr className="even:bg-[#f6f7fb] hover:bg-[#EAEDF5] transition">
                      <td className="py-3.5 px-6 font-semibold text-[#2D4387] border-r border-[#dfe3ec]">NBEMS accreditation status</td>
                      <td className="py-3.5 px-6 font-mono text-[#5A5A5A]">[accredited since / validity - placeholder]</td>
                    </tr>
                    <tr className="even:bg-[#f6f7fb] hover:bg-[#EAEDF5] transition">
                      <td className="py-3.5 px-6 font-semibold text-[#2D4387] border-r border-[#dfe3ec]">Commencement session</td>
                      <td className="py-3.5 px-6 font-mono text-[#5A5A5A]">[January / July - confirm]</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Stacked View */}
            <div className="md:hidden space-y-3 mb-6">
              <div className="bg-white p-4 rounded-xl border border-[#dfe3ec] shadow-sm">
                <span className="text-xs uppercase tracking-wider font-semibold text-[#5A5A5A] block">Programme</span>
                <span className="text-sm font-bold text-[#2D4387]">DNB Obstetrics &amp; Gynaecology</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#dfe3ec] shadow-sm">
                <span className="text-xs uppercase tracking-wider font-semibold text-[#5A5A5A] block">Level</span>
                <span className="text-sm text-gray-900">Broad specialty (Post-MBBS)</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#dfe3ec] shadow-sm">
                <span className="text-xs uppercase tracking-wider font-semibold text-[#5A5A5A] block">Duration</span>
                <span className="text-sm font-mono font-bold text-[#3C84C1]">3 years</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#dfe3ec] shadow-sm">
                <span className="text-xs uppercase tracking-wider font-semibold text-[#5A5A5A] block">Seats per session</span>
                <span className="text-sm font-mono text-[#5A5A5A]">[seats - placeholder]</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#dfe3ec] shadow-sm">
                <span className="text-xs uppercase tracking-wider font-semibold text-[#5A5A5A] block">Entrance</span>
                <span className="text-sm font-semibold text-[#2D4387]">NEET-PG</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#dfe3ec] shadow-sm">
                <span className="text-xs uppercase tracking-wider font-semibold text-[#5A5A5A] block">NBEMS accreditation status</span>
                <span className="text-sm font-mono text-[#5A5A5A]">[accredited since / validity - placeholder]</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#dfe3ec] shadow-sm">
                <span className="text-xs uppercase tracking-wider font-semibold text-[#5A5A5A] block">Commencement session</span>
                <span className="text-sm font-mono text-[#5A5A5A]">[January / July - confirm]</span>
              </div>
            </div>

            {/* Note text exactly from document */}
            <div className="p-5 bg-white rounded-xl border border-[#dfe3ec] text-sm text-gray-800 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="leading-relaxed">
                Admission is merit-based through NEET-PG and centralised counselling (MCC of DGHS). See the main <Link href="/education/dnb-drnb" className="text-[#3C84C1] hover:underline font-semibold">DNB &amp; DrNB page</Link> for the full pathway, stipend, fees and welfare.
              </p>
              <Link
                href="/education/dnb-drnb#admissions"
                className="whitespace-nowrap inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#EAEDF5] hover:bg-[#dfe3ec] text-[#2D4387] font-semibold text-xs transition"
              >
                <span>Full Admission Details &rarr;</span>
              </Link>
            </div>
          </div>
        </section>

        {/* 4. Why Train in Obstetrics & Gynaecology at BVH (§4) */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#dfe3ec]">
          <div className="w-full px-6 sm:px-10 lg:px-12">
            <div className="max-w-4xl mb-12">
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
                Why Train in Obstetrics &amp; Gynaecology at BVH
              </h2>
            <span className="bvh-rule" />
            </div>

            {/* Render as icon cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div className="p-6 bg-[#F7F0E8] rounded-xl border border-[#dfe3ec] hover:border-[#3C84C1]/50 transition group shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-lg bg-white text-[#3C84C1] flex items-center justify-center mb-4 shadow-sm border border-[#dfe3ec] group-hover:bg-[#2D4387] group-hover:text-white transition">
                    <Heart className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-[#2D4387] mb-2 leading-snug">
                    Full Continuum of Care
                  </h3>
                  <p className="text-sm leading-relaxed text-[#1A1A1A]">
                    High-volume obstetric and gynaecological exposure across the full continuum of women&apos;s healthcare.
                  </p>
                </div>
              </div>

              <div className="p-6 bg-[#F7F0E8] rounded-xl border border-[#dfe3ec] hover:border-[#3C84C1]/50 transition group shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-lg bg-white text-[#3C84C1] flex items-center justify-center mb-4 shadow-sm border border-[#dfe3ec] group-hover:bg-[#2D4387] group-hover:text-white transition">
                    <Building className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-[#2D4387] mb-2 leading-snug">
                    Dedicated Mother &amp; Child Centre
                  </h3>
                  <p className="text-sm leading-relaxed text-[#1A1A1A]">
                    Dedicated mother-and-child centre with modern OTs, NICU and ICU backup.
                  </p>
                </div>
              </div>

              <div className="p-6 bg-[#F7F0E8] rounded-xl border border-[#dfe3ec] hover:border-[#3C84C1]/50 transition group shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-lg bg-white text-[#3C84C1] flex items-center justify-center mb-4 shadow-sm border border-[#dfe3ec] group-hover:bg-[#2D4387] group-hover:text-white transition">
                    <Activity className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-[#2D4387] mb-2 leading-snug">
                    Advanced Laparoscopic Training
                  </h3>
                  <p className="text-sm leading-relaxed text-[#1A1A1A]">
                    Strong training in advanced laparoscopic and minimally invasive gynaecological surgery.
                  </p>
                </div>
              </div>

              <div className="p-6 bg-[#F7F0E8] rounded-xl border border-[#dfe3ec] hover:border-[#3C84C1]/50 transition group shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-lg bg-white text-[#3C84C1] flex items-center justify-center mb-4 shadow-sm border border-[#dfe3ec] group-hover:bg-[#2D4387] group-hover:text-white transition">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-[#2D4387] mb-2 leading-snug">
                    Structured Academics &amp; Perinatology
                  </h3>
                  <p className="text-sm leading-relaxed text-[#1A1A1A]">
                    Structured academics with perinatology meets jointly with Paediatrics, plus research and thesis support.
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
                [ Add metrics - annual deliveries, caesarean/normal split, gynae surgeries - placeholders. ]
              </p>
            </div>
          </div>
        </section>

        {/* 5. Clinical Exposure & Caseload (§5) */}
        {/* Render as a compact stat strip where figures are supplied. */}
        <section className="py-16 sm:py-20 bg-[#F7F0E8] border-b border-[#dfe3ec]">
          <div className="w-full px-6 sm:px-10 lg:px-12">
            <div className="max-w-4xl mb-10">
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
                Clinical Exposure &amp; Caseload
              </h2>
            <span className="bvh-rule" />
            </div>

            {/* Stat Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
              <div className="p-6 bg-white rounded-2xl border border-[#dfe3ec] shadow-sm flex flex-col justify-between">
                <span className="text-xs font-semibold text-[#5A5A5A] uppercase tracking-wider block">
                  Annual deliveries:
                </span>
                <span className="text-xl font-bold font-mono text-[#5A5A5A] mt-3 block bg-[#EAEDF5]/60 py-2 px-3 rounded-lg border border-[#dfe3ec]">
                  [ placeholder ]
                </span>
              </div>

              <div className="p-6 bg-white rounded-2xl border border-[#dfe3ec] shadow-sm flex flex-col justify-between">
                <span className="text-xs font-semibold text-[#5A5A5A] uppercase tracking-wider block">
                  High-risk pregnancies managed / year:
                </span>
                <span className="text-xl font-bold font-mono text-[#5A5A5A] mt-3 block bg-[#EAEDF5]/60 py-2 px-3 rounded-lg border border-[#dfe3ec]">
                  [ placeholder ]
                </span>
              </div>

              <div className="p-6 bg-white rounded-2xl border border-[#dfe3ec] shadow-sm flex flex-col justify-between">
                <span className="text-xs font-semibold text-[#5A5A5A] uppercase tracking-wider block">
                  Gynaecological &amp; laparoscopic surgeries / year:
                </span>
                <span className="text-xl font-bold font-mono text-[#5A5A5A] mt-3 block bg-[#EAEDF5]/60 py-2 px-3 rounded-lg border border-[#dfe3ec]">
                  [ placeholder ]
                </span>
              </div>
            </div>

            {/* Exposure Scope */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#dfe3ec] shadow-sm">
              <strong className="text-base font-serif font-bold text-[#2D4387] block mb-2">
                Clinical Exposure Scope:
              </strong>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                antenatal &amp; high-risk obstetrics, labour ward, operative obstetrics, infertility/IUI, minimal-access gynaecology, perinatology.
              </p>
            </div>
          </div>
        </section>

        <SpecialtyScopeSection
          title="Clinical exposure map"
          code="OBG-SUB-01"
          description="Scope diagram (map form) covering the approved clinical exposure areas."
          centerTitle="DNB Obstetrics & Gynaecology"
          centerCaption="Clinical exposure map"
          layout="map"
          items={[
            { label: "Antenatal and high-risk obstetrics" }, { label: "Labour ward" },
            { label: "Operative obstetrics" }, { label: "Infertility and IUI" },
            { label: "Minimal-access gynaecology" }, { label: "Robotic gynaecological surgery" },
            { label: "Perinatology" },
          ]}
          panel={{
            title: "Gynaecological & Minimal-Access Surgery",
            notice: "Surgical approach comparison and robotic-surgery details require approval before publication.",
            cards: [
              { label: "Open" }, { label: "Laparoscopic" },
              { label: "Hysteroscopic" }, { label: "Robotic" },
            ],
            closing: "A broad spectrum of gynaecological surgery, including advanced laparoscopic and minimally invasive procedures. Confirm the robotic programme wording before publication.",
          }}
        />

        {/* 6. Facilities & Infrastructure (§6) */}
        {/* Use labour-ward, OT and mother-and-child photographs from the 10 July shoot. */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#dfe3ec]">
          <div className="w-full px-6 sm:px-10 lg:px-12">
            <div className="max-w-4xl mb-12">
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
                Facilities &amp; Infrastructure
              </h2>
            <span className="bvh-rule" />
            </div>

            {/* Showcase Grid with Photographic Cards from 10 July Shoot */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {/* Facility 1: Mother & Child Floor */}
              <div className="bg-white rounded-2xl border border-[#dfe3ec] overflow-hidden shadow-sm hover:shadow-md transition group">
                <div className="relative aspect-[16/10] bg-gray-100 overflow-hidden">
                  <iframe
                  className="absolute inset-0 h-full w-full"
                  src="https://www.youtube-nocookie.com/embed/qW5e-F1T_tE"
                  title="Obstetrics and Gynaecology facilities video"
                  loading="lazy"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-3 left-3 right-3 text-white flex items-center gap-2">
                    <Bed className="w-5 h-5 text-[#E08538]" />
                    <span className="font-semibold text-sm drop-shadow">Mother-and-Child Floor</span>
                  </div>
                </div>
                <div className="p-5">
                  <span className="text-xs font-semibold text-[#2D4387] block mb-1 uppercase tracking-wider">In-Patient Setup</span>
                  <p className="text-sm text-gray-700 bg-[#EAEDF5]/60 p-3 rounded-lg border border-[#dfe3ec]">
                    Dedicated mother-and-child floor with spacious wards.
                  </p>
                </div>
              </div>

              {/* Facility 2: Modern Obstetric & Gynaecological OTs */}
              <div className="bg-white rounded-2xl border border-[#dfe3ec] overflow-hidden shadow-sm hover:shadow-md transition group">
                <div className="relative aspect-[16/10] bg-gray-100 overflow-hidden">
                  <Image
                    src={PLACEHOLDER_IMAGE}
                    alt="Obstetric and Gynaecological Operation Theatres - Bhaktivedanta Hospital"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-3 left-3 right-3 text-white flex items-center gap-2">
                    <Activity className="w-5 h-5 text-[#E08538]" />
                    <span className="font-semibold text-sm drop-shadow">Modern OBG Theatres</span>
                  </div>
                </div>
                <div className="p-5">
                  <span className="text-xs font-semibold text-[#2D4387] block mb-1 uppercase tracking-wider">Operative Infrastructure</span>
                  <p className="text-sm text-gray-700 bg-[#EAEDF5]/60 p-3 rounded-lg border border-[#dfe3ec]">
                    Modern obstetric and gynaecological operation theatres.
                  </p>
                </div>
              </div>

              {/* Facility 3: NICU & ICU Support */}
              <div className="bg-white rounded-2xl border border-[#dfe3ec] overflow-hidden shadow-sm hover:shadow-md transition group">
                <div className="relative aspect-[16/10] bg-gray-100 overflow-hidden">
                  <Image
                    src={PLACEHOLDER_IMAGE}
                    alt="NICU and ICU Critical Support - Bhaktivedanta Hospital"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-3 left-3 right-3 text-white flex items-center gap-2">
                    <Building className="w-5 h-5 text-[#E08538]" />
                    <span className="font-semibold text-sm drop-shadow">Critical Care Support</span>
                  </div>
                </div>
                <div className="p-5">
                  <span className="text-xs font-semibold text-[#2D4387] block mb-1 uppercase tracking-wider">Intensive Care</span>
                  <p className="text-sm text-gray-700 bg-[#EAEDF5]/60 p-3 rounded-lg border border-[#dfe3ec]">
                    Excellent NICU and ICU support for high-risk maternal and neonatal cases.
                  </p>
                </div>
              </div>
            </div>

            {/* Labour-Room & Diagnostic Infrastructure */}
            <div className="p-6 bg-[#F7F0E8] rounded-2xl border border-[#dfe3ec] shadow-sm flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-white text-[#3C84C1] flex items-center justify-center flex-shrink-0 shadow-sm border border-[#dfe3ec]">
                <Sparkles className="w-6 h-6 text-[#E08538]" />
              </div>
              <div className="flex-grow">
                <h3 className="font-serif font-bold text-base text-[#2D4387] mb-1">
                  Labour-Room Capacity &amp; Monitoring Suites
                </h3>
                <p className="text-sm font-mono text-[#5A5A5A] bg-white p-3 rounded-lg border border-[#dfe3ec] mt-2">
                  [ Labour-room capacity, ultrasound, fetal monitoring, laparoscopy suite - placeholders ]
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Faculty Grid (§7 - Spec 5.6: HOD highlighted/first, then faculty) */}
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
                <h3 className="text-lg font-serif font-bold text-[#2D4387]">HOD_DATA.name</h3>
                <p className="text-sm text-[#1A1A1A]">HOD_DATA.designation</p>
                <div className="text-sm text-[#5A5A5A]"><p>{HOD_DATA.qualification}</p><p>{HOD_DATA.experience}</p></div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {FACULTY_MEMBERS.map((f, idx) => (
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

        {/* 8. Weekly Academic Schedule (§8 - Spec 5.7) */}
        <section className="py-16 sm:py-20 bg-[#F7F0E8] border-b border-[#dfe3ec]">
          <div className="w-full px-6 sm:px-10 lg:px-12">
            <div className="max-w-4xl mb-10">
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
                Weekly Academic Schedule
              </h2>
            <span className="bvh-rule" />
            </div>

            {/* Desktop Table (hidden on mobile) */}
            <div className="hidden sm:block overflow-hidden bg-white rounded-xl shadow-sm border border-[#dfe3ec] mb-6">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#2D4387] text-white font-serif font-bold">
                    <th className="py-4 px-6 border-r border-white/20 w-1/4">Day / Frequency</th>
                    <th className="py-4 px-6">Academic activities</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#dfe3ec] text-gray-900">
                  {ACADEMIC_SCHEDULE.map((s, idx) => (
                    <tr key={idx} className="even:bg-[#f6f7fb] hover:bg-[#EAEDF5] transition">
                      <td className="py-4 px-6 font-semibold text-[#2D4387] border-r border-[#dfe3ec]">
                        {s.day}
                      </td>
                      <td className="py-4 px-6 text-gray-800">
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
            <div className="p-4 bg-[#EAEDF5]/60 rounded-xl border border-dashed border-[#dfe3ec]">
              <p className="text-xs sm:text-sm font-mono text-[#5A5A5A] italic text-center">
                [ Confirm the current schedule. ]
              </p>
            </div>
          </div>
        </section>

        {/* 9. Your Training Journey (§9 - Spec 5.5 / Figure 6: Training-journey timeline) */}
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

        {/* 10. Thesis & Research (§10) */}
        <section className="py-10 sm:py-12 bg-[#F7F0E8] border-b border-[#dfe3ec]">
          <div className="w-full px-6 sm:px-10 lg:px-12">
            <div className="max-w-4xl mb-8">
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
                Thesis &amp; Research
              </h2>
              <span className="bvh-rule" />
              <p className="text-base sm:text-lg text-[#1A1A1A] leading-relaxed">
                A thesis is a mandatory component of this programme. Residents are supported end-to-end by the Medical Research Department and a faculty guide - from research methodology training and Ethics Committee approval to analysis, writing, timely submission to NBEMS, and publication of thesis-based work.
              </p>
            </div>

            {/* Department-Specific Research Highlights */}
            <div className="p-6 bg-[#F7F0E8] rounded-2xl border border-[#dfe3ec] shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <Microscope className="w-5 h-5 text-[#E08538]" />
                <h3 className="font-serif font-bold text-base text-[#2D4387]">
                  Department Research Highlights
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#5A5A5A] font-mono bg-white p-4 rounded-xl border border-[#dfe3ec]">
                [ Add department-specific research highlights - recent resident publications/presentations - placeholders. ]
              </p>
            </div>
          </div>
        </section>

        {/* 11. Outcomes (§11 - Spec 5.9: Headline result figures + alumni highlight strip) */}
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
                    { value: "00%", label: "DNB Obstetrics &amp; Gynaecology final examination pass rate", placeholder: "[ % - placeholder ]" },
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

        {/* 12. Resident & Faculty Voices (§12 - Spec 5.8: Video cards + text pull quotes) */}
        {/* Embed OBG faculty and resident testimonial films from the 10 July shoot; add 1-2 text pull-quotes. */}
                <section className="py-12 sm:py-16 bg-[#F7F0E8] border-b border-[#dfe3ec]">
          <div className="w-full px-6 sm:px-10 lg:px-12">
            <div className="mb-3">
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">Resident &amp; Faculty Voices</h2>
              <span className="bvh-rule" />
            </div>
            <div className="mb-3 rounded-md border-l-4 border-[#3C84C1] bg-[#E8F1FA] px-3 py-2 text-xs sm:text-sm text-[#24466b]"><strong className="mr-2">GEN-CRD-01</strong>Testimonial wall: resident and faculty films, captions, and transcript placeholders. No autoplay.</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { type: "video", videoId: "_f6dLC5YvPA", name: "Obstetrics & Gynaecology resident", title: "Resident testimonial", kind: "YouTube video" },
                { type: "quote", name: "[Resident name - Obstetrics &amp; Gynaecology resident, batch]", title: "Resident - text pull-quote fallback", kind: "" },
                { type: "video", videoId: "4sSC_Rl122c", name: "Obstetrics & Gynaecology resident", title: "Resident testimonial", kind: "YouTube video" },
                { type: "video", videoId: "FPDSpJ38P_o", name: "Obstetrics & Gynaecology consultant", title: "Consultant testimonial", kind: "YouTube video" },
                { type: "video", videoId: "j7MTzJLLjmE", name: "Head of Department, Obstetrics & Gynaecology", title: "HOD testimonial", kind: "YouTube video" },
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

        {/* 13. How to Apply / Enquire (§13 - Spec 5.10: Academic CTA + Form) */}
                <section id="enquiry-form" className="py-12 sm:py-16 bg-white text-[#1A1A1A] scroll-mt-20 border-b border-[#dfe3ec]">
          <div className="w-full px-6 sm:px-10 lg:px-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight mb-3">How to Apply / Enquire</h2>
              <span className="bvh-rule mb-5" />
              <div className="mb-3 rounded-md border-l-4 border-[#3C84C1] bg-[#E8F1FA] px-3 py-2 text-xs sm:text-sm text-[#24466b]"><strong className="mr-2">GEN-CTA-01</strong>Academic Apply / Enquire block and form - replaces the clinical "Book Appointment" button. Routes to the academic email.</div>
              <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.92fr] gap-6 items-start">
                <div>
                  <ol className="list-decimal pl-10 space-y-4 text-base sm:text-lg text-[#1A1A1A] mb-5">
                    <li>Qualify NEET-PG for the relevant session.</li>
                    <li>Participate in the centralised counselling and select DNB Obstetrics &amp; Gynaecology at BVH.</li>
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
                      <div><label className="block text-sm font-semibold mb-1">Specialty of interest</label><select defaultValue="DNB Obstetrics &amp; Gynaecology" className="w-full px-3 py-2.5 rounded-lg border border-[#cbd3e6] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#3C84C1]"><option>DNB Obstetrics &amp; Gynaecology</option></select></div>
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
