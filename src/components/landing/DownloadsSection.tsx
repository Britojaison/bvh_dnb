import { Download } from "lucide-react";

export default function DownloadsSection() {
  return (
    <section id="downloads" className="py-16 sm:py-20 bg-white scroll-mt-20 border-b border-[#dfe3ec]">
      <div className="w-full px-6 sm:px-10 lg:px-12">
        <div>
          {/* Section Heading */}
          <div className="max-w-4xl mb-8">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
              Downloads
            </h2>
            <span className="bvh-rule" />
          </div>

          {/* Prospectus & Accreditation Certificates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-white rounded-xl border border-[#dfe3ec] p-4 sm:p-5 flex items-center gap-4 hover:border-[#3C84C1] transition">
              <span className="w-10 h-10 bvh-ring flex-shrink-0">
                <Download className="w-4 h-4 text-[#2D4387]" />
              </span>
              <p className="text-sm sm:text-[15px] text-[#1A1A1A] leading-relaxed">
                DNB &amp; DrNB Prospectus (PDF) &mdash; <span className="font-semibold text-[#2D4387]">Coming soon</span>.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              {
                label: "NABH Accreditation Certificate",
                href: "https://pub-a3f5d293f21c42ebb873059f3d9e05a3.r2.dev/upload/pdf/NABH_Accreditation_National_%20Accreditation_Board_for_Hospitals_&_Healthcare_Providers.pdf",
              },
              {
                label: "SIRO Certificate",
                href: "https://pub-a3f5d293f21c42ebb873059f3d9e05a3.r2.dev/upload/pdf/SIRO_CERTIFICATE.pdf",
              },
              {
                label: "Ethics Committee Re-registration",
                href: "https://pub-a3f5d293f21c42ebb873059f3d9e05a3.r2.dev/upload/pdf/Reregistration_EC_June_2019_current.pdf",
              },
              {
                label: "US Dept. of Health & Human Services (2023)",
                href: "https://pub-a3f5d293f21c42ebb873059f3d9e05a3.r2.dev/upload/pdf/US_department_of_health_and_human_services_2023.pdf",
              },
              {
                label: "DHR / ICMR Registration",
                href: "https://pub-a3f5d293f21c42ebb873059f3d9e05a3.r2.dev/upload/pdf/Registration_Department_of_Health_Research_Indian_Council_MedicaL_Research.pdf",
              },
              {
                label: "DCGI Accreditation",
                href: "https://pub-a3f5d293f21c42ebb873059f3d9e05a3.r2.dev/upload/pdf/Drug_Controller_General_of_India_Accreditation.pdf",
              },
              {
                label: "Ministry of Health & Family Welfare",
                href: "https://pub-a3f5d293f21c42ebb873059f3d9e05a3.r2.dev/upload/pdf/Health_Research_Ministry_of_health_and_family_welfare.pdf",
              },
              {
                label: "Ministry of Science & Technology",
                href: "https://pub-a3f5d293f21c42ebb873059f3d9e05a3.r2.dev/upload/pdf/Minisyry_of_science_and_technolgy_govt_of_India.pdf",
              },
            ].map((doc) => (
              <a
                key={doc.label}
                href={doc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-xl border border-[#dfe3ec] p-4 flex items-center gap-3 hover:border-[#3C84C1] transition group"
              >
                <span className="w-9 h-9 bvh-ring flex-shrink-0">
                  <Download className="w-4 h-4 text-[#2D4387] group-hover:text-[#3C84C1]" />
                </span>
                <span className="text-xs sm:text-sm font-medium text-[#2D4387] group-hover:underline leading-snug">
                  {doc.label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
