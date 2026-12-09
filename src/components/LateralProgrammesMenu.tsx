'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { DNB_PROGRAMMES } from '@/lib/constants';
import SpecialtyIcon from '@/components/SpecialtyIcon';
import {
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Layers,
  Sparkles,
  ExternalLink,
  Menu,
  X,
  Stethoscope,
} from 'lucide-react';

export default function LateralProgrammesMenu() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(true);

  // If on main landing or non-dnb pages, we can still show or hide as needed
  const isSpecialtyPage = pathname.startsWith('/education/dnb-drnb/') && pathname !== '/education/dnb-drnb';

  if (pathname === '/education/dnb-drnb/nbems-mandatory-disclosures') return null;

  return (
    <>
      {/* =========================================================================
          DESKTOP PERSISTENT LATERAL QUICK-SWITCH MENU (xl+ screen)
          Fixed to the left edge, floating cleanly with toggle button to collapse/expand
      ========================================================================= */}
      {!isCollapsed && isSpecialtyPage && (
        <button
          type="button"
          aria-label="Close programmes menu"
          onClick={() => setIsCollapsed(true)}
          className="hidden xl:block fixed inset-0 z-40 cursor-default bg-[#17264c]/15"
        />
      )}
      <aside
        className={`hidden xl:block fixed left-0 top-28 z-50 transition-transform duration-300 ease-in-out ${
          isCollapsed ? '-translate-x-[260px]' : 'translate-x-0'
        }`}
        aria-label="Programmes Quick Lateral Movement"
      >
        <div className="flex items-start">
          {/* Main Sidebar Box */}
          <div className="flex h-auto max-h-[calc(100vh-7rem)] w-[260px] flex-col rounded-r-2xl border-y border-r border-[#dfe3ec] bg-[#fffdfa] p-4 shadow-xl shadow-[#17264c]/15">
            <div className="mb-3 flex items-center justify-between border-b border-[#dfe3ec] pb-3">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2D4387] text-white">
                  <GraduationCap className="h-4 w-4 text-[#E08538]" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#2D4387]">
                    Programmes
                  </h3>
                  <p className="text-[10px] font-medium text-[#5A5A5A]">8 accredited specialties</p>
                </div>
              </div>

              <Link
                href="/education/dnb-drnb"
                className="rounded-full px-2 py-1 text-[11px] font-semibold text-[#3C84C1] transition hover:bg-[#E8F1FA] hover:text-[#2D4387]"
                title="Return to Main Hub"
              >
                Hub <span aria-hidden="true">→</span>
              </Link>
            </div>

            {/* List of 8 Specialty Spokes */}
            <nav className="min-h-0 space-y-1 overflow-y-auto pr-1" aria-label="Specialty pages">
              {DNB_PROGRAMMES.map((prog) => {
                const isActive = pathname === prog.slug;
                return (
                  <Link
                    key={prog.slug}
                    href={prog.slug}
                    className={`group flex min-h-9 items-center justify-between rounded-lg border-l-[3px] px-2.5 py-2 text-xs transition-all duration-150 ${
                      isActive
                        ? 'border-[#E08538] bg-[#2D4387] font-semibold text-white shadow-sm'
                        : 'border-transparent text-[#24375e] hover:border-[#E08538] hover:bg-[#F7F0E8] hover:text-[#2D4387]'
                    }`}
                  >
                    <span className="flex min-w-0 flex-1 items-center gap-2 whitespace-normal break-words pr-2 leading-snug">
                      <SpecialtyIcon name={prog.shortTitle} className="h-7 w-7 shrink-0" />
                      <span>{prog.shortTitle}</span>
                    </span>
                    <span
                        className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider ${
                        isActive
                            ? 'bg-[#E08538] text-white'
                            : 'bg-[#E8F1FA] text-[#52617e] group-hover:bg-white group-hover:text-[#2D4387]'
                      }`}
                    >
                      {prog.duration}
                    </span>
                  </Link>
                );
              })}
            </nav>

            {/* Bottom quick link */}
            <div className="mt-3 flex items-center justify-between border-t border-[#dfe3ec] pt-3 text-[11px]">
              <Link
                href="/education/dnb-drnb/nbems-mandatory-disclosures"
                className="flex items-center gap-1 truncate font-medium text-[#5A5A5A] transition hover:text-[#2D4387]"
              >
                <span>Mandatory Disclosures</span>
              </Link>
            </div>
          </div>

          {/* Toggle Tab Button */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="mt-6 flex flex-col items-center gap-1.5 rounded-r-xl border-y border-r border-[#E08538]/60 bg-[#2D4387] px-2 py-3 text-white shadow-lg transition hover:bg-[#22336a]"
            title={isCollapsed ? 'Expand Programmes Menu' : 'Collapse Programmes Menu'}
          >
            {isCollapsed ? (
              <>
                <ChevronRight className="h-4 w-4 text-[#E08538]" />
                <span
                  className="text-[10px] uppercase font-bold tracking-widest text-white [writing-mode:vertical-rl] rotate-180 py-1"
                >
                  Programmes
                </span>
              </>
            ) : (
              <>
                <ChevronLeft className="h-4 w-4 text-[#E08538]" />
                <span
                  className="text-[10px] uppercase font-bold tracking-widest text-white [writing-mode:vertical-rl] rotate-180 py-1"
                >
                  Close
                </span>
              </>
            )}
          </button>
        </div>
      </aside>

      {/* =========================================================================
          MOBILE / TABLET LATERAL QUICK-SWITCH PILL & DRAWER (< xl screens)
      ========================================================================= */}
      <div className="xl:hidden fixed left-3 top-28 z-[60]">
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-1.5 rounded-full border border-[#E08538]/70 bg-[#2D4387] px-3 py-1.5 text-xs font-semibold text-white shadow-lg transition hover:bg-[#22336a]"
          aria-label="Open Programmes Menu"
        >
          <Layers className="w-3.5 h-3.5 text-[#E08538]" />
          <span>Programmes</span>
        </button>
      </div>

      {/* Mobile Drawer Modal Backdrop */}
      {isOpen && (
        <div
          className="xl:hidden fixed inset-0 z-[60] bg-[#17264c]/45 backdrop-blur-sm transition-opacity"
          onClick={() => setIsOpen(false)}
        >
          {/* Drawer Panel */}
          <div
            className="flex h-auto max-h-[calc(100dvh-1rem)] w-72 max-w-[85vw] animate-in flex-col overflow-y-auto rounded-r-2xl border-r border-[#dfe3ec] bg-[#fffdfa] p-5 shadow-2xl slide-in-from-left duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-gray-200 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#2D4387] text-white flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-[#E08538]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#2D4387]">Programmes</h3>
                    <p className="text-xs text-gray-500">Quick Lateral Switch</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded-lg hover:bg-[#E8F1FA] text-[#52617e]"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mb-4">
                <Link
                  href="/education/dnb-drnb"
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-2 rounded-lg text-xs font-bold transition ${
                    pathname === '/education/dnb-drnb'
                      ? 'bg-[#2D4387] text-white'
                      : 'bg-[#EAF0F7] text-[#2D4387] hover:bg-[#D5E8F0]'
                  }`}
                >
                  &larr; Main DNB / DrNB Overview Hub
                </Link>
              </div>

              <div className="space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 px-2">
                  8 Accredited Specialties
                </p>
                {DNB_PROGRAMMES.map((prog) => {
                  const isActive = pathname === prog.slug;
                  return (
                    <Link
                      key={prog.slug}
                      href={prog.slug}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs transition ${
                        isActive
                          ? 'bg-[#2D4387] text-white font-semibold shadow-sm'
                          : 'text-[#1C2D4A] hover:bg-[#EAF0F7] font-medium'
                      }`}
                    >
                      <span className="flex min-w-0 flex-1 items-center gap-2 whitespace-normal break-words pr-2 leading-snug">
                        <SpecialtyIcon name={prog.shortTitle} className="h-7 w-7 shrink-0" />
                        <span>{prog.title}</span>
                      </span>
                      <span
                        className={`text-[9px] uppercase px-1.5 py-0.5 rounded font-mono ${
                          isActive
                            ? 'bg-[#E08538] text-white'
                            : 'bg-[#E8F1FA] text-[#52617e]'
                        }`}
                      >
                        {prog.duration}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 mt-6 border-t border-gray-200 text-xs">
              <Link
                href="/education/dnb-drnb/nbems-mandatory-disclosures"
                onClick={() => setIsOpen(false)}
                className="block py-1 text-[#3C84C1] hover:underline font-medium"
              >
                NBEMS Mandatory Disclosures &rarr;
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
