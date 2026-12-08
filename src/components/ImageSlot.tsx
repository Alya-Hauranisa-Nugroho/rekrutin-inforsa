"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useState } from "react";
import { ImagePlus } from "lucide-react";
import { useRekrutin } from "@/context/RekrutinContext";

interface ImageSlotProps {
  slotKey: string;
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  placeholderLabel?: string;
  placeholderHint?: string;
  variant?: "dark" | "light" | "portrait" | "logo";
  allowInlineUpload?: boolean;
}

/**
 * Komponen tempat gambar (Image Slot) yang siap diisi dari folder `public/images/`
 * maupun diunggah pratinjaunya langsung di browser.
 */
export function ImageSlot({
  slotKey,
  src,
  alt,
  className = "",
  imgClassName = "object-cover w-full h-full",
  placeholderLabel,
  placeholderHint,
  variant = "dark",
  allowInlineUpload = false,
}: ImageSlotProps) {
  const { mediaOverrides, setMediaOverride } = useRekrutin();
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const activeSrc = mediaOverrides[slotKey] || src;
  const hasError = failedSrc === activeSrc;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setMediaOverride(slotKey, reader.result);
        setFailedSrc(null);
      }
    };
    reader.readAsDataURL(file);
  };

  if (variant === "logo") {
    if (!hasError && activeSrc) {
      return (
        <img
          src={activeSrc}
          alt={alt}
          onError={() => setFailedSrc(activeSrc)}
          className={imgClassName}
        />
      );
    }
    return (
      <div
        className={`flex items-center justify-center rounded-lg bg-[#0b1f44] text-white font-bold tracking-tight border border-white/15 ${className}`}
        title={`Letakkan logo di public${src}`}
      >
        <span className="text-xs font-mono">IN</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!hasError && activeSrc ? (
        <img
          src={activeSrc}
          alt={alt}
          onError={() => setFailedSrc(activeSrc)}
          className={imgClassName}
        />
      ) : (
        <div
          className={`w-full h-full flex flex-col items-center justify-center text-center p-4 select-none ${
            variant === "light"
              ? "bg-slate-100 text-slate-600 border border-dashed border-slate-300"
              : variant === "portrait"
              ? "bg-gradient-to-b from-[#112d63] to-[#081736] text-blue-100/80"
              : "bg-gradient-to-br from-[#0b1f44] via-[#0f2957] to-[#071329] text-blue-100/80"
          }`}
        >
          {variant === "portrait" ? (
            <div className="flex flex-col items-center gap-2 -mt-6">
              <div className="w-20 h-20 rounded-full border border-white/20 bg-white/10 flex items-center justify-center">
                <ImagePlus className="w-7 h-7 text-blue-200/80" />
              </div>
              <span className="text-xs font-medium text-white/90">
                {placeholderLabel || "Slot Foto Pengurus"}
              </span>
              <span className="text-[11px] font-mono text-blue-200/70 bg-black/20 px-2 py-0.5 rounded">
                public{src}
              </span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-1.5 max-w-sm">
              <div className="w-10 h-10 rounded-full bg-white/10 border border-white/15 flex items-center justify-center mb-1">
                <ImagePlus className="w-5 h-5" />
              </div>
              <p className="text-xs font-semibold">
                {placeholderLabel || "Tempat Gambar"}
              </p>
              <p className="text-[11px] font-mono opacity-80 bg-black/20 px-2.5 py-0.5 rounded">
                public{src}
              </p>
              {placeholderHint && (
                <p className="text-[11px] opacity-70">{placeholderHint}</p>
              )}
            </div>
          )}
        </div>
      )}

      {allowInlineUpload && (
        <label className="absolute top-3 right-3 z-20 cursor-pointer inline-flex items-center gap-1.5 rounded-lg bg-[#0b1f44]/85 hover:bg-[#0b1f44] text-white text-xs font-medium px-2.5 py-1.5 border border-white/20 backdrop-blur-sm transition">
          <ImagePlus className="w-3.5 h-3.5" />
          <span>Pilih Foto</span>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>
      )}
    </div>
  );
}
