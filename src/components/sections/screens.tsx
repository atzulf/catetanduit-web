"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { APP_SCREENS_BY_LOCALE, type Hotspot } from "@/content/screens";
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
  ArrowDown,
} from "lucide-react";

const SCREEN_ICONS = [Home, Calendar, Wallet, PlusCircle, FilePlus2];

export function ScreensSection() {
  const [activeScreenIndex, setActiveScreenIndex] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(
    APP_SCREENS_BY_LOCALE.id[0].hotspots[0]
  );
  const [showHotspots, setShowHotspots] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const phoneFrameRef = useRef<HTMLDivElement>(null);
  const screenStoryRefs = useRef<(HTMLDivElement | null)[]>([]);
  const touchStartXRef = useRef<number | null>(null);
  const isJumpingRef = useRef(false);

  const { locale } = useLanguage();
  const reducedMotion = useReducedMotion();
  const copy = COPY_BY_LOCALE[locale].screens;
  const screens = APP_SCREENS_BY_LOCALE[locale];

  const currentScreen = screens[activeScreenIndex] || screens[0];

  // Animate screen transition when user switches screens with interruptible overwrite
  useGSAP(
    () => {
      if (reducedMotion) return;
      if (phoneFrameRef.current) {
        gsap.fromTo(
          phoneFrameRef.current,
          { scale: 0.98, opacity: 0.5 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.35,
            ease: "power2.out",
            overwrite: "auto",
            clearProps: "transform,opacity",
          }
        );
      }
    },
    { dependencies: [activeScreenIndex, reducedMotion] }
  );

  // Scroll-driven screen synchronization on desktop: as user scrolls through the 5 screens, the sticky phone updates
  useGSAP(
    () => {
      if (reducedMotion) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        screenStoryRefs.current.forEach((storyEl, idx) => {
          if (!storyEl) return;

          ScrollTrigger.create({
            trigger: storyEl,
            start: "top 50%",
            end: "bottom 50%",
            onEnter: () => {
              if (isJumpingRef.current) return;
              setActiveScreenIndex(idx);
              setActiveHotspot(screens[idx].hotspots[0] || null);
            },
            onEnterBack: () => {
              if (isJumpingRef.current) return;
              setActiveScreenIndex(idx);
              setActiveHotspot(screens[idx].hotspots[0] || null);
            },
          });
        });
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion, screens] }
  );

  const switchScreen = (index: number) => {
    setActiveScreenIndex(index);
    setActiveHotspot(screens[index].hotspots[0] || null);
  };

  const jumpToScreen = (index: number) => {
    switchScreen(index);
    const target = screenStoryRefs.current[index];
    if (target && window.innerWidth >= 1024) {
      isJumpingRef.current = true;
      const topOffset = target.getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({
        top: topOffset,
        behavior: "smooth",
      });
      setTimeout(() => {
        isJumpingRef.current = false;
      }, 600);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = Math.min(screens.length - 1, activeScreenIndex + 1);
      jumpToScreen(next);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = Math.max(0, activeScreenIndex - 1);
      jumpToScreen(prev);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    const threshold = 40;

    if (deltaX < -threshold && activeScreenIndex < screens.length - 1) {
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
      className="relative py-16 sm:py-24 border-b border-zinc-800 bg-zinc-950"
    >
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6">
        {/* Asymmetric Ledger Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-8 mb-8 border-b border-zinc-800 items-end">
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

          {/* Right Controls: Pin Toggle + Stepper */}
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
                onClick={() => jumpToScreen(Math.max(0, activeScreenIndex - 1))}
                className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-md text-zinc-300 hover:text-white hover:bg-zinc-800 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                aria-label={locale === "id" ? "Layar Sebelumnya" : "Previous Screen"}
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="text-xs font-mono text-zinc-200 px-2.5 tabular-nums">
                0{activeScreenIndex + 1} / 0{screens.length}
              </span>
              <button
                type="button"
                disabled={activeScreenIndex === screens.length - 1}
                onClick={() =>
                  jumpToScreen(Math.min(screens.length - 1, activeScreenIndex + 1))
                }
                className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-md text-zinc-300 hover:text-white hover:bg-zinc-800 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                aria-label={locale === "id" ? "Layar Selanjutnya" : "Next Screen"}
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Sticky Tab Bar on Desktop & Full Tabs on Mobile */}
        <div className="sticky top-16 z-20 -mx-4 px-4 sm:-mx-6 sm:px-6 py-2.5 bg-zinc-950/95 backdrop-blur-md border-y border-zinc-800/90 mb-8 transition-colors">
          <div
            role="tablist"
            aria-label={
              locale === "id" ? "Layar Aplikasi Mobile" : "Mobile Application Screens"
            }
            onKeyDown={handleKeyDown}
            className="max-w-6xl mx-auto flex items-center justify-between sm:justify-start gap-1.5 overflow-x-auto"
          >
            {screens.map((screen, idx) => {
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
                  onClick={() => jumpToScreen(idx)}
                  className={cn(
                    "min-h-10 flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]",
                    isSelected
                      ? "bg-zinc-900 text-white border border-[#38BDF8] font-semibold"
                      : "bg-zinc-900/50 text-zinc-400 hover:text-zinc-200 border border-zinc-800"
                  )}
                >
                  <Icon
                    className={cn(
                      "w-3.5 h-3.5 shrink-0",
                      isSelected ? "text-[#38BDF8]" : "text-zinc-500"
                    )}
                    aria-hidden="true"
                  />
                  <span>
                    0{idx + 1}. {screen.tabLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Hardware Inspection Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Sticky Structural Hardware Frame on Desktop (Dead-Center in Visible Viewport) */}
          <div className="lg:col-span-5 screens-phone-column">
            <div
              ref={phoneFrameRef}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="phone-chassis relative z-10 w-[200px] sm:w-[215px] lg:w-[225px] max-h-[calc(100dvh-10rem)] rounded-[28px] bg-zinc-900 p-2 border-2 border-zinc-700 select-none shadow-2xl mx-auto shrink-0"
            >
              {/* Inner Screen Viewport matching exact 1080x2412 screenshot ratio */}
              <div
                style={{ aspectRatio: "1080 / 2412" }}
                className="relative w-full rounded-[20px] bg-zinc-950 overflow-hidden border border-zinc-800"
              >
                <Image
                  src={currentScreen.imageSrc}
                  alt={`${currentScreen.title} - ${currentScreen.subtitle}`}
                  fill
                  sizes="(max-width: 640px) 200px, 225px"
                  priority={activeScreenIndex === 0}
                  className="object-contain object-center select-none pointer-events-none transition-opacity duration-200"
                />

                {/* Hotspot Beacons */}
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
                        className="absolute -translate-x-1/2 -translate-y-1/2 z-30 min-w-10 min-h-10 flex items-center justify-center cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-lg"
                      >
                        <span
                          className={cn(
                            "w-6 h-6 rounded-md font-mono text-[11px] font-bold flex items-center justify-center transition-colors duration-150 shadow-sm",
                            isSelected
                              ? "bg-[#38BDF8] text-zinc-950 ring-2 ring-white font-extrabold"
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

          {/* Right Column: All 5 Screen Stories Sequentially Scrollable on Desktop */}
          <div className="lg:col-span-7 space-y-12">
            {screens.map((screen, idx) => {
              const isActive = activeScreenIndex === idx;
              return (
                <div
                  key={screen.id}
                  id={`screen-story-${screen.id}`}
                  ref={(el) => {
                    screenStoryRefs.current[idx] = el;
                  }}
                  className={cn(
                    "p-6 sm:p-7 rounded-xl bg-zinc-900 border transition-all duration-300",
                    isActive
                      ? "border-[#38BDF8] ring-1 ring-[#38BDF8]/30 shadow-xl"
                      : "border-zinc-800 opacity-60 hover:opacity-90"
                  )}
                >
                  {/* Screen Overview Header with Contextual Live Status */}
                  <div className="mb-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <span className="text-xs font-mono text-[#38BDF8] font-bold">
                        [{screen.badge}]
                      </span>
                      <span className="text-xs font-mono text-zinc-400 tabular-nums">
                        {locale === "id"
                          ? `LAYAR 0${idx + 1} DARI 0${screens.length}`
                          : `SCREEN 0${idx + 1} OF 0${screens.length}`}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                      {screen.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-mono text-zinc-400 mb-3">
                      {screen.subtitle}
                    </p>
                    <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                      {screen.description}
                    </p>
                  </div>

                  {/* Hotspots Ledger Table */}
                  <div className="rounded-lg border border-zinc-800 bg-zinc-950 overflow-hidden mt-5">
                    <div className="px-4 py-2.5 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between text-xs font-mono text-zinc-400">
                      <span>
                        {locale === "id"
                          ? "FITUR & BAGIAN UTAMA"
                          : "HIGHLIGHTS & ROLES"}
                      </span>
                      <span>
                        {locale === "id"
                          ? "Klik untuk sorot titik"
                          : "Click to highlight"}
                      </span>
                    </div>

                    <div className="divide-y divide-zinc-800">
                      {screen.hotspots.map((spot, spotIdx) => {
                        const isHotspotActive =
                          isActive && activeHotspot?.id === spot.id;
                        return (
                          <button
                            key={spot.id}
                            type="button"
                            onClick={() => {
                              switchScreen(idx);
                              setActiveHotspot(spot);
                              setShowHotspots(true);
                            }}
                            className={cn(
                              "w-full text-left p-4 sm:p-5 transition-all duration-200 cursor-pointer block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#38BDF8] border-l-4",
                              isHotspotActive
                                ? "bg-[#38BDF8]/10 border-l-[#38BDF8] shadow-inner"
                                : "border-l-transparent hover:bg-zinc-900/50 hover:border-l-zinc-700"
                            )}
                          >
                            <div className="flex items-center justify-between gap-3 mb-2">
                              <div className="flex items-center gap-2.5">
                                <span
                                  className={cn(
                                    "w-6 h-6 rounded-md font-mono text-xs font-extrabold inline-flex items-center justify-center shrink-0 transition-transform duration-150",
                                    isHotspotActive
                                      ? "bg-[#38BDF8] text-zinc-950 ring-2 ring-[#38BDF8]/40 scale-110 shadow-sm"
                                      : "bg-zinc-800 text-zinc-300 border border-zinc-700"
                                  )}
                                >
                                  {spotIdx + 1}
                                </span>
                                <h4
                                  className={cn(
                                    "text-sm sm:text-base font-bold transition-colors",
                                    isHotspotActive ? "text-white" : "text-zinc-200"
                                  )}
                                >
                                  {spot.title}
                                </h4>
                              </div>

                              <div className="flex items-center gap-2 shrink-0">
                                <Badge
                                  variant={isHotspotActive ? "brand" : "neutral"}
                                  size="sm"
                                >
                                  {spot.tag}
                                </Badge>
                                {isHotspotActive && (
                                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#38BDF8] font-semibold">
                                    <CheckCircle2
                                      className="w-3.5 h-3.5"
                                      aria-hidden="true"
                                    />
                                    <span className="hidden sm:inline">
                                      {locale === "id" ? "Terpilih" : "Active"}
                                    </span>
                                  </span>
                                )}
                              </div>
                            </div>

                            <div
                              className={cn(
                                "rounded-lg p-3 text-xs sm:text-sm leading-relaxed transition-colors ml-0 sm:ml-8 border",
                                isHotspotActive
                                  ? "bg-zinc-950/90 border-[#38BDF8]/30 text-white font-medium shadow-sm"
                                  : "bg-zinc-950/40 border-transparent text-zinc-400"
                              )}
                            >
                              {spot.explanation}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {idx < screens.length - 1 && (
                    <div className="pt-4 text-xs font-mono text-zinc-400 flex items-center gap-1.5">
                      <ArrowDown className="w-3 h-3 text-[#38BDF8]" aria-hidden="true" />
                      <span>
                        {locale === "id"
                          ? `Scroll ke bawah untuk Layar 0${idx + 2}: ${screens[idx + 1].tabLabel}`
                          : `Scroll down for Screen 0${idx + 2}: ${screens[idx + 1].tabLabel}`}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
