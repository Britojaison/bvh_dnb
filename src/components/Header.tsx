"use client";

import Link from "next/link";
import Image from "next/image";
import { LOGO_IMAGE } from "@/lib/constants";
import { Phone, Mail } from "lucide-react";

export default function Header() {
  return (
    <header className="w-full bg-white border-b border-[#dfe3ec] sticky top-0 z-50 shadow-sm">
      {/* Top Utility Bar */}
      <div className="bg-[#22336a] text-[#dfe5f5] py-2 border-b border-white/10 text-[10px] sm:py-2.5 sm:text-xs">
        <div className="flex w-full flex-wrap items-center justify-end gap-2 px-3 text-[#dfe5f5] sm:gap-4 sm:px-10 lg:px-12">
          <a href="tel:02271452494" className="flex items-center gap-1 hover:text-white transition">
            <Phone className="w-3 h-3 text-[#E08538]" />
            <span>Emergency: <strong className="text-white">022-7145 2494</strong></span>
          </a>
          <span className="hidden sm:inline opacity-30">|</span>
          <a href="mailto:dnb@bhaktivedantahospital.com" className="hover:text-white transition hidden sm:flex items-center gap-1">
            <Mail className="w-3 h-3 text-[#E08538]" />
            <span>dnb@bhaktivedantahospital.com</span>
          </a>
          <span className="hidden sm:inline opacity-30">|</span>
          <Link
            href="https://www.bhaktivedantahospital.com/nbems-mandatory-disclosures"
            className="inline-flex items-center gap-1 text-white hover:text-[#ffd4ad] font-semibold underline underline-offset-2 transition"
          >
            NBEMS Mandatory Disclosures
          </Link>
        </div>
      </div>

      {/* Main Navigation Bar - Clean Logo & Primary Academic CTA */}
      <div className="w-full px-4 sm:px-10 lg:px-12">
        <div className="flex h-16 items-center justify-between sm:h-20">
          {/* Logo */}
          <Link href="/education/dnb-drnb" className="flex items-center group py-2">
            <div className="relative flex h-10 w-auto items-center sm:h-14">
              <Image
                src={LOGO_IMAGE}
                alt="Bhaktivedanta Hospital &amp; Research Institute Logo"
                width={280}
                height={65}
                priority
                className="h-9 w-auto object-contain sm:h-14"
              />
            </div>
          </Link>

          {/* Action Button */}
          <div className="flex items-center gap-3">
            <a
              href="#enquiry-form"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[#B4581A] px-3 py-2 text-[11px] font-semibold text-white shadow-sm transition hover:bg-[#9c4a14] hover:shadow sm:px-6 sm:py-2.5 sm:text-sm"
            >
              Apply / Enquire
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
