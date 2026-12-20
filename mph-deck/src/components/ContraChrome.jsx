import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Check,
  ChevronUp,
  Crosshair,
  Download,
  HelpCircle,
  ImageDown,
  Menu,
  X,
} from "lucide-react";
import { CHAPTERS, QA_TOPICS } from "../data/chapterMeta";
import { COMPLIANCE_CHECKS, TRACEABILITY_ROWS } from "../data/projectData";

function smoothScrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__mphLenis) {
    window.__mphLenis.scrollTo(el, { offset: 0, duration: 1.2 });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/* ============================================================================
   1. QUIET LEFT-RAIL 7-DOT STAR NAVIGATOR (Zero Neon Drop-Shadow!)
   ============================================================================ */
export function LeftStarRail({ activeChapterId }) {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <nav
      aria-label="Chapter Navigation"
      className="hidden md:flex fixed left-5 top-1/2 -translate-y-1/2 z-40 flex-col items-start gap-3.5"
    >
      {CHAPTERS.map((ch) => {
        const active = ch.id === activeChapterId;
        const showLabel = hoveredId === ch.id;
        return (
          <button
            key={ch.id}
            type="button"
            onClick={() => smoothScrollToId(ch.id)}
            onMouseEnter={() => setHoveredId(ch.id)}
            onMouseLeave={() => setHoveredId(null)}
            aria-label={`Bab ${ch.num}: ${ch.label}`}
            className="group flex items-center gap-2.5 cursor-pointer py-0.5"
          >
            <span className="w-4 h-4 flex items-center justify-center shrink-0">
              {active ? (
                <span className="text-[#C6F572] text-sm leading-none transition-transform duration-200">
                  ✦
                </span>
              ) : (
                <span className="w-1.5 h-1.5 rounded-full bg-[#F4F1EA]/30 group-hover:bg-[#C6F572] transition-colors duration-200" />
              )}
            </span>

            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium whitespace-nowrap transition-all duration-200 ${
                showLabel
                  ? "opacity-100 translate-x-0 bg-[#132627]/95 border border-[#F4F1EA]/15 text-[#F4F1EA]"
                  : "opacity-0 -translate-x-1.5 pointer-events-none"
              }`}
            >
              {ch.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

/* ============================================================================
   2. CONTRA LABS INVISIBLE TOP CHROME
   - Top-left: understated vertical bookmark emblem
   - Top-right: single quiet PDF pill + Menu icon (Laser & Q&A Notes inside drawer!)
   ============================================================================ */
export function TopEditorialRibbon({
  laserMode,
  onToggleLaser,
  onOpenQa,
}) {
  return (
    <header className="fixed top-0 inset-x-0 z-40 pointer-events-none px-5 sm:px-8 flex items-start justify-between">
      {/* Top-Left Vertical Bookmark Ribbon (Contra Labs Signature) */}
      <a
        href="#ch-intro"
        onClick={(e) => {
          e.preventDefault();
          smoothScrollToId("ch-intro");
        }}
        title="Microplastic Hunter — Kembali ke Awal"
        aria-label="Kembali ke Awal"
        className="pointer-events-auto group flex flex-col items-center justify-end w-9 h-13 pb-2.5 rounded-b-lg bg-[#1C3837]/92 border-x border-b border-[#F4F1EA]/14 hover:h-15 transition-all duration-300"
      >
        <span className="text-[#C6F572] text-sm leading-none group-hover:rotate-45 transition-transform duration-300">
          ✦
        </span>
      </a>

      {/* Top-Right Quiet Pill + Menu Trigger */}
      <div className="pointer-events-auto mt-4 flex items-center gap-2">
        {laserMode && (
          <button
            type="button"
            onClick={onToggleLaser}
            className="px-3 py-1.5 rounded-full text-[11px] bg-[#C6F572] text-[#132627] font-semibold cursor-pointer"
            title="Matikan Laser (L)"
          >
            Laser Aktif (L)
          </button>
        )}

        <a
          href="./assets/MPH-2026-01_Gantt_Chart_24_Minggu.pdf"
          target="_blank"
          rel="noreferrer"
          className="ed-slide-cta px-4 py-1.5 rounded-full bg-[#101E1F]/88 hover:bg-[#193031] border border-[#F4F1EA]/16 text-[#F4F1EA] text-xs font-medium transition-colors"
        >
          <span className="hidden sm:inline">
            <span className="slide-track">
              <span className="slide-text-start">Gantt PDF</span>
              <span className="slide-text-end" aria-hidden="true">Unduh PDF</span>
            </span>
          </span>
          <Download className="w-3.5 h-3.5 shrink-0 sm:hidden" />
        </a>

        <button
          type="button"
          onClick={() => onOpenQa("verdict")}
          className="w-9 h-9 rounded-full bg-[#101E1F]/88 hover:bg-[#193031] border border-[#F4F1EA]/16 text-[#F4F1EA] inline-flex items-center justify-center transition-colors cursor-pointer"
          title="Menu Presenter, Laser (L) & Q&A Notes (D)"
          aria-label="Buka Menu Presenter & Q&A Notes"
        >
          <Menu className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}

/* ============================================================================
   3. MOBILE BOTTOM FROSTED NAV PILL (<= 768px)
   ============================================================================ */
export function MobileBottomNav({ activeChapterId, onOpenQa }) {
  const [open, setOpen] = useState(false);
  const current = CHAPTERS.find((c) => c.id === activeChapterId) || CHAPTERS[0];

  return (
    <div className="md:hidden fixed bottom-4 inset-x-4 z-50 flex flex-col items-center pointer-events-none">
      {open && (
        <div
          data-lenis-prevent
          className="pointer-events-auto w-full max-w-sm mb-2.5 rounded-2xl ed-mobile-pill p-3 space-y-0.5 animate-drawer-in"
        >
          <div className="px-3 py-1.5 flex items-center justify-between border-b border-[#F4F1EA]/12 mb-1">
            <span className="text-xs text-[#92A096]">Navigasi Bab</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-[#C5CDC7] hover:text-[#F4F1EA] p-1"
              aria-label="Tutup menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {CHAPTERS.map((ch) => {
            const active = ch.id === activeChapterId;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  setOpen(false);
                  smoothScrollToId(ch.id);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left transition-colors ${
                  active ? "bg-[#F4F1EA]/10 text-[#F4F1EA]" : "text-[#C5CDC7] hover:bg-[#F4F1EA]/5"
                }`}
              >
                <span className="flex items-center gap-2.5 text-sm">
                  <span className="text-xs text-[#C6F572] w-4">{active ? "✦" : ch.num}</span>
                  {ch.label}
                </span>
                <span className="text-[11px] text-[#92A096]">{ch.title}</span>
              </button>
            );
          })}

          <div className="pt-2 mt-1 border-t border-[#F4F1EA]/12 flex gap-2">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenQa("verdict");
              }}
              className="flex-1 py-2 rounded-xl bg-[#F4F1EA]/8 text-xs text-[#F4F1EA]"
            >
              Q&amp;A Notes
            </button>
            <a
              href="./assets/MPH-2026-01_Gantt_Chart_24_Minggu.pdf"
              target="_blank"
              rel="noreferrer"
              className="flex-1 py-2 rounded-xl bg-[#C6F572] text-[#132627] text-xs font-semibold text-center"
            >
              Gantt PDF
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="pointer-events-auto ed-mobile-pill rounded-full px-5 py-2.5 flex items-center gap-2.5 text-sm text-[#F4F1EA]"
        aria-expanded={open}
      >
        <span className="text-[#C6F572] text-xs">✦</span>
        <span className="font-medium">{current.label}</span>
        <ChevronUp
          className={`w-4 h-4 text-[#C5CDC7] transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
    </div>
  );
}

/* ============================================================================
   4. CALM SCROLL REVEAL
   ============================================================================ */
export function ScrollReveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* ============================================================================
   5. CONTRA LABS CHART HEADER BAR (Direct Homage to `final_step_124.png`!)
   Clean Instrument Serif heading + short subtitle + circular `?` + matte
   chartreuse `Download image` pill (zero neon glow, zero uppercase mono spam!)
   ============================================================================ */
export function ChartHeaderBar({
  indexLabel,
  title,
  subtitle,
  qaKey,
  onOpenQa,
  actionLabel,
  onAction,
  onExportPng,
  actionSlot,
}) {
  const [exported, setExported] = useState(false);

  const handleExport = async () => {
    if (!onExportPng) return;
    await onExportPng();
    setExported(true);
    setTimeout(() => setExported(false), 1800);
  };

  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
      <div className="max-w-2xl">
        {indexLabel && (
          <div className="text-xs text-[#C6F572]/90 tracking-[0.06em] mb-2">
            {indexLabel}
          </div>
        )}
        <h3 className="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl lg:text-[56px] font-normal tracking-[-0.015em] leading-[1.03] text-[#F4F1EA]">
          {title}
        </h3>
        {subtitle && (
          <p className="mt-3 text-sm sm:text-[15.5px] text-[#C5CDC7] leading-relaxed max-w-xl">
            {subtitle}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
        {actionSlot}
        {qaKey && (
          <button
            type="button"
            onClick={() => onOpenQa(qaKey)}
            className="ed-q-btn cursor-pointer"
            title="Tentang grafik & metodologi rumus (D)"
            aria-label="Buka Metodologi & Rumus Q&A"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        )}
        {onExportPng && (
          <button
            type="button"
            onClick={handleExport}
            className="ed-accent-pill inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs cursor-pointer"
            title="Unduh grafik sebagai PNG resolusi tinggi"
          >
            {exported ? <Check className="w-3.5 h-3.5" /> : <ImageDown className="w-3.5 h-3.5" />}
            <span>{exported ? "Tersimpan" : "Download image"}</span>
          </button>
        )}
        {actionLabel && onAction && (
          <button
            type="button"
            onClick={onAction}
            className="px-4 py-2 rounded-full border border-[#F4F1EA]/25 hover:border-[#F4F1EA]/60 text-xs text-[#F4F1EA] font-medium transition-colors cursor-pointer"
          >
            {actionLabel}
          </button>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   6. UNIFIED PRESENTER & Q&A METHODOLOGY DRAWER (Menu / ? / Key D)
   ============================================================================ */
export function MethodologyDrawer({
  topicKey,
  laserMode,
  onToggleLaser,
  onSelectTopic,
  onClose,
}) {
  if (!topicKey) return null;
  const topic = QA_TOPICS[topicKey] || QA_TOPICS.verdict;

  return createPortal(
    <div
      className="fixed inset-0 z-[990] bg-black/55 backdrop-blur-xs flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Menu Presenter & Metodologi Q&A"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside
        data-lenis-prevent
        className="w-full max-w-[540px] h-full bg-[#132223] border-l border-[#F4F1EA]/14 flex flex-col animate-drawer-in"
      >
        <div className="px-6 py-5 border-b border-[#F4F1EA]/12 flex items-start justify-between gap-4">
          <div>
            <div className="font-[family-name:var(--font-mono)] text-[10.5px] text-[#C6F572]">
              {topic.code}
            </div>
            <h3 className="mt-1 font-[family-name:var(--font-serif)] text-3xl text-[#F4F1EA] leading-tight">
              {topic.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#F4F1EA]/18 hover:border-[#F4F1EA]/45 text-xs text-[#F4F1EA] cursor-pointer"
          >
            <X className="w-3.5 h-3.5" /> Esc
          </button>
        </div>

        {/* Presenter Quick Tools inside Menu Drawer */}
        <div className="px-6 py-3 border-b border-[#F4F1EA]/10 flex flex-wrap items-center justify-between gap-2 bg-[#0F1B1C]/60">
          <button
            type="button"
            onClick={onToggleLaser}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs border transition-colors cursor-pointer ${
              laserMode
                ? "bg-[#C6F572] text-[#132627] border-[#C6F572] font-semibold"
                : "border-[#F4F1EA]/20 text-[#C5CDC7] hover:text-[#F4F1EA]"
            }`}
          >
            <Crosshair className="w-3.5 h-3.5" />
            {laserMode ? "Laser Aktif (L)" : "Aktifkan Laser (L)"}
          </button>

          <div className="flex items-center gap-2 text-xs">
            <a
              href="./assets/MPH-2026-01_Gantt_Chart_24_Minggu.pdf"
              target="_blank"
              rel="noreferrer"
              className="text-[#C6F572] hover:underline"
            >
              Gantt PDF ↗
            </a>
            <span className="text-[#F4F1EA]/20">·</span>
            <a
              href="./assets/MPH-2026-01_Integrated_Project_Plan_v1.0.md"
              download
              className="text-[#C5CDC7] hover:text-[#F4F1EA] hover:underline"
            >
              Master Plan (.md)
            </a>
          </div>
        </div>

        {/* Topic Switcher Tabs */}
        <div className="px-6 py-3 border-b border-[#F4F1EA]/10 flex flex-wrap gap-1.5">
          {Object.entries(QA_TOPICS).map(([k, v]) => (
            <button
              key={k}
              type="button"
              onClick={() => onSelectTopic?.(k)}
              className={`px-2.5 py-1 rounded-full font-[family-name:var(--font-mono)] text-[10px] cursor-pointer transition-colors ${
                k === topicKey
                  ? "bg-[#C6F572] text-[#132627] font-bold"
                  : "bg-[#F4F1EA]/6 text-[#C5CDC7] hover:bg-[#F4F1EA]/14 hover:text-[#F4F1EA]"
              }`}
            >
              {v.code.split("·")[0].trim()}
            </button>
          ))}
        </div>

        <div data-lenis-prevent className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {topic.sections.map((sec) => (
            <div key={sec.heading} className="pb-5 border-b border-[#F4F1EA]/10 last:border-b-0 space-y-2.5">
              <div className="text-xs font-semibold tracking-wide text-[#C6F572]">
                {sec.heading}
              </div>
              <ul className="space-y-2 text-[13.5px] text-[#E5E8E3] leading-relaxed">
                {sec.items.map((it) => (
                  <li key={it} className="flex items-start gap-2.5">
                    <span className="text-[#92A096] mt-0.5">—</span>
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {topic.showStructuredTables && (
            <>
              <div className="space-y-3 pb-5 border-b border-[#F4F1EA]/10">
                <div className="text-xs font-semibold tracking-wide text-[#C6F572]">
                  7 / 7 Ceklis Kepatuhan Rubrik Dosen
                </div>
                <div className="divide-y divide-[#F4F1EA]/10 border-y border-[#F4F1EA]/10">
                  {COMPLIANCE_CHECKS.map((c, idx) => (
                    <div key={c.rule} className="py-3 text-xs space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium text-[#F4F1EA]">
                          {idx + 1}. {c.rule}
                        </span>
                        <span className="shrink-0 font-[family-name:var(--font-mono)] text-[10px] text-[#C6F572]">
                          {c.status}
                        </span>
                      </div>
                      <div className="text-[#C5CDC7]">Aktual: {c.actual}</div>
                      <div className="text-[#92A096]">{c.detail}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <div className="text-xs font-semibold tracking-wide text-[#C6F572]">
                  Matriks Ketertelusuran (One Project → 5 Deliverables)
                </div>
                <div className="divide-y divide-[#F4F1EA]/10 border-y border-[#F4F1EA]/10">
                  {TRACEABILITY_ROWS.map((row) => (
                    <div key={row.obj} className="py-3 text-xs space-y-1">
                      <div className="font-medium text-[#F4F1EA]">
                        {row.obj} <span className="text-[#92A096] font-[family-name:var(--font-mono)]">· {row.wbs}</span>
                      </div>
                      <div className="text-[#C5CDC7]">Biaya: {row.cost}</div>
                      <div className="text-[#C5CDC7]">RACI: {row.raci}</div>
                      <div className="text-[#92A096]">Risiko: {row.risk}</div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </aside>
    </div>,
    document.body
  );
}
