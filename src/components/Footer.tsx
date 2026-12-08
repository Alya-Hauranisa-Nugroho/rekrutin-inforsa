"use client";

import React from "react";
import Link from "next/link";
import { useRekrutin } from "@/context/RekrutinContext";
import { ImageSlot } from "@/components/ImageSlot";
import { MEDIA_SLOTS } from "@/data/media";

export function Footer() {
  const { socialLinks, recruitment } = useRekrutin();

  return (
    <footer className="bg-[#061126] text-slate-300 border-t border-white/10 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-full overflow-hidden bg-white p-0.5 shrink-0">
              <ImageSlot
                slotKey="logo"
                src={MEDIA_SLOTS.logo.defaultPath}
                alt="Logo INFORSA"
                variant="logo"
                className="w-full h-full"
                imgClassName="w-full h-full object-contain"
              />
            </div>
            <div>
              <p className="text-white font-bold tracking-wide text-sm">
                REKRUTIN INFORSA
              </p>
              <p className="text-xs text-slate-400">
                Kabinet Dirgawana · Tahun Kepengurusan {recruitment.periode}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm">
            <Link href="/kabinet" className="hover:text-white transition">
              Kabinet
            </Link>
            <Link href="/jadwal" className="hover:text-white transition">
              Jadwal
            </Link>
            <Link href="/faq" className="hover:text-white transition">
              FAQ
            </Link>
            <Link href="/tentang-kami" className="hover:text-white transition">
              Tentang Kami
            </Link>
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              Instagram
            </a>
            <a
              href={socialLinks.tiktok}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              TikTok
            </a>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p>Himpunan Mahasiswa Sistem Informasi FT Unmul.</p>
          <p>{socialLinks.sekretariat}</p>
        </div>
      </div>
    </footer>
  );
}
