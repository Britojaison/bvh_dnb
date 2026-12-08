'use client';

import React from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

import {
  Building2,
  FileText,
  ShieldCheck,
  Calendar,
  AlertCircle,
  Phone,
  Mail,
  User,
  ExternalLink,
  ChevronRight,
  CheckCircle2,
  Clock,
  Landmark,
  HeartHandshake,
  Download,
  AlertTriangle,
} from 'lucide-react';

export default function NBEMSMandatoryDisclosuresPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="w-full px-6 py-4 text-[13px] leading-5 text-[#172033] sm:px-10 lg:px-12">
        {/* Breadcrumb banner */}
        <div className="mb-3 text-[11px] text-[#5A5A5A]">
          <div className="flex items-center gap-1.5">
            <Link href="/education/dnb-drnb" className="hover:text-[#2D4387]">Home</Link>
            <span>&rsaquo;</span>
            <span className="text-[#2D4387] font-semibold">NBEMS Mandatory Disclosures</span>
          </div>
        </div>

        <div className="mb-2 rounded border-l-[3px] border-[#b42318] bg-[#fce8e6] px-2.5 py-2 text-[10px] leading-[1.45] text-[#7a271a]">
          <strong className="mr-1">HOLD - NBEMS DISCLOSURE PAGE</strong>
          Standalone page linked from the hospital homepage with the exact title &ldquo;NBEMS Mandatory Disclosures&rdquo;. Part B of the pack published verbatim - plain, table-led, house style only, no decoration. Stable direct URL (no redirects) - submitted to the NBEMS portal under Update Profile. Goes live only when every bracket is resolved; quarterly review in the first week of Jan / Apr / Jul / Oct. Build this page FIRST.
        </div>
        <h1 className="mb-2 font-serif text-[26px] font-semibold leading-tight text-[#2D4387]">NBEMS Mandatory Disclosures</h1>
        <p className="mb-4 text-[13px] leading-[1.55]">
          In compliance with the directive of the National Board of Examinations in Medical Sciences (NBEMS), New Delhi - &ldquo;Mandatory disclosure by NBEMS Accredited Hospitals / Medical Institutions&rdquo; - Bhaktivedanta Hospital &amp; Research Institute publishes below the essential information relating to its training infrastructure, clinical workload and other prescribed particulars, in the proforma notified by NBEMS. This page is reviewed and updated during the first week of every quarter, or immediately upon any material change, whichever is earlier.
        </p>
        <div className="mb-5 inline-block rounded-md bg-[#EAEDF5] px-2.5 py-1.5 text-[12px] font-semibold">
          Last reviewed and updated on: <span className="text-[#b42318]">[DD Month 2026]</span>
        </div>
      {/* SECTION 1: General Information of the Institution */}
      <section className="py-5 bg-white">
        <div className="w-full">
          <div className="mb-4">
            <h2 className="text-[20px] font-serif font-semibold text-[#2D4387] tracking-tight">
              1. General Information of the Institution
            </h2>
            <span className="mb-3 mt-1 block h-px w-full bg-[#2D4387]" />

          </div>

          <div className="bg-white rounded-none border border-[#dfe3ec] shadow-none overflow-hidden mb-4">
            <div className="divide-y divide-[#dfe3ec] text-[12px]">
              <div className="px-2 py-2 grid grid-cols-1 sm:grid-cols-[42%_1fr] gap-2 bg-[#f6f7fb]">
                <span className="font-semibold text-[#2D4387]">Name of the Hospital / Institution</span>
                <span className="sm:col-span-1 text-[#1A1A1A] font-medium">Bhaktivedanta Hospital & Research Institute</span>
              </div>
              <div className="px-2 py-2 grid grid-cols-1 sm:grid-cols-[42%_1fr] gap-2">
                <span className="font-semibold text-[#2D4387]">Complete Address with PIN Code</span>
                <span className="sm:col-span-1 text-[#1A1A1A]">[Complete registered address], Mira Road (East), [District], Maharashtra - [PIN code]</span>
              </div>
              <div className="px-2 py-2 grid grid-cols-1 sm:grid-cols-[42%_1fr] gap-2 bg-[#f6f7fb]">
                <span className="font-semibold text-[#2D4387]">Nature of Hospital (Govt. / Private / Trust / Corporate)</span>
                <span className="sm:col-span-1 text-[#1A1A1A]">Trust - managed by Shri Chaitanya Health and Care Trust <span className="text-xs text-gray-500">[confirm registered trust name]</span></span>
              </div>
              <div className="px-2 py-2 grid grid-cols-1 sm:grid-cols-[42%_1fr] gap-2">
                <span className="font-semibold text-[#2D4387]">Name of the Head of the Institute (HOI)</span>
                <span className="sm:col-span-1 text-[#1A1A1A]">[Name and designation of the HOI]</span>
              </div>
              <div className="px-2 py-2 grid grid-cols-1 sm:grid-cols-[42%_1fr] gap-2 bg-[#f6f7fb]">
                <span className="font-semibold text-[#2D4387]">Contact Details of HOI (Email ID & Official Phone)</span>
                <span className="sm:col-span-1 text-[#1A1A1A]">Email: [official email ID] &nbsp;·&nbsp; Phone: [official phone number]</span>
              </div>
              <div className="px-2 py-2 grid grid-cols-1 sm:grid-cols-[42%_1fr] gap-2">
                <span className="font-semibold text-[#2D4387]">Name of the NBEMS Single Point of Contact</span>
                <span className="sm:col-span-1 text-[#1A1A1A]">[Name, designation and contact details of the NBEMS SPOC]</span>
              </div>
            </div>
          </div>

          {/* Table 1.7: Date of Initial NBEMS Accreditation */}
          <div className="mb-6">
            <h3 className="text-[14px] font-bold text-[#2D4387] mb-2">
              Date of Initial NBEMS Accreditation (First Grant) of different courses
            </h3>
            <div className="bg-white rounded-none shadow-none border border-[#dfe3ec] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-[12px]">
                  <thead>
                    <tr className="bg-[#EAEDF5] text-[#2D4387] font-semibold">
                      <th className="py-2 px-2">NBEMS accredited specialty</th>
                      <th className="py-2 px-2">Course (NBEMS Diploma / DNB / FNB / DrNB)</th>
                      <th className="py-2 px-2">Date of First Accreditation</th>
                      <th className="py-2 px-2">Accreditation Valid up to</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#dfe3ec]">
                    <tr className="hover:bg-gray-50/60 transition">
                      <td className="py-2 px-2 font-semibold text-[#2D4387]">General Medicine</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">DNB General Medicine</td>
                      <td className="py-2 px-2 text-gray-600">[DD-MM-YYYY]</td>
                      <td className="py-2 px-2 text-gray-600">[DD-MM-YYYY]</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition bg-[#f6f7fb]">
                      <td className="py-2 px-2 font-semibold text-[#2D4387]">Paediatrics</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">DNB Paediatrics</td>
                      <td className="py-2 px-2 text-gray-600">[DD-MM-YYYY]</td>
                      <td className="py-2 px-2 text-gray-600">[DD-MM-YYYY]</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition">
                      <td className="py-2 px-2 font-semibold text-[#2D4387]">Ophthalmology</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">DNB Ophthalmology</td>
                      <td className="py-2 px-2 text-gray-600">[DD-MM-YYYY]</td>
                      <td className="py-2 px-2 text-gray-600">[DD-MM-YYYY]</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition bg-[#f6f7fb]">
                      <td className="py-2 px-2 font-semibold text-[#2D4387]">Obstetrics & Gynaecology</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">DNB Obstetrics & Gynaecology</td>
                      <td className="py-2 px-2 text-gray-600">[DD-MM-YYYY]</td>
                      <td className="py-2 px-2 text-gray-600">[DD-MM-YYYY]</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition">
                      <td className="py-2 px-2 font-semibold text-[#2D4387]">Anaesthesiology</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">DNB Anaesthesiology</td>
                      <td className="py-2 px-2 text-gray-600">[DD-MM-YYYY]</td>
                      <td className="py-2 px-2 text-gray-600">[DD-MM-YYYY]</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition bg-[#f6f7fb]">
                      <td className="py-2 px-2 font-semibold text-[#2D4387]">Radio Diagnosis</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">Diploma in Radio Diagnosis (DRD)</td>
                      <td className="py-2 px-2 text-gray-600">[DD-MM-YYYY]</td>
                      <td className="py-2 px-2 text-gray-600">[DD-MM-YYYY]</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition">
                      <td className="py-2 px-2 font-semibold text-[#2D4387]">Urology</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">[DNB Urology / DrNB Urology - as per accreditation letter]</td>
                      <td className="py-2 px-2 text-gray-600">[DD-MM-YYYY]</td>
                      <td className="py-2 px-2 text-gray-600">[DD-MM-YYYY]</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition bg-[#f6f7fb]">
                      <td className="py-2 px-2 font-semibold text-[#2D4387]">Cardiology</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">DrNB Cardiology</td>
                      <td className="py-2 px-2 text-gray-600">[DD-MM-YYYY]</td>
                      <td className="py-2 px-2 text-gray-600">[DD-MM-YYYY]</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              [Add any further NBEMS-accredited courses (e.g., post-diploma DNB seats), exactly as named in the accreditation letters - confirm.]
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: Clinical Facilities & Institutional Infrastructure */}
      <section className="py-5 bg-white">
        <div className="w-full">
          <div className="mb-4">
            <h2 className="text-[20px] font-serif font-semibold text-[#2D4387] tracking-tight">
              2. Clinical Facilities & Institutional Infrastructure
            </h2>
            <span className="mb-3 mt-1 block h-px w-full bg-[#2D4387]" />

          </div>

          <div className="bg-white rounded-none border border-[#dfe3ec] shadow-none overflow-hidden mb-4">
            <div className="divide-y divide-[#dfe3ec] text-[12px]">
              <div className="px-2 py-2 grid grid-cols-1 sm:grid-cols-[42%_1fr] gap-2 bg-[#f6f7fb]">
                <span className="font-semibold text-[#2D4387]">Total operational beds in the hospital (as per SPCB / MPCB certificate/letter)</span>
                <span className="sm:col-span-1 text-[#1A1A1A]">[Insert exact bed count as per the current SPCB (MPCB) certificate/letter]</span>
              </div>
              <div className="px-2 py-2 grid grid-cols-1 sm:grid-cols-[42%_1fr] gap-2">
                <span className="font-semibold text-[#2D4387]">Total ICU / Critical Care Beds</span>
                <span className="sm:col-span-1 text-[#1A1A1A]">
                  [Insert total critical-care beds across all units] <span className="text-xs text-gray-500 font-normal">(component units include an Intensive Coronary Care Unit of 17 beds; [add ICU, NICU, PICU and other unit-wise figures])</span>
                </span>
              </div>
              <div className="px-2 py-2 grid grid-cols-1 sm:grid-cols-[42%_1fr] gap-2 bg-[#f6f7fb]">
                <span className="font-semibold text-[#2D4387]">24×7 Emergency Department Availability (Yes/No)</span>
                <span className="sm:col-span-1 text-[#1A1A1A]">[Yes / No - confirm]</span>
              </div>
              <div className="px-2 py-2 grid grid-cols-1 sm:grid-cols-[42%_1fr] gap-2">
                <span className="font-semibold text-[#2D4387]">24×7 Blood Bank Availability (Yes/No) - In-house / Out-sourced</span>
                <span className="sm:col-span-1 text-[#1A1A1A]">[Yes / No - confirm] &nbsp;·&nbsp; [In-house / Out-sourced - confirm]</span>
              </div>
            </div>
          </div>

          {/* Table 2.5: Major Diagnostic Facilities */}
          <div className="mb-10">
            <h3 className="text-[14px] font-bold text-[#2D4387] mb-2">
              Major Diagnostic Facilities (e.g., CT, MRI, Cath Lab) - In-house / Out-sourced
            </h3>
            <div className="bg-white rounded-none shadow-none border border-[#dfe3ec] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-[12px]">
                  <thead>
                    <tr className="bg-[#EAEDF5] text-[#2D4387] font-semibold">
                      <th className="py-2 px-2">Facility</th>
                      <th className="py-2 px-2">Availability</th>
                      <th className="py-2 px-2">In-house / Out-sourced</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#dfe3ec]">
                    <tr className="hover:bg-gray-50/60 transition">
                      <td className="py-2 px-2 font-semibold text-[#2D4387]">CT scan</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">Yes</td>
                      <td className="py-2 px-2 text-gray-600">In-house [confirm]</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition bg-[#f6f7fb]">
                      <td className="py-2 px-2 font-semibold text-[#2D4387]">MRI</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">Yes - in service</td>
                      <td className="py-2 px-2 text-gray-600">In-house [confirm]</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition">
                      <td className="py-2 px-2 font-semibold text-[#2D4387]">Cardiac Catheterisation Laboratory (Cath Lab)</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">Yes - Siemens Artis Zee, Heart Centre</td>
                      <td className="py-2 px-2 text-gray-600">In-house [confirm]</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition bg-[#f6f7fb]">
                      <td className="py-2 px-2 font-semibold text-[#2D4387]">Interventional Radiology / DSA</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">Yes</td>
                      <td className="py-2 px-2 text-gray-600">In-house [confirm]</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition">
                      <td className="py-2 px-2 font-semibold text-[#2D4387]">X-ray, Ultrasound & Doppler, Mammography, DEXA</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">Yes</td>
                      <td className="py-2 px-2 text-gray-600">[In-house / Out-sourced - confirm each]</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition bg-[#f6f7fb]">
                      <td className="py-2 px-2 font-semibold text-[#2D4387]">PET-CT</td>
                      <td className="py-2 px-2 text-gray-600">[Available? - confirm]</td>
                      <td className="py-2 px-2 text-gray-600">[In-house / Out-sourced - confirm]</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition">
                      <td className="py-2 px-2 font-semibold text-[#2D4387]">[Add any other major diagnostic facility]</td>
                      <td className="py-2 px-2 text-gray-600">[ ]</td>
                      <td className="py-2 px-2 text-gray-600">[ ]</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Table 2.6: Specialty-Specific Workload */}
          <div>
            <h3 className="text-[14px] font-bold text-[#2D4387] mb-2">
              Specialty-Specific Workload (previous calendar year - 2025)
            </h3>
            <div className="bg-white rounded-none shadow-none border border-[#dfe3ec] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#EAEDF5] text-[#2D4387] font-semibold">
                      <th className="py-3.5 px-4">Accredited Specialty / Course</th>
                      <th className="py-3.5 px-3">Departmental Beds</th>
                      <th className="py-3.5 px-3">Yearly OPD</th>
                      <th className="py-3.5 px-3">Yearly IPD</th>
                      <th className="py-3.5 px-3">Major Surgeries / Year</th>
                      <th className="py-3.5 px-3">Minor Surgeries / Year</th>
                      <th className="py-3.5 px-3">Rotational Policy (In-house / Outsourced)</th>
                      <th className="py-3.5 px-4">Track Record of Trainees (Registered / Left / Passed / Failed / Result Awaited)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#dfe3ec]">
                    <tr className="hover:bg-gray-50/60 transition">
                      <td className="py-3.5 px-4 font-semibold text-[#2D4387]">DNB General Medicine</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-600">[In-house / Outsourced]</td>
                      <td className="py-3.5 px-4 text-gray-600 text-xs">Registered: [ ] &nbsp;·&nbsp; Left: [ ] &nbsp;·&nbsp; Passed: [ ] &nbsp;·&nbsp; Failed: [ ] &nbsp;·&nbsp; Result awaited: [ ]</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition bg-[#f6f7fb]">
                      <td className="py-3.5 px-4 font-semibold text-[#2D4387]">DNB Paediatrics</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-600">[In-house / Outsourced]</td>
                      <td className="py-3.5 px-4 text-gray-600 text-xs">Registered: [ ] &nbsp;·&nbsp; Left: [ ] &nbsp;·&nbsp; Passed: [ ] &nbsp;·&nbsp; Failed: [ ] &nbsp;·&nbsp; Result awaited: [ ]</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition">
                      <td className="py-3.5 px-4 font-semibold text-[#2D4387]">DNB Ophthalmology</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-600">[In-house / Outsourced]</td>
                      <td className="py-3.5 px-4 text-gray-600 text-xs">Registered: [ ] &nbsp;·&nbsp; Left: [ ] &nbsp;·&nbsp; Passed: [ ] &nbsp;·&nbsp; Failed: [ ] &nbsp;·&nbsp; Result awaited: [ ]</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition bg-[#f6f7fb]">
                      <td className="py-3.5 px-4 font-semibold text-[#2D4387]">DNB Obstetrics & Gynaecology</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-600">[In-house / Outsourced]</td>
                      <td className="py-3.5 px-4 text-gray-600 text-xs">Registered: [ ] &nbsp;·&nbsp; Left: [ ] &nbsp;·&nbsp; Passed: [ ] &nbsp;·&nbsp; Failed: [ ] &nbsp;·&nbsp; Result awaited: [ ]</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition">
                      <td className="py-3.5 px-4 font-semibold text-[#2D4387]">DNB Anaesthesiology</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-600">[In-house / Outsourced]</td>
                      <td className="py-3.5 px-4 text-gray-600 text-xs">Registered: [ ] &nbsp;·&nbsp; Left: [ ] &nbsp;·&nbsp; Passed: [ ] &nbsp;·&nbsp; Failed: [ ] &nbsp;·&nbsp; Result awaited: [ ]</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition bg-[#f6f7fb]">
                      <td className="py-3.5 px-4 font-semibold text-[#2D4387]">Diploma in Radio Diagnosis (DRD)</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-600">[In-house / Outsourced]</td>
                      <td className="py-3.5 px-4 text-gray-600 text-xs">Registered: [ ] &nbsp;·&nbsp; Left: [ ] &nbsp;·&nbsp; Passed: [ ] &nbsp;·&nbsp; Failed: [ ] &nbsp;·&nbsp; Result awaited: [ ]</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition">
                      <td className="py-3.5 px-4 font-semibold text-[#2D4387]">[DNB / DrNB] Urology</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-600">[In-house / Outsourced]</td>
                      <td className="py-3.5 px-4 text-gray-600 text-xs">Registered: [ ] &nbsp;·&nbsp; Left: [ ] &nbsp;·&nbsp; Passed: [ ] &nbsp;·&nbsp; Failed: [ ] &nbsp;·&nbsp; Result awaited: [ ]</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition bg-[#f6f7fb]">
                      <td className="py-3.5 px-4 font-semibold text-[#2D4387]">DrNB Cardiology</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-500">[ ]</td>
                      <td className="py-3.5 px-3 text-gray-600">[In-house / Outsourced]</td>
                      <td className="py-3.5 px-4 text-gray-600 text-xs">Registered: [ ] &nbsp;·&nbsp; Left: [ ] &nbsp;·&nbsp; Passed: [ ] &nbsp;·&nbsp; Failed: [ ] &nbsp;·&nbsp; Result awaited: [ ]</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              [All figures to be drawn from Medical Records / HIS for calendar year 2025 exactly as recorded. For predominantly non-surgical specialties, enter the applicable procedure/investigation counts or “Not applicable” in the surgery columns - confirm the entry convention before publication.]
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: Financial & Administrative Disclosures */}
      <section className="py-5 bg-white">
        <div className="w-full">
          <div className="mb-4">
            <h2 className="text-[20px] font-serif font-semibold text-[#2D4387] tracking-tight">
              3. Financial & Administrative Disclosures
            </h2>
            <span className="mb-3 mt-1 block h-px w-full bg-[#2D4387]" />

          </div>

          {/* Table 3.1: Monthly Stipend */}
          <div className="mb-4">
            <h3 className="text-[14px] font-bold text-[#2D4387] mb-2">
              Monthly Stipend (1st Year, 2nd Year, 3rd Year)
            </h3>
            <div className="bg-white rounded-none shadow-none border border-[#dfe3ec] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-[12px]">
                  <thead>
                    <tr className="bg-[#EAEDF5] text-[#2D4387] font-semibold">
                      <th className="py-2 px-2">Programme</th>
                      <th className="py-2 px-2">Year 1 (per month)</th>
                      <th className="py-2 px-2">Year 2 (per month)</th>
                      <th className="py-2 px-2">Year 3 (per month)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#dfe3ec]">
                    <tr className="hover:bg-gray-50/60 transition">
                      <td className="py-2 px-2 font-semibold text-[#2D4387]">DNB - Broad Specialty (Post-MBBS)</td>
                      <td className="py-2 px-2 text-gray-600">Rs [ ]</td>
                      <td className="py-2 px-2 text-gray-600">Rs [ ]</td>
                      <td className="py-2 px-2 text-gray-600">Rs [ ]</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition bg-[#f6f7fb]">
                      <td className="py-2 px-2 font-semibold text-[#2D4387]">DNB - Broad Specialty (Post-Diploma), if applicable</td>
                      <td className="py-2 px-2 text-gray-600">Rs [ ]</td>
                      <td className="py-2 px-2 text-gray-600">Rs [ ]</td>
                      <td className="py-2 px-2 text-gray-400">-</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition">
                      <td className="py-2 px-2 font-semibold text-[#2D4387]">Diploma in Radio Diagnosis (DRD)</td>
                      <td className="py-2 px-2 text-gray-600">Rs [ ]</td>
                      <td className="py-2 px-2 text-gray-600">Rs [ ]</td>
                      <td className="py-2 px-2 text-gray-400">-</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition bg-[#f6f7fb]">
                      <td className="py-2 px-2 font-semibold text-[#2D4387]">DrNB - Super Specialty</td>
                      <td className="py-2 px-2 text-gray-600">Rs [ ]</td>
                      <td className="py-2 px-2 text-gray-600">Rs [ ]</td>
                      <td className="py-2 px-2 text-gray-600">Rs [ ]</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Stipend is paid for the entire duration of training, including eligible leave, in accordance with NBEMS norms. [Insert BVH’s exact monthly stipend figures above - not below the NBEMS-prescribed national minimum or the applicable State Government rate, whichever is higher.]
            </p>
          </div>

          {/* 3.2 Accommodation */}
          <div className="bg-white rounded-none border border-[#dfe3ec] p-5 sm:p-6 shadow-none">
            <h3 className="text-base font-bold text-[#2D4387] mb-2">
              Accommodation Provided (Yes/No)
            </h3>
            <p className="text-[12px] text-[#1A1A1A] leading-relaxed">
              Yes - secure resident accommodation with dining facilities is provided. <span className="text-xs text-gray-500 font-normal">[Add: location (on-/off-campus), room type (single/shared), capacity, and charges if any - accommodation charges, where levied, are as capped under NBEMS norms - confirm details.]</span>
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: Academic Environment & Research */}
      <section className="py-5 bg-white">
        <div className="w-full">
          <div className="mb-4">
            <h2 className="text-[20px] font-serif font-semibold text-[#2D4387] tracking-tight">
              4. Academic Environment & Research
            </h2>
            <span className="mb-3 mt-1 block h-px w-full bg-[#2D4387]" />

          </div>

          <div className="bg-white rounded-none border border-[#dfe3ec] shadow-none overflow-hidden">
            <div className="divide-y divide-[#dfe3ec] text-[12px]">
              <div className="px-2 py-2 grid grid-cols-1 sm:grid-cols-[42%_1fr] gap-2 bg-[#f6f7fb]">
                <span className="font-semibold text-[#2D4387]">Availability of Physical Medical Library</span>
                <span className="sm:col-span-1 text-[#1A1A1A]">
                  Yes - a well-stocked medical library with current textbooks, journals and periodicals, accessible to all NBEMS trainees. <span className="text-xs text-gray-500 font-normal">[Add: holdings, seating capacity and working hours - confirm.]</span>
                </span>
              </div>
              <div className="px-2 py-2 grid grid-cols-1 sm:grid-cols-[42%_1fr] gap-2">
                <span className="font-semibold text-[#2D4387]">Access to Digital / E-Library Resources</span>
                <span className="sm:col-span-1 text-[#1A1A1A]">
                  Yes - e-books, e-journals and evidence-based clinical resources are available to all trainees. <span className="text-xs text-gray-500 font-normal">[Add: named databases/subscriptions and mode of access - confirm.]</span>
                </span>
              </div>
              <div className="px-2 py-2 grid grid-cols-1 sm:grid-cols-[42%_1fr] gap-2 bg-[#f6f7fb]">
                <span className="font-semibold text-[#2D4387]">Academic Activities (Journal Clubs, Case Presentations, Grand Rounds)</span>
                <span className="sm:col-span-1 text-[#1A1A1A]">
                  Yes - every department runs a fixed weekly academic calendar: bedside clinics, grand rounds, case presentations, seminars and symposia, journal clubs, clinical audits and mortality meetings, supplemented by central sessions on research methodology, biostatistics and medical ethics.
                </span>
              </div>
              <div className="px-2 py-2 grid grid-cols-1 sm:grid-cols-[42%_1fr] gap-2">
                <span className="font-semibold text-[#2D4387]">Seminar / Demonstration Room</span>
                <span className="sm:col-span-1 text-[#1A1A1A]">
                  Yes - <span className="text-xs text-gray-500 font-normal">[number of seminar/demonstration rooms, seating capacity and audiovisual facilities - confirm].</span>
                </span>
              </div>
              <div className="px-2 py-2 grid grid-cols-1 sm:grid-cols-[42%_1fr] gap-2 bg-[#f6f7fb]">
                <span className="font-semibold text-[#2D4387]">Institutional Ethics Committee (Registered with DHR, MoHFW, Govt. of India)</span>
                <span className="sm:col-span-1 text-[#1A1A1A]">
                  Yes - the institute has government-registered Ethics Committee(s) supporting trainee research and thesis work. <span className="text-xs text-gray-500 font-normal">[Insert DHR (MoHFW) registration number(s) with validity dates; add CDSCO registration details if applicable - confirm.]</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Grievance Redressal & Anti-Ragging */}
      <section className="py-5 bg-white">
        <div className="w-full">
          <div className="mb-4">
            <h2 className="text-[20px] font-serif font-semibold text-[#2D4387] tracking-tight">
              5. Grievance Redressal & Anti-Ragging
            </h2>
            <span className="mb-3 mt-1 block h-px w-full bg-[#2D4387]" />

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Grievance Redressal */}
            <div className="bg-white border-0 rounded-none p-0 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="hidden">
                    <HeartHandshake className="w-5 h-5 text-[#E08538]" />
                  </div>
                  <h3 className="text-[14px] font-bold text-[#2D4387]">
                    Grievance Redressal Committee
                  </h3>
                </div>
                <p className="text-[12px] text-[#1A1A1A] leading-relaxed mb-4">
                  A constituted institutional Grievance Redressal Committee receives and resolves trainee grievances in a time-bound, confidential and impartial manner.
                </p>

                <div className="space-y-2 text-xs sm:text-sm text-[#5A5A5A] border-t border-[#dfe3ec] pt-4 mb-4">
                  <p>
                    <span className="font-semibold text-gray-700">Chairperson:</span> [name and designation - confirm]. &nbsp;
                    <span className="font-semibold text-gray-700">Members:</span> [names and designations - confirm].
                  </p>
                  <p>
                    <span className="font-semibold text-gray-700">Grievance helpline:</span> [phone number] &nbsp;·&nbsp;
                    <span className="font-semibold text-gray-700">Email:</span> [email ID]
                  </p>
                  <p>
                    <span className="font-semibold text-gray-700">How to raise a grievance:</span> [submission channel - email / online form / register].
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg border border-[#dfe3ec] text-xs text-[#5A5A5A]">
                <span className="font-semibold text-[#2D4387] block mb-1">Escalation pathway:</span>
                Department / Guide → Academic Cell / DNB Coordinator → Grievance Redressal Committee → Institutional leadership, with recourse to NBEMS where applicable.
              </div>
            </div>

            {/* Anti-Ragging */}
            <div className="bg-white border-0 rounded-none p-0 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="hidden">
                    <ShieldCheck className="w-5 h-5 text-[#E08538]" />
                  </div>
                  <h3 className="text-[14px] font-bold text-[#2D4387]">
                    Anti-Ragging
                  </h3>
                </div>
                <p className="text-[12px] text-[#1A1A1A] leading-relaxed mb-4">
                  The institute maintains zero tolerance towards ragging, in line with the applicable UGC/NMC anti-ragging regulations. A constituted Anti-Ragging Committee and Anti-Ragging Squad monitor, prevent and act upon any incident.
                </p>

                <div className="space-y-2 text-xs sm:text-sm text-[#5A5A5A] border-t border-[#dfe3ec] pt-4 mb-4">
                  <p>
                    <span className="font-semibold text-gray-700">Chairperson, Anti-Ragging Committee:</span> [name and designation - confirm].
                  </p>
                  <p>
                    <span className="font-semibold text-gray-700">Institutional anti-ragging contact:</span> [name, phone and email - confirm].
                  </p>
                </div>
              </div>

              <div className="bg-[#EAEDF5] text-[#172033] p-3 rounded-none text-xs">
                <span className="font-bold text-[#2D4387] block mb-1">National Anti-Ragging Helpline (24×7):</span>
                1800-180-5522 &nbsp;·&nbsp; helpline@antiragging.in
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regulatory Footer Note */}
      <section className="py-4 bg-white border-t border-[#dfe3ec] text-center text-[11px] text-[#5A5A5A]">
        <div className="w-full px-6 sm:px-10 lg:px-12">
          <p>
            Published pursuant to NBEMS Directive: “Mandatory disclosure by NBEMS Accredited Hospitals / Medical Institutions - Details & Proforma”. Direct URL submitted via the NBEMS Online Accreditation Application Portal under “Update Profile”.
          </p>
        </div>
      </section>
      </main>
      <Footer />
    </div>
  );
}
