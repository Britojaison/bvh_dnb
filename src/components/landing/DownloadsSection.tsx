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

          {/* 2 Compact Download Cards matching ss1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-[#dfe3ec] p-4 sm:p-5 flex items-center gap-4 hover:border-[#3C84C1] transition">
              <span className="w-10 h-10 bvh-ring flex-shrink-0">
                <Download className="w-4 h-4 text-[#2D4387]" />
              </span>
              <p className="text-sm sm:text-[15px] text-[#1A1A1A] leading-relaxed">
                DNB &amp; DrNB Prospectus (PDF) -{" "}
                <span className="text-[#8E201A] bg-[#f8e9e7] px-1.5 py-0.5 rounded text-sm">
                  [ to be added once content is finalised ]
                </span>
                .
              </p>
            </div>

            <div className="bg-white rounded-xl border border-[#dfe3ec] p-4 sm:p-5 flex items-center gap-4 hover:border-[#3C84C1] transition">
              <span className="w-10 h-10 bvh-ring flex-shrink-0">
                <Download className="w-4 h-4 text-[#2D4387]" />
              </span>
              <p className="text-sm sm:text-[15px] leading-relaxed">
                <span className="text-[#8E201A] bg-[#f8e9e7] px-1.5 py-0.5 rounded text-sm">
                  [ Any other downloadables - accreditation certificates, brochure - placeholders. ]
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
