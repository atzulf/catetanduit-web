"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { CheckCircle2, XCircle } from "lucide-react";
import { COPY_BY_LOCALE } from "@/content/copy";
import { useLanguage } from "@/components/providers/language-provider";

const AUDIT_DIMENSIONS_ID = [
  "Alokasi Saldo & Kas Bebas",
  "Transparansi Kuota Plafon",
  "Panduan Belanja Harian",
  "Simulasi Sebelum Simpan",
  "Kalender & Filter Riwayat",
];

const AUDIT_DIMENSIONS_EN = [
  "Balance & Free Cash Split",
  "Ceiling Quota Transparency",
  "Daily Spending Guidance",
  "Pre-Save Impact Preview",
  "Calendar & History Filter",
];

export function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { locale } = useLanguage();
  const copy = COPY_BY_LOCALE[locale].philosophy;
  const dimensions = locale === "id" ? AUDIT_DIMENSIONS_ID : AUDIT_DIMENSIONS_EN;

  // Purposeful horizontal ledger comparison reveal (R-19):
  // Draws row hairlines and reveals Conventional (left) -> Catetan Duit (right) in sequence
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const rows = gsap.utils.toArray<HTMLElement>("[data-phil-row]");
        rows.forEach((row) => {
          const leftCell = row.querySelector("[data-phil-left]");
          const rightCell = row.querySelector("[data-phil-right]");

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: row,
              start: "top 86%",
              once: true,
            },
          });

          tl.from(row, {
            opacity: 0,
            duration: 0.3,
            ease: "power2.out",
            clearProps: "opacity",
          });

          if (leftCell && rightCell) {
            tl.from(
              leftCell,
              {
                x: -14,
                opacity: 0,
                duration: 0.35,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
              "-=0.15"
            ).from(
              rightCell,
              {
                x: 14,
                opacity: 0,
                duration: 0.4,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
              "-=0.22"
            );
          }
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      aria-labelledby="philosophy-heading"
      className="relative py-20 sm:py-28 border-b border-zinc-800"
    >
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6">
        {/* Asymmetric Editorial Manifesto Header (RHYTHM 3) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 pb-12 mb-12 border-b border-zinc-800">
          <div className="lg:col-span-5">
            <div className="text-xs font-mono text-[#38BDF8] mb-3">
              {copy.indexCode}
            </div>
            <h2
              id="philosophy-heading"
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight"
            >
              {copy.title}
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-col justify-end">
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-[65ch]">
              {copy.subtitle}
            </p>
          </div>
        </div>

        {/* Structured Ledger Audit Table (5 Concrete Dimensions, no redundant badges #16) */}
        <div className="rounded-lg border border-zinc-800 bg-zinc-900 overflow-hidden">
          {/* Table Header Bar */}
          <div className="grid grid-cols-1 md:grid-cols-12 border-b border-zinc-800 bg-zinc-950 text-xs font-mono">
            <div className="p-4 md:col-span-3 border-b md:border-b-0 md:border-r border-zinc-800 text-zinc-400 flex items-center">
              {locale === "id" ? "DIMENSI AUDIT (01-05)" : "AUDIT DIMENSION (01-05)"}
            </div>
            <div className="p-4 md:col-span-4 border-b md:border-b-0 md:border-r border-zinc-800 flex items-center justify-between">
              <div>
                <p className="font-bold text-zinc-200">{copy.conventionalTitle}</p>
                <p className="text-[11px] text-zinc-400">{copy.conventionalSub}</p>
              </div>
              <span className="text-[11px] text-[#F43F5E] font-bold">
                {locale === "id" ? "KONVENSIONAL" : "CONVENTIONAL"}
              </span>
            </div>
            <div className="p-4 md:col-span-5 flex items-center justify-between bg-zinc-900">
              <div>
                <p className="font-bold text-white">{copy.catetanTitle}</p>
                <p className="text-[11px] text-[#38BDF8]">{copy.catetanSub}</p>
              </div>
              <span className="text-[11px] text-[#10B981] font-bold">
                CATETAN DUIT
              </span>
            </div>
          </div>

          {/* 5 Comparative Ledger Rows */}
          <div className="divide-y divide-zinc-800">
            {copy.catetanPoints.map((catetanPoint, idx) => {
              const conventionalPoint = copy.conventionalPoints[idx];
              return (
                <div
                  key={idx}
                  data-phil-row
                  className="grid grid-cols-1 md:grid-cols-12 items-stretch"
                >
                  {/* Dimension Label */}
                  <div className="p-4 md:col-span-3 md:border-r border-zinc-800 bg-zinc-950/50 flex items-center gap-2.5">
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="text-xs font-mono font-semibold text-zinc-200">
                      {dimensions[idx]}
                    </span>
                  </div>

                  {/* Conventional App Behavior */}
                  <div
                    data-phil-left
                    className="p-4 md:col-span-4 md:border-r border-zinc-800 flex items-start gap-2.5 text-sm text-zinc-300"
                  >
                    <XCircle
                      className="w-4 h-4 text-[#F43F5E] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{conventionalPoint}</span>
                  </div>

                  {/* Catetan Duit Engineered Behavior */}
                  <div
                    data-phil-right
                    className="p-4 md:col-span-5 bg-zinc-900 flex items-start gap-2.5 text-sm text-zinc-100"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{catetanPoint}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Ledger Outcome Summary Footer */}
          <div className="grid grid-cols-1 md:grid-cols-12 border-t border-zinc-800 bg-zinc-950 text-xs font-mono">
            <div className="p-4 md:col-span-3 md:border-r border-zinc-800 text-zinc-400">
              {locale === "id" ? "DAMPAK PENGGUNAAN" : "SYSTEM OUTCOME"}
            </div>
            <div className="p-4 md:col-span-4 md:border-r border-zinc-800 text-[#F43F5E]">
              {copy.conventionalOutcome}
            </div>
            <div className="p-4 md:col-span-5 text-[#10B981] font-semibold">
              {copy.catetanOutcome}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
