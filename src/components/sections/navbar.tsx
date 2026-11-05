"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, Globe, Smartphone, Sun, Moon } from "lucide-react";
import { LedgerMarkIcon } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/language-provider";
import { useTheme } from "@/components/providers/theme-provider";
import { COPY_BY_LOCALE } from "@/content/copy";
import { AppSandboxModal } from "./app-sandbox-modal";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sandboxOpen, setSandboxOpen] = useState(false);
  const { locale, toggleLocale } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const copy = COPY_BY_LOCALE[locale].nav;

  const navLinks = [
    { label: copy.philosophy, href: "#philosophy" },
    { label: copy.features, href: "#features" },
    { label: copy.screens, href: "#screens" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800">
        <div className="w-full max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 h-16">
          {/* Brand with Custom LedgerMarkIcon (#10, #15) */}
          <Link
            href="/"
            className="min-h-11 flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-lg px-1"
          >
            <div className="w-8 h-8 rounded-lg bg-[#38BDF8] flex items-center justify-center text-zinc-950 font-bold">
              <LedgerMarkIcon className="w-4 h-4 text-zinc-950" aria-hidden="true" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold tracking-tight text-white">
                Catetan Duit
              </span>
              <span className="text-[10px] text-zinc-400 font-mono">
                {locale === "id" ? "Buku Kas Presisi" : "Precision Cash Ledger"}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation (All links >=44px tap height, R-03) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 text-xs font-medium text-zinc-300"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="min-h-11 px-3 inline-flex items-center hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-lg"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Actions: Language + Theme Toggle (#5) + Sandbox + Primary CTA (#4, #8) */}
          <div className="hidden sm:flex items-center gap-2">
            {/* Bilingual ID / EN Switcher */}
            <button
              type="button"
              onClick={toggleLocale}
              aria-label="Toggle Language ID/EN"
              className="min-h-11 px-3 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-xs font-mono text-zinc-300 hover:text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <Globe className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
              <span className={locale === "id" ? "text-white font-bold" : "text-zinc-500"}>
                ID
              </span>
              <span className="text-zinc-600">/</span>
              <span className={locale === "en" ? "text-white font-bold" : "text-zinc-500"}>
                EN
              </span>
            </button>

            {/* Light / Dark Ledger Theme Toggle (R-21, R-34) */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Beralih ke Mode Terang (Light Paper)"
                  : "Beralih ke Mode Gelap (Dark Ledger)"
              }
              title={theme === "dark" ? "Mode Kertas Terang" : "Mode Buku Kas Gelap"}
              className="min-h-11 min-w-11 px-2.5 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-xs font-mono text-zinc-300 hover:text-white inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
              )}
            </button>

            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setSandboxOpen(true)}
            >
              <Smartphone className="w-3.5 h-3.5 text-[#10B981]" aria-hidden="true" />
              <span>{copy.sandbox}</span>
            </Button>

            <Button asChild variant="primary" size="sm">
              <a href="#features">
                <span>{copy.tryDemo}</span>
              </a>
            </Button>
          </div>

          {/* Mobile Controls (All >=44px touch targets, R-03) */}
          <div className="flex sm:hidden items-center gap-1.5">
            <button
              type="button"
              onClick={toggleLocale}
              aria-label="Toggle Language ID/EN Mobile"
              className="min-h-11 min-w-11 px-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300 inline-flex items-center justify-center"
            >
              {locale.toUpperCase()}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle Theme Mobile"
              className="min-h-11 min-w-11 px-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300 inline-flex items-center justify-center"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-h-11 min-w-11 p-2 text-zinc-300 hover:text-white rounded-lg border border-zinc-800 bg-zinc-900 inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="sm:hidden border-t border-zinc-800 bg-zinc-950 px-4 py-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-11 px-3 rounded-lg flex items-center text-sm font-medium text-zinc-200 hover:bg-zinc-900 hover:text-[#38BDF8] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-zinc-800 flex flex-col gap-2">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setSandboxOpen(true);
                }}
                className="w-full"
              >
                <Smartphone className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
                <span>{copy.sandbox}</span>
              </Button>
              <Button asChild variant="primary" size="sm" className="w-full">
                <a href="#features" onClick={() => setMobileMenuOpen(false)}>
                  <span>{copy.tryDemo}</span>
                </a>
              </Button>
            </div>
          </div>
        )}
      </header>

      <AppSandboxModal open={sandboxOpen} onClose={() => setSandboxOpen(false)} />
    </>
  );
}
