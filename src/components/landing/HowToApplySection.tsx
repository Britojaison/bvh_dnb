"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { DNB_PROGRAMMES } from "@/lib/constants";
import { submitEnquiry } from "@/lib/submitEnquiry";

export default function HowToApplySection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.querySelector('input[type="text"]') as HTMLInputElement)?.value || "";
    const email = (form.querySelector('input[type="email"]') as HTMLInputElement)?.value || "";
    const phone = (form.querySelector('input[type="tel"]') as HTMLInputElement)?.value || "";
    const specialty = (form.querySelector("select") as HTMLSelectElement)?.value || "";
    const message = (form.querySelector("textarea") as HTMLTextAreaElement)?.value || "";
    await submitEnquiry({ name, email, phone, specialty, message, source: "Main Page" });
    setSubmitted(true);
  };

  return (
    <section id="enquiry-form" className="py-16 sm:py-20 bg-[#F7F0E8] text-[#1A1A1A] scroll-mt-20 border-b border-[#dfe3ec]">
      <div className="w-full px-6 sm:px-10 lg:px-12">
        <div>
          {/* Section Heading */}
          <div className="max-w-4xl mb-8">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
              How to Apply / Enquire
            </h2>
            <span className="bvh-rule" />
          </div>

          {/* 2-Column Layout matching ss1 without blank middle gap */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Steps 1-4 + Contact Coordinator */}
            <div className="lg:col-span-6">
              <ol className="list-decimal pl-5 space-y-3 text-base sm:text-[17px] text-[#1A1A1A] leading-relaxed mb-8">
                <li>
                  Qualify the relevant national entrance examination - NEET-PG (broad-specialty &amp; diploma) or NEET-SS (super-specialty).
                </li>
                <li>
                  Register for and participate in the applicable centralised counselling (MCC of DGHS / NBEMS).
                </li>
                <li>
                  On seat allotment to BVH, report with original documents for verification and joining.
                </li>
                <li>
                  For any queries on our programmes, contact the BVH Academic Cell / DNB Coordinator (below).
                </li>
              </ol>

              <h3 className="font-serif font-semibold text-xl text-[#2D4387] mb-3.5">
                Contact - Academic Cell / DNB Coordinator
              </h3>

              <ul className="list-disc pl-5 space-y-2.5 text-sm sm:text-base text-[#1A1A1A] leading-relaxed">
                <li>
                  Name &amp; designation: Dr. Bhakti Bhatt, Manager Medical Administration
                </li>
                <li>
                  Email (academic enquiries): dnb@bhaktivedantahospital.com
                </li>
                <li>
                  Phone: 9920203950
                </li>
                <li>
                  Address: Bhaktivedanta Hospital &amp; Research Institute, Srishti Complex, Bhaktivedanta Swami Marg, Mira Road (E), Thane - 401107.
                </li>
              </ul>
            </div>

            {/* Right Column: Compact #EAEDF5 Academic Enquiry Form */}
            <div className="lg:col-span-6 bg-[#EAEDF5] text-[#1A1A1A] p-6 sm:p-7 rounded-2xl border border-[#dfe3ec]">
              {submitted ? (
                <div className="text-center py-10">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                  <h4 className="font-serif font-semibold text-xl text-[#2D4387] mb-2">
                    Enquiry Submitted Successfully
                  </h4>
                  <p className="text-xs sm:text-sm text-[#5A5A5A] max-w-md mx-auto mb-6">
                    Thank you for writing to the Academic Cell. Your query has been received and will be answered shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 bg-[#2D4387] text-white text-xs font-semibold rounded-lg hover:bg-[#3C84C1] transition"
                  >
                    Submit Another Query
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <h3 className="font-serif font-semibold text-xl text-[#2D4387] mb-1">
                    Academic Enquiry Form
                  </h3>

                  <div>
                    <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Dr. Candidate Name"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#c5cbe0] bg-white text-sm text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#3C84C1]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="doctor@example.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#c5cbe0] bg-white text-sm text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#3C84C1]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                      Contact Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#c5cbe0] bg-white text-sm text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#3C84C1]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                      Specialty of Interest *
                    </label>
                    <select
                      required
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#c5cbe0] bg-white text-sm text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#3C84C1]"
                    >
                      <option value="">Select Specialty</option>
                      {DNB_PROGRAMMES.map((p) => (
                        <option key={p.slug} value={p.title}>
                          {p.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                      Your Academic Message / Query *
                    </label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Inquire about eligibility, rotation schedule, counseling session status, or hostel amenities..."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#c5cbe0] bg-white text-sm text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#3C84C1]"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#B4581A] hover:bg-[#9c4a14] text-white font-semibold rounded-lg transition flex items-center justify-center gap-2 text-sm"
                  >
                    <Send className="w-4 h-4" />
                    Submit Academic Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
