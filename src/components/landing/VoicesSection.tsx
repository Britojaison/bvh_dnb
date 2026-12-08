"use client";

import { useState } from "react";
import Image from "next/image";
import { PLACEHOLDER_IMAGE } from "@/lib/constants";
import { Play, X, Video } from "lucide-react";

interface VideoCard {
  title: string;
  subtitle: string;
  placeholderNote?: string;
  videoId?: string;
}

interface QuoteCard {
  speakerPrefix: string;
  speakerPlaceholder: string;
  quote: string;
}

const VIDEO_FILMS: VideoCard[] = [
  {
    title: "Institutional Overview",
    subtitle: "Institution-wide film · about 3 min",
  },
  {
    title: "A welcome from the Medical Superintendent",
    subtitle: "Dr Vijaykumar Gawali - Medical Superintendent, Centres of Excellence, Research & Academics",
    videoId: "i1h5OlWWI5Q",
  },
  {
    title: "Message from the Deputy Director",
    subtitle: "Dr Sivaprasad - Deputy Director",
    placeholderNote: "[confirm full name and qualifications]",
  },
  {
    title: "DNB Programme Highlights",
    subtitle: "Institution-wide film",
  },
];

const PULL_QUOTES: QuoteCard[] = [
  {
    speakerPrefix: "Faculty testimonial - ",
    speakerPlaceholder: "[ name, designation ]",
    quote: "[ short pull-quote ]",
  },
  {
    speakerPrefix: "Resident testimonial - ",
    speakerPlaceholder: "[ name, specialty, batch ]",
    quote: "[ short pull-quote ]",
  },
  {
    speakerPrefix: "Alumnus testimonial - ",
    speakerPlaceholder: "[ name, current position ]",
    quote: "[ short pull-quote ]",
  },
];

export default function VoicesSection() {
  const [activeVideo, setActiveVideo] = useState<VideoCard | null>(null);

  return (
    <section id="testimonials" className="py-16 sm:py-20 bg-[#F7F0E8] scroll-mt-20 border-b border-[#dfe3ec]">
      <div className="w-full px-6 sm:px-10 lg:px-12">
        <div>
          {/* Section Heading */}
          <div className="max-w-4xl mb-10">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#2D4387] tracking-tight">
              Resident &amp; Faculty Voices
            </h2>
            <span className="bvh-rule" />
            <p className="text-sm text-[#5A5A5A] mt-3">
              Real perspectives from our teaching faculty, current resident doctors, and alumni.
            </p>
          </div>

          {/* Testimonial Wall Grid matching ss1: 4 Video Film Cards (#EAEDF5) + 3 Pull-Quote Cards (bg-white) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {VIDEO_FILMS.map((v, idx) => (
              <div
                key={`vid-${idx}`}
                onClick={() => {
                  if (!v.videoId) setActiveVideo(v);
                }}
                className="bg-[#EAEDF5] rounded-2xl border border-[#dfe3ec] overflow-hidden flex flex-col justify-between hover:border-[#3C84C1] transition cursor-pointer group"
              >
                {/* 16:9 Video Thumbnail */}
                <div className="relative aspect-video bg-[#D9DEEB] overflow-hidden">
                  {v.videoId ? (
                    <iframe
                      className="absolute inset-0 h-full w-full"
                      src={`https://www.youtube-nocookie.com/embed/${v.videoId}`}
                      title={v.title}
                      loading="lazy"
                      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  ) : (
                    <Image
                      src={PLACEHOLDER_IMAGE}
                      alt={v.title}
                      fill
                      className="object-cover opacity-75 group-hover:scale-105 transition-transform duration-300"
                    />
                  )}
                  {!v.videoId && (
                    <div className="absolute inset-0 bg-[#2D4387]/20 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-[#2D4387] text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                        <Play className="w-5 h-5 fill-white ml-0.5" />
                      </div>
                    </div>
                  )}
                  <span className="absolute bottom-2.5 left-3 text-[11px] font-medium text-[#1A1A1A] bg-white/85 px-2 py-0.5 rounded">
                    Film supplied by BVH &middot; 16:9
                  </span>
                  <span className="absolute bottom-2.5 right-3 text-[10px] font-bold text-[#1A1A1A] bg-white/90 border border-[#dfe3ec] px-1.5 py-0.5 rounded">
                    CC
                  </span>
                </div>

                {/* Title & Subtitle */}
                <div className="p-5">
                  <h3 className="font-serif font-semibold text-base text-[#2D4387] leading-snug mb-1.5">
                    {v.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#5A5A5A] leading-relaxed">
                    {v.subtitle}{" "}
                    {v.placeholderNote && (
                      <span className="text-[#8E201A] bg-[#f8e9e7] px-1.5 py-0.5 rounded">
                        {v.placeholderNote}
                      </span>
                    )}
                  </p>
                </div>
              </div>
            ))}

            {PULL_QUOTES.map((q, idx) => (
              <div
                key={`quote-${idx}`}
                className="bg-white rounded-2xl border border-[#dfe3ec] p-6 flex flex-col justify-between min-h-[220px]"
              >
                <div>
                  <span className="block font-serif text-4xl leading-none text-[#8E201A] mb-3 select-none">
                    &ldquo;
                  </span>
                  <p className="text-sm sm:text-[15px]">
                    <span className="text-[#8E201A] bg-[#f8e9e7] px-2 py-0.5 rounded font-normal">
                      {q.quote}
                    </span>
                  </p>
                </div>

                <div className="pt-4 mt-6 border-t border-[#dfe3ec]">
                  <p className="font-serif font-semibold text-sm text-[#2D4387] leading-snug">
                    {q.speakerPrefix}
                    <span className="text-[#8E201A] bg-[#f8e9e7] px-1.5 py-0.5 rounded font-sans text-xs font-normal">
                      {q.speakerPlaceholder}
                    </span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Video Lightbox Modal */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative w-full max-w-3xl bg-[#2D4387] rounded-2xl overflow-hidden shadow-2xl border border-white/20">
            <div className="flex items-center justify-between p-4 bg-[#22336a] border-b border-white/10 text-white">
              <div className="flex items-center gap-2">
                <Video className="w-5 h-5 text-[#E08538]" />
                <span className="font-serif font-semibold text-sm sm:text-base">{activeVideo.title}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-10 text-center text-white">
              <div className="relative aspect-video max-w-xl mx-auto rounded-xl overflow-hidden mb-6 bg-black">
                {activeVideo.videoId ? (
                  <iframe
                    className="absolute inset-0 h-full w-full"
                    src={`https://www.youtube-nocookie.com/embed/${activeVideo.videoId}?autoplay=1`}
                    title={activeVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                ) : (
                  <>
                    <Image src={PLACEHOLDER_IMAGE} alt="Video player preview" fill className="object-cover opacity-60" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                      <Play className="w-14 h-14 text-[#E08538] mb-2" />
                      <span className="text-sm font-semibold">Video Documentary from 10 July Shoot</span>
                      <span className="text-xs text-[#D9DEEB] mt-1">[ Video film will load here with captions &amp; downloadable transcript ]</span>
                    </div>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="px-6 py-2 bg-[#B4581A] text-white text-xs font-semibold rounded-lg hover:bg-[#9c4a14] transition"
              >
                Close Lightbox
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
