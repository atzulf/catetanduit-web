"use client";

import React, { Suspense, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { Pause, Play } from "lucide-react";
import { PhoneModel } from "./phone-model";
import { Particles } from "./particles";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useLanguage } from "@/components/providers/language-provider";

const PREVIEW_SCREENS = [
  { id: 0, labelId: "01 Beranda", labelEn: "01 Home", src: "/a.jpg" },
  { id: 1, labelId: "02 Kalender", labelEn: "02 Calendar", src: "/b.jpg" },
  { id: 2, labelId: "03 Amplop", labelEn: "03 Envelope", src: "/c.jpg" },
  { id: 3, labelId: "04 Plafon", labelEn: "04 Limit", src: "/d.jpg" },
  { id: 4, labelId: "05 Catat", labelEn: "05 Record", src: "/e.jpg" },
];

function WebGLFallback({ activeScreen = 0 }: { activeScreen?: number }) {
  const item = PREVIEW_SCREENS[activeScreen] || PREVIEW_SCREENS[0];
  return (
    <div className="relative w-full h-full flex items-center justify-center p-6">
      <div className="relative w-[220px] aspect-[1080/2412] rounded-[28px] bg-zinc-950 border-2 border-zinc-700 overflow-hidden">
        <Image
          src={item.src}
          alt="Catetan Duit Mobile Preview"
          fill
          sizes="220px"
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}

function subscribeNoop() {
  return () => {};
}

function getWebGLSupport(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl") || canvas.getContext("experimental-webgl")
    );
  } catch {
    return false;
  }
}

export default function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [selectedScreen, setSelectedScreen] = useState(0);
  const hasWebGL = useSyncExternalStore(subscribeNoop, getWebGLSupport, () => true);
  const systemReducedMotion = useReducedMotion();
  const { locale } = useLanguage();

  const activeScreen = selectedScreen;
  const isMotionPaused = systemReducedMotion || userPaused;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    const el = containerRef.current;
    if (el) {
      observer.observe(el);
    }

    return () => {
      if (el) observer.unobserve(el);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[460px] sm:h-[520px] lg:h-[560px] select-none rounded-lg border border-zinc-800 bg-zinc-900/60 overflow-hidden flex flex-col justify-between"
      aria-label={
        locale === "id"
          ? "Pratinjau Perangkat Keras 3D Interaktif Catetan Duit"
          : "Interactive 3D Hardware Preview of Catetan Duit"
      }
    >
      {/* Top Bar: Clear User-Facing Title + Pause Control (R-39 >=44px tap target) */}
      <div className="relative z-10 flex items-center justify-between gap-2 p-3 border-b border-zinc-800/80 bg-zinc-950/90">
        <div className="text-xs font-mono text-zinc-300 flex items-center gap-2">
          <span className="w-2 h-2 rounded-xs bg-[#10B981]" aria-hidden="true" />
          <span>
            {locale === "id"
              ? "INSPEKSI PERANGKAT 3D"
              : "3D DEVICE INSPECTION"}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setUserPaused((prev) => !prev)}
          aria-pressed={isMotionPaused}
          aria-label={
            isMotionPaused
              ? locale === "id"
                ? "Lanjutkan animasi 3D"
                : "Resume 3D motion"
              : locale === "id"
              ? "Jeda animasi 3D"
              : "Pause 3D motion"
          }
          className="inline-flex items-center gap-1.5 min-h-11 px-3 rounded-lg bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-200 hover:border-[#38BDF8] hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
        >
          {isMotionPaused ? (
            <>
              <Play className="w-3.5 h-3.5 text-[#10B981]" aria-hidden="true" />
              <span>{locale === "id" ? "Putar Gerak" : "Play Motion"}</span>
            </>
          ) : (
            <>
              <Pause className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
              <span>{locale === "id" ? "Jeda Gerak" : "Pause Motion"}</span>
            </>
          )}
        </button>
      </div>

      {/* 3D WebGL Stage — kept mounted with demand frameloop when offscreen (#21, #22, #23) */}
      <div className="relative flex-1 w-full min-h-0">
        {!hasWebGL ? (
          <WebGLFallback activeScreen={activeScreen} />
        ) : (
          <Suspense fallback={<WebGLFallback activeScreen={activeScreen} />}>
            <Canvas
              frameloop={isVisible && !isMotionPaused ? "always" : "demand"}
              dpr={[1, 2]}
              camera={{ position: [0, 0, 6.6], fov: 40 }}
              gl={{
                antialias: true,
                powerPreference: "high-performance",
                alpha: true,
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 1.0,
              }}
              className="w-full h-full"
            >
              <ambientLight intensity={0.4} />
              <directionalLight position={[4, 6, 5]} intensity={1.2} />
              <pointLight position={[-4, -2, 3]} intensity={0.6} color="#38BDF8" />
              <pointLight position={[4, 2, 2]} intensity={0.6} color="#10B981" />

              {/* Procedural offline studio reflections so metallic titanium bevels shine (#21) */}
              <Environment resolution={128}>
                <group rotation={[-Math.PI / 4, -0.3, 0]}>
                  <Lightformer
                    form="rect"
                    intensity={2.8}
                    position={[0, 4, -3]}
                    scale={[8, 2, 1]}
                    color="#ffffff"
                  />
                  <Lightformer
                    form="rect"
                    intensity={1.8}
                    position={[-4, 1, 2]}
                    scale={[3, 6, 1]}
                    color="#38BDF8"
                  />
                  <Lightformer
                    form="rect"
                    intensity={1.6}
                    position={[4, -1, 2]}
                    scale={[3, 6, 1]}
                    color="#10B981"
                  />
                </group>
              </Environment>

              <PhoneModel
                reducedMotion={isMotionPaused}
                activeScreen={activeScreen}
              />
              <Particles paused={isMotionPaused} activeScreen={activeScreen} />

              <ContactShadows
                position={[0, -2.45, 0]}
                opacity={0.55}
                scale={7}
                blur={2.2}
                far={4}
              />
            </Canvas>
          </Suspense>
        )}
      </div>

      {/* Interactive Screen Texture Switcher Bar (All buttons >=44px tap target, R-03) */}
      <div className="relative z-10 p-2 border-t border-zinc-800/80 bg-zinc-950/95">
        <div
          role="tablist"
          aria-label={
            locale === "id"
              ? "Pilih Layar pada Perangkat 3D"
              : "Select Screen on 3D Device"
          }
          className="grid grid-cols-5 gap-2"
        >
          {PREVIEW_SCREENS.map((scr) => {
            const isActive = activeScreen === scr.id;
            return (
              <button
                key={scr.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedScreen(scr.id)}
                className={`min-h-11 px-1.5 rounded text-[11px] font-mono transition-colors cursor-pointer truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                  isActive
                    ? "bg-[#38BDF8] text-zinc-950 font-bold"
                    : "bg-zinc-900 text-zinc-300 hover:text-white border border-zinc-800"
                }`}
              >
                {locale === "id" ? scr.labelId : scr.labelEn}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
