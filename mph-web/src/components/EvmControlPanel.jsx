import React, { useState } from "react";
import { Activity, AlertTriangle, CheckCircle2, Gauge } from "lucide-react";
import { playTick } from "../utils/microSound";

const BAC = 165.0; // Baseline WBS Cost Rp165 Juta (Total Anggaran incl. Reserve Rp15 Jt = Rp180 Jt)

const EVM_PRESETS = {
  simW15: {
    id: "simW15",
    label: "SIMULASI W15 (BEHIND & OVER)",
    week: "Akhir Week 15 (Milestone M3 — Titik Tengah Biaya)",
    plannedPct: 48.8,
    actualPct: 40.0,
    pv: 80.5,
    ev: 66.0,
    ac: 75.0,
    statusLabel: "BEHIND SCHEDULE & OVER BUDGET (RELATIVE TO EARNED VALUE)",
    statusTone: "warn",
    summary:
      "Skenario simulasi pembelajaran tengah proyek (W15): keterlambatan verifikasi literatur polimer & iterasi desain awal menyebabkan progres aktual 40,0% tertinggal dari rencana 48,8%, sehingga tindakan korektif segera diaktifkan.",
  },
  nominalW15: {
    id: "nominalW15",
    label: "BASELINE NOMINAL (ON TRACK)",
    week: "Akhir Week 15 (Kondisi Ideal Sesuai Rencana)",
    plannedPct: 48.8,
    actualPct: 48.8,
    pv: 80.5,
    ev: 80.5,
    ac: 79.0,
    statusLabel: "ON SCHEDULE & UNDER BUDGET (NOMINAL)",
    statusTone: "good",
    summary:
      "Seluruh work package Fase 1–3 selesai tepat di Milestone M3 (W15) dengan efisiensi biaya tipis Rp1,50 Jt di bawah baseline (CPI 1,02).",
  },
  recoveredW20: {
    id: "recoveredW20",
    label: "PASCA-CORRECTIVE ACTION (W20)",
    week: "Akhir Week 20 (Milestone M4 — Pasca Pemulihan)",
    plannedPct: 79.4,
    actualPct: 78.2,
    pv: 131.0,
    ev: 129.0,
    ac: 130.0,
    statusLabel: "RECOVERED — NEAR BASELINE (M4 ON TARGET)",
    statusTone: "good",
    summary:
      "Setelah penerapan Resource Levelling di W15–W18 dan eksekusi paralel modul simulasi (4.2) serta dashboard (4.3), SPI pulih mendekati 0,98 dan CPI stabil di 0,99.",
  },
};

const CORRECTIVE_ACTIONS = [
  {
    issue: "Desain proses (WBS 3.2) tertinggal 1 minggu akibat iterasi parameter baku mutu",
    action: "Fokuskan konfigurasi 3-stage minimum viable konsep & kunci baseline M3 bersama EXT-01 lebih awal",
    pic: "P-02 (Process Lead)",
  },
  {
    issue: "Penumpukan rumus simulasi (WBS 4.1) & arsitektur IoT (WBS 3.3)",
    action: "Terapkan Resource Levelling ke W15 & pengujian modular paralel sebelum coding engine penuh",
    pic: "P-03 (IoT/Sim Lead)",
  },
  {
    issue: "Pengeluaran biaya aktual (AC) melebihi nilai kerja (CV = -Rp9,00 Jt)",
    action: "Audit jam lembur mingguan, optimalkan lisensi komputasi cloud, dan jaga ketat Contingency Reserve Rp15 Jt",
    pic: "P-01 (PM) & P-04 (Cost)",
  },
];

export default function EvmControlPanel() {
  const [presetKey, setPresetKey] = useState("simW15");
  const cur = EVM_PRESETS[presetKey];

  const spi = cur.ev / cur.pv;
  const cpi = cur.ev / cur.ac;
  const sv = cur.ev - cur.pv;
  const cv = cur.ev - cur.ac;
  const eac = BAC / cpi;

  const maxBar = Math.max(cur.pv, cur.ev, cur.ac, 100);

  return (
    <div className="linear-card rounded-2xl p-6 lg:p-10 space-y-7 border-t-2 border-t-[#818cf8]">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-[#fdfcfa]/15 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.18em] text-[#818cf8] mb-2">
            <Gauge className="w-4 h-4" />
            <span>DELIVERABLE 6 (OPTIONAL — SLIDE 12) // PROJECT MONITORING &amp; CONTROL (EVM)</span>
          </div>
          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-5xl font-bold tracking-[0.04em] uppercase text-[#fdfcfa] leading-none">
            EARNED VALUE MANAGEMENT{" "}
            <span className="font-[family-name:var(--font-serif)] italic font-normal normal-case text-[#fdfcfa]/75">
              &amp; corrective action
            </span>
          </h2>
          <p className="text-sm text-[#a3a3ad] max-w-3xl mt-2.5 leading-relaxed">
            Simulasi pengendalian jadwal dan biaya menggunakan metode <strong>Earned Value Management (EVM)</strong> berbasis
            bobot anggaran (<em>Weighted by Cost</em>) dengan <strong className="text-[#fdfcfa]">BAC = Rp165,00 Jt</strong>{" "}
            (baseline 21 WBS, di luar cadangan risiko Rp15 Jt).
          </p>
        </div>

        {/* Scenario Pills */}
        <div className="flex flex-wrap gap-2 shrink-0">
          {Object.values(EVM_PRESETS).map((p) => (
            <button
              key={p.id}
              type="button"
              onMouseEnter={() => playTick("hover")}
              onClick={() => {
                playTick("click");
                setPresetKey(p.id);
              }}
              className={`px-3.5 py-2 rounded-full font-[family-name:var(--font-mono)] text-[10px] border transition cursor-pointer ${
                presetKey === p.id
                  ? p.statusTone === "warn"
                    ? "bg-[#f59e0b] text-black border-[#f59e0b] font-bold"
                    : "bg-[#10b981] text-black border-[#10b981] font-bold"
                  : "border-[#fdfcfa]/22 text-[#a3a3ad] hover:border-[#fdfcfa] hover:text-[#fdfcfa]"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Top Status Strip: BAC / Planned % / Earned % */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-black/70 border border-[#fdfcfa]/12">
          <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad]">
            BUDGET AT COMPLETION (BAC)
          </div>
          <div className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#fdfcfa] mt-1">
            Rp{BAC.toFixed(0)} Juta
          </div>
          <div className="text-[11px] text-[#a3a3ad] mt-0.5">Baseline 21 Aktivitas WBS (excl. Reserve Rp15 Jt)</div>
        </div>
        <div className="p-4 rounded-xl bg-black/70 border border-[#fdfcfa]/12">
          <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad]">
            PLANNED PROGRESS ({cur.week.split("(")[0].trim().toUpperCase()})
          </div>
          <div className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#38bdf8] mt-1">
            {cur.plannedPct.toFixed(1)}%
          </div>
          <div className="text-[11px] text-[#a3a3ad] mt-0.5">PV = {cur.plannedPct.toFixed(1)}% × Rp165 Jt = Rp{cur.pv.toFixed(2)} Jt</div>
        </div>
        <div className="p-4 rounded-xl bg-black/70 border border-[#fdfcfa]/12">
          <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad]">
            ACTUAL EARNED PROGRESS
          </div>
          <div
            className={`font-[family-name:var(--font-display)] text-3xl font-bold mt-1 ${
              cur.actualPct >= cur.plannedPct - 1.5 ? "text-[#10b981]" : "text-[#f59e0b]"
            }`}
          >
            {cur.actualPct.toFixed(1)}%
          </div>
          <div className="text-[11px] text-[#a3a3ad] mt-0.5">EV = {cur.actualPct.toFixed(1)}% × Rp165 Jt = Rp{cur.ev.toFixed(2)} Jt</div>
        </div>
      </div>

      {/* Center: Formula Breakdown Table + Animated PV / EV / AC Bar Dashboard */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        {/* Step-by-Step EVM Calculations */}
        <div className="xl:col-span-7 p-5 rounded-2xl bg-black/70 border border-[#fdfcfa]/14 overflow-x-auto">
          <div className="font-[family-name:var(--font-mono)] text-[11px] text-[#38bdf8] tracking-[0.14em] mb-3">
            PERHITUNGAN EARNED VALUE (EVM) — {cur.week.toUpperCase()}
          </div>
          <table className="w-full text-left font-[family-name:var(--font-mono)] text-xs border-collapse min-w-[480px]">
            <thead>
              <tr className="border-b border-[#fdfcfa]/15 text-[#a3a3ad] text-[10px]">
                <th className="py-2 pr-3">PARAMETER</th>
                <th className="py-2 pr-3">RUMUS / PERHITUNGAN</th>
                <th className="py-2 text-right">HASIL</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#fdfcfa]/10">
              <tr>
                <td className="py-2.5 pr-3 text-[#fdfcfa]">Planned Value (PV)</td>
                <td className="py-2.5 pr-3 text-[#a3a3ad]">{cur.plannedPct.toFixed(1)}% × Rp165 Jt</td>
                <td className="py-2.5 text-right font-bold text-[#38bdf8]">Rp{cur.pv.toFixed(2)} Jt</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-3 text-[#fdfcfa]">Earned Value (EV)</td>
                <td className="py-2.5 pr-3 text-[#a3a3ad]">{cur.actualPct.toFixed(1)}% × Rp165 Jt</td>
                <td className="py-2.5 text-right font-bold text-[#10b981]">Rp{cur.ev.toFixed(2)} Jt</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-3 text-[#fdfcfa]">Actual Cost (AC)</td>
                <td className="py-2.5 pr-3 text-[#a3a3ad]">Biaya aktual terpakai s.d. checkpoint</td>
                <td className="py-2.5 text-right font-bold text-[#f59e0b]">Rp{cur.ac.toFixed(2)} Jt</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-3 text-[#fdfcfa]">Schedule Performance Index (SPI)</td>
                <td className="py-2.5 pr-3 text-[#a3a3ad]">EV / PV = {cur.ev.toFixed(1)} / {cur.pv.toFixed(1)}</td>
                <td className={`py-2.5 text-right font-bold ${spi >= 0.98 ? "text-[#10b981]" : "text-[#ef4444]"}`}>
                  {spi.toFixed(2)}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 pr-3 text-[#fdfcfa]">Cost Performance Index (CPI)</td>
                <td className="py-2.5 pr-3 text-[#a3a3ad]">EV / AC = {cur.ev.toFixed(1)} / {cur.ac.toFixed(1)}</td>
                <td className={`py-2.5 text-right font-bold ${cpi >= 0.98 ? "text-[#10b981]" : "text-[#ef4444]"}`}>
                  {cpi.toFixed(2)}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 pr-3 text-[#fdfcfa]">Schedule Variance (SV)</td>
                <td className="py-2.5 pr-3 text-[#a3a3ad]">EV − PV = {cur.ev.toFixed(1)} − {cur.pv.toFixed(1)}</td>
                <td className={`py-2.5 text-right font-bold ${sv >= 0 ? "text-[#10b981]" : "text-[#ef4444]"}`}>
                  {sv >= 0 ? "+" : "-"}Rp{Math.abs(sv).toFixed(2)} Jt
                </td>
              </tr>
              <tr>
                <td className="py-2.5 pr-3 text-[#fdfcfa]">Cost Variance (CV)</td>
                <td className="py-2.5 pr-3 text-[#a3a3ad]">EV − AC = {cur.ev.toFixed(1)} − {cur.ac.toFixed(1)}</td>
                <td className={`py-2.5 text-right font-bold ${cv >= 0 ? "text-[#10b981]" : "text-[#ef4444]"}`}>
                  {cv >= 0 ? "+" : "-"}Rp{Math.abs(cv).toFixed(2)} Jt
                </td>
              </tr>
              <tr>
                <td className="py-2.5 pr-3 text-[#fdfcfa]">Estimate at Completion (EAC)</td>
                <td className="py-2.5 pr-3 text-[#a3a3ad]">BAC / CPI = 165 / {cpi.toFixed(2)}</td>
                <td className="py-2.5 text-right font-bold text-[#fdfcfa]">Rp{eac.toFixed(2)} Jt</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Animated PV vs EV vs AC Visual Bar Chart + SPI/CPI Gauges */}
        <div className="xl:col-span-5 p-5 rounded-2xl bg-black/70 border border-[#fdfcfa]/14 flex flex-col justify-between gap-5">
          <div className="font-[family-name:var(--font-mono)] text-[11px] text-[#38bdf8] tracking-[0.14em]">
            DASHBOARD VISUAL EVM (RP JUTA)
          </div>

          <div className="grid grid-cols-3 gap-5 items-end h-44 pt-4 border-b border-[#fdfcfa]/18 pb-2 px-4">
            {[
              { lbl: "PV (Rencana)", val: cur.pv, color: "#38bdf8" },
              { lbl: "EV (Nilai Kerja)", val: cur.ev, color: "#10b981" },
              { lbl: "AC (Biaya Aktual)", val: cur.ac, color: "#f59e0b" },
            ].map((b) => (
              <div key={b.lbl} className="flex flex-col items-center justify-end h-full">
                <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#fdfcfa] mb-1.5">
                  {b.val.toFixed(1)}
                </span>
                <div
                  className="w-full max-w-[64px] rounded-t-md transition-all duration-500 ease-out"
                  style={{
                    height: `${Math.max(12, (b.val / maxBar) * 78)}%`,
                    backgroundColor: b.color,
                  }}
                />
                <span className="font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad] mt-2 text-center">
                  {b.lbl}
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div
              className={`p-3 rounded-xl border ${
                spi >= 0.98 ? "bg-[#10b981]/10 border-[#10b981]/40" : "bg-[#ef4444]/10 border-[#ef4444]/40"
              }`}
            >
              <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad]">SPI (JADWAL)</div>
              <div className={`font-[family-name:var(--font-display)] text-3xl font-bold ${spi >= 0.98 ? "text-[#10b981]" : "text-[#ef4444]"}`}>
                {spi.toFixed(2)}
              </div>
              <div className="text-[10px] text-[#fdfcfa]/80 mt-0.5">
                {spi >= 0.98 ? ">= 1,0 → jadwal terkendali" : `< 1 → tertinggal ${Math.round((1 - spi) * 100)}% dari rencana`}
              </div>
            </div>
            <div
              className={`p-3 rounded-xl border ${
                cpi >= 0.98 ? "bg-[#10b981]/10 border-[#10b981]/40" : "bg-[#ef4444]/10 border-[#ef4444]/40"
              }`}
            >
              <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad]">CPI (BIAYA)</div>
              <div className={`font-[family-name:var(--font-display)] text-3xl font-bold ${cpi >= 0.98 ? "text-[#10b981]" : "text-[#ef4444]"}`}>
                {cpi.toFixed(2)}
              </div>
              <div className="text-[10px] text-[#fdfcfa]/80 mt-0.5">
                {cpi >= 0.98 ? ">= 1,0 → biaya efisien" : `< 1 → biaya ${Math.round((1 - cpi) * 100)}% di atas nilai kerja`}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Status Callout + Corrective Action Plan */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <div
          className={`xl:col-span-4 p-5 rounded-2xl border space-y-2 ${
            cur.statusTone === "warn"
              ? "bg-[#f59e0b]/10 border-[#f59e0b]/45"
              : "bg-[#10b981]/10 border-[#10b981]/45"
          }`}
        >
          <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-bold">
            {cur.statusTone === "warn" ? (
              <AlertTriangle className="w-4 h-4 text-[#f59e0b] shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-[#10b981] shrink-0" />
            )}
            <span className={cur.statusTone === "warn" ? "text-[#fbbf24]" : "text-[#34d399]"}>
              PROJECT STATUS
            </span>
          </div>
          <div className="font-[family-name:var(--font-display)] text-lg font-bold uppercase text-[#fdfcfa]">
            {cur.statusLabel}
          </div>
          <p className="text-xs text-[#fdfcfa]/85 leading-relaxed">{cur.summary}</p>
        </div>

        <div className="xl:col-span-8 overflow-x-auto rounded-2xl border border-[#fdfcfa]/14 bg-black/65">
          <div className="px-4 py-3 border-b border-[#fdfcfa]/12 font-[family-name:var(--font-mono)] text-[11px] text-[#38bdf8] flex items-center gap-2">
            <Activity className="w-3.5 h-3.5" />
            <span>CORRECTIVE ACTION PLAN (PENGEMBALIAN KE JALUR BASELINE)</span>
          </div>
          <table className="w-full text-left text-xs border-collapse min-w-[580px]">
            <thead>
              <tr className="border-b border-[#fdfcfa]/15 font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad]">
                <th className="py-2.5 px-4">ISSUE (TEMUAN)</th>
                <th className="py-2.5 px-4">TINDAKAN KOREKTIF</th>
                <th className="py-2.5 px-4">PIC</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#fdfcfa]/10">
              {CORRECTIVE_ACTIONS.map((row) => (
                <tr key={row.pic} className="hover:bg-white/[0.02]">
                  <td className="py-2.5 px-4 text-[#fdfcfa]/90">{row.issue}</td>
                  <td className="py-2.5 px-4 text-[#a3a3ad]">{row.action}</td>
                  <td className="py-2.5 px-4 font-[family-name:var(--font-mono)] text-[11px] text-[#38bdf8] whitespace-nowrap">
                    {row.pic}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
