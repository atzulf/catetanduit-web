"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
      autoResize: true,
    });

    lenis.on("scroll", () => {
      ScrollTrigger.update();
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Dynamic resize handler: ensures Lenis scroll limit and ScrollTrigger bounds stay synchronized
    const handleResize = () => {
      lenis.resize();
      ScrollTrigger.refresh();
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(document.body);
    if (document.documentElement) {
      resizeObserver.observe(document.documentElement);
    }

    window.addEventListener("resize", handleResize);
    window.addEventListener("load", handleResize);

    // Periodic sync during initial mount/hydration and image loads
    const t1 = setTimeout(handleResize, 150);
    const t2 = setTimeout(handleResize, 600);
    const t3 = setTimeout(handleResize, 1500);

    // Intercept in-page anchor links so Lenis scrolls smoothly with fixed header offset
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest("a[href^='#']");
      if (!target) return;
      const href = target.getAttribute("href");
      if (!href || href === "#") return;
      const dest = document.querySelector<HTMLElement>(href);
      if (!dest) return;
      e.preventDefault();
      handleResize();
      lenis.scrollTo(dest, { offset: -84, duration: 1.0 });
      if (href === "#main-content") {
        dest.focus({ preventScroll: true });
      }
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("load", handleResize);
      document.removeEventListener("click", handleAnchorClick);
      resizeObserver.disconnect();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
