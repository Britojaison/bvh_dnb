import Link from "next/link";
import {
  Stethoscope,
  Baby,
  Eye,
  HeartHandshake,
  Syringe,
  Scan,
  Droplets,
  HeartPulse,
} from "lucide-react";

const WEDGES = [
  {
    nameLines: ["General", "Medicine"],
    slug: "/education/dnb-drnb/general-medicine",
    shortPath: "/general-medicine",
    path: "M403.6,28.0 A372,372 0 0 1 660.5,134.4 L514.5,279.8 A166,166 0 0 0 404.0,234.0 Z",
    fill: "#F7F0E8",
    cx: 504.9,
    cy: 105.9,
    textY: 167.9,
    subY: 215.9,
    line: { x1: 471.2, y1: 228.2, x2: 458.2, y2: 259.6 },
    icon: Stethoscope,
  },
  {
    nameLines: ["Paediatrics"],
    slug: "/education/dnb-drnb/paediatrics",
    shortPath: "/paediatrics",
    path: "M665.6,139.5 A372,372 0 0 1 772.0,396.4 L566.0,396.0 A166,166 0 0 0 520.2,285.5 Z",
    fill: "#EAEDF5",
    cx: 653.1,
    cy: 266.1,
    textY: 328.1,
    subY: 352.1,
    line: { x1: 571.8, y1: 328.8, x2: 540.4, y2: 341.8 },
    icon: Baby,
  },
  {
    nameLines: ["Ophthalmology"],
    slug: "/education/dnb-drnb/ophthalmology",
    shortPath: "/ophthalmology",
    path: "M772.0,403.6 A372,372 0 0 1 665.6,660.5 L520.2,514.5 A166,166 0 0 0 566.0,404.0 Z",
    fill: "#F7F0E8",
    cx: 653.1,
    cy: 475.9,
    textY: 537.9,
    subY: 561.9,
    line: { x1: 571.8, y1: 471.2, x2: 540.4, y2: 458.2 },
    icon: Eye,
  },
  {
    nameLines: ["Obstetrics &", "Gynaecology"],
    slug: "/education/dnb-drnb/obstetrics-gynaecology",
    shortPath: "/obstetrics-gynaecology",
    path: "M660.5,665.6 A372,372 0 0 1 403.6,772.0 L404.0,566.0 A166,166 0 0 0 514.5,520.2 Z",
    fill: "#EAEDF5",
    cx: 504.9,
    cy: 612.1,
    textY: 674.1,
    subY: 722.1,
    line: { x1: 471.2, y1: 571.8, x2: 458.2, y2: 540.4 },
    icon: HeartHandshake,
  },
  {
    nameLines: ["Anaesthesiology"],
    slug: "/education/dnb-drnb/anaesthesiology",
    shortPath: "/anaesthesiology",
    path: "M396.4,772.0 A372,372 0 0 1 139.5,665.6 L285.5,520.2 A166,166 0 0 0 396.0,566.0 Z",
    fill: "#F7F0E8",
    cx: 295.1,
    cy: 624.1,
    textY: 686.1,
    subY: 710.1,
    line: { x1: 328.8, y1: 571.8, x2: 341.8, y2: 540.4 },
    icon: Syringe,
  },
  {
    nameLines: ["Radio", "Diagnosis"],
    slug: "/education/dnb-drnb/radio-diagnosis",
    shortPath: "/radio-diagnosis",
    path: "M134.4,660.5 A372,372 0 0 1 28.0,403.6 L234.0,404.0 A166,166 0 0 0 279.8,514.5 Z",
    fill: "#EAEDF5",
    cx: 146.9,
    cy: 463.9,
    textY: 525.9,
    subY: 573.9,
    line: { x1: 228.2, y1: 471.2, x2: 259.6, y2: 458.2 },
    icon: Scan,
  },
  {
    nameLines: ["Urology"],
    slug: "/education/dnb-drnb/urology",
    shortPath: "/urology",
    path: "M28.0,396.4 A372,372 0 0 1 134.4,139.5 L279.8,285.5 A166,166 0 0 0 234.0,396.0 Z",
    fill: "#F7F0E8",
    cx: 146.9,
    cy: 266.1,
    textY: 328.1,
    subY: 352.1,
    line: { x1: 228.2, y1: 328.8, x2: 259.6, y2: 341.8 },
    icon: Droplets,
  },
  {
    nameLines: ["Cardiology"],
    slug: "/education/dnb-drnb/cardiology",
    shortPath: "/cardiology",
    path: "M139.5,134.4 A372,372 0 0 1 396.4,28.0 L396.0,234.0 A166,166 0 0 0 285.5,279.8 Z",
    fill: "#EAEDF5",
    cx: 295.1,
    cy: 117.9,
    textY: 179.9,
    subY: 203.9,
    line: { x1: 328.8, y1: 228.2, x2: 341.8, y2: 259.6 },
    icon: HeartPulse,
  },
];

export default function ExploreProgrammesWheel() {
  return (
    <section id="explore-programmes" className="py-12 sm:py-16 bg-white scroll-mt-20 border-b border-[#dfe3ec]">
      <div className="w-full px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Section Heading & Intro */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
              Explore the Programmes
            </h2>
            <span className="bvh-rule" />
            <p className="text-base sm:text-[17px] text-[#1A1A1A] mt-4 leading-relaxed max-w-xl">
              Eight NBEMS-accredited programmes, one teaching hospital. Choose a specialty to see its department, faculty, caseload, schedule and training journey.
            </p>
          </div>

          {/* Right Column: Desktop Interactive Hub-and-Spoke Wheel */}
          <div className="hidden md:block lg:col-span-7 max-w-[620px] w-full mx-auto">
            <svg
              viewBox="0 0 800 800"
              className="w-full h-auto block font-sans"
              role="navigation"
              aria-label="General Medicine, Paediatrics, Ophthalmology, Obstetrics and Gynaecology, Anaesthesiology, Radio Diagnosis, Urology, Cardiology"
            >
              <defs>
                <marker
                  id="wheel-ah"
                  viewBox="0 0 10 10"
                  refX="5"
                  refY="5"
                  markerWidth="7"
                  markerHeight="7"
                  orient="auto-start-reverse"
                >
                  <path d="M0 0L10 5L0 10z" fill="#3C84C1" />
                </marker>
              </defs>

              <circle
                cx="400"
                cy="400"
                r="386"
                fill="none"
                stroke="#dfe3ec"
                strokeWidth="2"
              />

              {WEDGES.map((w) => {
                const Icon = w.icon;
                return (
                  <g key={w.slug}>
                    <Link
                      href={w.slug}
                      aria-label={`${w.nameLines.join(" ")} programme page`}
                      className="group focus:outline-none"
                    >
                      <path
                        d={w.path}
                        fill={w.fill}
                        stroke="#ffffff"
                        strokeWidth="6"
                        className="transition-colors duration-200 group-hover:fill-[#D9DEEB] group-focus-visible:stroke-[#3C84C1]"
                      />
                      <circle
                        cx={w.cx}
                        cy={w.cy}
                        r="26"
                        fill="#ffffff"
                        stroke="#E08538"
                        strokeWidth="1.75"
                      />
                      <g transform={`translate(${w.cx - 12}, ${w.cy - 12})`}>
                        <Icon className="w-6 h-6 text-[#2D4387]" />
                      </g>
                      {w.nameLines.map((line, i) => (
                        <text
                          key={i}
                          x={w.cx}
                          y={w.textY + i * 24}
                          textAnchor="middle"
                          fill="#2D4387"
                          fontSize="20"
                          fontWeight="700"
                          className="group-hover:underline"
                        >
                          {line}
                        </text>
                      ))}
                      <text
                        x={w.cx}
                        y={w.subY}
                        textAnchor="middle"
                        fill="#5A5A5A"
                        fontSize="14.5"
                      >
                        {w.shortPath}
                      </text>
                    </Link>

                    <line
                      x1={w.line.x1}
                      y1={w.line.y1}
                      x2={w.line.x2}
                      y2={w.line.y2}
                      stroke="#3C84C1"
                      strokeWidth="2.5"
                      markerStart="url(#wheel-ah)"
                      markerEnd="url(#wheel-ah)"
                    />
                  </g>
                );
              })}

              {/* Center Hub */}
              <Link
                href="/education/dnb-drnb"
                aria-label="DNB and DrNB overview page"
                className="group focus:outline-none"
              >
                <rect
                  x="272"
                  y="326"
                  width="256"
                  height="148"
                  rx="22"
                  fill="#2D4387"
                  stroke="#E08538"
                  strokeWidth="4"
                  className="transition-colors duration-200 group-hover:fill-[#22336a]"
                />
                <text
                  x="400"
                  y="378"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="24"
                  fontWeight="600"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  DNB &amp; DrNB
                </text>
                <text
                  x="400"
                  y="406"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="24"
                  fontWeight="600"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  Programmes
                </text>
                <text
                  x="400"
                  y="434"
                  textAnchor="middle"
                  fill="#dfe5f5"
                  fontSize="14"
                >
                  /education/dnb-drnb
                </text>
                <text
                  x="400"
                  y="456"
                  textAnchor="middle"
                  fill="#cfd8ef"
                  fontSize="12"
                >
                  Home &rsaquo; Education &rsaquo; DNB &amp; DrNB
                </text>
              </Link>
            </svg>
          </div>

          {/* Mobile Card List (< 768px) */}
          <div className="md:hidden grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              href="/education/dnb-drnb"
              className="sm:col-span-2 bg-[#2D4387] text-white rounded-xl p-4 flex flex-col items-start border-2 border-[#E08538]"
            >
              <strong className="font-serif text-base">DNB &amp; DrNB Programmes</strong>
              <span className="text-xs text-[#dfe5f5]">Overview &middot; /education/dnb-drnb</span>
            </Link>
            {WEDGES.map((w, idx) => {
              const Icon = w.icon;
              return (
                <Link
                  key={w.slug}
                  href={w.slug}
                  className={`rounded-xl p-3.5 flex items-center gap-3 border border-[#dfe3ec] ${
                    idx % 2 === 0 ? "bg-[#F7F0E8]" : "bg-[#EAEDF5]"
                  }`}
                >
                  <span className="w-10 h-10 bvh-ring flex-shrink-0">
                    <Icon className="w-4 h-4 text-[#2D4387]" />
                  </span>
                  <div>
                    <strong className="block text-sm font-semibold text-[#2D4387]">
                      {w.nameLines.join(" ")}
                    </strong>
                    <span className="text-xs text-[#5A5A5A]">{w.shortPath}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
