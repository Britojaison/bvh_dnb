import Image from "next/image";
import { PLACEHOLDER_IMAGE } from "@/lib/constants";

const PHOTO_STRIP: { title: string; image?: string; representative?: boolean }[] = [
  { title: "Hostel room", image: "/images/Vendor_photos/02 Main page - Hostel room.webp" },
  { title: "Duty room", image: "/images/Vendor_photos/03 Main page - Duty room.webp", representative: true },
  { title: "Canteen", image: "/images/Main page - Canteen.webp" },
  { title: "Auditorium in session", image: "/images/Main page - Auditorium in session.webp", representative: true },
];

export default function LifeAtBvhSection() {
  return (
    <section id="life-at-bvh" className="py-16 sm:py-20 bg-white scroll-mt-20 border-b border-[#dfe3ec]">
      <div className="w-full px-6 sm:px-10 lg:px-12">
        <div>
          {/* Section Heading & Compact Preamble */}
          <div className="max-w-4xl mb-8">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
              Life at BVH
            </h2>
            <span className="bvh-rule" />
            <p className="text-base sm:text-[17px] text-[#1A1A1A] mt-4 leading-relaxed mb-4">
              Beyond clinical training, BVH offers a supportive, values-driven community. Alongside modern, evidence-based medicine, the institute is known for its compassionate, patient-centred ethos and an integrative approach to care - an environment many residents find uniquely grounding.
            </p>
            <div className="space-y-3 text-base sm:text-[17px] text-[#1A1A1A] leading-relaxed">
              <p>
                Our DNB residents enthusiastically participate in various hospital and community service initiatives, embracing the institute&apos;s core philosophy of &ldquo;Serving in Devotion.&rdquo;
              </p>
              <p>
                Life here goes beyond clinical training. It is an opportunity to develop compassion, teamwork, empathy and a spirit of selfless service while growing both professionally and personally.
              </p>
              <p>
                We strive to create an enriching environment where residents learn, serve and grow together.
              </p>
            </div>
          </div>

          {/* Photo Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {PHOTO_STRIP.map((item, idx) => (
              <div
                key={idx}
                className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#dfe3ec] bg-[#EAEDF5] group"
              >
                <Image
                  src={item.image ?? PLACEHOLDER_IMAGE}
                  alt={`${item.title} - Bhaktivedanta Hospital`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className={`object-cover group-hover:scale-105 transition-transform duration-300 ${
                    item.image ? "" : "opacity-35"
                  }`}
                />
                {item.image ? (
                  <>
                    {item.representative && (
                      <span className="absolute top-2 right-2 z-10 rounded bg-black/55 px-1.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
                        Representative image
                      </span>
                    )}
                    <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/75 via-black/35 to-transparent">
                      <strong className="text-sm font-semibold text-white">
                        {item.title}
                      </strong>
                    </div>
                  </>
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 bg-[#EAEDF5]/55">
                    <strong className="text-sm font-semibold text-[#2D4387] mb-1">
                      {item.title}
                    </strong>
                    <span className="text-[11px] sm:text-xs text-[#5A5A5A] leading-snug">
                      Photograph supplied by Bhaktivedanta Hospital &amp; Research Institute
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Library & Reading Room side by side */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                title: "Library",
                image: "/images/Main page - Library reading area (1 of 2) Library.webp",
              },
              {
                title: "Reading room",
                image: "/images/Main page - Library reading area (2 of 2) Reading room.webp",
              },
            ].map((item) => (
              <figure
                key={item.title}
                className="rounded-2xl overflow-hidden border border-[#dfe3ec] bg-[#F7F0E8]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={item.image}
                    alt={`${item.title} - Bhaktivedanta Hospital`}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-4 py-2.5 text-sm font-semibold text-[#2D4387]">
                  {item.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
