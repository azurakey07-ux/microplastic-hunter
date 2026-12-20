import { useEffect, useState } from "react";
import { SECTIONS_RAIL } from "../components/TelemetryScrollRail";

// 100% Pure Dark Mode Obsidian theme across all sections
export const LIGHT_SECTION_IDS = new Set();

export function useActiveSection() {
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const onScroll = () => {
      const vh = window.innerHeight || 900;
      const marker = window.scrollY + Math.min(220, vh * 0.25);
      let current = "hero";
      for (const s of SECTIONS_RAIL) {
        const el = document.getElementById(s.id);
        if (el && el.offsetTop <= marker) {
          current = s.id;
        }
      }
      setActiveId((prev) => (prev === current ? prev : current));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const activeSection = SECTIONS_RAIL.find((s) => s.id === activeId) || SECTIONS_RAIL[0];

  return {
    activeId,
    activeSection,
    isHeaderLight: false,
    isRailLight: false,
    isBottomLight: false,
  };
}
