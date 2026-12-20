import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  BookOpen,
  CheckCircle2,
  Eye,
  Maximize2,
  Play,
  Sliders,
  TrendingUp,
  X,
} from "lucide-react";
import SlideShell from "../components/SlideShell";
import { AnimatedNumber } from "../components/InteractivePrimitives";
import {
  FINANCIAL_PRESETS,
  MILESTONES,
  WBS_ACTIVITIES,
  WBS_PHASES,
} from "../data/projectData";

/* Exact Financial Calculator for Live What-If Simulator (Slide 08) */
function computeFinancials(c0, cfs, r = 0.1) {
  const cum = [-c0];
  let sumPv = 0;
  cfs.forEach((cf, i) => {
    cum.push(cum[cum.length - 1] + cf);
    sumPv += cf / Math.pow(1 + r, i + 1);
  });
  const npv = sumPv - c0;
  const totalCf = cfs.reduce((a, b) => a + b, 0);
  const roi = ((totalCf - c0) / c0) * 100;

  // Exact IRR via binary search (robust for monotonic cash flows)
  let lo = -0.5;
  let hi = 2.0;
  for (let iter = 0; iter < 50; iter++) {
    const mid = (lo + hi) / 2;
    let npvMid = -c0;
    cfs.forEach((cf, i) => {
      npvMid += cf / Math.pow(1 + mid, i + 1);
    });
    if (npvMid > 0) lo = mid;
    else hi = mid;
  }
  const irr = ((lo + hi) / 2) * 100;

  // Exact Payback crossing
  let pbp = 5.0;
  let recovered = false;
  for (let yr = 1; yr <= 5; yr++) {
    if (cum[yr] >= 0) {
      const prev = cum[yr - 1];
      const gain = cfs[yr - 1];
      pbp = yr - 1 + Math.abs(prev) / gain;
      recovered = true;
      break;
    }
  }
  return { cum, npv, irr, roi, pbp, recovered, totalCf, sumPv };
}

/* ============================================================================
   SLIDE 05 — DELIVERABLE 2A: WBS 3-LEVEL SPOTLIGHT EXPLORER
   ============================================================================ */
export function Slide05Wbs({ meta, onOpenQa }) {
  const [selectedPhaseId, setSelectedPhaseId] = useState("4.0");
  const activePhase = WBS_PHASES.find((p) => p.id === selectedPhaseId) || WBS_PHASES[0];
  const acts = useMemo(
    () => WBS_ACTIVITIES.filter((a) => a.phase === selectedPhaseId),
    [selectedPhaseId]
  );

  const getA = (raci) => {
    const map = { spn: "SPN-01", p1: "P-01", p2: "P-02", p3: "P-03", p4: "P-04", ext: "EXT-01" };
    const found = Object.entries(raci).find(([, val]) => val === "A");
    return found ? map[found[0]] : "P-01";
  };

  return (
    <SlideShell
      bg={meta.bg}
      bgOpacity={0.16}
      code={meta.code}
      tag={meta.tag}
      title="WORK BREAKDOWN STRUCTURE:"
      accentWord="7 Fase · 21 Aktivitas"
      rightSlot={
        <button
          type="button"
          onClick={onOpenQa}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.05] hover:bg-[#38bdf8]/20 border border-white/12 font-[family-name:var(--font-mono)] text-[10.5px] text-[#38bdf8] cursor-pointer"
        >
          <BookOpen className="w-3.5 h-3.5" /> Ringkasan Biaya 7 Fase (D)
        </button>
      }
    >
      <div className="flex-1 min-h-0 flex flex-col justify-between gap-6">
        {/* 7-Phase Interactive Ribbon */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {WBS_PHASES.map((p) => {
            const active = p.id === selectedPhaseId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedPhaseId(p.id)}
                className={`keynote-card-interactive rounded-2xl p-4 text-left cursor-pointer flex flex-col justify-between min-h-[120px] ${
                  active ? "keynote-spotlight-active" : "opacity-65 hover:opacity-100"
                }`}
              >
                <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-xs">
                  <span className="font-bold" style={{ color: p.color }}>
                    {p.id}
                  </span>
                  <span className="text-[10px] text-slate-400">{p.weeks}</span>
                </div>
                <div className="my-2 font-[family-name:var(--font-display)] text-base font-bold uppercase leading-tight text-white">
                  {p.name}
                </div>
                <div className="font-[family-name:var(--font-mono)] text-xs font-bold" style={{ color: p.color }}>
                  Rp{p.budget / 1e6} Jt
                </div>
              </button>
            );
          })}
        </div>

        {/* Clean Spotlight Phase Stage */}
        <div className="keynote-card rounded-2xl p-6 flex-1 min-h-0 flex flex-col justify-between">
          <div className="flex flex-wrap items-end justify-between gap-3 pb-4 border-b border-white/10">
            <div>
              <div className="font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.18em] uppercase text-[#38bdf8]">
                SPOTLIGHT FASE {activePhase.id} · {activePhase.dates}
              </div>
              <h3 className="mt-1 font-[family-name:var(--font-display)] text-3xl font-bold uppercase text-white">
                {activePhase.name}
              </h3>
            </div>
            <div className="flex items-center gap-3 font-[family-name:var(--font-mono)] text-xs">
              <span className="px-3 py-1 rounded-full bg-white/[0.06] text-slate-200">
                {acts.length} Paket Kerja
              </span>
              <span
                className="px-3.5 py-1 rounded-full font-bold bg-white/[0.08]"
                style={{ color: activePhase.color }}
              >
                Alokasi: Rp{activePhase.budget / 1e6} Juta
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-auto py-4">
            {acts.map((act) => (
              <div
                key={act.code}
                className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col justify-between gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#38bdf8]">
                      {act.code}
                    </span>
                    <span className="font-semibold text-base text-white truncate">{act.name}</span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {act.critical && (
                      <span className="font-[family-name:var(--font-mono)] text-[9.5px] px-2 py-0.5 rounded-full bg-[#f43f5e]/20 text-[#fda4af] font-bold">
                        CRITICAL
                      </span>
                    )}
                    {act.milestone && (
                      <span className="font-[family-name:var(--font-mono)] text-[9.5px] px-2 py-0.5 rounded-full bg-[#38bdf8]/20 text-[#7dd3fc] font-bold">
                        {act.milestone}
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-sm text-slate-300">{act.output}</div>
                <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[11px] text-slate-400 pt-2 border-t border-white/8">
                  <span>W{act.startW}–W{act.endW}</span>
                  <span>
                    Lead (A): <strong className="text-[#fda4af]">{getA(act.raci)}</strong>
                  </span>
                  <span className="text-[#22d3ee] font-bold">Rp{act.budget / 1e6} Jt</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 06 — DELIVERABLE 2B: TIMELINE 24 MINGGU & CRITICAL PATH SPOTLIGHT
   ============================================================================ */
export function Slide06Gantt({ meta }) {
  const [zoomOpen, setZoomOpen] = useState(false);
  const [cpOnly, setCpOnly] = useState(false);

  useEffect(() => {
    if (!zoomOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setZoomOpen(false);
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [zoomOpen]);

  const phaseSpans = [
    { id: "1.0", name: "Initiation", start: 1, end: 3, cp: true, milestone: "M1 (W2)", color: "#38bdf8" },
    { id: "2.0", name: "Research & Requirements", start: 3, end: 8, cp: true, milestone: "M2 (W8)", color: "#22d3ee" },
    { id: "3.0", name: "Conceptual Design", start: 9, end: 15, cp: true, milestone: "M3 (W15)", color: "#2dd4bf" },
    { id: "4.0", name: "Digital Modeling & Sim", start: 12, end: 22, cp: true, milestone: "M4–M5", color: "#818cf8" },
    { id: "5.0", name: "Feasibility Analysis", start: 16, end: 23, cp: true, milestone: "M6 (W23)", color: "#a78bfa" },
    { id: "6.0", name: "Risk & External Review", start: 15, end: 22, cp: false, milestone: "EXT-01", color: "#f59e0b" },
    { id: "7.0", name: "Documentation & Closing", start: 21, end: 24, cp: true, milestone: "M7 (W24)", color: "#10b981" },
  ];

  const months = ["SEP '26", "OKT '26", "NOV '26", "DES '26", "JAN '27", "FEB '27"];

  return (
    <SlideShell
      bg={meta.bg}
      bgOpacity={0.16}
      code={meta.code}
      tag={meta.tag}
      title="TIMELINE 24 MINGGU &"
      accentWord="Critical Path"
      rightSlot={
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCpOnly((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border font-[family-name:var(--font-mono)] text-[10.5px] cursor-pointer transition-colors ${
              cpOnly
                ? "bg-[#f43f5e]/25 border-[#f43f5e]/60 text-[#fda4af] font-bold"
                : "bg-white/[0.05] border-white/12 text-slate-300 hover:text-white"
            }`}
          >
            <Eye className="w-3.5 h-3.5" /> {cpOnly ? "Jalur Kritis Aktif" : "Sorot Jalur Kritis"}
          </button>
          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#38bdf8]/20 hover:bg-[#38bdf8]/35 border border-[#38bdf8]/55 text-white font-[family-name:var(--font-mono)] text-[10.5px] uppercase tracking-wider transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5 text-[#38bdf8]" /> Zoom HD Gantt (21 WBS)
          </button>
        </div>
      }
    >
      <div className="flex-1 min-h-0 flex flex-col justify-between gap-5">
        <div className="keynote-card rounded-2xl p-5 flex-1 flex flex-col justify-between">
          {/* Month Headers */}
          <div className="grid grid-cols-12 gap-3 pb-3 border-b border-white/10 items-center">
            <div className="col-span-4 lg:col-span-3 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.16em] text-slate-400 uppercase">
              FASE WBS
            </div>
            <div className="col-span-8 lg:col-span-9 grid grid-cols-6 gap-1.5">
              {months.map((m) => (
                <div
                  key={m}
                  className="text-center py-1 rounded-lg bg-white/[0.04] font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#38bdf8]"
                >
                  {m}
                </div>
              ))}
            </div>
          </div>

          {/* 7 Clean Bars */}
          <div className="flex-1 flex flex-col justify-around py-3 gap-2">
            {phaseSpans.map((p) => {
              const leftPct = ((p.start - 1) / 24) * 100;
              const widthPct = ((p.end - p.start + 1) / 24) * 100;
              const dimmed = cpOnly && !p.cp;
              return (
                <div
                  key={p.id}
                  className={`grid grid-cols-12 gap-3 items-center transition-opacity duration-300 ${
                    dimmed ? "opacity-25" : "opacity-100"
                  }`}
                >
                  <div className="col-span-4 lg:col-span-3 pr-2 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-[family-name:var(--font-mono)] text-xs font-bold" style={{ color: p.color }}>
                        {p.id}
                      </span>
                      <span className="text-sm font-semibold text-white truncate">{p.name}</span>
                    </div>
                  </div>
                  <div className="col-span-8 lg:col-span-9 relative h-8 rounded-lg bg-white/[0.03] border border-white/[0.07] overflow-hidden">
                    {[16.66, 33.33, 50, 66.66, 83.33].map((pos) => (
                      <div key={pos} className="absolute top-0 bottom-0 w-px bg-white/[0.07]" style={{ left: `${pos}%` }} />
                    ))}
                    <div
                      className="absolute top-1 bottom-1 rounded-md flex items-center justify-between px-3 font-[family-name:var(--font-mono)] text-[11px] font-bold text-white transition-all duration-300"
                      style={{
                        left: `${leftPct}%`,
                        width: `${widthPct}%`,
                        background:
                          p.cp && cpOnly
                            ? "linear-gradient(90deg, #f43f5e 0%, #fb7185 100%)"
                            : p.cp
                              ? `linear-gradient(90deg, ${p.color}cc 0%, #f43f5ecc 100%)`
                              : `${p.color}bb`,
                        boxShadow: p.cp && cpOnly ? "0 0 20px rgba(244,63,94,0.45)" : "none",
                      }}
                    >
                      <span className="truncate">W{p.start}–W{p.end}</span>
                      <span className="hidden sm:inline text-[10px] opacity-90">{p.milestone}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Minimal Legend */}
          <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 font-[family-name:var(--font-mono)] text-[10.5px] text-slate-400">
            <div className="flex flex-wrap items-center gap-2">
              {MILESTONES.map((m) => (
                <span key={m.code} className="px-2 py-0.5 rounded bg-white/[0.04] text-slate-300">
                  <strong className="text-[#38bdf8]">◆ {m.code}</strong> W{m.week}
                </span>
              ))}
            </div>
            <span className="text-[#fda4af]">Jalur Kritis = Zero Slack (24 Minggu Penuh)</span>
          </div>
        </div>

        {/* Critical Path Highlight Strip */}
        <div className="keynote-card rounded-2xl px-6 py-4 border-l-2 border-l-[#f43f5e] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.16em] text-[#fda4af] uppercase">
              CRITICAL PATH A (UTAMA)
            </div>
            <div className="mt-1 font-[family-name:var(--font-mono)] text-xs sm:text-sm text-white">
              1.1 → 1.3 → 2.1 → 2.3 (M2) → 3.1 → 3.2 (M3) → 4.2 (M4) → 4.4 (M5) → 5.3 (M6) → 7.2 (M7)
            </div>
          </div>
          <span className="shrink-0 font-[family-name:var(--font-mono)] text-xs text-slate-400">
            + Path B: 4.2 → 7.1 → 7.2
          </span>
        </div>
      </div>

      {/* HD Gantt PNG Portal Lightbox */}
      {zoomOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[999] bg-black/94 backdrop-blur-md p-4 sm:p-8 flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Zoom HD Gantt Chart 24 Minggu"
            onClick={(e) => {
              if (e.target === e.currentTarget) setZoomOpen(false);
            }}
          >
            <div className="max-w-7xl w-full mx-auto flex items-center justify-between pb-3 mb-3 border-b border-white/15">
              <div className="font-[family-name:var(--font-display)] text-xl font-bold uppercase text-white">
                GANTT CHART HD 24 MINGGU — DETAIL 21 AKTIVITAS WBS (MPH-2026-01)
              </div>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 border border-white/20 text-xs font-[family-name:var(--font-mono)] text-white cursor-pointer"
              >
                <X className="w-4 h-4" /> TUTUP (ESC)
              </button>
            </div>
            <div className="max-w-7xl w-full mx-auto flex-1 min-h-0 overflow-auto rounded-xl border border-white/15 bg-[#050810] p-2 flex items-center justify-center">
              <img
                src="/assets/MPH-2026-01_Gantt_Chart_24_Minggu.png"
                alt="Gantt Chart 24 Minggu MPH-2026-01"
                className="max-w-full max-h-full object-contain rounded"
              />
            </div>
          </div>,
          document.body
        )}
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 07 — DELIVERABLE 3A: BUDGET Rp180 JT & ANIMATED 5-YEAR TCO DONUT
   ============================================================================ */
export function Slide07CostTco({ meta, onOpenQa }) {
  const [tcoView, setTcoView] = useState("pilot"); // pilot | study

  const tco =
    tcoView === "pilot"
      ? {
          label: "5-Year TCO Pilot IPAL (Model B)",
          num: 805.56,
          formula: "(CAPEX Rp450 Jt + OPEX 5 Thn Rp275 Jt) ÷ 0,90",
          segments: [
            { label: "CAPEX Pilot IPAL & IoT", val: "Rp450 Jt", pct: 55.86, color: "#38bdf8" },
            { label: "OPEX 5 Tahun (5 × Rp55 Jt)", val: "Rp275 Jt", pct: 34.14, color: "#818cf8" },
            { label: "Contingency Reserve (10%)", val: "Rp80,56 Jt", pct: 10.0, color: "#f59e0b" },
          ],
        }
      : {
          label: "5-Year TCO Proyek Studi Digital",
          num: 210.0,
          formula: "CAPEX Rp26 Jt + OPEX Rp139 Jt + Cloud 5 Thn Rp30 Jt + Reserve Rp15 Jt",
          segments: [
            { label: "OPEX Tim, Riset & EXT-01", val: "Rp139 Jt", pct: 66.19, color: "#22d3ee" },
            { label: "OPEX Cloud 5 Tahun", val: "Rp30 Jt", pct: 14.29, color: "#818cf8" },
            { label: "CAPEX Digital & Lisensi", val: "Rp26 Jt", pct: 12.38, color: "#38bdf8" },
            { label: "Contingency Reserve", val: "Rp15 Jt", pct: 7.14, color: "#f59e0b" },
          ],
        };

  const C = 2 * Math.PI * 74;
  let cumulative = 0;

  return (
    <SlideShell
      bg={meta.bg}
      bgOpacity={0.16}
      code={meta.code}
      tag={meta.tag}
      title="ANGGARAN Rp180 JUTA &"
      accentWord="5-Year TCO"
      rightSlot={
        <div className="inline-flex rounded-full p-0.5 bg-white/[0.06] border border-white/12 font-[family-name:var(--font-mono)] text-[10px]">
          <button
            type="button"
            onClick={() => setTcoView("pilot")}
            className={`px-3 py-1 rounded-full cursor-pointer transition-colors ${
              tcoView === "pilot" ? "bg-[#38bdf8] text-black font-bold" : "text-slate-300"
            }`}
          >
            Pilot Model B (Rp805,56 Jt)
          </button>
          <button
            type="button"
            onClick={() => setTcoView("study")}
            className={`px-3 py-1 rounded-full cursor-pointer transition-colors ${
              tcoView === "study" ? "bg-[#38bdf8] text-black font-bold" : "text-slate-300"
            }`}
          >
            Studi Digital (Rp210 Jt)
          </button>
        </div>
      }
    >
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left 6 Cols: 3 Clean Stacked Budget Pillars */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-4">
          <div className="space-y-3.5 flex-1 flex flex-col justify-center">
            {[
              {
                tag: "OPEX STUDI · 77,22%",
                val: 139,
                title: "SDM Internal (4 Orang), Riset & EXT-01",
                desc: "P-01 Rp34 Jt · 3 Specialist Rp90 Jt · Komputasi Rp9 Jt · EXT-01 Rp6 Jt",
                color: "#22d3ee",
              },
              {
                tag: "CAPEX DIGITAL · 14,44%",
                val: 26,
                title: "Aset Software & Engine Simulasi",
                desc: "CAD/Proses Rp6 Jt · Engine Simulasi Rp14 Jt · Modul Dashboard Rp6 Jt",
                color: "#38bdf8",
              },
              {
                tag: "CONTINGENCY RESERVE · 8,33%",
                val: 15,
                title: "Cadangan Risiko Terkendali",
                desc: "9,09% dari subtotal WBS Rp165 Jt — menjaga jadwal & kualitas review",
                color: "#f59e0b",
              },
            ].map((b) => (
              <div key={b.tag} className="keynote-card rounded-2xl p-5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div
                    className="font-[family-name:var(--font-mono)] text-[10px] font-bold tracking-[0.14em] uppercase"
                    style={{ color: b.color }}
                  >
                    {b.tag}
                  </div>
                  <div className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold uppercase text-white">
                    {b.title}
                  </div>
                  <div className="mt-1 text-xs text-slate-400">{b.desc}</div>
                </div>
                <div
                  className="shrink-0 font-[family-name:var(--font-display)] text-4xl font-bold"
                  style={{ color: b.color }}
                >
                  <AnimatedNumber value={b.val} prefix="Rp" suffix=" Jt" />
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-[#38bdf8]/10 border border-[#38bdf8]/30 px-4 py-3 flex items-center justify-between gap-3 text-xs text-slate-200">
            <span>
              <strong className="text-[#38bdf8]">Transparan:</strong> CAPEX Fisik Rp450 Jt murni objek simulasi WBS 5.2.
            </span>
            <button
              type="button"
              onClick={onOpenQa}
              className="shrink-0 font-[family-name:var(--font-mono)] text-[10px] text-[#38bdf8] hover:underline cursor-pointer"
            >
              Rincian 6 Pos (D) →
            </button>
          </div>
        </div>

        {/* Right 6 Cols: Giant Animated 5-Year TCO Donut */}
        <div className="lg:col-span-6 keynote-card rounded-2xl p-6 flex flex-col justify-between items-center">
          <div className="w-full text-center">
            <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.18em] text-[#38bdf8] uppercase">
              5-YEAR TOTAL COST OF OWNERSHIP (SLIDE 7 FORMULA)
            </div>
            <div className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold uppercase text-white">
              {tco.label}
            </div>
          </div>

          <div className="relative w-56 h-56 my-2">
            <svg viewBox="0 0 180 180" className="w-full h-full -rotate-90">
              <circle cx="90" cy="90" r="74" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="20" />
              {tco.segments.map((seg) => {
                const len = (seg.pct / 100) * C;
                const offset = -cumulative;
                cumulative += len;
                return (
                  <circle
                    key={seg.label}
                    cx="90"
                    cy="90"
                    r="74"
                    fill="none"
                    stroke={seg.color}
                    strokeWidth="20"
                    strokeDasharray={`${len - 3} ${C}`}
                    strokeDashoffset={offset}
                    className="transition-all duration-700"
                  />
                );
              })}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.16em] text-slate-400">
                5-YR TCO
              </span>
              <div className="font-[family-name:var(--font-display)] text-4xl font-bold text-white leading-none mt-1">
                <AnimatedNumber value={tco.num} decimals={2} prefix="Rp" suffix=" Jt" duration={550} />
              </div>
            </div>
          </div>

          <div className="w-full space-y-2">
            {tco.segments.map((seg) => (
              <div key={seg.label} className="flex items-center justify-between text-xs sm:text-sm">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: seg.color }} />
                  <span className="text-slate-200">{seg.label}</span>
                </div>
                <span className="font-[family-name:var(--font-mono)] font-bold text-white">
                  {seg.val} <span className="text-slate-400 font-normal">({seg.pct}%)</span>
                </span>
              </div>
            ))}
            <div className="pt-2.5 border-t border-white/10 text-center font-[family-name:var(--font-mono)] text-[10.5px] text-[#38bdf8]">
              {tco.formula}
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 08 — DELIVERABLE 3B: LIVE "WHAT-IF" CASH FLOW & FINANCIAL SIMULATOR
   ============================================================================ */
export function Slide08CashFlow({ meta, onOpenQa }) {
  const [modelKey, setModelKey] = useState("modelB"); // modelB | modelA
  const [scenarioKey, setScenarioKey] = useState("moderat"); // pesimis | moderat | optimis
  const [hoverIdx, setHoverIdx] = useState(null);
  const [animKey, setAnimKey] = useState(0);

  const preset = FINANCIAL_PRESETS[modelKey].scenarios[scenarioKey];
  const calc = useMemo(
    () => computeFinancials(preset.c0, preset.cfs, 0.1),
    [preset.c0, preset.cfs]
  );

  // Dynamic Y axis bounds so curve always fills smoothly
  const minVal = Math.min(...calc.cum);
  const maxVal = Math.max(...calc.cum);
  const yMin = Math.floor((minVal - 45) / 50) * 50;
  const yMax = Math.ceil((maxVal + 55) / 50) * 50;

  const W = 620;
  const H = 295;
  const padL = 56;
  const padR = 26;
  const padT = 26;
  const padB = 42;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const xOf = (idx) => padL + (idx / 5) * plotW;
  const yOf = (val) => padT + ((yMax - val) / (yMax - yMin)) * plotH;
  const zeroY = yOf(0);
  const pbpX = padL + (Math.min(5, calc.pbp) / 5) * plotW;

  const points = calc.cum.map((v, i) => ({ x: xOf(i), y: yOf(v), val: v, label: `Y${i}` }));
  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");

  const negPts = points.filter((p) => p.val <= 0);
  const deficitPath = [
    `M ${points[0].x} ${zeroY}`,
    ...negPts.map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`),
    `L ${pbpX.toFixed(1)} ${zeroY}`,
    "Z",
  ].join(" ");

  const posPts = points.filter((p) => p.val >= 0);
  const profitPath = calc.recovered
    ? [
        `M ${pbpX.toFixed(1)} ${zeroY}`,
        ...posPts.map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`),
        `L ${points[5].x} ${zeroY}`,
        "Z",
      ].join(" ")
    : "";

  const feasible = calc.npv > 0 && calc.irr > 10;

  return (
    <SlideShell
      bg={meta.bg}
      bgOpacity={0.16}
      code={meta.code}
      tag={meta.tag}
      title="WHAT-IF SIMULATOR:"
      accentWord="Cumulative Cash Flow"
      rightSlot={
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-full p-0.5 bg-white/[0.06] border border-white/12 font-[family-name:var(--font-mono)] text-[10px]">
            <button
              type="button"
              onClick={() => {
                setModelKey("modelB");
                setAnimKey((k) => k + 1);
              }}
              className={`px-2.5 py-1 rounded-full cursor-pointer transition-colors ${
                modelKey === "modelB" ? "bg-[#38bdf8] text-black font-bold" : "text-slate-300"
              }`}
            >
              Model B (Pilot)
            </button>
            <button
              type="button"
              onClick={() => {
                setModelKey("modelA");
                setAnimKey((k) => k + 1);
              }}
              className={`px-2.5 py-1 rounded-full cursor-pointer transition-colors ${
                modelKey === "modelA" ? "bg-[#38bdf8] text-black font-bold" : "text-slate-300"
              }`}
            >
              Model A (Studi)
            </button>
          </div>
          <button
            type="button"
            onClick={() => setAnimKey((k) => k + 1)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white/[0.05] hover:bg-[#38bdf8]/20 border border-white/12 text-[10px] font-[family-name:var(--font-mono)] text-[#38bdf8] cursor-pointer"
          >
            <Play className="w-3 h-3" /> Replay
          </button>
        </div>
      }
    >
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left 7 Cols: Interactive Motion Curve + Live What-If Scenario Bar */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4">
          {/* Scenario What-If Selector */}
          <div className="keynote-card rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.14em] text-[#38bdf8] uppercase">
              <Sliders className="w-3.5 h-3.5" /> UJI SKENARIO LIVE:
            </div>
            <div className="flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[10.5px]">
              {[
                { key: "pesimis", label: "Pesimis (72%)", color: "#f59e0b" },
                { key: "moderat", label: "Moderat · Baseline (85%)", color: "#38bdf8" },
                { key: "optimis", label: "Optimis (92%)", color: "#10b981" },
              ].map((sc) => {
                const active = scenarioKey === sc.key;
                return (
                  <button
                    key={sc.key}
                    type="button"
                    onClick={() => {
                      setScenarioKey(sc.key);
                      setAnimKey((k) => k + 1);
                    }}
                    className={`px-3 py-1 rounded-full border transition-all cursor-pointer ${
                      active
                        ? "bg-white text-black border-white font-bold shadow"
                        : "bg-white/[0.04] text-slate-300 border-white/12 hover:border-white/35"
                    }`}
                  >
                    {sc.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Large SVG Motion Cash Flow Curve */}
          <div className="keynote-card rounded-2xl p-5 flex-1 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-1">
              <span className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[10.5px] text-slate-300">
                <TrendingUp className="w-4 h-4 text-[#38bdf8]" />
                I₀ = Rp{preset.c0} Jt · {preset.efficiency}
              </span>
              <span className="font-[family-name:var(--font-mono)] text-[10.5px] text-slate-400">
                r = 10% · Rp Juta
              </span>
            </div>

            <svg
              key={`${modelKey}-${scenarioKey}-${animKey}`}
              viewBox={`0 0 ${W} ${H}`}
              className="w-full flex-1 max-h-[305px] block"
            >
              <defs>
                <linearGradient id="defGrad2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.06" />
                  <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.34" />
                </linearGradient>
                <linearGradient id="profGrad2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.05" />
                </linearGradient>
              </defs>

              {/* Y=0 Zero Line & Reference Lines */}
              {[yMin, Math.round(yMin / 2), 0, Math.round(yMax / 2), yMax].map((v) => {
                const y = yOf(v);
                return (
                  <g key={v}>
                    <line
                      x1={padL}
                      y1={y}
                      x2={W - padR}
                      y2={y}
                      stroke={v === 0 ? "rgba(248,250,252,0.48)" : "rgba(255,255,255,0.07)"}
                      strokeWidth={v === 0 ? 1.5 : 1}
                      strokeDasharray={v === 0 ? "5 4" : "none"}
                    />
                    <text
                      x={padL - 10}
                      y={y + 4}
                      textAnchor="end"
                      fill="rgba(248,250,252,0.5)"
                      fontSize="10.5"
                      fontFamily="monospace"
                    >
                      {v}
                    </text>
                  </g>
                );
              })}

              <path d={deficitPath} fill="url(#defGrad2)" />
              {profitPath && <path d={profitPath} fill="url(#profGrad2)" />}

              {/* Animated Glow Curve */}
              <path
                d={linePath}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="animate-draw-curve"
              />

              {/* Payback Crossing Marker */}
              {calc.recovered && (
                <g>
                  <circle cx={pbpX} cy={zeroY} r="10" fill="#facc15" opacity="0.22" />
                  <circle cx={pbpX} cy={zeroY} r="5" fill="#030509" stroke="#facc15" strokeWidth="2.5" />
                  <rect
                    x={Math.min(W - 148, Math.max(padL, pbpX - 66))}
                    y={zeroY - 38}
                    width="132"
                    height="24"
                    rx="7"
                    fill="#0a101d"
                    stroke="#facc15"
                    strokeWidth="1.2"
                  />
                  <text
                    x={Math.min(W - 82, Math.max(padL + 66, pbpX))}
                    y={zeroY - 22}
                    textAnchor="middle"
                    fill="#fde047"
                    fontSize="10.5"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    Payback ≈ {calc.pbp.toFixed(2).replace(".", ",")} thn
                  </text>
                </g>
              )}

              {/* Interactive Data Points */}
              {points.map((pt, i) => {
                const isPos = pt.val >= 0;
                const active = hoverIdx === i;
                return (
                  <g
                    key={pt.label}
                    onMouseEnter={() => setHoverIdx(i)}
                    onMouseLeave={() => setHoverIdx(null)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={active ? 7.5 : 5}
                      fill="#030509"
                      stroke={isPos ? "#10b981" : "#f43f5e"}
                      strokeWidth="2.6"
                    />
                    <text
                      x={pt.x}
                      y={H - 10}
                      textAnchor="middle"
                      fill={active ? "#ffffff" : "rgba(248,250,252,0.68)"}
                      fontSize="11"
                      fontWeight={active ? "700" : "400"}
                      fontFamily="monospace"
                    >
                      {pt.label}
                    </text>
                    <text
                      x={pt.x}
                      y={isPos ? pt.y - 12 : pt.y + 18}
                      textAnchor="middle"
                      fill={isPos ? "#34d399" : "#fda4af"}
                      fontSize="10.5"
                      fontWeight="700"
                      fontFamily="monospace"
                    >
                      {pt.val > 0 ? `+${pt.val}` : pt.val}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
              <span>
                {hoverIdx !== null
                  ? `Tahun Y${hoverIdx}: Net CF ${hoverIdx === 0 ? `-Rp${preset.c0}` : `+Rp${preset.cfs[hoverIdx - 1]}`} Jt · Kumulatif ${calc.cum[hoverIdx] >= 0 ? "+" : ""}Rp${calc.cum[hoverIdx]} Jt`
                  : "Arahkan kursor ke titik Y0–Y5 untuk membaca arus kas tahunan"}
              </span>
              <button
                type="button"
                onClick={onOpenQa}
                className="font-[family-name:var(--font-mono)] text-[10.5px] text-[#38bdf8] hover:underline cursor-pointer"
              >
                Tabel PV &amp; Rumus (D) →
              </button>
            </div>
          </div>
        </div>

        {/* Right 5 Cols: 4 Giant Live-Animated Financial KPIs + Verdict */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="grid grid-cols-2 gap-4 flex-1">
            <div className="keynote-card rounded-2xl p-5 border-t-2 border-t-[#10b981] flex flex-col justify-between">
              <div className="font-[family-name:var(--font-mono)] text-[10px] text-slate-400 uppercase">
                NET PRESENT VALUE
              </div>
              <div
                className={`font-[family-name:var(--font-display)] text-4xl font-bold ${
                  calc.npv >= 0 ? "text-[#10b981]" : "text-[#f43f5e]"
                }`}
              >
                <AnimatedNumber
                  value={Math.abs(calc.npv)}
                  decimals={2}
                  prefix={calc.npv >= 0 ? "+Rp" : "-Rp"}
                  suffix=" Jt"
                  duration={500}
                />
              </div>
              <div className="text-xs text-slate-400">{calc.npv > 0 ? "> 0 (Layak)" : "< 0 (Defisit)"}</div>
            </div>

            <div className="keynote-card rounded-2xl p-5 border-t-2 border-t-[#38bdf8] flex flex-col justify-between">
              <div className="font-[family-name:var(--font-mono)] text-[10px] text-slate-400 uppercase">
                INTERNAL RATE (IRR)
              </div>
              <div className="font-[family-name:var(--font-display)] text-4xl font-bold text-[#38bdf8]">
                <AnimatedNumber value={calc.irr} decimals={2} suffix="%" duration={500} />
              </div>
              <div className="text-xs text-slate-400">Target &gt; 10% (r)</div>
            </div>

            <div className="keynote-card rounded-2xl p-5 border-t-2 border-t-[#f59e0b] flex flex-col justify-between">
              <div className="font-[family-name:var(--font-mono)] text-[10px] text-slate-400 uppercase">
                ROI KUMULATIF (5 THN)
              </div>
              <div className="font-[family-name:var(--font-display)] text-4xl font-bold text-[#f59e0b]">
                <AnimatedNumber value={calc.roi} decimals={2} suffix="%" duration={500} />
              </div>
              <div className="text-xs text-slate-400">Net CF: +Rp{calc.totalCf} Jt</div>
            </div>

            <div className="keynote-card rounded-2xl p-5 border-t-2 border-t-[#a78bfa] flex flex-col justify-between">
              <div className="font-[family-name:var(--font-mono)] text-[10px] text-slate-400 uppercase">
                PAYBACK PERIOD
              </div>
              <div className="font-[family-name:var(--font-display)] text-4xl font-bold text-[#a78bfa]">
                <AnimatedNumber value={calc.pbp} decimals={2} suffix=" Thn" duration={500} />
              </div>
              <div className="text-xs text-slate-400">Horizon 5 Tahun</div>
            </div>
          </div>

          <div
            className={`rounded-2xl border p-5 transition-colors ${
              feasible
                ? "border-[#10b981]/45 bg-[#10b981]/12"
                : "border-[#f59e0b]/45 bg-[#f59e0b]/12"
            }`}
          >
            <div className="flex items-center gap-2 font-[family-name:var(--font-display)] text-2xl font-bold uppercase text-white">
              <CheckCircle2 className={`w-5 h-5 ${feasible ? "text-[#10b981]" : "text-[#f59e0b]"}`} />
              {feasible ? "FINANCIALLY FEASIBLE" : "PERLU MITIGASI FOULING"}
            </div>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-200 leading-relaxed">
              {feasible
                ? "NPV positif, IRR di atas discount rate 10%, dan modal kembali sebelum akhir tahun ke-5."
                : "Pada skenario ekstrem ini, mitigasi fouling membran wajib dijalankan agar efisiensi >= 85%."}
            </p>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
