"use client";

import React, { Suspense, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, PresentationControls } from "@react-three/drei";
import * as THREE from "three";
import { Pause, Play, Rotate3d } from "lucide-react";
import { PhoneModel } from "./phone-model";
import { Particles } from "./particles";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useLanguage } from "@/components/providers/language-provider";

// Silence upstream THREE.Clock deprecation warning emitted by @react-three/fiber
// until R3F updates its internal store to use THREE.Timer.
if (typeof window !== "undefined") {
  const threeWithConsole = THREE as unknown as {
    setConsoleFunction?: (
      fn: (type: string, message: unknown, ...params: unknown[]) => void
    ) => void;
  };
  if (typeof threeWithConsole.setConsoleFunction === "function") {
    threeWithConsole.setConsoleFunction((type, message, ...params) => {
      if (
        type === "warn" &&
        typeof message === "string" &&
        message.includes("Clock: This module has been deprecated")
      ) {
        return;
      }
      if (type === "warn") console.warn(message, ...params);
      else if (type === "error") console.error(message, ...params);
      else console.log(message, ...params);
    });
  }
}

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
      className="relative w-full flex flex-col items-center select-none"
      aria-label={
        locale === "id"
          ? "Pratinjau Perangkat Keras 3D Interaktif Catetan Duit"
          : "Interactive 3D Hardware Preview of Catetan Duit"
      }
    >
      {/* 3D WebGL Stage — Clean & Open, Nothing Obstructing the Phone */}
      <div className="relative w-full h-[450px] sm:h-[480px] lg:h-[500px] cursor-grab active:cursor-grabbing">
        {!hasWebGL ? (
          <WebGLFallback activeScreen={activeScreen} />
        ) : (
          <Suspense fallback={<WebGLFallback activeScreen={activeScreen} />}>
            <Canvas
              frameloop={isVisible && !isMotionPaused ? "always" : "demand"}
              dpr={[1, 2]}
              camera={{ position: [0, 0, 8.5], fov: 33 }}
              gl={{
                antialias: true,
                powerPreference: "high-performance",
                alpha: true,
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 1.0,
              }}
              className="w-full h-full"
            >
              <ambientLight intensity={0.45} />
              <directionalLight position={[4, 6, 5]} intensity={1.2} />
              <pointLight position={[-4, -2, 3]} intensity={0.6} color="#38BDF8" />
              <pointLight position={[4, 2, 2]} intensity={0.6} color="#10B981" />

              {/* Procedural offline studio reflections */}
              <Environment resolution={128}>
                <group rotation={[-Math.PI / 4, -0.3, 0]}>
                  <Lightformer
                    form="rect"
                    intensity={2.6}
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

              <PresentationControls
                global={false}
                cursor={true}
                snap={0.25}
                speed={1.6}
                zoom={1}
                rotation={[0, 0, 0]}
                polar={[-Math.PI / 4.5, Math.PI / 4.5]}
                azimuth={[-Math.PI / 3, Math.PI / 3]}
                damping={0.18}
              >
                <PhoneModel
                  reducedMotion={isMotionPaused}
                  activeScreen={activeScreen}
                />
                <Particles paused={isMotionPaused} activeScreen={activeScreen} />
              </PresentationControls>

              <ContactShadows
                position={[0, -2.55, 0]}
                opacity={0.4}
                scale={7.5}
                blur={2.2}
                far={4}
              />
            </Canvas>
          </Suspense>
        )}
      </div>

      {/* Screen Switcher Bar (Placed Cleanly Below the 3D Stage) */}
      <div className="w-full mt-2 space-y-2">
        <div
          role="tablist"
          aria-label={
            locale === "id"
              ? "Pilih Layar pada Perangkat 3D"
              : "Select Screen on 3D Device"
          }
          className="grid grid-cols-5 gap-1.5 p-1 rounded-lg bg-zinc-900/90 border border-zinc-800"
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
                className={`min-h-11 px-2 py-1.5 rounded-md text-[11px] font-mono transition-colors cursor-pointer truncate text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                  isActive
                    ? "bg-[#38BDF8] text-zinc-950 font-bold"
                    : "text-zinc-400 hover:text-white hover:bg-zinc-800/80"
                }`}
              >
                {locale === "id" ? scr.labelId : scr.labelEn}
              </button>
            );
          })}
        </div>

        {/* Small Interaction Hint & Pause Control */}
        <div className="flex items-center justify-between px-1 text-[11px] font-mono text-zinc-500">
          <span className="flex items-center gap-1.5">
            <Rotate3d className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
            <span>{locale === "id" ? "Bisa diputar (klik & geser)" : "Interactive 3D (drag to rotate)"}</span>
          </span>
          <button
            type="button"
            onClick={() => setUserPaused((prev) => !prev)}
            aria-pressed={isMotionPaused}
            className="hover:text-zinc-300 transition-colors cursor-pointer py-1"
          >
            {isMotionPaused
              ? locale === "id" ? "[Lanjutkan Gerak]" : "[Play Motion]"
              : locale === "id" ? "[Jeda Gerak]" : "[Pause Motion]"}
          </button>
        </div>
      </div>
    </div>
  );
}
