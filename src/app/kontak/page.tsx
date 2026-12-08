"use client";

import React from "react";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useRekrutin } from "@/context/RekrutinContext";

function InstagramIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function TikTokIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

function YouTubeIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3v6Z" />
    </svg>
  );
}

function SpotifyIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M8 15c2.5-1 5.5-1 8 0" />
      <path d="M7 12c3.2-1.2 6.8-1.2 10 0" />
      <path d="M6.5 9c3.8-1.4 7.8-1.4 11 0" />
    </svg>
  );
}

export default function KontakPage() {
  const { socialLinks } = useRekrutin();

  const channels = [
    {
      name: "Instagram",
      handle: "@inforsa_unmul",
      url: socialLinks.instagram,
      icon: InstagramIcon,
      desc: "Pembaruan agenda, infografis kepengurusan, dan pengumuman resmi.",
      cta: "Buka Instagram",
      cardBg: "bg-[#0b1f44]",
    },
    {
      name: "TikTok",
      handle: "@inforsa_unmul",
      url: socialLinks.tiktok,
      icon: TikTokIcon,
      desc: "Dokumentasi singkat kegiatan dan keseharian kabinet.",
      cta: "Buka TikTok",
      cardBg: "bg-[#122b59]",
    },
    {
      name: "YouTube",
      handle: "INFORSA Unmul",
      url: socialLinks.youtube,
      icon: YouTubeIcon,
      desc: "Arsip acara besar, seminar, dan profil kepengurusan.",
      cta: "Buka YouTube",
      cardBg: "bg-[#162235]",
    },
    {
      name: "Spotify",
      handle: "INFORSA Podcast",
      url: socialLinks.spotify,
      icon: SpotifyIcon,
      desc: "Siniar obrolan mahasiswa Sistem Informasi dan alumni.",
      cta: "Dengar Podcast",
      cardBg: "bg-[#183c82]",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f7fb]">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        <ScrollReveal className="space-y-2">
          <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#123069] font-semibold">
            KANAL RESMI
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0b1f44] tracking-tight">
            Kontak & Media Sosial
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
            Ikuti kanal resmi INFORSA untuk informasi kegiatan dan Open
            Recruitment Tahun Kepengurusan 2027.
          </p>
        </ScrollReveal>

        {/* 4 Kartu Blok Media Sosial dengan Logo Besar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {channels.map((ch, idx) => {
            const Icon = ch.icon;
            return (
              <ScrollReveal key={ch.name} delayMs={idx * 70} className="h-full">
                <a
                  href={ch.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`group relative overflow-hidden ${ch.cardBg} text-white rounded-3xl p-6 sm:p-7 flex flex-col justify-between min-h-[275px] h-full shadow-lg hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300`}
                >
                  <div className="space-y-5 relative z-10">
                    {/* Logo Media Sosial Besar */}
                    <div className="w-16 h-16 rounded-2xl bg-white/14 border border-white/20 flex items-center justify-center text-white shadow-inner">
                      <Icon className="w-9 h-9" />
                    </div>

                    <div className="space-y-1.5">
                      <h2 className="text-xl font-extrabold text-white tracking-tight">
                        {ch.name}
                      </h2>
                      <p className="text-xs font-mono text-blue-100">
                        {ch.handle}
                      </p>
                      <p className="text-sm text-blue-50/90 leading-relaxed pt-1">
                        {ch.desc}
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 pt-6 inline-flex items-center gap-2 text-xs font-bold text-white">
                    <span>{ch.cta}</span>
                    <ArrowRight
                      className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Watermark Logo Media Sosial Besar di Pojok Kanan Bawah */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-5 -right-5 text-white/10 group-hover:text-white/15 group-hover:scale-105 transition-all duration-300"
                  >
                    <Icon className="w-32 h-32" />
                  </div>
                </a>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Sekretariat & Email Resmi */}
        <ScrollReveal>
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-6 shadow-xs">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#0b1f44] text-white flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#123069] font-semibold">
                  Sekretariat INFORSA
                </p>
                <p className="text-sm font-medium text-slate-800 mt-1">
                  {socialLinks.sekretariat}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#0b1f44] text-white flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#123069] font-semibold">
                  Email Resmi
                </p>
                <a
                  href={`mailto:${socialLinks.email}`}
                  className="inline-block text-sm font-semibold text-[#0b1f44] hover:underline mt-1"
                >
                  {socialLinks.email}
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </main>

      <Footer />
    </div>
  );
}
