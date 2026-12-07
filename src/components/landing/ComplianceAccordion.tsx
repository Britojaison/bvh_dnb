"use client";

import { useState } from "react";
import {
  ChevronDown,
  Scale,
  ShieldAlert,
  HeartHandshake,
  UserCheck,
  Calendar,
  Clock,
  Home,
  BookOpen,
  Shield,
  Sparkles,
} from "lucide-react";

interface AccordionItem {
  id: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  content: React.ReactNode;
}

export default function ComplianceAccordion() {
  const [openItem, setOpenItem] = useState<string | null>("14.1");

  const items: AccordionItem[] = [
    {
      id: "14.1",
      title: "Grievance Redressal",
      icon: Scale,
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-gray-800 leading-relaxed">
          <p>
            A constituted institutional Grievance Redressal Committee receives and resolves resident grievances in a time-bound, confidential and impartial manner.
          </p>
          <div className="p-3.5 bg-[#EAEDF5] rounded-xl text-[#2D4387] font-medium border border-[#dfe3ec]">
            Clear escalation: department/mentor level &rarr; Academic Cell / DNB Coordinator &rarr; Grievance Redressal Committee &rarr; institutional leadership, with recourse to NBEMS where applicable.
          </div>
          <p className="text-[#5A5A5A]">
            Committee composition and contact: <span className="italic font-mono text-xs text-[#8E201A]">[ names, designations, email, phone - placeholders ].</span>
          </p>
          <p className="text-[#5A5A5A]">
            How to raise a grievance: <span className="italic font-mono text-xs text-[#8E201A]">[ describe the submission channel - email / form / register - placeholder ].</span>
          </p>
        </div>
      ),
    },
    {
      id: "14.2",
      title: "Anti-Ragging",
      icon: ShieldAlert,
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-gray-800 leading-relaxed">
          <p>
            BVH maintains a strict zero-tolerance policy on ragging in line with UGC/NMC anti-ragging regulations.
          </p>
          <p>
            A constituted Anti-Ragging Committee and Anti-Ragging Squad monitor, prevent and act on any incident.
          </p>
          <div className="p-4 bg-red-50 border border-red-200 rounded-xl space-y-1 text-red-900">
            <div className="font-serif font-bold text-sm">
              National Anti-Ragging Helpline (24x7)
            </div>
            <div className="font-mono font-bold text-base text-red-700">
              1800-180-5522 | helpline@antiragging.in
            </div>
          </div>
          <p className="text-[#5A5A5A]">
            Institutional anti-ragging contact: <span className="italic font-mono text-xs text-[#8E201A]">[ name, designation, phone, email - placeholder ].</span>
          </p>
        </div>
      ),
    },
    {
      id: "14.3",
      title: "Prevention of Sexual Harassment (PoSH)",
      icon: HeartHandshake,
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
      icon: UserCheck,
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
      icon: Calendar,
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-gray-800 leading-relaxed">
          <p>
            Leave is granted as per NBEMS leave guidelines; stipend continues during eligible leave.
          </p>
          <p>
            Leave availed in excess of the prescribed limit extends the training period correspondingly and may affect eligibility for the Final Examination.
          </p>
          <p className="text-[#5A5A5A]">
            <span className="italic font-mono text-xs text-[#8E201A]">[ Add BVH-specific leave details - casual/academic/maternity leave, application process - placeholders. ]</span>
          </p>
        </div>
      ),
    },
    {
      id: "14.6",
      title: "Duty Hours & Working Conditions",
      icon: Clock,
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-gray-800 leading-relaxed">
          <p>
            Duty rosters are structured to balance rigorous clinical exposure with resident well-being and safe patient care.
          </p>
          <p className="text-[#5A5A5A]">
            <span className="italic font-mono text-xs text-[#8E201A]">[ State BVH&apos;s duty-hour framework, on-call and rest provisions - placeholders. ]</span>
          </p>
        </div>
      ),
    },
    {
      id: "14.7",
      title: "Accommodation & Living",
      icon: Home,
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-gray-800 leading-relaxed">
          <p className="text-[#5A5A5A]">
            <span className="italic font-mono text-xs text-[#8E201A]">[ Hostel availability, single/shared rooms, capacity, on-/off-campus, duty rooms, mess/canteen, and whether accommodation is free or charged (charges, if any, are capped per NBEMS) - placeholders. ]</span>
          </p>
          <p className="text-xs text-[#3C84C1]">
            <em>[[ Note: Real hostel, duty-room, mess and campus photographs will be updated from the scheduled shoot. ]]</em>
          </p>
        </div>
      ),
    },
    {
      id: "14.8",
      title: "Library & Learning Resources",
      icon: BookOpen,
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-gray-800 leading-relaxed">
          <p>
            A well-equipped library with current textbooks, journals and periodicals, plus e-books and e-journals, accessible to all DNB/DrNB residents.
          </p>
          <p>
            Computing, internet and access to evidence-based resources for academics and research.
          </p>
          <p className="text-[#5A5A5A]">
            <span className="italic font-mono text-xs text-[#8E201A]">[ Add library hours, seating, digital-library details - placeholders. ]</span>
          </p>
        </div>
      ),
    },
    {
      id: "14.9",
      title: "Health, Safety & Insurance",
      icon: Shield,
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-gray-800 leading-relaxed">
          <p className="text-[#5A5A5A]">
            <span className="italic font-mono text-xs text-[#8E201A]">[ Resident health cover / medical benefits, occupational-safety provisions, immunisation, and any insurance - placeholders. ]</span>
          </p>
        </div>
      ),
    },
    {
      id: "14.10",
      title: "Mentorship & Counselling Support",
      icon: Sparkles,
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-gray-800 leading-relaxed">
          <p>
            Each resident is assigned a faculty guide/mentor who oversees academic progress and logbook review.
          </p>
          <p className="text-[#5A5A5A]">
            <span className="italic font-mono text-xs text-[#8E201A]">[ Add details of academic counselling, wellness/psychological support, and pastoral/spiritual-care support available to residents - placeholders. ]</span>
          </p>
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
              const Icon = item.icon;
              const isOpen = openItem === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenItem(isOpen ? null : item.id)}
                    className="w-full py-3.5 px-5 sm:px-6 text-left flex items-center justify-between hover:bg-[#EAEDF5]/40 transition focus-visible:outline-2 focus-visible:outline-[#3C84C1]"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="bvh-ring w-9 h-9 flex-shrink-0">
                        <Icon className="w-4 h-4 text-[#2D4387]" />
                      </div>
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
