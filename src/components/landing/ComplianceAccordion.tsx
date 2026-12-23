"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";

interface AccordionItem {
  id: string;
  title: string;
  icon: string;
  content: React.ReactNode;
}

export default function ComplianceAccordion() {
  const [openItem, setOpenItem] = useState<string | null>("14.1");

  const items: AccordionItem[] = [
    {
      id: "14.1",
      title: "Grievance Redressal",
      icon: "/icons/HUB-ICN-03a.svg",
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-gray-800 leading-relaxed">
          <p>
            A constituted institutional Grievance Redressal Committee receives and resolves resident grievances in a time-bound, confidential and impartial manner.
          </p>
          <div className="p-3.5 bg-[#EAEDF5] rounded-xl text-[#2D4387] font-medium border border-[#dfe3ec]">
            Clear escalation: department/mentor level &rarr; Academic Cell / DNB Coordinator &rarr; Grievance Redressal Committee &rarr; institutional leadership, with recourse to NBEMS where applicable.
          </div>
          <div className="space-y-2 text-[#1A1A1A]">
            <p className="font-semibold text-[#2D4387]">Committee composition and contact:</p>
            <p>Chairman: Dr. Ajay Sankhe (Head of the Institute)</p>
            <div>
              <p className="font-medium">Members:</p>
              <ul className="list-disc pl-5 space-y-0.5 mt-1">
                <li>Dr. Dhaval Dalal (HOD, General Medicine)</li>
                <li>Dr. B.C. Shah (HOD, General Surgery)</li>
                <li>Dr. Vijaykumar Gawali (Medical Superintendent, Research, Education &amp; Centre of Excellence)</li>
                <li>Dr. Bhakti Bhatt (Manager, Medical Administration)</li>
                <li>Dr. Sivaprasad Gourabathini (Deputy Director, Medical Services)</li>
                <li>Dr. Saumya Tiwari (Resident, DNB Ophthalmology)</li>
                <li>Dr. Yuvaraj B. Chavan (Assistant Professor in Community Medicine, Seth GSMC and KEMH, Mumbai)</li>
              </ul>
            </div>
            <p>Contact: Dr. Bhakti Bhatt, 9920203950, dnb@bhaktivedantahospital.com</p>
          </div>
          <div className="space-y-1.5 text-[#1A1A1A]">
            <p className="font-semibold text-[#2D4387]">How to raise a grievance:</p>
            <ol className="list-decimal pl-5 space-y-1">
              <li>Give a written complaint to any member of the Grievance Redressal Committee, or email it to dnb@bhaktivedantahospital.com. Explain clearly what happened.</li>
              <li>The Committee will call you to understand the matter in detail.</li>
              <li>The Committee will try to resolve it within 8 days, depending on circumstances.</li>
              <li>The decision will be communicated to you.</li>
              <li>If you are not satisfied, you can approach the Appellate Authority (Director).</li>
            </ol>
          </div>
        </div>
      ),
    },
    {
      id: "14.2",
      title: "Anti-Ragging",
      icon: "/icons/HUB-ICN-03b.svg",
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-gray-800 leading-relaxed">
          <p className="text-[#1A1A1A]">
            Institutional anti-ragging contact: Dr. Bhakti Bhatt, 9920203950, dnb@bhaktivedantahospital.com
          </p>
        </div>
      ),
    },
    {
      id: "14.3",
      title: "Prevention of Sexual Harassment (PoSH)",
      icon: "/icons/HUB-ICN-03c.svg",
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-gray-800 leading-relaxed">
          <p>
            An Internal Complaints Committee (ICC) is constituted under the Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013.
          </p>
          <p>
            Complaints are handled confidentially, fairly and within statutory timelines.
          </p>
          <p className="text-[#5A5A5A]">
            ICC Presiding Officer and members, and contact details: <span className="italic font-mono text-xs text-[#8E201A]">[ placeholders ].</span>
          </p>
        </div>
      ),
    },
    {
      id: "14.4",
      title: "Code of Conduct & Professional Ethics",
      icon: "/icons/HUB-ICN-03d.svg",
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-gray-800 leading-relaxed">
          <p>
            Residents are expected to uphold the highest standards of professional, ethical and patient-centred conduct, in line with NMC professional conduct regulations.
          </p>
          <p>
            Orientation on medical ethics, patient rights, confidentiality and documentation forms part of the academic programme.
          </p>
          <p className="text-[#5A5A5A]">
            <span className="italic font-mono text-xs text-[#8E201A]">[ Link to / summarise BVH&apos;s resident code of conduct - placeholder. ]</span>
          </p>
        </div>
      ),
    },
    {
      id: "14.5",
      title: "Leave Policy",
      icon: "/icons/HUB-ICN-03e.svg",
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-gray-800 leading-relaxed">
          <div className="space-y-1.5 text-[#1A1A1A]">
            <p>Residents are entitled to 30 days of leave per year of training, plus a weekly / duty off. Weekly offs that fall during leave are counted as leave.</p>
            <p>Maternity leave is as per the applicable Government policy. Paternity leave is up to 2 weeks.</p>
            <p>There is no study leave. Unused leave lapses at the end of the year.</p>
            <p>Leave beyond 30 days a year needs prior NBEMS approval and extends the training period.</p>
            <p className="pt-1">
              <a
                href="/document/NBEMS_Leave_Rule_22.11.2024.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2D4387] font-semibold underline hover:text-[#3C84C1]"
              >
                NBEMS Leave Rules (PDF)
              </a>
            </p>
          </div>
        </div>
      ),
    },
    {
      id: "14.6",
      title: "Duty Hours & Working Conditions",
      icon: "/icons/HUB-ICN-03f.svg",
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-gray-800 leading-relaxed">
          <p>
            Duty rosters are structured to balance rigorous clinical exposure with resident well-being and safe patient care.
          </p>
        </div>
      ),
    },
    {
      id: "14.7",
      title: "Accommodation & Living",
      icon: "/icons/HUB-ICN-03g.svg",
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-gray-800 leading-relaxed">
          <p className="text-[#1A1A1A]">
            Shared hostel accommodation is available near the hospital premises. Hostel fees are included in the academic fees, and no additional charges are applicable.
          </p>
        </div>
      ),
    },
    {
      id: "14.8",
      title: "Library & Learning Resources",
      icon: "/icons/HUB-ICN-03h.svg",
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-gray-800 leading-relaxed">
          <div className="space-y-1 text-[#1A1A1A]">
            <p>Library hours: 8 AM to 8 PM. Seating for 10 students at a time.</p>
            <p>Digital library: UpToDate, an evidence-based clinical decision support resource from Wolters Kluwer Health.</p>
          </div>
        </div>
      ),
    },
    {
      id: "14.9",
      title: "Health, Safety & Insurance",
      icon: "/icons/HUB-ICN-03i.svg",
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-gray-800 leading-relaxed">
          <div className="space-y-2 text-[#1A1A1A]">
            <p>Hepatitis B vaccination is provided by the hospital.</p>
            <div>
              <p className="font-semibold text-[#2D4387]">Medical benefits for DNB residents (self):</p>
              <ul className="list-disc pl-5 space-y-0.5 mt-1">
                <li>OPD and IPD consultation: Free</li>
                <li>IPD: up to Rs 50,000 a year, over and above the medical insurance claim (excluding pharmacy and consumables), twin-sharing bed</li>
                <li>Diagnostics (lab and radiology, OPD): up to Rs 5,000 a year, then 20% discount</li>
                <li>Pharmacy (OPD, self and family together): up to Rs 2,000 a year, then 20% discount</li>
              </ul>
            </div>
            <p>
              <span className="font-semibold text-[#2D4387]">Family (spouse, and children up to 21 years or unmarried):</span> 20% discount on OPD consultation, IPD consultation and IPD
            </p>
          </div>
        </div>
      ),
    },
    {
      id: "14.10",
      title: "Mentorship & Counselling Support",
      icon: "/icons/HUB-ICN-03j.svg",
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-gray-800 leading-relaxed">
          <div className="space-y-2 text-[#1A1A1A]">
            <p>
              Residents can approach their Heads of Departments for academic guidance, clinical support and department-related concerns. For academic coordination and administrative help, they can reach Dr. Bhakti Bhatt, Academic In-charge, Medical Administration.
            </p>
            <p>
              The hospital also offers spiritual counselling to support residents&apos; emotional, mental and spiritual well-being.
            </p>
            <div className="pt-1">
              <p className="font-semibold text-[#2D4387]">Complete Doctor Course Certificate program (CDCC):</p>
              <p className="mt-1">
                Along with the robust training program in clinical medicine, the founders of the BVHRI also feel morally responsible to educate students in to the tenets of a holistic lifestyle. Doctors who are sturdy physically, endowed with a high emotional quotient and strong spiritual foundation are a decisive force to navigate society through its seemingly insurmountable health care challenges. At Bhaktivedanta Hospital and Research Institute, this training is not a chore but a sacred mission.
              </p>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section id="compliance" className="py-16 sm:py-20 bg-[#F7F0E8] scroll-mt-20 border-b border-[#dfe3ec]">
      <div className="w-full px-6 sm:px-10 lg:px-12">
        <div>
          {/* Section Heading */}
          <div className="mb-10">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
              Compliance, Resident Welfare &amp; Support
            </h2>
            <span className="bvh-rule" />
            <p className="text-base sm:text-lg text-[#1A1A1A] leading-relaxed">
              BVH is committed to a safe, fair and supportive training environment that fully complies with NBEMS, NMC and statutory requirements. The mechanisms below protect and support every trainee.
            </p>
          </div>

          {/* All 10 Accordion Items (14.1 to 14.10) in one unified card matching ss1 */}
          <div className="bg-white rounded-2xl border border-[#dfe3ec] overflow-hidden divide-y divide-[#dfe3ec]">
            {items.map((item) => {
              const isOpen = openItem === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenItem(isOpen ? null : item.id)}
                    className="w-full py-3.5 px-5 sm:px-6 text-left flex items-center justify-between hover:bg-[#EAEDF5]/40 transition focus-visible:outline-2 focus-visible:outline-[#3C84C1]"
                  >
                    <div className="flex items-center gap-3.5">
                      <Image src={item.icon} alt="" width={36} height={36} className="h-9 w-9 flex-shrink-0" />
                      <span className="font-sans font-semibold text-[15px] sm:text-base text-[#2D4387]">
                        {item.title}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#2D4387] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#3C84C1]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 sm:px-16 pb-5 pt-4 bg-[#EAEDF5]">
                      {item.content}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
