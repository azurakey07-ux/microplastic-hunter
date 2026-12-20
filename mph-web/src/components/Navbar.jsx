import React, { useState, useEffect } from "react";
import { X, Download, FileText, Image as ImageIcon, ShieldCheck, Presentation, ArrowUpRight } from "lucide-react";
import { SECTIONS_RAIL } from "./TelemetryScrollRail";
import { playTick } from "../utils/microSound";

const MENU_CARDS = [
  {
    id: "hero",
    num: "00",
    title: "MISSION OVERVIEW",
    subtitle: "Ringkasan Eksekutif & KPI Baseline v1.0",
    question: "INTRO",
  },
  {
    id: "charter",
    num: "01",
    title: "PROJECT CHARTER",
    subtitle: "Identitas, Scope Boundary & Audit 7 Aturan",
    question: "WHY",
  },
  {
    id: "wbs-gantt",
    num: "02",
    title: "WBS & 24W GANTT",
    subtitle: "7 Fase, 21 Aktivitas & Jalur Kritis M1–M7",
    question: "WHAT & WHEN",
  },
  {
    id: "financials",
    num: "03",
    title: "COST & FINANCIALS",
    subtitle: "Rp180 Jt Baseline & Simulator NPV / IRR",
    question: "HOW MUCH",
  },
  {
    id: "resource-raci",
    num: "04",
    title: "ORG & RACI MATRIX",
    subtitle: "5 Personel (4 Internal + EXT-01) · 1.172 Jam",
    question: "WHO",
  },
  {
    id: "risk",
    num: "05",
    title: "RISK MATRIX 5×5",
    subtitle: "6 Risiko Utama, Mitigasi & Kontingensi",
    question: "WHAT IF",
  },
  {
    id: "digital-twin",
    num: "06",
    title: "DIGITAL TWIN LAB",
    subtitle: "Optik Laser, Skematik Isometrik & Fisika Kursor",
    question: "SIMULATION",
  },
  {
    id: "change-request",
    num: "07",
    title: "TRACEABILITY & CR-01",
    subtitle: "Ketertelusuran Silang & Update Plan CCB",
    question: "CHANGE",
  },
];

// Bespoke minimalist Zajno-style fine line-art SVG emblem per chapter card
function CardArtwork({ num }) {
  const stroke = "currentColor";
  switch (num) {
    case "00":
      return (
        <svg viewBox="0 0 180 120" className="w-full h-28 opacity-80 group-hover:opacity-100 transition-opacity">
          <line x1="10" y1="60" x2="170" y2="60" stroke={stroke} strokeWidth="1" strokeOpacity="0.4" />
          <circle cx="90" cy="60" r="34" fill="none" stroke={stroke} strokeWidth="1.2" />
          <circle cx="90" cy="60" r="5" fill="#38bdf8" />
        </svg>
      );
    case "01":
      return (
        <svg viewBox="0 0 180 120" className="w-full h-28 opacity-80 group-hover:opacity-100 transition-opacity">
          <rect x="34" y="20" width="112" height="80" rx="10" fill="none" stroke={stroke} strokeWidth="1.2" />
          <line x1="50" y1="42" x2="130" y2="42" stroke={stroke} strokeWidth="1" strokeOpacity="0.6" />
          <line x1="50" y1="60" x2="112" y2="60" stroke={stroke} strokeWidth="1" strokeOpacity="0.4" />
          <line x1="50" y1="78" x2="96" y2="78" stroke="#38bdf8" strokeWidth="1.5" />
        </svg>
      );
    case "02":
      return (
        <svg viewBox="0 0 180 120" className="w-full h-28 opacity-80 group-hover:opacity-100 transition-opacity">
          <line x1="20" y1="30" x2="72" y2="30" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="52" y1="50" x2="115" y2="50" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="88" y1="70" x2="144" y2="70" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="120" y1="90" x2="162" y2="90" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="144,65 149,70 144,75 139,70" fill="#ef4444" />
        </svg>
      );
    case "03":
      return (
        <svg viewBox="0 0 180 120" className="w-full h-28 opacity-80 group-hover:opacity-100 transition-opacity">
          <line x1="20" y1="70" x2="160" y2="70" stroke={stroke} strokeWidth="1" strokeOpacity="0.4" />
          <rect x="30" y="70" width="16" height="34" rx="2" fill="#ef4444" fillOpacity="0.8" />
          <rect x="60" y="52" width="16" height="18" rx="2" fill="#38bdf8" fillOpacity="0.7" />
          <rect x="86" y="42" width="16" height="28" rx="2" fill="#38bdf8" fillOpacity="0.85" />
          <rect x="112" y="30" width="16" height="40" rx="2" fill="#38bdf8" />
          <rect x="138" y="20" width="16" height="50" rx="2" fill="#10b981" />
        </svg>
      );
    case "04":
      return (
        <svg viewBox="0 0 180 120" className="w-full h-28 opacity-80 group-hover:opacity-100 transition-opacity">
          <circle cx="90" cy="28" r="11" fill="none" stroke="#38bdf8" strokeWidth="1.4" />
          <line x1="90" y1="39" x2="90" y2="58" stroke={stroke} strokeWidth="1" strokeOpacity="0.5" />
          <line x1="36" y1="58" x2="144" y2="58" stroke={stroke} strokeWidth="1" strokeOpacity="0.5" />
          {[36, 72, 108, 144].map((x) => (
            <g key={x}>
              <line x1={x} y1="58" x2={x} y2="74" stroke={stroke} strokeWidth="1" strokeOpacity="0.5" />
              <circle cx={x} cy="84" r="9" fill="none" stroke={stroke} strokeWidth="1.2" />
            </g>
          ))}
        </svg>
      );
    case "05":
      return (
        <svg viewBox="0 0 180 120" className="w-full h-28 opacity-80 group-hover:opacity-100 transition-opacity">
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={46 + c * 22}
                y={18 + r * 21}
                width="18"
                height="17"
                rx="3"
                fill={r === 0 && c >= 2 ? "rgba(239,68,68,0.45)" : "none"}
                stroke={stroke}
                strokeWidth="1"
                strokeOpacity="0.55"
              />
            ))
          )}
        </svg>
      );
    case "06":
      return (
        <svg viewBox="0 0 180 120" className="w-full h-28 opacity-80 group-hover:opacity-100 transition-opacity">
          <line x1="56" y1="22" x2="56" y2="98" stroke={stroke} strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="90" y1="22" x2="90" y2="98" stroke={stroke} strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="124" y1="22" x2="124" y2="98" stroke="#38bdf8" strokeWidth="1.4" strokeDasharray="4 4" />
          <polygon points="34,20 22,98 46,98" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" strokeWidth="1" />
          <circle cx="34" cy="20" r="3" fill="#fdfcfa" />
          <circle cx="72" cy="54" r="3" fill="#38bdf8" />
          <circle cx="106" cy="70" r="3" fill="#f59e0b" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 180 120" className="w-full h-28 opacity-80 group-hover:opacity-100 transition-opacity">
          <path d="M26 76 C60 76, 66 38, 108 38 L150 38" fill="none" stroke="#10b981" strokeWidth="1.6" />
          <path d="M26 76 L150 76" fill="none" stroke={stroke} strokeWidth="1.1" strokeOpacity="0.45" />
          <circle cx="26" cy="76" r="4" fill={stroke} />
          <circle cx="150" cy="38" r="4" fill="#10b981" />
          <circle cx="150" cy="76" r="3.5" fill="none" stroke={stroke} strokeWidth="1.2" />
        </svg>
      );
  }
}

export default function Navbar({
  activeSection = SECTIONS_RAIL[0],
  isLight = false,
  presentationActive = false,
  onTogglePresentation,
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });

  // Subtle interactive cursor-tracking optical sensor eyes (Zajno twin-eye homage!)
  useEffect(() => {
    const onMove = (e) => {
      const nx = (e.clientX / (window.innerWidth || 1440) - 0.5) * 4.2;
      const ny = (e.clientY / (window.innerHeight || 900) - 0.5) * 4.2;
      setPupilOffset({ x: nx, y: ny });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // Lock body scroll when full-screen card menu is open + Esc to close
  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  const pillSurface = drawerOpen
    ? "bg-[#0c0b0b]/90 text-[#fdfcfa] border-[#fdfcfa]/35"
    : isLight
    ? "bg-[#fdfcfa]/88 text-[#0c0b0b] border-[#0c0b0b]/25 shadow-[0_4px_20px_rgba(12,11,11,0.06)]"
    : "bg-[#0c0b0b]/78 text-[#fdfcfa] border-[#fdfcfa]/25 shadow-[0_4px_20px_rgba(0,0,0,0.45)]";

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-[60] pointer-events-none py-3.5 sm:py-4">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-3">
          {/* Left: Interactive Dual-Lens Optical Eyes + Brand Pill + Morphing Section Breadcrumb Pill */}
          <div className="flex items-center gap-2 sm:gap-2.5 pointer-events-auto min-w-0">
            {/* Dual Optical Sensor Lenses (Zajno twin eyes engineering twist) */}
            <a
              href="#hero"
              onClick={() => {
                setDrawerOpen(false);
                playTick("click");
              }}
              aria-label="Kembali ke atas — Microplastic Hunter"
              className="flex items-center gap-1 shrink-0 group"
            >
              {[0, 1].map((eye) => (
                <span
                  key={eye}
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border flex items-center justify-center transition-colors duration-300 backdrop-blur-md ${pillSurface}`}
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full transition-transform duration-150 ${
                      drawerOpen
                        ? "bg-[#38bdf8]"
                        : isLight
                        ? "bg-[#0c0b0b]"
                        : "bg-[#38bdf8]"
                    }`}
                    style={{
                      transform: `translate(${pupilOffset.x}px, ${pupilOffset.y}px)`,
                    }}
                  />
                </span>
              ))}
            </a>

            {/* Brand Pill */}
            <a
              href="#hero"
              onMouseEnter={() => playTick("hover")}
              onClick={() => {
                setDrawerOpen(false);
                playTick("click");
              }}
              className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full border backdrop-blur-md font-[family-name:var(--font-mono)] text-[11px] sm:text-xs font-semibold tracking-[0.12em] transition-all duration-300 hover:underline underline-offset-4 whitespace-nowrap ${pillSurface}`}
            >
              mph.2026
            </a>

            {/* Zajno Adaptive Contextual Breadcrumb Pill (always high contrast across transitions) */}
            {!drawerOpen && (
              <a
                href={`#${activeSection.id}`}
                onMouseEnter={() => playTick("hover")}
                className={`hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full border backdrop-blur-md font-[family-name:var(--font-mono)] text-[11px] tracking-[0.1em] transition-all duration-300 whitespace-nowrap ${
                  isLight
                    ? "bg-[#0c0b0b] text-[#fdfcfa] border-[#0c0b0b]"
                    : "bg-[#0c0b0b]/85 text-[#fdfcfa] border-[#fdfcfa]/30 hover:border-[#fdfcfa]/65"
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />
                <span>
                  {activeSection.num} · {activeSection.short}
                </span>
              </a>
            )}
          </div>

          {/* Right: Mode Sidang Pill + Menu/Close Pill */}
          <div className="flex items-center gap-2 sm:gap-2.5 pointer-events-auto shrink-0">
            {onTogglePresentation && !drawerOpen && (
              <button
                type="button"
                onMouseEnter={() => playTick("hover")}
                onClick={() => {
                  playTick("click");
                  onTogglePresentation();
                }}
                title="Mode Presentasi Sidang (Panah Kiri/Kanan)"
                className={`hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full border backdrop-blur-md font-[family-name:var(--font-mono)] text-[11px] tracking-[0.1em] transition-all duration-300 cursor-pointer whitespace-nowrap ${
                  presentationActive
                    ? "bg-[#38bdf8] text-[#0c0b0b] border-[#38bdf8] font-bold"
                    : pillSurface + " hover:underline underline-offset-4"
                }`}
              >
                <Presentation className="w-3.5 h-3.5" />
                <span>{presentationActive ? "sidang aktif" : "mode sidang"}</span>
              </button>
            )}

            <button
              type="button"
              onMouseEnter={() => playTick("hover")}
              onClick={() => {
                playTick("click");
                setDrawerOpen((o) => !o);
              }}
              aria-label={drawerOpen ? "Tutup Menu Indeks" : "Buka Menu Indeks"}
              style={drawerOpen ? { backgroundColor: "#fdfcfa", color: "#0c0b0b", borderColor: "#fdfcfa" } : undefined}
              className={`inline-flex items-center gap-2 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full border backdrop-blur-md font-[family-name:var(--font-mono)] text-[11px] sm:text-xs font-medium tracking-[0.1em] transition-all duration-300 hover:underline underline-offset-4 cursor-pointer whitespace-nowrap ${
                drawerOpen ? "font-bold" : pillSurface
              }`}
            >
              <span>{drawerOpen ? "close" : "menu"}</span>
              {drawerOpen ? (
                <X className="w-3.5 h-3.5" />
              ) : (
                <span className="flex flex-col gap-[3px] w-3.5">
                  <span className="block h-[1.5px] w-full bg-current" />
                  <span className="block h-[1.5px] w-full bg-current" />
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Zajno-Inspired Full-Screen Horizontal Numbered Card Menu Overlay (#0c0b0b) */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigasi Indeks Bab Microplastic Hunter"
          className="fixed inset-0 z-[55] bg-[#0c0b0b]/98 backdrop-blur-xl text-[#fdfcfa] flex flex-col justify-between pt-24 pb-8 px-6 lg:px-12 overflow-y-auto"
        >
          <div className="max-w-[1440px] w-full mx-auto flex flex-col gap-6 my-auto">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.2em] text-[#38bdf8] mb-1">
                  INDEX DECK // MPH-2026-01 (SLIDE 6 FLOW)
                </div>
                <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold uppercase tracking-wider">
                  NAVIGASI DELIVERABLE{" "}
                  <span className="font-[family-name:var(--font-serif)] italic font-normal normal-case text-[#fdfcfa]/75">
                    — geser horizontal untuk memilih bab
                  </span>
                </h2>
              </div>

              {onTogglePresentation && (
                <button
                  type="button"
                  onClick={() => {
                    playTick("click");
                    setDrawerOpen(false);
                    onTogglePresentation();
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#38bdf8]/60 bg-[#38bdf8]/10 text-[#38bdf8] hover:bg-[#38bdf8] hover:text-[#0c0b0b] transition-all font-[family-name:var(--font-mono)] text-xs cursor-pointer"
                >
                  <Presentation className="w-3.5 h-3.5" />
                  <span>{presentationActive ? "MATIKAN MODE SIDANG" : "AKTIFKAN MODE SIDANG"}</span>
                </button>
              )}
            </div>

            {/* Horizontal Numbered Card Track (00 - 07) */}
            <div className="flex gap-4 sm:gap-5 overflow-x-auto pb-4 pt-2 snap-x snap-mandatory">
              {MENU_CARDS.map((card) => {
                const isCurrent = activeSection.id === card.id;
                return (
                  <a
                    key={card.id}
                    href={`#${card.id}`}
                    onMouseEnter={() => playTick("hover")}
                    onClick={() => {
                      playTick("click");
                      setDrawerOpen(false);
                    }}
                    className={`group relative shrink-0 w-[235px] sm:w-[255px] h-[340px] sm:h-[370px] rounded-2xl border p-5 flex flex-col justify-between overflow-hidden snap-start transition-all duration-300 ${
                      isCurrent
                        ? "border-[#38bdf8] bg-[#141720]"
                        : "border-[#fdfcfa]/20 bg-[#111114] hover:border-[#fdfcfa] hover:-translate-y-1"
                    }`}
                  >
                    {/* Zajno Iconic Top-Right Quarter-Circle Index Badge */}
                    <span className="quarter-badge-dark">{card.num}</span>

                    <div className="pr-9 space-y-2">
                      <span className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.18em] text-[#38bdf8]">
                        {card.question}
                      </span>
                      <div className="font-[family-name:var(--font-display)] text-2xl font-bold uppercase tracking-wide leading-tight text-[#fdfcfa]">
                        {card.title}
                      </div>
                      <p className="text-xs text-[#a3a3ad] leading-relaxed">{card.subtitle}</p>
                    </div>

                    <div className="my-2 text-[#fdfcfa]/85">
                      <CardArtwork num={card.num} />
                    </div>

                    <div className="pt-3 border-t border-[#fdfcfa]/12 flex items-center justify-between font-[family-name:var(--font-mono)] text-[11px] text-[#fdfcfa]/75 group-hover:text-[#fdfcfa]">
                      <span className="group-hover:underline underline-offset-4">Buka Seksi</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Bottom Utility Strip: Downloads + Compliance */}
          <div className="max-w-[1440px] w-full mx-auto pt-6 border-t border-[#fdfcfa]/15 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.16em] text-[#a3a3ad] mr-1">
                UNDUH BASELINE:
              </span>
              <a
                href="./assets/MPH-2026-01_Gantt_Chart_24_Minggu.pdf"
                download
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#fdfcfa]/25 hover:border-[#fdfcfa] text-xs font-[family-name:var(--font-mono)] transition"
              >
                <Download className="w-3.5 h-3.5 text-[#38bdf8]" />
                <span>GANTT PDF</span>
              </a>
              <a
                href="./assets/MPH-2026-01_Gantt_Chart_24_Minggu.png"
                download
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#fdfcfa]/25 hover:border-[#fdfcfa] text-xs font-[family-name:var(--font-mono)] transition"
              >
                <ImageIcon className="w-3.5 h-3.5 text-[#38bdf8]" />
                <span>GANTT PNG</span>
              </a>
              <a
                href="./assets/MPH-2026-01_Integrated_Project_Plan_v1.0.md"
                download
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#fdfcfa]/25 hover:border-[#fdfcfa] text-xs font-[family-name:var(--font-mono)] transition"
              >
                <FileText className="w-3.5 h-3.5 text-[#38bdf8]" />
                <span>PROJECT PLAN .MD</span>
              </a>
            </div>

            <div className="flex items-center gap-2 text-[#10b981] text-xs font-[family-name:var(--font-mono)]">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>TELKOM UNIVERSITY • KELOMPOK 5 • DR. I KETUT AGUNG ENRIKO</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
