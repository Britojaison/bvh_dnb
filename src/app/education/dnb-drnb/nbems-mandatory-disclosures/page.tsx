'use client';

import React from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';

import {
  Building2,
  FileText,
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
                <span className="sm:col-span-1 text-[#1A1A1A]">Dr. Ajay Sankhe</span>
              </div>
              <div className="px-2 py-2 grid grid-cols-1 sm:grid-cols-[42%_1fr] gap-2 bg-[#f6f7fb]">
                <span className="font-semibold text-[#2D4387]">Contact Details of HOI (Email ID & Official Phone)</span>
                <span className="sm:col-span-1 text-[#1A1A1A]">Email: [official email ID] &nbsp;Â·&nbsp; Phone: [official phone number]</span>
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
                      <td className="py-2 px-2 text-[#1A1A1A]">April 2019</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">December 2028</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition bg-[#f6f7fb]">
                      <td className="py-2 px-2 font-semibold text-[#2D4387]">Paediatrics</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">DNB Paediatrics</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">January 2019</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">December 2028</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition">
                      <td className="py-2 px-2 font-semibold text-[#2D4387]">Ophthalmology</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">DNB Ophthalmology</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">March 2021</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">December 2030</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition bg-[#f6f7fb]">
                      <td className="py-2 px-2 font-semibold text-[#2D4387]">Obstetrics & Gynaecology</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">DNB Obstetrics & Gynaecology</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">January 2023</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">December 2027</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition">
                      <td className="py-2 px-2 font-semibold text-[#2D4387]">Anaesthesiology</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">DNB Anaesthesiology</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">December 2023</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">December 2028</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition bg-[#f6f7fb]">
                      <td className="py-2 px-2 font-semibold text-[#2D4387]">Radio Diagnosis</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">Diploma in Radio Diagnosis (DRD)</td>
                      <td className="py-2 px-2 text-gray-600">[DD-MM-YYYY]</td>
                      <td className="py-2 px-2 text-gray-600">[DD-MM-YYYY]</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition">
                      <td className="py-2 px-2 font-semibold text-[#2D4387]">Urology</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">DrNB Urology</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">June 2023</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">June 2028</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition bg-[#f6f7fb]">
                      <td className="py-2 px-2 font-semibold text-[#2D4387]">Cardiology</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">DrNB Cardiology</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">February 2025</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">June 2029</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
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
                <span className="sm:col-span-1 text-[#1A1A1A]">300</span>
              </div>
              <div className="px-2 py-2 grid grid-cols-1 sm:grid-cols-[42%_1fr] gap-2">
                <span className="font-semibold text-[#2D4387]">Total ICU / Critical Care Beds</span>
                <span className="sm:col-span-1 text-[#1A1A1A]">
                  65 (MICU 22, SICU 11, ICCU 11, NICU 9, PICU 4, Cardio Thoracic Surgery ICU 4, Neuro ICU 4)
                </span>
              </div>
              <div className="px-2 py-2 grid grid-cols-1 sm:grid-cols-[42%_1fr] gap-2 bg-[#f6f7fb]">
                <span className="font-semibold text-[#2D4387]">24Ã—7 Emergency Department Availability (Yes/No)</span>
                <span className="sm:col-span-1 text-[#1A1A1A]">Yes</span>
              </div>
              <div className="px-2 py-2 grid grid-cols-1 sm:grid-cols-[42%_1fr] gap-2">
                <span className="font-semibold text-[#2D4387]">24Ã—7 Blood Bank Availability (Yes/No) - In-house / Out-sourced</span>
                <span className="sm:col-span-1 text-[#1A1A1A]">Yes / Out-sourced</span>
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
                      <td className="py-3.5 px-3 text-[#1A1A1A]">30</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">46,338</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">3,903</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">-</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">-</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">In-house</td>
                      <td className="py-3.5 px-4 text-[#1A1A1A] text-xs">Registered: 15 &nbsp;Â·&nbsp; Left: 9 &nbsp;Â·&nbsp; Passed: 9 &nbsp;Â·&nbsp; Failed: 0 &nbsp;Â·&nbsp; Result awaited: 0</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition bg-[#f6f7fb]">
                      <td className="py-3.5 px-4 font-semibold text-[#2D4387]">DNB Paediatrics</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">30</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">15,614</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">1,849</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">-</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">-</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">In-house</td>
                      <td className="py-3.5 px-4 text-[#1A1A1A] text-xs">Registered: 16 &nbsp;Â·&nbsp; Left: 10 &nbsp;Â·&nbsp; Passed: 10 &nbsp;Â·&nbsp; Failed: 0 &nbsp;Â·&nbsp; Result awaited: 2</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition">
                      <td className="py-3.5 px-4 font-semibold text-[#2D4387]">DNB Ophthalmology</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">10</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">77,469</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">5,781</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">5,579</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">289</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">In-house</td>
                      <td className="py-3.5 px-4 text-[#1A1A1A] text-xs">Registered: 12 &nbsp;Â·&nbsp; Left: 6 &nbsp;Â·&nbsp; Passed: 4 &nbsp;Â·&nbsp; Failed: 0 &nbsp;Â·&nbsp; Result awaited: 0</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition bg-[#f6f7fb]">
                      <td className="py-3.5 px-4 font-semibold text-[#2D4387]">DNB Obstetrics & Gynaecology</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">30</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">26,610</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">1,902</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">1,370</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">85</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">In-house</td>
                      <td className="py-3.5 px-4 text-[#1A1A1A] text-xs">Registered: 6 &nbsp;Â·&nbsp; Left: 1 &nbsp;Â·&nbsp; Passed: 1 &nbsp;Â·&nbsp; Failed: 0 &nbsp;Â·&nbsp; Result awaited: 1</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition">
                      <td className="py-3.5 px-4 font-semibold text-[#2D4387]">DNB Anaesthesiology</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">0</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">2,209</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">-</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">-</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">-</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">In-house</td>
                      <td className="py-3.5 px-4 text-[#1A1A1A] text-xs">Registered: 4 &nbsp;Â·&nbsp; Left: 0 &nbsp;Â·&nbsp; Passed: 0 &nbsp;Â·&nbsp; Failed: 0 &nbsp;Â·&nbsp; Result awaited: 1</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition bg-[#f6f7fb]">
                      <td className="py-3.5 px-4 font-semibold text-[#2D4387]">Diploma in Radio Diagnosis (DRD)</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">0</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">47,513</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">21,639</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">-</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">-</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">In-house</td>
                      <td className="py-3.5 px-4 text-[#1A1A1A] text-xs">Registered: 8 &nbsp;Â·&nbsp; Left: 4 &nbsp;Â·&nbsp; Passed: 4 &nbsp;Â·&nbsp; Failed: 0 &nbsp;Â·&nbsp; Result awaited: 0</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition">
                      <td className="py-3.5 px-4 font-semibold text-[#2D4387]">DrNB Urology</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">20</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">8,490</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">1,083</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">654</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">1,032</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">In-house</td>
                      <td className="py-3.5 px-4 text-[#1A1A1A] text-xs">Registered: 3 &nbsp;Â·&nbsp; Left: 0 &nbsp;Â·&nbsp; Passed: 0 &nbsp;Â·&nbsp; Failed: 0 &nbsp;Â·&nbsp; Result awaited: 1</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition bg-[#f6f7fb]">
                      <td className="py-3.5 px-4 font-semibold text-[#2D4387]">DrNB Cardiology</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">20</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">8,649</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">1,770</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">617</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">1,282</td>
                      <td className="py-3.5 px-3 text-[#1A1A1A]">In-house</td>
                      <td className="py-3.5 px-4 text-[#1A1A1A] text-xs">Registered: 1 &nbsp;Â·&nbsp; Left: 0 &nbsp;Â·&nbsp; Passed: 0 &nbsp;Â·&nbsp; Failed: 0 &nbsp;Â·&nbsp; Result awaited: 0</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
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
                      <td className="py-2 px-2 text-[#1A1A1A]">Rs 82,769</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">Rs 83,303</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">Rs 83,837</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition bg-[#f6f7fb]">
                      <td className="py-2 px-2 font-semibold text-[#2D4387]">DNB - Broad Specialty (Post-Diploma), if applicable</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">Rs 83,303</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">Rs 83,837</td>
                      <td className="py-2 px-2 text-gray-400">-</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition">
                      <td className="py-2 px-2 font-semibold text-[#2D4387]">Diploma in Radio Diagnosis (DRD)</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">Rs 82,769</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">Rs 83,303</td>
                      <td className="py-2 px-2 text-gray-400">-</td>
                    </tr>
                    <tr className="hover:bg-gray-50/60 transition bg-[#f6f7fb]">
                      <td className="py-2 px-2 font-semibold text-[#2D4387]">DrNB - Super Specialty</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">Rs 95,000</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">Rs 97,000</td>
                      <td className="py-2 px-2 text-[#1A1A1A]">Rs 1,00,000</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Stipend is paid for the entire duration of training, including eligible leave, in accordance with NBEMS norms.
            </p>
          </div>

          {/* 3.2 Accommodation */}
          <div className="bg-white rounded-none border border-[#dfe3ec] p-5 sm:p-6 shadow-none">
            <h3 className="text-base font-bold text-[#2D4387] mb-2">
              Accommodation Provided (Yes/No)
            </h3>
            <p className="text-[12px] text-[#1A1A1A] leading-relaxed">
              Yes - secure resident accommodation with dining facilities is provided. Shared hostel accommodation is available near the hospital premises. Hostel fees are included in the academic fees.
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
                  Yes - a well-stocked medical library with current textbooks, journals and periodicals, accessible to all NBEMS trainees. Library hours: 8 AM to 8 PM. Seating for 10 students at a time.
                </span>
              </div>
              <div className="px-2 py-2 grid grid-cols-1 sm:grid-cols-[42%_1fr] gap-2">
                <span className="font-semibold text-[#2D4387]">Access to Digital / E-Library Resources</span>
                <span className="sm:col-span-1 text-[#1A1A1A]">
                  Yes - e-books, e-journals and evidence-based clinical resources are available to all trainees. UpToDate, a digital clinical library from Wolters Kluwer Health.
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
                  <Image src="/icons/HUB-ICN-03a.svg" alt="" width={36} height={36} className="h-9 w-9 shrink-0" />
                  <h3 className="text-[14px] font-bold text-[#2D4387]">
                    Grievance Redressal Committee
                  </h3>
                </div>
                <p className="text-[12px] text-[#1A1A1A] leading-relaxed mb-4">
                  A constituted institutional Grievance Redressal Committee receives and resolves trainee grievances in a time-bound, confidential and impartial manner.
                </p>

                <div className="space-y-2 text-xs sm:text-sm text-[#1A1A1A] border-t border-[#dfe3ec] pt-4 mb-4">
                  <p>
                    <span className="font-semibold text-[#2D4387]">Chairperson:</span> Dr. Ajay Sankhe (Head of the Institute). &nbsp;
                    <span className="font-semibold text-[#2D4387]">Members:</span> Dr. Dhaval Dalal (HOD, General Medicine), Dr. B.C. Shah (HOD, General Surgery), Dr. Vijaykumar Gawali (Medical Superintendent, Research, Education &amp; Centre of Excellence), Dr. Bhakti Bhatt (Manager, Medical Administration), Dr. Sivaprasad Gourabathini (Deputy Director, Medical Services), Dr. Saumya Tiwari (Resident, DNB Ophthalmology), Dr. Yuvaraj B. Chavan (Assistant Professor in Community Medicine, Seth GSMC and KEMH, Mumbai).
                  </p>
                  <p>
                    <span className="font-semibold text-[#2D4387]">Grievance helpline:</span> [phone number] &nbsp;Â·&nbsp;
                    <span className="font-semibold text-[#2D4387]">Email:</span> dnb@bhaktivedantahospital.com
                  </p>
                  <p>
                    <span className="font-semibold text-[#2D4387]">How to raise a grievance:</span> Written complaint to any committee member, or email to dnb@bhaktivedantahospital.com
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg border border-[#dfe3ec] text-xs text-[#5A5A5A]">
                <span className="font-semibold text-[#2D4387] block mb-1">Escalation pathway:</span>
                Department / Guide â†’ Academic Cell / DNB Coordinator â†’ Grievance Redressal Committee â†’ Institutional leadership, with recourse to NBEMS where applicable.
              </div>
            </div>

            {/* Anti-Ragging */}
            <div className="bg-white border-0 rounded-none p-0 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Image src="/icons/HUB-ICN-03b.svg" alt="" width={36} height={36} className="h-9 w-9 shrink-0" />
                  <h3 className="text-[14px] font-bold text-[#2D4387]">
                    Anti-Ragging
                  </h3>
                </div>
                <p className="text-[12px] text-[#1A1A1A] leading-relaxed mb-4">
                  The institute maintains zero tolerance towards ragging, in line with the applicable UGC/NMC anti-ragging regulations. A constituted Anti-Ragging Committee and Anti-Ragging Squad monitor, prevent and act upon any incident.
                </p>

                <div className="space-y-2 text-xs sm:text-sm text-[#1A1A1A] border-t border-[#dfe3ec] pt-4 mb-4">
                  <p>
                    <span className="font-semibold text-[#2D4387]">Chairperson, Anti-Ragging Committee:</span> Dr. Ajay Sankhe (Head of the Institute)
                  </p>
                  <p>
                    <span className="font-semibold text-[#2D4387]">Institutional anti-ragging contact:</span> Dr. Bhakti Bhatt, 9920203950, dnb@bhaktivedantahospital.com
                  </p>
                </div>
              </div>

              <div className="bg-[#EAEDF5] text-[#172033] p-3 rounded-none text-xs">
                <span className="font-bold text-[#2D4387] block mb-1">National Anti-Ragging Helpline (24Ã—7):</span>
                1800-180-5522 &nbsp;Â·&nbsp; helpline@antiragging.in
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regulatory Footer Note */}
      <section className="py-4 bg-white border-t border-[#dfe3ec] text-center text-[11px] text-[#5A5A5A]">
        <div className="w-full px-6 sm:px-10 lg:px-12">
          <p>
            Published pursuant to NBEMS Directive: â€œMandatory disclosure by NBEMS Accredited Hospitals / Medical Institutions - Details & Proformaâ€. Direct URL submitted via the NBEMS Online Accreditation Application Portal under â€œUpdate Profileâ€.
          </p>
        </div>
      </section>
      </main>
      <Footer />
    </div>
  );
}
