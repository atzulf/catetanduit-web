import React from "react";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { LanguageProvider } from "@/components/providers/language-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Navbar } from "@/components/sections/navbar";
import { HeroSection } from "@/components/sections/hero";
import { PhilosophySection } from "@/components/sections/philosophy";
import { FeaturesSection } from "@/components/sections/features";
import { ScreensSection } from "@/components/sections/screens";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <SmoothScroll>
          <div className="relative min-h-dvh bg-[#09090B] text-[#FAFAFA] flex flex-col selection:bg-[#38BDF8]/30 selection:text-white">
            {/* Skip to main content for keyboard accessibility */}
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-[#38BDF8] focus:text-zinc-950 focus:font-semibold"
            >
              Lewati ke konten utama
            </a>

            {/* Navigation Bar */}
            <Navbar />

            {/* Main Content Sections */}
            <main id="main-content" className="flex-1 flex flex-col">
              {/* Index 00: Hero & 3D Connected Wallet Preview */}
              <HeroSection />

              {/* Index 01: Concept & Connected Wallet Comparison */}
              <PhilosophySection />

              {/* Index 02: Interactive Feature Simulators */}
              <FeaturesSection />

              {/* Index 03: 5 Production App Screens Inspection */}
              <ScreensSection />
            </main>

            {/* Footer */}
            <Footer />
          </div>
        </SmoothScroll>
      </LanguageProvider>
    </ThemeProvider>
  );
}
