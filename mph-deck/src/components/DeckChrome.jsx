import React from "react";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Crosshair,
  LayoutGrid,
  Maximize2,
  Minimize2,
  StickyNote,
  X,
} from "lucide-react";
import { SLIDE_META } from "../data/slideMeta";

export function TopChrome({
  currentIndex,
  showQa,
  onToggleQa,
  laserMode,
  onToggleLaser,
  showNotes,
  onToggleNotes,
  onOpenGrid,
  isFullscreen,
  onToggleFullscreen,
  onJump,
}) {
  const current = SLIDE_META[currentIndex];
  return (
    <header className="h-12 shrink-0 bg-[#030509]/92 backdrop-blur-md border-b border-white/[0.08] px-4 sm:px-6 flex items-center justify-between gap-3 z-40">
      {/* Left Brand Mark */}
      <button
        type="button"
        onClick={() => onJump(0)}
        className="flex items-center gap-2.5 text-left group cursor-pointer"
        title="Kembali ke Cover (Home)"
      >
        <span className="relative flex h-6 w-6 items-center justify-center rounded-full border border-[#38bdf8]/45 bg-[#38bdf8]/10">
          <span className="h-2 w-2 rounded-full bg-[#38bdf8] shadow-[0_0_8px_#38bdf8]" />
        </span>
        <div className="leading-tight">
          <div className="font-[family-name:var(--font-display)] text-sm sm:text-base font-bold uppercase tracking-[0.14em] text-white group-hover:text-[#38bdf8] transition-colors">
            MICROPLASTIC HUNTER
          </div>
          <div className="hidden xl:block font-[family-name:var(--font-mono)] text-[9px] tracking-[0.16em] text-slate-500 uppercase">
            MPH-2026-01 · KEYNOTE DECK
          </div>
        </div>
      </button>

      {/* Center Minimal Pill */}
      <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.09] font-[family-name:var(--font-mono)] text-[10px] tracking-[0.15em] text-slate-300">
        <span className="text-[#38bdf8] font-bold">
          {current.code} / {String(SLIDE_META.length).padStart(2, "0")}
        </span>
        <span className="text-white/20">·</span>
        <span className="uppercase truncate max-w-[300px]">{current.tag}</span>
      </div>

      {/* Right Presenter Controls */}
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={onToggleQa}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[10.5px] font-[family-name:var(--font-mono)] uppercase tracking-wider border transition-colors cursor-pointer ${
            showQa
              ? "bg-[#38bdf8]/25 text-white border-[#38bdf8]/60"
              : "bg-white/[0.04] hover:bg-[#38bdf8]/18 text-slate-200 border-white/10 hover:border-[#38bdf8]/40"
          }`}
          title="Buka Detail & Rumus Q&A Dosen (Tombol D)"
        >
          <BookOpen className="w-3.5 h-3.5 text-[#38bdf8]" />
          <span className="hidden sm:inline">Detail Q&amp;A</span>
          <kbd className="hidden md:inline text-[9px] px-1 rounded bg-white/10 text-slate-400">D</kbd>
        </button>

        <button
          type="button"
          onClick={onToggleLaser}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[10.5px] font-[family-name:var(--font-mono)] uppercase tracking-wider border transition-colors cursor-pointer ${
            laserMode
              ? "bg-[#22d3ee]/25 text-[#67e8f9] border-[#22d3ee]/65 shadow-[0_0_16px_rgba(34,211,238,0.25)]"
              : "bg-white/[0.04] hover:bg-[#38bdf8]/18 text-slate-200 border-white/10 hover:border-[#38bdf8]/40"
          }`}
          title="Virtual Laser Pointer Proyektor (Tombol L)"
        >
          <Crosshair className="w-3.5 h-3.5 text-[#22d3ee]" />
          <span className="hidden sm:inline">Laser</span>
          <kbd className="hidden md:inline text-[9px] px-1 rounded bg-white/10 text-slate-400">L</kbd>
        </button>

        <button
          type="button"
          onClick={onToggleNotes}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[10.5px] font-[family-name:var(--font-mono)] uppercase tracking-wider border transition-colors cursor-pointer ${
            showNotes
              ? "bg-[#38bdf8]/25 text-white border-[#38bdf8]/60"
              : "bg-white/[0.04] hover:bg-[#38bdf8]/18 text-slate-200 border-white/10 hover:border-[#38bdf8]/40"
          }`}
          title="Speaker Notes (Tombol N)"
        >
          <StickyNote className="w-3.5 h-3.5 text-[#38bdf8]" />
          <span className="hidden md:inline">Notes</span>
        </button>

        <button
          type="button"
          onClick={onOpenGrid}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[10.5px] font-[family-name:var(--font-mono)] uppercase tracking-wider bg-white/[0.04] hover:bg-[#38bdf8]/18 text-slate-200 border border-white/10 hover:border-[#38bdf8]/40 transition-colors cursor-pointer"
          title="Grid 13 Slide (Tombol G)"
        >
          <LayoutGrid className="w-3.5 h-3.5 text-[#38bdf8]" />
          <span className="hidden xl:inline">Grid</span>
        </button>

        <button
          type="button"
          onClick={onToggleFullscreen}
          className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-[10.5px] font-[family-name:var(--font-mono)] bg-white/[0.04] hover:bg-[#38bdf8]/18 text-slate-200 border border-white/10 hover:border-[#38bdf8]/40 transition-colors cursor-pointer"
          title="Fullscreen Proyektor (Tombol F)"
          aria-label="Toggle Fullscreen"
        >
          {isFullscreen ? (
            <Minimize2 className="w-3.5 h-3.5 text-[#38bdf8]" />
          ) : (
            <Maximize2 className="w-3.5 h-3.5 text-[#38bdf8]" />
          )}
        </button>
      </div>
    </header>
  );
}

export function BottomChrome({ currentIndex, onPrev, onNext, onJump }) {
  const total = SLIDE_META.length;
  return (
    <footer className="h-11 shrink-0 bg-[#030509]/92 backdrop-blur-md border-t border-white/[0.08] px-4 sm:px-6 flex items-center justify-between gap-4 z-40">
      <div className="hidden md:flex items-center gap-2 font-[family-name:var(--font-mono)] text-[9.5px] tracking-[0.14em] text-slate-500">
        <span>← → SPACE</span>
        <span>·</span>
        <span>D DETAIL Q&amp;A</span>
        <span>·</span>
        <span>L LASER</span>
        <span>·</span>
        <span>G GRID</span>
        <span>·</span>
        <span>F FULL</span>
      </div>

      {/* 13-Segment Interactive Scrubber */}
      <div className="flex-1 max-w-xl flex items-center gap-1.5" role="tablist" aria-label="Navigasi Slide">
        {SLIDE_META.map((s, idx) => {
          const active = idx === currentIndex;
          const passed = idx < currentIndex;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => onJump(idx)}
              title={`Slide ${s.code}: ${s.title}`}
              aria-label={`Slide ${s.code}: ${s.title}`}
              aria-selected={active}
              className="group relative flex-1 py-2.5 cursor-pointer"
            >
              <span
                className={`block h-1 rounded-full transition-all duration-300 ${
                  active
                    ? "bg-[#38bdf8] h-1.5 shadow-[0_0_12px_rgba(56,189,248,0.9)]"
                    : passed
                      ? "bg-[#38bdf8]/40 group-hover:bg-[#38bdf8]/75"
                      : "bg-white/12 group-hover:bg-white/35"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Right Navigation */}
      <div className="flex items-center gap-2 shrink-0">
        <span className="font-[family-name:var(--font-mono)] text-[11px] text-slate-400 mr-1">
          <strong className="text-white">{String(currentIndex + 1).padStart(2, "0")}</strong> / {total}
        </span>
        <button
          type="button"
          onClick={onPrev}
          disabled={currentIndex === 0}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10.5px] font-[family-name:var(--font-mono)] uppercase tracking-wider border border-white/12 bg-white/[0.04] text-slate-200 hover:border-[#38bdf8]/50 hover:bg-[#38bdf8]/18 disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer"
          aria-label="Slide Sebelumnya"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Prev</span>
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={currentIndex === total - 1}
          className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10.5px] font-[family-name:var(--font-mono)] uppercase tracking-wider border border-[#38bdf8]/55 bg-[#38bdf8]/20 text-white hover:bg-[#38bdf8]/35 disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer"
          aria-label="Slide Berikutnya"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
}

export function SlideGridModal({ open, currentIndex, onSelect, onClose }) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[995] bg-[#030509]/95 backdrop-blur-md flex flex-col p-5 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Slide Grid Overview"
    >
      <div className="max-w-[1360px] w-full mx-auto flex items-center justify-between pb-4 border-b border-white/12">
        <div>
          <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.2em] uppercase text-[#38bdf8]">
            KEYNOTE OVERVIEW · 13 SLIDES
          </div>
          <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white">
            PILIH SLIDE LANGSUNG
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-[family-name:var(--font-mono)] cursor-pointer"
        >
          <X className="w-4 h-4" /> ESC
        </button>
      </div>

      <div className="max-w-[1360px] w-full mx-auto flex-1 overflow-y-auto py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 content-start">
        {SLIDE_META.map((s, idx) => {
          const active = idx === currentIndex;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                onSelect(idx);
                onClose();
              }}
              className={`group relative overflow-hidden rounded-xl border text-left p-4 transition-all cursor-pointer ${
                active
                  ? "border-[#38bdf8] bg-[#38bdf8]/15 shadow-[0_0_24px_rgba(56,189,248,0.25)]"
                  : "border-white/10 bg-[#070b13] hover:border-[#38bdf8]/50 hover:bg-[#0c1424]"
              }`}
            >
              <img
                src={s.bg}
                alt=""
                className="absolute inset-0 w-full h-full object-cover opacity-18 group-hover:opacity-28 transition-opacity pointer-events-none"
              />
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-[family-name:var(--font-mono)] text-xs font-bold px-2 py-0.5 rounded bg-black/75 border border-[#38bdf8]/40 text-[#38bdf8]">
                    {s.code}
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-[9px] tracking-[0.14em] uppercase text-slate-400 truncate">
                    {s.tag}
                  </span>
                </div>
                <div className="font-[family-name:var(--font-display)] text-lg font-bold uppercase leading-tight text-white">
                  {s.title}
                </div>
                <p className="mt-1.5 text-xs text-slate-400 line-clamp-2 leading-snug">
                  {s.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function SpeakerNotesDrawer({ open, currentIndex, onClose }) {
  if (!open) return null;
  const s = SLIDE_META[currentIndex];
  return (
    <div className="fixed bottom-13 left-4 right-4 sm:left-auto sm:right-6 sm:w-[460px] z-[980] rounded-xl border border-[#38bdf8]/35 bg-[#050912]/96 backdrop-blur-md shadow-2xl p-4">
      <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-white/10">
        <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.16em] uppercase text-[#38bdf8]">
          <StickyNote className="w-3.5 h-3.5" />
          SPEAKER NOTES · SLIDE {s.code}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="text-slate-400 hover:text-white cursor-pointer"
          aria-label="Tutup Speaker Notes"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <p className="text-xs sm:text-[13px] leading-relaxed text-slate-200">
        {s.speakerNote}
      </p>
    </div>
  );
}
