"use client";

import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import SpecialtyPageHero from "@/components/SpecialtyPageHero";
import SpecialtyScopeSection from "@/components/SpecialtyScopeSection";
import Footer from "@/components/Footer";
import { PLACEHOLDER_IMAGE } from "@/lib/constants";
import {
  Baby,
  Activity,
  FileText,
  Heart,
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
  Stethoscope,
  BookOpen,
  Search,
  Award,
  Users
} from "lucide-react";
import { useState } from "react";

// Section 7 Faculty Data
const HOD_DATA = {
  name: "[ Confirm HOD ]",
  designation: "Head of Department, Paediatrics",
  qualification: "[ qualification ]",
  experience: "[ years ]",
  photo: PLACEHOLDER_IMAGE,
};

const FACULTY_MEMBERS = [
  {
    name: "Dr. Ajay Sankhe",
    designation: "Senior Consultant Paediatrician",
    qualification: "MBBS, MD (Paediatrics)",
    experience: "33 years+",
    photo: PLACEHOLDER_IMAGE,
  },
  {
    name: "Dr. Samrat Mehta",
    designation: "Senior Consultant Paediatrician & Neonatologist",
    qualification: "MBBS, MD (Paediatrics), DCH",
    experience: "30 years+",
    photo: PLACEHOLDER_IMAGE,
  },
  {
    name: "Dr. Sandeep Garg",
    designation: "Consultant Paediatric Intensivist & Cardiologist",
    qualification: "MBBS, MD (Paediatrics), DNB; Fellowship in Paediatric Cardiology",
    experience: "7 years+",
    photo: PLACEHOLDER_IMAGE,
  },
  {
    name: "Dr. Anuradha Joshi",
    designation: "Consultant Paediatrician, Paediatric Allergy Specialist & Neonatologist",
    qualification: "MBBS, MD (Paediatrics), DPAA",
    experience: "12 years+",
    photo: PLACEHOLDER_IMAGE,
  },
  {
    name: "Dr. Omkar Hajirnis",
    designation: "Consultant Paediatric Neurologist",
    qualification: "MD, DNB (Paediatrics), MRCPCH (UK); Fellowship in Paediatric Neurology",
    experience: "7 years+",
    photo: PLACEHOLDER_IMAGE,
  },
  {
    name: "Dr. Yogendra Sanghvi",
    designation: "Consultant Paediatric Surgeon",
    qualification: "MS (General Surgery), MCh (Paediatric Surgery)",
    experience: "32 years+",
    photo: PLACEHOLDER_IMAGE,
  },
  {
    name: "Dr. Chasanal Rathod",
    designation: "Consultant Paediatric Orthopaedician",
    qualification: "MS (Orthopaedics); Paediatric Orthopaedics Fellowship",
    experience: "10 years+",
    photo: PLACEHOLDER_IMAGE,
  },
  {
    name: "Dr. Pradeep Shenoy",
    designation: "Consultant Paediatric Surgeon",
    qualification: "MS, MCh (Paediatric Surgery)",
    experience: "22 years+",
    photo: PLACEHOLDER_IMAGE,
  },
  {
    name: "Dr. Neepa Gopinath Vellimuttam",
    designation: "Consultant Paediatric ENT",
    qualification: "MBBS, DNB (Otorhinolaryngology)",
    experience: "10 years+",
    photo: PLACEHOLDER_IMAGE,
  },
  {
    name: "Dr. Amit U. Jain",
    designation: "Consultant Paediatric Haematologist",
    qualification: "MBBS, MD (Paediatrics); Fellowship in Paediatric Haematology-Oncology",
    experience: "6 years+",
    photo: PLACEHOLDER_IMAGE,
  },
  {
    name: "Dr. Chintan Shah",
    designation: "Associate Consultant, Paediatric Nephrology",
    qualification: "MBBS, MD (Paediatrics); Fellowship in Paediatric Nephrology",
    experience: "6 years+",
    photo: PLACEHOLDER_IMAGE,
  },
];

// Section 8 Weekly Academic Schedule
const ACADEMIC_SCHEDULE = [
  { day: "Monday", activity: "Grand rounds  |  General OPD" },
  { day: "Tuesday", activity: "Rounds  |  Neurology OPD" },
  {
    day: "Wednesday",
    activity:
      "Statistics (OPD, ward, nursery, PICU); thesis-progress meet; interdepartmental meet (cardiology, neurology, radiology, pharmacology, microbiology, statistics); perinatology meet with Obstetrics & Gynaecology  |  High-risk clinic",
  },
  {
    day: "Thursday",
    activity:
      "Central session (CPC, guest lecture, integrated seminars, grand round, basic sciences, biostatistics, research & teaching methodology, health economics, medical ethics & legal issues); journal club / seminar  |  Neurology OPD",
  },
  { day: "Friday", activity: "Basic teaching, rounds, bedside clinics  |  General OPD" },
  { day: "Saturday", activity: "Case presentation  |  General OPD" },
];

export default function PaediatricsSpokePage() {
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
        <SpecialtyPageHero title={"DNB Paediatrics"} description={"Three-year, NBEMS-accredited training in Paediatrics \u0026 Neonatology at a leading North-Mumbai referral centre for sick newborns and children."} />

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
                    The Department of Paediatrics at Bhaktivedanta Hospital &amp; Research Institute, established on 11 January 1998, has grown from 4 beds to 35 beds with the availability of all major paediatric sub-specialties - making it one of the leading centres for neonatal and child healthcare in North Mumbai.
                  </p>
                  <p>
                    State-of-the-art NICU, PICU and ward facilities, backed by 24x7 radiology and pathology and emergency ambulance services, allow the department to manage any paediatric emergency. It serves as a tertiary-care referral centre for hospitals and nursing homes from Borivali to Dahanu for complex neonatal (NICU) and paediatric (PICU) cases.
                  </p>
                  <p className="text-sm sm:text-base text-gray-700">
                    The DNB Paediatrics curriculum commenced in June 2019 with a structured, regular academic programme, supported by ongoing paediatric CMEs, research and publications.
                  </p>
                </div>

                {/* Sub-Specialty Callout: Paediatric Cardiology */}
                <div className="mt-8 p-6 bg-[#EAEDF5] rounded-xl border border-[#dfe3ec] shadow-sm">
                  <h3 className="font-serif font-bold text-lg text-[#2D4387] mb-3 flex items-center gap-2">
                    <Heart className="w-5 h-5 text-[#E08538]" />
                    <span>Paediatric Cardiology</span>
                  </h3>
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                    Children with congenital and acquired heart disease need specialised diagnosis, treatment and follow-up. The division of Paediatric Cardiology provides out-patient and in-patient diagnostic and consultative cardiac services for infants, children and adolescents, including long-term and preventive cardiology care, with daily OPD and echocardiography services.
                  </p>
                </div>
              </div>

              {/* Right: Department Photo Card */}
              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden shadow-lg border border-[#dfe3ec] bg-gray-100 aspect-[4/3]">
                  <Image
                    src={PLACEHOLDER_IMAGE}
                    alt="NICU and Paediatric Intensive Care - Bhaktivedanta Hospital"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#22336a]/85 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4 text-white p-3.5 bg-black/40 backdrop-blur-md rounded-xl border border-white/20">
                    <span className="text-xs uppercase tracking-wider font-semibold text-[#dfe3ec] block">
                      Advanced NICU &amp; PICU
                    </span>
                    <span className="font-serif font-bold text-sm block">
                      Tertiary Referral Centre for North Mumbai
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
                      <td className="py-3.5 px-6 font-medium">DNB Paediatrics</td>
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
                      <td className="py-3.5 px-6 text-[#1A1A1A]">
                        <span className="font-mono text-[#5A5A5A]">[accredited since / validity - placeholder]</span>{" "}
                        <span className="text-xs text-gray-600 block sm:inline sm:ml-2">
                          (DNB Paediatrics curriculum commenced June 2019)
                        </span>
                      </td>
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
                <span className="text-sm font-bold text-[#2D4387]">DNB Paediatrics</span>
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
                <span className="text-sm text-gray-900 block font-mono text-[#5A5A5A]">[accredited since / validity - placeholder]</span>
                <span className="text-xs text-gray-600 block mt-0.5">(DNB Paediatrics curriculum commenced June 2019)</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#dfe3ec] shadow-sm">
                <span className="text-xs uppercase tracking-wider font-semibold text-[#5A5A5A] block">Commencement session</span>
                <span className="text-sm font-mono text-[#5A5A5A]">[January / July - confirm]</span>
              </div>
            </div>

            {/* Note text exactly from document */}
            <div className="p-5 bg-white rounded-xl border border-[#dfe3ec] text-sm text-gray-800 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="leading-relaxed">
                Admission is merit-based through NEET-PG and centralised counselling (MCC of DGHS). See the main <Link href="/education/dnb-drnb" className="text-[#3C84C1] hover:underline font-semibold">DNB &amp; DrNB page</Link> for the full admission pathway, stipend, fees and welfare.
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

        {/* 4. Why Train in Paediatrics at BVH (§4) */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#dfe3ec]">
          <div className="w-full px-6 sm:px-10 lg:px-12">
            <div className="max-w-4xl mb-8">
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
                Why Train in Paediatrics at BVH
              </h2>
            <span className="bvh-rule" />
            </div>

            {/* Render as icon cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div className="p-6 bg-[#F7F0E8] rounded-xl border border-[#dfe3ec] hover:border-[#3C84C1]/50 transition group shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-lg bg-white text-[#3C84C1] flex items-center justify-center mb-4 shadow-sm border border-[#dfe3ec] group-hover:bg-[#2D4387] group-hover:text-white transition">
                    <Activity className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-[#2D4387] mb-2 leading-snug">
                    Tertiary Referral Caseload
                  </h3>
                  <p className="text-sm leading-relaxed text-[#1A1A1A]">
                    High-volume neonatal and paediatric exposure at a recognised tertiary referral centre.
                  </p>
                </div>
              </div>

              <div className="p-6 bg-[#F7F0E8] rounded-xl border border-[#dfe3ec] hover:border-[#3C84C1]/50 transition group shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-lg bg-white text-[#3C84C1] flex items-center justify-center mb-4 shadow-sm border border-[#dfe3ec] group-hover:bg-[#2D4387] group-hover:text-white transition">
                    <Baby className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-[#2D4387] mb-2 leading-snug">
                    Advanced Level III NICU
                  </h3>
                  <p className="text-sm leading-relaxed text-[#1A1A1A]">
                    Advanced NICU capable of managing neonates as small as 700 g and 27 weeks of gestation, and newborns with medical, surgical, neurological and cardiac complications.
                  </p>
                </div>
              </div>

              <div className="p-6 bg-[#F7F0E8] rounded-xl border border-[#dfe3ec] hover:border-[#3C84C1]/50 transition group shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-lg bg-white text-[#3C84C1] flex items-center justify-center mb-4 shadow-sm border border-[#dfe3ec] group-hover:bg-[#2D4387] group-hover:text-white transition">
                    <Heart className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-[#2D4387] mb-2 leading-snug">
                    Broad Sub-Specialty Exposure
                  </h3>
                  <p className="text-sm leading-relaxed text-[#1A1A1A]">
                    Exposure across paediatric sub-specialties - neonatology, paediatric cardiology, neurology, surgery, nephrology, haematology-oncology, allergy and ENT.
                  </p>
                </div>
              </div>

              <div className="p-6 bg-[#F7F0E8] rounded-xl border border-[#dfe3ec] hover:border-[#3C84C1]/50 transition group shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-lg bg-white text-[#3C84C1] flex items-center justify-center mb-4 shadow-sm border border-[#dfe3ec] group-hover:bg-[#2D4387] group-hover:text-white transition">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-[#2D4387] mb-2 leading-snug">
                    Structured Academics &amp; Research
                  </h3>
                  <p className="text-sm leading-relaxed text-[#1A1A1A]">
                    Structured academics with perinatology and interdepartmental meets, and strong research and thesis support.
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
                [ Add metrics - annual NICU/PICU admissions, deliveries covered - placeholders. ]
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="p-6 bg-white rounded-2xl border border-[#dfe3ec] shadow-sm flex flex-col justify-between">
                <span className="text-xs font-semibold text-[#5A5A5A] uppercase tracking-wider block">
                  Newborns managed / year:
                </span>
                <span className="text-2xl font-serif font-bold text-[#2D4387] mt-2 block">
                  1,100+
                </span>
                <span className="text-xs text-[#5A5A5A] font-mono mt-1 block">
                  [verify; previously 1,000+]
                </span>
              </div>

              <div className="p-6 bg-white rounded-2xl border border-[#dfe3ec] shadow-sm flex flex-col justify-between">
                <span className="text-xs font-semibold text-[#5A5A5A] uppercase tracking-wider block">
                  Premature babies managed / year:
                </span>
                <span className="text-2xl font-serif font-bold text-[#2D4387] mt-2 block">
                  110+
                </span>
                <span className="text-xs text-[#5A5A5A] font-mono mt-1 block">
                  [verify; previously 100+]
                </span>
              </div>

              <div className="p-6 bg-white rounded-2xl border border-[#dfe3ec] shadow-sm flex flex-col justify-between">
                <span className="text-xs font-semibold text-[#5A5A5A] uppercase tracking-wider block">
                  In-patient paediatric cases / year:
                </span>
                <span className="text-2xl font-serif font-bold text-[#2D4387] mt-2 block">
                  1,650+
                </span>
                <span className="text-xs text-[#5A5A5A] font-mono mt-1 block">
                  [verify; previously 1,500+]
                </span>
              </div>

              <div className="p-6 bg-white rounded-2xl border border-[#dfe3ec] shadow-sm flex flex-col justify-between">
                <span className="text-xs font-semibold text-[#5A5A5A] uppercase tracking-wider block">
                  NICU capability:
                </span>
                <span className="text-base font-bold text-[#2D4387] mt-2 block">
                  From 700 g / 27 wks
                </span>
                <span className="text-xs text-[#5A5A5A] font-mono mt-1 block">
                  [verify]
                </span>
              </div>
            </div>

            {/* Sub-Specialty Exposure List */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#dfe3ec] shadow-sm">
              <strong className="text-base font-serif font-bold text-[#2D4387] block mb-2">
                Sub-specialty exposure:
              </strong>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                neonatology, paediatric cardiology, neurology, surgery, nephrology, haematology-oncology, allergy, ENT.
              </p>
            </div>
          </div>
        </section>

        <SpecialtyScopeSection
          title="Sub-specialty exposure wheel"
          code="PAE-SUB-01"
          description="Scope diagram in wheel form; the specialty exposure areas are presented as a responsive diagram."
          centerTitle="DNB Paediatrics"
          centerCaption="Sub-specialty exposure"
          items={[
            { label: "Neonatology" }, { label: "Paediatric cardiology" },
            { label: "Paediatric neurology" }, { label: "Paediatric surgery" },
            { label: "Paediatric nephrology" }, { label: "Haematology-oncology" },
            { label: "Allergy" }, { label: "Paediatric ENT" },
          ]}
          panel={{
            title: "Paediatric Cardiology and the High-Risk Infant Clinic",
            notice: "Continuum-of-care details, including the High-Risk Infant Clinic, immunisation and rehabilitation, need final departmental approval.",
            cards: [
              { label: "High-risk newborn" }, { label: "NICU and PICU" },
              { label: "High-Risk Infant Clinic" }, { label: "Immunisation" },
              { label: "Rehabilitation follow-up" },
            ],
          }}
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
                    className="bg-white rounded-2xl p-6 border border-[#efe6da] flex flex-col items-center text-center gap-3"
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
                  className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-dashed border-[#c6d1e4] bg-[repeating-linear-gradient(135deg,#e4e9f2_0px,#e4e9f2_12px,#edf0f6_12px,#edf0f6_24px)]"
                >
                  {idx === 0 ? (
                    <iframe
                      className="absolute inset-0 h-full w-full"
                      src="https://www.youtube-nocookie.com/embed/1O7jUVysaAU"
                      title="Paediatrics facilities video - medical ward"
                      loading="lazy"
                      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                      <Search aria-hidden="true" className="w-7 h-7 text-[#8291af] mb-2" />
                      <strong className="text-sm font-semibold text-[#2D4387] mb-1">
                        {title}
                      </strong>
                      <span className="text-[11px] sm:text-xs text-[#5A5A5A] leading-snug">
                        Photograph supplied by Bhaktivedanta Hospital &amp; Research Institute
                      </span>
                    </div>
                  )}
                </div>
              ))}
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
                        className={`w-4 h-4 text-[#3C84C1] transition-transform duration-200 ${isOpen ? "rotate-180" : ""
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
                    { value: "00%", label: "DNB Paediatrics final examination pass rate", placeholder: "[ % - placeholder ]" },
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
        {/* Embed Paediatrics faculty and resident testimonial films from the 10 July shoot; add 1-2 text pull-quotes. */}
                <section className="py-12 sm:py-16 bg-[#F7F0E8] border-b border-[#dfe3ec]">
          <div className="w-full px-6 sm:px-10 lg:px-12">
            <div className="mb-3">
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">Resident &amp; Faculty Voices</h2>
              <span className="bvh-rule" />
            </div>
            <div className="mb-3 rounded-md border-l-4 border-[#3C84C1] bg-[#E8F1FA] px-3 py-2 text-xs sm:text-sm text-[#24466b]"><strong className="mr-2">GEN-CRD-01</strong>Testimonial wall: resident and faculty films, captions, and transcript placeholders. No autoplay.</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { type: "video", videoId: "OTCuA4KJvv8", name: "Paediatrics resident", title: "Resident testimonial", kind: "YouTube video" },
                { type: "quote", name: "[Resident name - Paediatrics resident, batch]", title: "Resident - text pull-quote fallback", kind: "" },
                { type: "video", videoId: "Y6VqKIGyDKQ", name: "Paediatrics resident", title: "Resident testimonial", kind: "YouTube video" },
                { type: "video", videoId: "XaNGtfpCgcs", name: "Consultant Paediatrician & Neonatologist", title: "Consultant testimonial", kind: "YouTube video" },
                { type: "video", videoId: "", name: "[Faculty name - designation]", title: "Faculty testimonial film", kind: "Film supplied by BVH - 16:9 - under 2 min" },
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
                    <li>Participate in the centralised counselling and select DNB Paediatrics at BVH.</li>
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
                      <div><label className="block text-sm font-semibold mb-1">Specialty of interest</label><select defaultValue="DNB Paediatrics" className="w-full px-3 py-2.5 rounded-lg border border-[#cbd3e6] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#3C84C1]"><option>DNB Paediatrics</option></select></div>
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
