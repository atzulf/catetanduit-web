"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { APP_SCREENS, type Hotspot } from "@/content/screens";
import { COPY_BY_LOCALE } from "@/content/copy";
import { useLanguage } from "@/components/providers/language-provider";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import {
  Smartphone,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Home,
  Calendar,
  Wallet,
  PlusCircle,
  FilePlus2,
  CheckCircle2,
} from "lucide-react";

const SCREEN_ICONS = [Home, Calendar, Wallet, PlusCircle, FilePlus2];

export function ScreensSection() {
  const [activeScreenIndex, setActiveScreenIndex] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(
    APP_SCREENS[0].hotspots[0]
  );
  const [showHotspots, setShowHotspots] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const phoneFrameRef = useRef<HTMLDivElement>(null);
  const detailsColRef = useRef<HTMLDivElement>(null);
  const touchStartXRef = useRef<number | null>(null);
  const { locale } = useLanguage();
  const reducedMotion = useReducedMotion();
  const copy = COPY_BY_LOCALE[locale].screens;

  const currentScreen = APP_SCREENS[activeScreenIndex];

  // Animate screen transition when user switches screens with interruptible overwrite: "auto"
  useGSAP(
    () => {
      if (reducedMotion) return;
      if (phoneFrameRef.current) {
        gsap.fromTo(
          phoneFrameRef.current,
          { scale: 0.98, opacity: 0.4 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.32,
            ease: "power2.out",
            overwrite: "auto",
            clearProps: "transform,opacity",
          }
        );
      }
      if (detailsColRef.current) {
        gsap.fromTo(
          detailsColRef.current,
          { y: 10, opacity: 0.35 },
          {
            y: 0,
            opacity: 1,
            duration: 0.32,
            ease: "power2.out",
            overwrite: "auto",
            clearProps: "transform,opacity",
          }
        );
      }
    },
    { dependencies: [activeScreenIndex, reducedMotion] }
  );

  // UI/UX Pro Max Scroll Reveal & Stagger for Screen Tabs
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-screen-tab]", {
          opacity: 0,
          y: 10,
          duration: 0.32,
          stagger: 0.04,
          ease: "power1.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  const switchScreen = (index: number) => {
    setActiveScreenIndex(index);
    setActiveHotspot(APP_SCREENS[index].hotspots[0] || null);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = Math.min(APP_SCREENS.length - 1, activeScreenIndex + 1);
      switchScreen(next);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = Math.max(0, activeScreenIndex - 1);
      switchScreen(prev);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    const threshold = 40;

    if (deltaX < -threshold && activeScreenIndex < APP_SCREENS.length - 1) {
      switchScreen(activeScreenIndex + 1);
    } else if (deltaX > threshold && activeScreenIndex > 0) {
      switchScreen(activeScreenIndex - 1);
    }

    touchStartXRef.current = null;
  };

  return (
    <section
      id="screens"
      ref={sectionRef}
      aria-labelledby="screens-heading"
      className="relative py-20 sm:py-28 border-b border-zinc-800 bg-zinc-950"
    >
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6">
        {/* Asymmetric Ledger Header matching Buku Kas Presisi identity (#20) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-10 mb-10 border-b border-zinc-800 items-end">
          <div className="lg:col-span-7">
            <div className="text-xs font-mono text-[#38BDF8] mb-3">
              {copy.indexCode}
            </div>
            <h2
              id="screens-heading"
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight mb-3"
            >
              {copy.title}
            </h2>
            <p className="text-base text-zinc-300 leading-relaxed max-w-[62ch]">
              {copy.subtitle}
            </p>
          </div>

          {/* Right Controls: Pin Toggle + Stepper (All buttons >=44px tap targets, #8) */}
          <div className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowHotspots((prev) => !prev)}
              className="min-h-11 px-3.5 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-xs font-mono text-zinc-200 hover:text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              {showHotspots ? (
                <>
                  <EyeOff className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                  <span>
                    {locale === "id" ? "Sembunyikan Titik" : "Hide Pins"}
                  </span>
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5 text-[#10B981]" aria-hidden="true" />
                  <span>
                    {locale === "id" ? "Tampilkan Titik" : "Show Pins"}
                  </span>
                </>
              )}
            </button>

            <div className="flex items-center gap-1 bg-zinc-900 border border-zinc-800 rounded-lg p-0.5">
              <button
                type="button"
                disabled={activeScreenIndex === 0}
                onClick={() => switchScreen(Math.max(0, activeScreenIndex - 1))}
                className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-md text-zinc-300 hover:text-white hover:bg-zinc-800 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                aria-label={locale === "id" ? "Layar Sebelumnya" : "Previous Screen"}
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="text-xs font-mono text-zinc-200 px-2.5 tabular-nums">
                0{activeScreenIndex + 1} / 0{APP_SCREENS.length}
              </span>
              <button
                type="button"
                disabled={activeScreenIndex === APP_SCREENS.length - 1}
                onClick={() =>
                  switchScreen(Math.min(APP_SCREENS.length - 1, activeScreenIndex + 1))
                }
                className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-md text-zinc-300 hover:text-white hover:bg-zinc-800 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                aria-label={locale === "id" ? "Layar Selanjutnya" : "Next Screen"}
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Ledger Tab Bar with Keyboard Arrow Support & Visible Focus Ring (#7, #8) */}
        <div
          role="tablist"
          aria-label={
            locale === "id" ? "Layar Aplikasi Mobile" : "Mobile Application Screens"
          }
          onKeyDown={handleKeyDown}
          className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-10"
        >
          {APP_SCREENS.map((screen, idx) => {
            const Icon = SCREEN_ICONS[idx] || Smartphone;
            const isSelected = activeScreenIndex === idx;
            return (
              <button
                key={screen.id}
                data-screen-tab
                type="button"
                role="tab"
                id={`screen-tab-${screen.id}`}
                aria-selected={isSelected}
                aria-controls={`screen-panel-${screen.id}`}
                onClick={() => switchScreen(idx)}
                className={cn(
                  "min-h-11 flex items-center gap-2 px-3.5 py-2.5 rounded-lg text-xs font-mono transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]",
                  isSelected
                    ? "bg-zinc-900 text-white border border-[#38BDF8] font-semibold"
                    : "bg-zinc-900/50 text-zinc-400 hover:text-zinc-200 border border-zinc-800"
                )}
              >
                <Icon
                  className={cn(
                    "w-4 h-4 shrink-0",
                    isSelected ? "text-[#38BDF8]" : "text-zinc-500"
                  )}
                  aria-hidden="true"
                />
                <span className="truncate">
                  0{idx + 1}. {screen.tabLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main Hardware Inspection Grid (No decorative blur-3xl glow or glassmorphism, #10 & #11) */}
        <div
          role="tabpanel"
          id={`screen-panel-${currentScreen.id}`}
          aria-labelledby={`screen-tab-${currentScreen.id}`}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          {/* Left Column: Crisp Structural Hardware Frame (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div
              ref={phoneFrameRef}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative z-10 w-[272px] sm:w-[296px] rounded-[36px] bg-zinc-900 p-2.5 border-2 border-zinc-700 touch-pan-y select-none"
            >
              {/* Inner Screen Viewport matching exact 1080x2412 screenshot ratio */}
              <div className="relative w-full aspect-[1080/2412] rounded-[28px] bg-zinc-950 overflow-hidden border border-zinc-800">
                <Image
                  src={currentScreen.imageSrc}
                  alt={`${currentScreen.title} - ${currentScreen.subtitle}`}
                  fill
                  sizes="(max-width: 640px) 272px, 296px"
                  priority={activeScreenIndex === 0}
                  className="object-cover select-none pointer-events-none"
                />

                {/* Hotspot Beacons: >=44px (w-11 h-11) tap target & no infinite animate-ping (#6, #8) */}
                {showHotspots &&
                  currentScreen.hotspots.map((spot, idx) => {
                    const isSelected = activeHotspot?.id === spot.id;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => setActiveHotspot(spot)}
                        style={{ top: spot.top, left: spot.left }}
                        aria-label={`Titik anotasi ${idx + 1}: ${spot.title}`}
                        className="absolute -translate-x-1/2 -translate-y-1/2 z-30 min-w-11 min-h-11 flex items-center justify-center cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-lg"
                      >
                        <span
                          className={cn(
                            "relative w-7 h-7 rounded-md font-mono text-xs font-bold flex items-center justify-center transition-transform duration-150",
                            isSelected
                              ? "bg-[#38BDF8] text-zinc-950 ring-2 ring-white scale-110"
                              : "bg-zinc-950/95 text-white border border-[#38BDF8] group-hover:bg-[#38BDF8] group-hover:text-zinc-950"
                          )}
                        >
                          {idx + 1}
                        </span>
                      </button>
                    );
                  })}
              </div>
            </div>
          </div>

          {/* Right Column: Screen Narrative + Ledger Annotation Table (7 cols, #19, #20) */}
          <div ref={detailsColRef} className="lg:col-span-7 space-y-6">
            {/* Screen Overview Header with Contextual Live Status */}
            <div
              role="status"
              aria-atomic="true"
              className="p-6 rounded-lg bg-zinc-900 border border-zinc-800"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-xs font-mono text-[#38BDF8] font-bold">
                  [{currentScreen.badge}]
                </span>
                <span className="text-xs font-mono text-zinc-400 tabular-nums">
                  {locale === "id"
                    ? `LAYAR 0${activeScreenIndex + 1} DARI 0${APP_SCREENS.length}`
                    : `SCREEN 0${activeScreenIndex + 1} OF 0${APP_SCREENS.length}`}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                {currentScreen.title}
              </h3>
              <p className="text-xs sm:text-sm font-mono text-zinc-400 mb-4">
                {currentScreen.subtitle}
              </p>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {currentScreen.description}
              </p>
            </div>

            {/* Interactive UX & Engineering Decision Ledger Rows */}
            <div className="rounded-lg border border-zinc-800 bg-zinc-900 overflow-hidden">
              <div className="px-4 py-3 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between text-xs font-mono text-zinc-400">
                <span>
                  {locale === "id"
                    ? "BAGIAN UTAMA LAYAR & FUNGSI FITUR"
                    : "SCREEN HIGHLIGHTS & FEATURE ROLES"}
                </span>
                <span>
                  {locale === "id"
                    ? "Pilih baris untuk menyorot titik"
                    : "Select row to highlight pin"}
                </span>
              </div>

              <div className="divide-y divide-zinc-800">
                {currentScreen.hotspots.map((spot, idx) => {
                  const isSelected = activeHotspot?.id === spot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => {
                        setActiveHotspot(spot);
                        setShowHotspots(true);
                      }}
                      className={cn(
                        "w-full text-left p-5 transition-colors cursor-pointer block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#38BDF8]",
                        isSelected
                          ? "bg-zinc-950/90"
                          : "bg-zinc-900 hover:bg-zinc-950/40"
                      )}
                    >
                      <div className="flex items-center justify-between gap-3 mb-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={cn(
                              "w-6 h-6 rounded-md font-mono text-xs font-bold inline-flex items-center justify-center shrink-0 transition-colors",
                              isSelected
                                ? "bg-[#38BDF8] text-zinc-950"
                                : "bg-zinc-800 text-zinc-300"
                            )}
                          >
                            {idx + 1}
                          </span>
                          <h4
                            className={cn(
                              "text-sm sm:text-base font-bold transition-colors",
                              isSelected ? "text-white" : "text-zinc-200"
                            )}
                          >
                            {spot.title}
                          </h4>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <Badge
                            variant={isSelected ? "brand" : "neutral"}
                            size="sm"
                          >
                            {spot.tag}
                          </Badge>
                          {isSelected && (
                            <CheckCircle2
                              className="w-4 h-4 text-[#38BDF8] hidden sm:inline"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed pl-8">
                        {spot.explanation}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
