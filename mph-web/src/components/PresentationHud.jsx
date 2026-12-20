import React, { useEffect } from "react";
import { ChevronLeft, ChevronRight, X, Presentation } from "lucide-react";
import { SECTIONS_RAIL } from "./TelemetryScrollRail";

export default function PresentationHud({ active, slideIndex, setSlideIndex, onClose }) {
  useEffect(() => {
    if (!active) return;

    const jumpTo = (idx) => {
      const target = SECTIONS_RAIL[idx];
      if (!target) return;
      const el = document.getElementById(target.id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    const onKeyDown = (e) => {
      if (e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        setSlideIndex((prev) => {
          const next = Math.min(SECTIONS_RAIL.length - 1, prev + 1);
          jumpTo(next);
          return next;
        });
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        setSlideIndex((prev) => {
          const next = Math.max(0, prev - 1);
          jumpTo(next);
          return next;
        });
      } else if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active, setSlideIndex, onClose]);

  if (!active) return null;

  const goTo = (idx) => {
    const clamped = Math.max(0, Math.min(SECTIONS_RAIL.length - 1, idx));
    setSlideIndex(clamped);
    const el = document.getElementById(SECTIONS_RAIL[clamped].id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const current = SECTIONS_RAIL[slideIndex];

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 w-[92vw] max-w-2xl rounded-full bg-[#0c0b0b]/95 border border-[#38bdf8]/55 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.85)] px-5 py-2.5 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <div className="p-2 rounded-full bg-[#38bdf8]/15 border border-[#38bdf8]/40 text-[#38bdf8] shrink-0">
          <Presentation className="w-4 h-4" />
        </div>
        <div className="min-w-0">
          <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.16em] text-[#38bdf8] truncate">
            MODE PRESENTASI SIDANG // STEP {String(slideIndex + 1).padStart(2, "0")} OF {String(SECTIONS_RAIL.length).padStart(2, "0")}
          </div>
          <div className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold tracking-wider uppercase text-[#fdfcfa] truncate">
            {current.num} — {current.label}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={() => goTo(slideIndex - 1)}
          disabled={slideIndex === 0}
          aria-label="Slide Sebelumnya"
          className="px-3.5 py-2 rounded-full border border-[#fdfcfa]/25 text-xs font-[family-name:var(--font-mono)] flex items-center gap-1 hover:border-[#fdfcfa] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-4 h-4" />
          <span className="hidden sm:inline">PREV</span>
        </button>
        <button
          onClick={() => goTo(slideIndex + 1)}
          disabled={slideIndex === SECTIONS_RAIL.length - 1}
          aria-label="Slide Berikutnya"
          className="px-3.5 py-2 rounded-full bg-[#fdfcfa] text-[#0c0b0b] font-bold text-xs font-[family-name:var(--font-mono)] flex items-center gap-1 hover:bg-[#38bdf8] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
        >
          <span className="hidden sm:inline">NEXT</span>
          <ChevronRight className="w-4 h-4" />
        </button>
        <button
          onClick={onClose}
          aria-label="Keluar Mode Presentasi"
          className="p-2 rounded-full border border-[#fdfcfa]/20 text-[#a3a3ad] hover:text-[#fdfcfa] hover:border-[#fdfcfa] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
