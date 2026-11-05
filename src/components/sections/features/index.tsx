"use client";

import React, { useState, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { EnvelopeDemo } from "./envelope-demo";
import { PacingDemo } from "./pacing-demo";
import { TransferDemo } from "./transfer-demo";
import { AnalyticsDemo } from "./analytics-demo";
import { COPY_BY_LOCALE } from "@/content/copy";
import { FEATURES_LIST } from "@/content/features";
import { useLanguage } from "@/components/providers/language-provider";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import {
  Wallet,
  Gauge,
  ArrowRightLeft,
  PieChart,
  ArrowDown,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ICONS = [Wallet, Gauge, ArrowRightLeft, PieChart];

const ENGINEERING_PROOFS_ID = [
  "Arus Alokasi Saldo Kas otomatis memisahkan Total Saldo Dompet Utama menjadi dana Teralokasi dan Kas Bebas.",
  "Rumus Pacing Harian: Sisa Plafon Anggaran Bulan Ini dibagi Sisa Hari di Bulan Berjalan.",
  "Belanja memotong Dompet Kecil sekaligus Dompet Utama, sedangkan Pindah menggeser saldo antar dompet kecil.",
  "Kalender menandai tanggal aktif (hijau pemasukan, merah pengeluaran) dan mendukung filter instan per dompet.",
];

const ENGINEERING_PROOFS_EN = [
  "Cash Allocation Flow automatically splits Main Wallet balance into Allocated funds and Free Cash.",
  "Daily Pacing Formula: Remaining Monthly Ceiling divided by Remaining Days in the Active Month.",
  "Spending deducts from both Sub-Wallet and Main Wallet, while Move shifts balance between Sub-Wallets.",
  "Monthly calendar marks active dates (green for income, red for expense) with instant per-wallet filtering.",
];

const FEATURES_EN = [
  {
    id: "envelope",
    title: "Connected Sub-Wallets & Ceiling",
    tagline: "Linked to Main Wallet with Monthly Ceiling or Free Mode",
    description:
      "Every Sub-Wallet (such as Dompet Jajan, Dompet Transportation, and Dompet Bonus) connects directly to the Main Wallet. Shows the explicit Quota Flow formula (Target Ceiling minus Spent equals Remaining Quota) and warns when over ceiling.",
  },
  {
    id: "pacing",
    title: "Daily Spending Pacing",
    tagline: "Automatic daily spending limit for the remaining days of the month",
    description:
      "Computes a safe daily allowance from remaining monthly ceiling divided by remaining calendar days. Alerts immediately when the monthly ceiling has been exceeded.",
  },
  {
    id: "impact-simulator",
    title: "Balance Impact & Wallet Actions",
    tagline: "Preview Target Wallet and Main Wallet balances before saving",
    description:
      "Test the 3 quick wallet actions (Spend, Top-Up, and Move between wallets). Before saving, the Balance Impact Simulation box compares before-and-after balances on both the Sub-Wallet and Main Wallet.",
  },
  {
    id: "analytics",
    title: "Calendar & Cashflow Filter",
    tagline: "Interactive monthly calendar with per-wallet transaction filtering",
    description:
      "Track your Positive Cashflow ratio, inspect the monthly calendar with green (income) and red (expense) date markers, and filter transactions across All Wallets, Dompet Jajan, or Dompet Transportation.",
  },
];

export function FeaturesSection() {
  const [activeFeatureIndex, setActiveFeatureIndex] = useState(0);
  const rootRef = useRef<HTMLElement>(null);
  const featureCardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const reducedMotion = useReducedMotion();
  const { locale } = useLanguage();
  const copy = COPY_BY_LOCALE[locale].features;

  const featuresData = locale === "id" ? FEATURES_LIST : FEATURES_EN;
  const proofs = locale === "id" ? ENGINEERING_PROOFS_ID : ENGINEERING_PROOFS_EN;

  // Dynamic downward entrance cascade for each feature block as user scrolls down
  useGSAP(
    () => {
      if (reducedMotion) return;

      featureCardRefs.current.forEach((card, idx) => {
        if (!card) return;

        // Downward cascade animation on scroll entrance
        gsap.fromTo(
          card,
          { y: -32, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              end: "top 50%",
              toggleActions: "play none none reverse",
            },
          }
        );

        // Highlight active feature in sticky header when scrolled into view
        ScrollTrigger.create({
          trigger: card,
          start: "top 40%",
          end: "bottom 40%",
          onEnter: () => setActiveFeatureIndex(idx),
          onEnterBack: () => setActiveFeatureIndex(idx),
        });
      });
    },
    { scope: rootRef, dependencies: [reducedMotion] }
  );

  const scrollToFeature = (idx: number) => {
    setActiveFeatureIndex(idx);
    const target = featureCardRefs.current[idx];
    if (target) {
      const topOffset = target.getBoundingClientRect().top + window.scrollY - 130;
      window.scrollTo({
        top: topOffset,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="features"
      ref={rootRef}
      aria-labelledby="features-heading"
      className="relative pt-12 pb-20 sm:pt-16 sm:pb-28 border-b border-zinc-800"
    >
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="pb-8 mb-4 border-b border-zinc-800">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#38BDF8] mb-3">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.indexCode}</span>
            </div>
            <h2
              id="features-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight mb-4"
            >
              {copy.title}
            </h2>
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-[64ch]">
              {copy.subtitle}
            </p>
          </div>
        </div>

        {/* Sticky Feature Navigation Rail: keeps context in view without trapping page scroll */}
        <div className="sticky top-16 z-20 -mx-4 px-4 sm:-mx-6 sm:px-6 py-3 bg-zinc-950/95 backdrop-blur-md border-y border-zinc-800/90 mb-10 transition-colors">
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse" />
              <span className="text-[#38BDF8] font-bold">
                {locale === "id" ? "02 / FITUR UTAMA" : "02 / CORE FEATURES"}
              </span>
              <span className="text-zinc-600">/</span>
              <span className="text-zinc-200 font-semibold tabular-nums">
                0{activeFeatureIndex + 1}. {featuresData[activeFeatureIndex].title}
              </span>
            </div>

            {/* Clickable Feature Pills */}
            <div
              role="tablist"
              aria-label={
                locale === "id" ? "Daftar Empat Fitur" : "List of Four Features"
              }
              className="flex items-center gap-1.5 overflow-x-auto"
            >
              {featuresData.map((feat, idx) => {
                const Icon = ICONS[idx];
                const isActive = activeFeatureIndex === idx;
                return (
                  <button
                    key={feat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => scrollToFeature(idx)}
                    className={cn(
                      "min-h-11 px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]",
                      isActive
                        ? "bg-zinc-800 text-white font-bold border border-[#38BDF8]"
                        : "text-zinc-400 hover:text-white hover:bg-zinc-900 border border-transparent"
                    )}
                  >
                    <Icon
                      className={cn("w-3.5 h-3.5", isActive ? "text-[#38BDF8]" : "text-zinc-500")}
                      aria-hidden="true"
                    />
                    <span>0{idx + 1}.</span>
                    <span className="hidden sm:inline">{feat.title.split(" ")[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scrubbed Step Progress Bar */}
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-zinc-900 overflow-hidden">
            <div
              className="h-full bg-[#38BDF8] transition-all duration-200"
              style={{
                width: `${((activeFeatureIndex + 1) / featuresData.length) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Dynamic Downward Cascade Feature Cards: Every text is 100% visible and readable in full */}
        <div className="space-y-16 lg:space-y-24">
          {featuresData.map((feat, idx) => {
            const Icon = ICONS[idx];
            return (
              <div
                key={feat.id}
                id={`feature-${feat.id}`}
                ref={(el) => {
                  featureCardRefs.current[idx] = el;
                }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start pt-6 first:pt-0 border-b border-zinc-800/80 pb-16 last:border-b-0 last:pb-0"
              >
                {/* Left: Complete Editorial Specification with high contrast and zero truncation */}
                <div className="lg:col-span-5 space-y-5 border-l-2 border-[#38BDF8] pl-5 sm:pl-6 pt-1">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#38BDF8]">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                    <span className="font-bold">
                      {locale === "id" ? "MODUL" : "MODULE"} 0{idx + 1}
                    </span>
                    <span className="text-zinc-600">/</span>
                    <span className="text-zinc-400">{feat.tagline}</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
                    {feat.title}
                  </h3>

                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {feat.description}
                  </p>

                  <div className="p-4 rounded-lg bg-zinc-900/60 border border-zinc-800 text-xs font-mono space-y-1.5">
                    <span className="text-[#10B981] font-bold block flex items-center gap-1.5">
                      <span>✓</span>
                      <span>
                        {locale === "id"
                          ? "Cara Kerja di Aplikasi:"
                          : "How It Works in the App:"}
                      </span>
                    </span>
                    <p className="text-zinc-300 leading-relaxed font-sans text-xs">
                      {proofs[idx]}
                    </p>
                  </div>

                  <div className="pt-2 text-xs font-mono text-zinc-400 flex items-center gap-1.5">
                    <ArrowDown className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                    <span>
                      {idx < featuresData.length - 1
                        ? locale === "id"
                          ? `Scroll ke bawah untuk Modul 0${idx + 2}`
                          : `Scroll down for Module 0${idx + 2}`
                        : locale === "id"
                        ? "Seluruh 4 instrumen selesai • Lanjut ke Layar Aplikasi"
                        : "All 4 instruments reviewed • Proceed to App Screens"}
                    </span>
                  </div>
                </div>

                {/* Right: The Interactive Hardware Simulator Demo */}
                <div className="lg:col-span-7">
                  {idx === 0 && <EnvelopeDemo />}
                  {idx === 1 && <PacingDemo />}
                  {idx === 2 && <TransferDemo />}
                  {idx === 3 && <AnalyticsDemo />}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
