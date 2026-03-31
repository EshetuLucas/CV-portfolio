"use client";
import { useState, useEffect } from "react";

/**
 * Returns scroll progress (0–1) for the full document height.
 * Throttled via requestAnimationFrame for 60fps performance.
 */
export function useScrollProgress(): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const el = document.documentElement;
          const scrolled = el.scrollTop;
          const total = el.scrollHeight - el.clientHeight;
          setProgress(total > 0 ? scrolled / total : 0);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return progress;
}
