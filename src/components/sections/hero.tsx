"use client";

import React, { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { Button } from "@/components/ui/button";
import { COPY_BY_LOCALE } from "@/content/copy";
import { useLanguage } from "@/components/providers/language-provider";
import { formatRupiah } from "@/lib/utils";

const HeroCanvas = dynamic(() => import("@/components/three/hero-canvas"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[460px] sm:h-[520px] lg:h-[560px] flex items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/50">
      <div className="w-56 h-[380px] rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-xs font-mono text-zinc-400">
        MEMUAT PRATINJAU 3D...
      </div>
    </div>
  ),
});

const CONFIGURED_GITHUB_URL = process.env.NEXT_PUBLIC_GITHUB_URL;
const HAS_CUSTOM_GITHUB =
  Boolean(CONFIGURED_GITHUB_URL) &&
  CONFIGURED_GITHUB_URL !== "https://github.com";

export function HeroSection() {
  const rootRef = useRef<HTMLElement>(null);
  const freeCashNumRef = useRef<HTMLSpanElement>(null);
  const allocationBarRef = useRef<HTMLDivElement>(null);
  const [activeTechIndex, setActiveTechIndex] = useState<number>(0);
  const { locale } = useLanguage();
  const copy = COPY_BY_LOCALE[locale].hero;

  // Purposeful GSAP choreography:
  // 1) Draws structural ledger hairlines from left to right
  // 2) Reveals editorial headline lines via vertical mask
  // 3) Animates the real Cash Allocation Flow (Dompet Utama Rp 4.490.000 -> Kas Bebas Rp 4.240.000)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.fromTo(
          "[data-hero-rule]",
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.7, stagger: 0.12 }
        )
          .from(
            "[data-hero-line]",
            {
              yPercent: 105,
              duration: 0.65,
              stagger: 0.08,
              clearProps: "transform",
            },
            "-=0.45"
          )
          .from(
            "[data-hero-fade]",
            {
              y: 12,
              opacity: 0,
              duration: 0.45,
              stagger: 0.06,
              clearProps: "transform,opacity",
            },
            "-=0.3"
          );

        if (allocationBarRef.current && freeCashNumRef.current) {
          const counter = { amount: 0 };
          tl.fromTo(
            allocationBarRef.current,
            { width: "0%" },
            {
              width: "94.4%",
              duration: 1.2,
              ease: "expo.out",
            },
            "-=0.25"
          ).to(
            counter,
            {
              amount: 4240000,
              duration: 1.2,
              ease: "expo.out",
              onUpdate: () => {
                if (freeCashNumRef.current) {
                  freeCashNumRef.current.textContent = formatRupiah(
                    Math.round(counter.amount)
                  );
                }
              },
            },
            "<"
          );
        }
      });
    },
    { scope: rootRef }
  );

  return (
    <section
      ref={rootRef}
      aria-labelledby="hero-heading"
      className="relative pt-24 pb-16 md:pt-28 md:pb-24 border-b border-zinc-800"
    >
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6">
        {/* Top Ledger Index Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-8 text-xs font-mono text-zinc-400 relative">
          <div className="flex items-center gap-2">
            <span className="text-[#38BDF8] font-bold">INDEX 00</span>
            <span>/</span>
            <span className="text-zinc-200">{copy.indexCode}</span>
          </div>
          <div className="tabular-nums text-zinc-400">
            DOMPET UTAMA + DOMPET KECIL TERHUBUNG
          </div>
          <div
            data-hero-rule
            className="absolute bottom-0 left-0 right-0 h-px bg-zinc-800"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Left Column: Editorial Statement + Real Cash Allocation Widget + CTAs + Feature Pillars (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <h1
              id="hero-heading"
              className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-white leading-[1.06] mb-6"
            >
              <span className="block overflow-hidden pb-1">
                <span data-hero-line className="block">
                  {copy.titleLine1}
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span data-hero-line className="block text-zinc-300">
                  {copy.titleLine2}
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span data-hero-line className="block text-[#38BDF8]">
                  {copy.titleLine3}
                </span>
              </span>
            </h1>

            <p
              data-hero-fade
              className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-[60ch] mb-6"
            >
              {copy.description}
            </p>

            {/* Real App Widget: Arus Alokasi Saldo Kas (Matching public/a.jpg) */}
            <div
              data-hero-fade
              className="w-full mb-8 p-4 rounded-lg bg-zinc-900/70 border border-zinc-800 text-xs font-mono"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <span className="text-zinc-300 font-semibold">
                  {locale === "id"
                    ? "Arus Alokasi Saldo Kas (Dompet Utama Rp 4.490.000):"
                    : "Cash Allocation Flow (Main Wallet Rp 4,490,000):"}
                </span>
                <div className="flex items-center gap-2 tabular-nums">
                  <span className="text-zinc-400">
                    {locale === "id" ? "Teralokasi:" : "Allocated:"} Rp 250.000
                  </span>
                  <span className="text-zinc-600">|</span>
                  <span className="text-zinc-300">
                    {locale === "id" ? "Kas Bebas:" : "Free Cash:"}
                  </span>
                  <span
                    ref={freeCashNumRef}
                    className="text-[#10B981] font-bold text-sm"
                  >
                    Rp 4.240.000
                  </span>
                </div>
              </div>

              <div className="w-full h-2 bg-zinc-950 rounded-xs overflow-hidden border border-zinc-800 mb-2 flex">
                <div
                  className="h-full bg-[#38BDF8]"
                  style={{ width: "5.6%" }}
                  title="Teralokasi: Rp 250.000"
                />
                <div
                  ref={allocationBarRef}
                  className="h-full bg-[#10B981]"
                  style={{ width: "94.4%" }}
                  title="Kas Bebas: Rp 4.240.000"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-400">
                <span>{copy.proofLine}</span>
                <a
                  href="#screens"
                  className="text-[#38BDF8] underline underline-offset-4 hover:text-white shrink-0"
                >
                  {locale === "id" ? "[Lihat di Layar App]" : "[See App Screen]"}
                </a>
              </div>
            </div>

            {/* Native Single-Element Link CTAs via Button asChild */}
            <div data-hero-fade className="flex flex-wrap items-center gap-3 mb-10">
              <Button asChild variant="primary" size="lg">
                <a href="#features">
                  <span>{copy.ctaPrimary}</span>
                </a>
              </Button>

              <Button asChild variant="secondary" size="lg">
                <a href="#screens">
                  <span>{copy.ctaSecondary}</span>
                </a>
              </Button>

              {HAS_CUSTOM_GITHUB && (
                <Button asChild variant="outline" size="lg">
                  <a
                    href={CONFIGURED_GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>GitHub</span>
                  </a>
                </Button>
              )}
            </div>

            {/* Interactive 6 Real App Capabilities Strip */}
            <div data-hero-fade className="w-full pt-5 relative">
              <div
                data-hero-rule
                className="absolute top-0 left-0 right-0 h-px bg-zinc-800"
              />
              <div className="flex items-center justify-between mb-2.5">
                <p className="text-xs font-mono text-zinc-400">
                  {copy.techStackLabel}
                </p>
                <span className="text-xs font-mono text-zinc-400 tabular-nums">
                  0{activeTechIndex + 1} / 0{copy.techStack.length}
                </span>
              </div>

              <div
                role="tablist"
                aria-label={copy.techStackLabel}
                className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 mb-2.5"
              >
                {copy.techStack.map((tech, index) => {
                  const isSelected = activeTechIndex === index;
                  return (
                    <button
                      key={tech.name}
                      role="tab"
                      type="button"
                      aria-selected={isSelected}
                      onClick={() => setActiveTechIndex(index)}
                      onFocus={() => setActiveTechIndex(index)}
                      className={`min-h-11 px-3 py-2 rounded-lg border text-left text-xs font-mono transition-colors cursor-pointer flex items-center justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                        isSelected
                          ? "bg-zinc-900 border-[#38BDF8] text-white font-semibold"
                          : "bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                      }`}
                    >
                      <span className="truncate">{tech.name}</span>
                      <span
                        className={`w-1.5 h-1.5 rounded-xs shrink-0 ml-1.5 ${
                          isSelected ? "bg-[#38BDF8]" : "bg-zinc-700"
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>

              {/* Active Capability Specification Readout */}
              <div
                role="tabpanel"
                className="px-3.5 py-2.5 rounded-lg bg-zinc-900/60 border border-zinc-800 text-xs font-mono text-zinc-200"
              >
                <span className="text-[#38BDF8] font-bold mr-2">
                  [{copy.techStack[activeTechIndex].name}]
                </span>
                <span>{copy.techStack[activeTechIndex].role}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive 3D Hardware Viewport (5 cols) */}
          <div className="lg:col-span-5 w-full">
            <HeroCanvas />
          </div>
        </div>
      </div>
    </section>
  );
}
