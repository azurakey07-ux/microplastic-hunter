import React, { useState } from "react";
import { Calendar, GitBranch, Flag, Download, AlertTriangle } from "lucide-react";
import { WBS_PHASES, WBS_ACTIVITIES, MILESTONES } from "../data/projectData";
import RevealBlock from "./RevealBlock";

const WEEKS = Array.from({ length: 24 }, (_, i) => i + 1);
const MONTHS = [
  { name: "SEP 2026", span: 3 },
  { name: "OKT 2026", span: 4 },
  { name: "NOV 2026", span: 4 },
  { name: "DES 2026", span: 4 },
  { name: "JAN 2027", span: 5 },
  { name: "FEB 2027", span: 4 },
];

export default function WbsGanttSection() {
  const [viewMode, setViewMode] = useState("gantt"); // gantt | wbs | chart-img
  const [filterMode, setFilterMode] = useState("ALL"); // ALL | CRITICAL | 1.0..7.0
  const [selectedAct, setSelectedAct] = useState(WBS_ACTIVITIES[10]); // default 4.2

  const filteredActivities = WBS_ACTIVITIES.filter((a) => {
    if (filterMode === "ALL") return true;
    if (filterMode === "CRITICAL") return a.critical;
    return a.phase === filterMode;
  });

  const phaseColor = (phaseId) => WBS_PHASES.find((p) => p.id === phaseId)?.color || "#38bdf8";

  const formatRp = (n) => "Rp" + (n / 1000000).toFixed(0) + " Jt";

  return (
    <section
      id="wbs-gantt"
      className="relative py-24 lg:py-32 bg-black spacex-grid-bg border-b border-[#fdfcfa]/15 overflow-hidden"
    >
      {/* Crisp Native-Aspect 2K IoT Telemetry Optical Probe Backdrop */}
      <div
        className="absolute right-0 top-0 w-full h-[640px] lg:h-[820px] opacity-42 bg-cover bg-right-top bg-no-repeat pointer-events-none"
        style={{ backgroundImage: "url('./images/iot-telemetry.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/82 to-black/35 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#fdfcfa]/15">
          <div>
            <div className="tactical-index mb-2">
              [02 // SCHEDULE] — WHAT WORK MUST BE DONE, AND WHEN?
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[0.04em] uppercase leading-[0.98]">
              WBS &amp; 24-WEEK{" "}
              <span className="font-[family-name:var(--font-serif)] italic font-normal normal-case text-[#fdfcfa]/75">
                gantt command center
              </span>
            </h2>
          </div>

          {/* View Switcher */}
          <div className="flex flex-wrap xl:flex-nowrap gap-2 shrink-0">
            {[
              { id: "gantt", label: "INTERACTIVE GANTT" },
              { id: "wbs", label: "WBS HIERARCHY (7 PHASES)" },
              { id: "chart-img", label: "HIGH-RES PNG / PDF" },
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => setViewMode(m.id)}
                className={`px-4 py-2 rounded-full font-[family-name:var(--font-mono)] text-[11px] tracking-[0.12em] transition cursor-pointer whitespace-nowrap ${
                  viewMode === m.id
                    ? "bg-[#fdfcfa] text-[#0c0b0b] font-bold"
                    : "border border-[#fdfcfa]/25 text-[#fdfcfa]/80 hover:border-[#fdfcfa]"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </RevealBlock>

        {/* Milestone Telemetry Strip */}
        <RevealBlock delayMs={80} className="mt-8 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {MILESTONES.map((ms) => (
            <div key={ms.code} className="linear-card rounded-xl p-3">
              <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[10px] mb-1">
                <span className="text-[#ef4444] font-bold flex items-center gap-1">
                  <Flag className="w-3 h-3" />
                  {ms.code}
                </span>
                <span className="text-[#38bdf8]">W{ms.week}</span>
              </div>
              <div className="font-[family-name:var(--font-display)] text-sm font-bold tracking-wider uppercase text-[#f0f0fa] leading-tight">
                {ms.name}
              </div>
              <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a0a0aa] mt-1">
                {ms.date}
              </div>
            </div>
          ))}
        </RevealBlock>

        {viewMode === "gantt" && (
          <div className="mt-8 space-y-6">
            {/* Filters */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto no-scrollbar pb-1">
                <button
                  onClick={() => setFilterMode("ALL")}
                  className={`px-3 py-1.5 font-[family-name:var(--font-mono)] text-[11px] border transition cursor-pointer shrink-0 whitespace-nowrap ${
                    filterMode === "ALL"
                      ? "bg-[#38bdf8] text-black border-[#38bdf8] font-bold"
                      : "border-[#f0f0fa]/20 text-[#f0f0fa]/75 hover:border-[#f0f0fa]/50"
                  }`}
                >
                  ALL (21)
                </button>
                <button
                  onClick={() => setFilterMode("CRITICAL")}
                  className={`px-3 py-1.5 font-[family-name:var(--font-mono)] text-[11px] border transition cursor-pointer shrink-0 whitespace-nowrap ${
                    filterMode === "CRITICAL"
                      ? "bg-[#ef4444] text-white border-[#ef4444] font-bold"
                      : "border-[#ef4444]/40 text-[#ef4444] hover:border-[#ef4444]"
                  }`}
                >
                  JALUR KRITIS (10)
                </button>
                {WBS_PHASES.map((ph) => (
                  <button
                    key={ph.id}
                    onClick={() => setFilterMode(ph.id)}
                    className={`px-3 py-1.5 font-[family-name:var(--font-mono)] text-[11px] border transition cursor-pointer shrink-0 whitespace-nowrap ${
                      filterMode === ph.id
                        ? "bg-[#f0f0fa] text-black border-[#f0f0fa] font-bold"
                        : "border-[#f0f0fa]/15 text-[#a0a0aa] hover:text-[#f0f0fa]"
                    }`}
                  >
                    {ph.id} {ph.name.split(" ")[0].toUpperCase()}
                  </button>
                ))}
              </div>

              <div className="font-[family-name:var(--font-mono)] text-[11px] text-[#a0a0aa] shrink-0">
                KLIK BARIS UNTUK INSPEKSI DETAIL DEPENDENCY & RACI
              </div>
            </div>

            {/* Interactive Gantt Grid + Telemetry Inspector */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
              <div className="xl:col-span-8 telemetry-panel rounded-2xl overflow-x-auto">
                <div className="min-w-[850px] p-4">
                  {/* Month Headers */}
                  <div className="grid grid-cols-[260px_42px_repeat(24,minmax(0,1fr))] border-b border-[#f0f0fa]/15 pb-2 mb-1">
                    <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a0a0aa] tracking-widest flex items-end">
                      WBS // AKTIVITAS
                    </div>
                    <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a0a0aa] text-center flex items-end justify-center">
                      DUR
                    </div>
                    {MONTHS.map((m) => (
                      <div
                        key={m.name}
                        style={{ gridColumn: `span ${m.span} / span ${m.span}` }}
                        className="text-center font-[family-name:var(--font-mono)] text-[10px] font-bold text-[#38bdf8] border-l border-[#f0f0fa]/15 py-1 bg-white/[0.02]"
                      >
                        {m.name}
                      </div>
                    ))}
                  </div>

                  {/* Week Numbers */}
                  <div className="grid grid-cols-[260px_42px_repeat(24,minmax(0,1fr))] border-b border-[#f0f0fa]/15 pb-2 mb-2">
                    <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a0a0aa]">
                      14 SEP 2026 — 28 FEB 2027
                    </div>
                    <div />
                    {WEEKS.map((w) => (
                      <div
                        key={w}
                        className="text-center font-[family-name:var(--font-mono)] text-[9px] text-[#a0a0aa]"
                      >
                        {String(w).padStart(2, "0")}
                      </div>
                    ))}
                  </div>

                  {/* Activity Rows */}
                  <div className="space-y-1">
                    {filteredActivities.map((act) => {
                      const isSel = selectedAct?.code === act.code;
                      const dur = act.endW - act.startW + 1;
                      const col = phaseColor(act.phase);

                      return (
                        <button
                          key={act.code}
                          onClick={() => setSelectedAct(act)}
                          className={`w-full text-left grid grid-cols-[260px_42px_repeat(24,minmax(0,1fr))] items-center py-1.5 px-1 transition cursor-pointer ${
                            isSel ? "bg-white/[0.09]" : "hover:bg-white/[0.04]"
                          }`}
                        >
                          <div className="pr-2 flex items-start gap-2">
                            <span
                              className="font-[family-name:var(--font-mono)] text-[11px] font-bold shrink-0 mt-0.5"
                              style={{ color: col }}
                            >
                              {act.code}
                            </span>
                            <span className="text-[11.5px] leading-tight text-[#f0f0fa]/90">
                              {act.name}
                            </span>
                            {act.critical && (
                              <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444] shrink-0 mt-1" title="Jalur Kritis" />
                            )}
                          </div>
                          <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a0a0aa] text-center">
                            {dur}w
                          </div>
                          {WEEKS.map((w) => {
                            const active = w >= act.startW && w <= act.endW;
                            const isEnd = w === act.endW;
                            return (
                              <div key={w} className="px-[1.5px] h-5 flex items-center justify-center relative border-l border-[#f0f0fa]/[0.04]">
                                {active && (
                                  <div
                                    className="w-full h-3.5 rounded-[2px] relative flex items-center justify-end pr-0.5"
                                    style={{
                                      backgroundColor: col,
                                      border: act.critical ? "1.5px solid #ef4444" : "none",
                                      opacity: isSel ? 1 : 0.85,
                                    }}
                                  >
                                    {isEnd && act.milestone && (
                                      <span className="w-2.5 h-2.5 rotate-45 bg-[#ef4444] border border-white inline-block translate-x-1" />
                                    )}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Inspector Panel */}
              <div className="xl:col-span-4 linear-card rounded-2xl p-6 space-y-5">
                <div className="flex items-center justify-between gap-2 border-b border-[#f0f0fa]/15 pb-3">
                  <span className="font-[family-name:var(--font-mono)] text-xs text-[#38bdf8] tracking-[0.16em] whitespace-nowrap">
                    TELEMETRY INSPECTOR
                  </span>
                  {selectedAct.critical && (
                    <span className="px-2.5 py-0.5 bg-[#ef4444]/20 border border-[#ef4444] text-[#ef4444] font-[family-name:var(--font-mono)] text-[10px] whitespace-nowrap shrink-0">
                      CRITICAL PATH
                    </span>
                  )}
                </div>

                <div>
                  <div className="font-[family-name:var(--font-mono)] text-xs text-[#a0a0aa]">
                    WBS {selectedAct.code} // FASE {selectedAct.phase}
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold uppercase tracking-wide mt-1">
                    {selectedAct.name}
                  </h3>
                </div>

                <div className="space-y-3 text-xs font-[family-name:var(--font-mono)]">
                  <div className="p-3 bg-black/60 border border-[#f0f0fa]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="text-[#a0a0aa] flex items-center gap-1.5 shrink-0">
                      <Calendar className="w-3.5 h-3.5" /> JADWAL
                    </span>
                    <span className="text-[#f0f0fa] whitespace-nowrap">
                      W{selectedAct.startW}–W{selectedAct.endW} ({selectedAct.endW - selectedAct.startW + 1} mgg)
                    </span>
                  </div>
                  <div className="p-3 bg-black/60 border border-[#f0f0fa]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="text-[#a0a0aa] shrink-0">TANGGAL</span>
                    <span className="text-[#38bdf8] whitespace-nowrap">{selectedAct.dateRange}</span>
                  </div>
                  <div className="p-3 bg-black/60 border border-[#f0f0fa]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="text-[#a0a0aa] flex items-center gap-1.5 shrink-0">
                      <GitBranch className="w-3.5 h-3.5" /> PREDECESSOR
                    </span>
                    <span className="text-[#f0f0fa] whitespace-nowrap">{selectedAct.pred}</span>
                  </div>
                  <div className="p-3 bg-black/60 border border-[#f0f0fa]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="text-[#a0a0aa] shrink-0">ANGGARAN</span>
                    <span className="text-[#10b981] font-bold whitespace-nowrap">{formatRp(selectedAct.budget)}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#f0f0fa]/10">
                  <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a0a0aa] mb-1">
                    DELIVERABLE / OUTPUT
                  </div>
                  <p className="text-sm text-[#f0f0fa]/90">{selectedAct.output}</p>
                </div>

                <div className="pt-3 border-t border-[#f0f0fa]/10">
                  <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a0a0aa] mb-2">
                    RACI ASSIGNMENT (SLIDE 15)
                  </div>
                  <div className="grid grid-cols-6 gap-1 text-center font-[family-name:var(--font-mono)] text-[10px]">
                    {Object.entries(selectedAct.raci).map(([k, v]) => (
                      <div key={k} className="p-1.5 border border-[#f0f0fa]/15 bg-black/70">
                        <div className="text-[#a0a0aa] uppercase">{k}</div>
                        <div
                          className={`font-bold mt-0.5 ${
                            v === "A"
                              ? "text-[#f59e0b]"
                              : v === "R"
                              ? "text-[#38bdf8]"
                              : "text-[#f0f0fa]/70"
                          }`}
                        >
                          {v}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Critical Path Summary Box */}
            <div className="telemetry-panel p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-[#ef4444] shrink-0 mt-0.5" />
                <div className="text-xs space-y-1 font-[family-name:var(--font-mono)]">
                  <div>
                    <span className="text-[#ef4444] font-bold">JALUR KRITIS A (24 MGG): </span>
                    <span className="text-[#f0f0fa]/85">
                      1.1 → 1.3 → 2.1 → 2.3 → 3.1 → 3.2 → 4.2 → 4.4 → 5.3 → 7.2
                    </span>
                  </div>
                  <div>
                    <span className="text-[#ef4444] font-bold">JALUR KRITIS B (24 MGG): </span>
                    <span className="text-[#f0f0fa]/85">
                      1.1 → 1.3 → 2.1 → 2.3 → 3.1 → 3.2 → 4.2 → 7.1 → 7.2 (Finish-to-Finish sync 5.3 di akhir W23)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {viewMode === "wbs" && (
          <div className="mt-8 space-y-6">
            {/* Understanding WBS Levels (Slide 5) + Interactive WBS Dictionary */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-5 linear-card rounded-2xl p-5 space-y-3">
                <div className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.16em] text-[#38bdf8]">
                  UNDERSTANDING WBS LEVELS (SLIDE 5)
                </div>
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-[#fdfcfa]/15 font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad]">
                      <th className="py-2 pr-2">LEVEL</th>
                      <th className="py-2 pr-2">CONTOH</th>
                      <th className="py-2">MAKNA</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#fdfcfa]/10">
                    <tr>
                      <td className="py-2 pr-2 font-[family-name:var(--font-mono)] text-[#38bdf8] font-bold">Level 1</td>
                      <td className="py-2 pr-2 text-[#fdfcfa]">0.0 Microplastic Hunter</td>
                      <td className="py-2 text-[#a3a3ad]">Keseluruhan proyek (24 mgg · Rp180 Jt).</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-2 font-[family-name:var(--font-mono)] text-[#38bdf8] font-bold">Level 2</td>
                      <td className="py-2 pr-2 text-[#fdfcfa]">1.0 – 7.0 (7 Fase)</td>
                      <td className="py-2 text-[#a3a3ad]">Kelompok deliverable utama proyek.</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-2 font-[family-name:var(--font-mono)] text-[#38bdf8] font-bold">Level 3</td>
                      <td className="py-2 pr-2 text-[#fdfcfa]">WBS {selectedAct.code} ({selectedAct.name})</td>
                      <td className="py-2 text-[#a3a3ad]">Work package yang diestimasi biaya, jadwal &amp; PIC.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="lg:col-span-7 linear-card rounded-2xl p-5 space-y-3 border-l-2 border-l-[#38bdf8]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.16em] text-[#38bdf8]">
                    INTERACTIVE WBS DICTIONARY — WBS {selectedAct.code} (KLIK PAKET KERJA DI BAWAH)
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#10b981]/12 border border-[#10b981]/35 font-[family-name:var(--font-mono)] text-[10px] text-[#10b981]">
                    {formatRp(selectedAct.budget)} · W{selectedAct.startW}–W{selectedAct.endW}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div className="p-3 rounded-xl bg-black/60 border border-[#fdfcfa]/10">
                    <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad]">SCOPE / WORK PACKAGE</div>
                    <div className="text-[#fdfcfa] font-semibold mt-0.5">{selectedAct.code} — {selectedAct.name}</div>
                    <div className="text-[11px] text-[#a3a3ad] mt-0.5">Predecessor: {selectedAct.pred} ({selectedAct.dateRange})</div>
                  </div>
                  <div className="p-3 rounded-xl bg-black/60 border border-[#fdfcfa]/10">
                    <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad]">DELIVERABLE OUTPUT</div>
                    <div className="text-[#fdfcfa] mt-0.5">{selectedAct.output}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-black/60 border border-[#fdfcfa]/10">
                    <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad]">ACCOUNTABLE (A) &amp; RESPONSIBLE (R)</div>
                    <div className="font-[family-name:var(--font-mono)] text-[#38bdf8] mt-0.5">
                      A: {Object.entries(selectedAct.raci).filter(([, v]) => v === "A").map(([k]) => k.toUpperCase()).join(", ")} | R: {Object.entries(selectedAct.raci).filter(([, v]) => v === "R").map(([k]) => k.toUpperCase()).join(", ")}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-black/60 border border-[#fdfcfa]/10">
                    <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad]">ACCEPTANCE CRITERIA</div>
                    <div className="text-[#10b981] mt-0.5">
                      Disetujui Accountable owner sebelum tutup W{selectedAct.endW}{selectedAct.milestone ? ` (Gate ${selectedAct.milestone})` : ""} tanpa deviasi scope fisik.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {WBS_PHASES.map((ph) => {
                const acts = WBS_ACTIVITIES.filter((a) => a.phase === ph.id);
                return (
                  <div key={ph.id} className="linear-card rounded-2xl p-6 flex flex-col justify-between" style={{ borderTop: `2px solid ${ph.color}` }}>
                    <div>
                      <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-xs mb-2">
                        <span style={{ color: ph.color }} className="font-bold">
                          FASE {ph.id}
                        </span>
                        <span className="text-[#a3a3ad]">{ph.weeks}</span>
                      </div>
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-bold uppercase tracking-wide mb-1">
                        {ph.name}
                      </h3>
                      <div className="font-[family-name:var(--font-mono)] text-[11px] text-[#a3a3ad] mb-4">
                        {ph.dates}
                      </div>
                      <div className="space-y-2.5">
                        {acts.map((a) => {
                          const isSelected = selectedAct?.code === a.code;
                          return (
                            <button
                              type="button"
                              key={a.code}
                              onClick={() => setSelectedAct(a)}
                              className={`w-full text-left p-2.5 rounded-xl border transition cursor-pointer ${
                                isSelected
                                  ? "bg-[#38bdf8]/12 border-[#38bdf8]"
                                  : "bg-black/60 border-[#fdfcfa]/10 hover:border-[#fdfcfa]/40"
                              }`}
                            >
                              <div className="flex justify-between font-[family-name:var(--font-mono)] text-[11px]">
                                <span className="text-[#38bdf8] font-bold">{a.code}</span>
                                <span className="text-[#10b981]">{formatRp(a.budget)}</span>
                              </div>
                              <div className="text-xs font-medium text-[#fdfcfa] mt-0.5">{a.name}</div>
                              <div className="text-[11px] text-[#a3a3ad] mt-0.5">{a.output}</div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <div className="mt-5 pt-3 border-t border-[#fdfcfa]/15 flex justify-between items-center font-[family-name:var(--font-mono)] text-xs">
                      <span className="text-[#a3a3ad]">TOTAL FASE</span>
                      <span className="font-bold text-[#fdfcfa]">{formatRp(ph.budget)}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {viewMode === "chart-img" && (
          <div className="mt-8 telemetry-panel p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold uppercase">
                  GANTT CHART 24 MINGGU (EDISI CETAK RESOLUSI TINGGI)
                </h3>
                <p className="font-[family-name:var(--font-mono)] text-xs text-[#a0a0aa]">
                  Mencakup Durasi, Dependency (Predecessor), Jalur Kritis, Milestone M1–M7, RACI & Biaya WBS.
                </p>
              </div>
              <div className="flex gap-3">
                <a
                  href="./assets/MPH-2026-01_Gantt_Chart_24_Minggu.png"
                  download
                  className="spacex-btn px-4 py-2.5 text-xs"
                >
                  <Download className="w-4 h-4" />
                  <span>UNDUH PNG</span>
                </a>
                <a
                  href="./assets/MPH-2026-01_Gantt_Chart_24_Minggu.pdf"
                  download
                  className="spacex-btn px-4 py-2.5 text-xs border-[#38bdf8] text-[#38bdf8]"
                >
                  <Download className="w-4 h-4" />
                  <span>UNDUH PDF</span>
                </a>
              </div>
            </div>
            <div className="border border-[#f0f0fa]/15 bg-white p-2 rounded">
              <img
                src="./assets/MPH-2026-01_Gantt_Chart_24_Minggu.png"
                alt="Gantt Chart 24 Minggu Microplastic Hunter"
                className="w-full h-auto"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
