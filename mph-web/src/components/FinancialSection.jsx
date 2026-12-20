import React, { useState, useMemo } from "react";
import { Sliders, TrendingUp, ChevronDown, ChevronUp, CheckCircle2, AlertTriangle, Calculator } from "lucide-react";
import { COST_BREAKDOWN, FINANCIAL_PRESETS, WBS_ACTIVITIES } from "../data/projectData";
import RevealBlock from "./RevealBlock";
import CashFlowMotionChart, { TcoDonutCard } from "./CashFlowMotionChart";

function computeFinancials(c0, cfs, discountPct) {
  const r = discountPct / 100;
  let pvSum = 0;
  let totalNetCf = 0;
  const rows = [
    { year: 0, cf: -c0, pv: -c0, cum: -c0 },
  ];
  let cum = -c0;
  cfs.forEach((cf, idx) => {
    const t = idx + 1;
    const pv = cf / Math.pow(1 + r, t);
    pvSum += pv;
    totalNetCf += cf;
    cum += cf;
    rows.push({ year: t, cf, pv, cum });
  });
  const npv = pvSum - c0;
  const roi = c0 > 0 ? ((totalNetCf - c0) / c0) * 100 : 0;

  // IRR via bisection
  const calcNpv = (rate) => -c0 + cfs.reduce((acc, cf, i) => acc + cf / Math.pow(1 + rate, i + 1), 0);
  let low = -0.8;
  let high = 3.0;
  for (let iter = 0; iter < 120; iter++) {
    const mid = (low + high) / 2;
    if (calcNpv(mid) > 0) low = mid;
    else high = mid;
  }
  const irr = ((low + high) / 2) * 100;

  // Payback period
  let payback = null;
  let running = 0;
  for (let i = 0; i < cfs.length; i++) {
    const prev = running;
    running += cfs[i];
    if (running >= c0) {
      payback = i + (c0 - prev) / cfs[i];
      break;
    }
  }

  return { npv, irr, roi, totalNetCf, pvSum, payback, rows };
}

function formatYearsMonths(pb) {
  if (pb === null) return "> 5 thn";
  const yrs = Math.floor(pb);
  const mos = Math.round((pb - yrs) * 12);
  if (mos === 12) return `≈ ${yrs + 1} thn 0 bln`;
  return `≈ ${yrs} thn ${mos} bln`;
}

export default function FinancialSection() {
  const [modelKey, setModelKey] = useState("modelB");
  const [scenarioKey, setScenarioKey] = useState("moderat");
  const [discountRate, setDiscountRate] = useState(10);
  const [capexMult, setCapexMult] = useState(100);
  const [benefitMult, setBenefitMult] = useState(100);
  const [showWbsTable, setShowWbsTable] = useState(false);

  const activeModel = FINANCIAL_PRESETS[modelKey];
  const preset = activeModel.scenarios[scenarioKey];

  const simResult = useMemo(() => {
    const adjC0 = (preset.c0 * capexMult) / 100;
    const adjCfs = preset.cfs.map((cf) => (cf * benefitMult) / 100);
    return {
      adjC0,
      adjCfs,
      ...computeFinancials(adjC0, adjCfs, discountRate),
    };
  }, [preset, discountRate, capexMult, benefitMult]);

  const resetSliders = () => {
    setDiscountRate(10);
    setCapexMult(100);
    setBenefitMult(100);
  };

  const maxBar = Math.max(simResult.adjC0, ...simResult.adjCfs, 1);

  return (
    <section
      id="financials"
      className="relative py-24 lg:py-32 bg-[#020305] border-b border-[#fdfcfa]/15 overflow-hidden"
    >
      {/* Crisp Native-Aspect 2K Carbon Nanofiber Membrane Macro Backdrop */}
      <div
        className="absolute right-0 bottom-0 w-full h-[640px] lg:h-[820px] opacity-45 bg-cover bg-right-bottom bg-no-repeat pointer-events-none"
        style={{ backgroundImage: "url('./images/nanofiber-mesh.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#020305] via-[#020305]/80 to-[#020305]/30 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#020305] via-transparent to-[#020305]/90 pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
        {/* Header */}
        <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#fdfcfa]/15">
          <div>
            <div className="tactical-index mb-2">
              [03 // FINANCIALS] — HOW MUCH WILL IT COST AND IS IT FEASIBLE?
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[0.04em] uppercase leading-[0.98]">
              COST STRUCTURE{" "}
              <span className="font-[family-name:var(--font-serif)] italic font-normal normal-case text-[#fdfcfa]/75">
                &amp; financial simulator
              </span>
            </h2>
          </div>
          <div className="font-[family-name:var(--font-mono)] text-xs text-[#a3a3ad] border border-[#fdfcfa]/18 px-4 py-2.5 rounded-full bg-[#0c0b0b]/60 whitespace-nowrap self-start lg:self-auto">
            TOTAL BUDGET: <span className="text-[#fdfcfa] font-bold">RP 180.000.000</span> | WBS: RP 165 JT | RESERVE: RP 15 JT
          </div>
        </RevealBlock>

        {/* CAPEX vs OPEX Breakdown */}
        <div className="linear-card rounded-2xl p-6 lg:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold uppercase tracking-wider">
              STRUKTUR CAPEX VS OPEX PROYEK STUDI (TARIF BERJENJANG PM VS SPECIALIST)
            </h3>
            <button
              onClick={() => setShowWbsTable((s) => !s)}
              className="spacex-btn px-4 py-2 text-[11px] cursor-pointer"
            >
              <span>{showWbsTable ? "TUTUP RINCIAN 21 WBS" : "LIHAT RINCIAN JAM KERJA 21 WBS"}</span>
              {showWbsTable ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>

          {/* Stacked Proportion Bar */}
          <div className="w-full h-4 bg-black border border-[#f0f0fa]/15 flex overflow-hidden">
            <div style={{ width: "14.44%" }} className="bg-[#38bdf8]" title="CAPEX Studi 14.44%" />
            <div style={{ width: "18.89%" }} className="bg-[#818cf8]" title="OPEX PM 18.89%" />
            <div style={{ width: "50.00%" }} className="bg-[#f0f0fa]/85" title="OPEX 3 Specialist 50.00%" />
            <div style={{ width: "5.00%" }} className="bg-[#2dd4bf]" title="OPEX Komputasi 5.00%" />
            <div style={{ width: "3.33%" }} className="bg-[#f59e0b]" title="OPEX Eksternal EXT-01 3.33%" />
            <div style={{ width: "8.33%" }} className="bg-[#ef4444]/80" title="Contingency Reserve 8.33%" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {COST_BREAKDOWN.map((c) => (
              <div key={c.label} className="hairline-card p-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[10px] mb-1.5">
                    <span className="px-2 py-0.5 border border-[#f0f0fa]/20 text-[#38bdf8]">{c.type}</span>
                    <span className="text-[#a0a0aa]">{c.pct.toFixed(2)}% // WBS {c.wbs}</span>
                  </div>
                  <div className="text-sm font-semibold text-[#f0f0fa]">{c.label}</div>
                  <p className="text-xs text-[#a0a0aa] mt-1 leading-relaxed">{c.note}</p>
                </div>
                <div className="mt-3 pt-2 border-t border-[#f0f0fa]/10 font-[family-name:var(--font-display)] text-2xl font-bold text-[#f0f0fa]">
                  Rp{(c.amount / 1000000).toFixed(0)}.000.000
                </div>
              </div>
            ))}
          </div>

          {/* Clarity Comparison: CAPEX Studi Rp26 Jt vs CAPEX Implementasi Fisik Model B Rp450 Jt */}
          <div className="border border-[#f0f0fa]/12 bg-black/55 p-4 lg:p-5">
            <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.18em] text-[#38bdf8] mb-2">
              KLARIFIKASI AKADEMIK // PERBEDAAN CAPEX STUDI VS IMPLEMENTASI FISIK (SLIDE 11)
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8">
              <div className="spec-row">
                <span className="text-xs text-[#a0a0aa]">
                  CAPEX Proyek Studi (WBS 4.1 & 4.3 — Bagian dari Rp180 Jt)
                </span>
                <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#38bdf8] whitespace-nowrap">
                  RP 26.000.000
                </span>
              </div>
              <div className="spec-row">
                <span className="text-xs text-[#a0a0aa]">
                  CAPEX Implementasi Fisik Pilot IPAL Model B (WBS 5.2 — Tahap Lanjut)
                </span>
                <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#f59e0b] whitespace-nowrap">
                  RP 450.000.000
                </span>
              </div>
            </div>
          </div>

          {showWbsTable && (
            <div className="mt-4 pt-6 border-t border-[#f0f0fa]/15 overflow-x-auto">
              <table className="w-full text-left text-xs font-[family-name:var(--font-mono)] border-collapse min-w-[780px]">
                <thead>
                  <tr className="border-b border-[#f0f0fa]/20 text-[#a0a0aa]">
                    <th className="py-2.5 pr-3">WBS</th>
                    <th className="py-2.5 pr-3">AKTIVITAS</th>
                    <th className="py-2.5 text-center">P-01 (125rb)</th>
                    <th className="py-2.5 text-center">P-02 (100rb)</th>
                    <th className="py-2.5 text-center">P-03 (100rb)</th>
                    <th className="py-2.5 text-center">P-04 (100rb)</th>
                    <th className="py-2.5 pr-3">NON-SDM</th>
                    <th className="py-2.5 text-right">TOTAL WBS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f0f0fa]/10">
                  {WBS_ACTIVITIES.map((w) => (
                    <tr key={w.code} className="hover:bg-white/[0.03]">
                      <td className="py-2 pr-3 text-[#38bdf8] font-bold">{w.code}</td>
                      <td className="py-2 pr-3 font-sans text-[#f0f0fa]">{w.name}</td>
                      <td className="py-2 text-center text-[#f0f0fa]/85">{w.hours.p1}j</td>
                      <td className="py-2 text-center text-[#f0f0fa]/85">{w.hours.p2}j</td>
                      <td className="py-2 text-center text-[#f0f0fa]/85">{w.hours.p3}j</td>
                      <td className="py-2 text-center text-[#f0f0fa]/85">{w.hours.p4}j</td>
                      <td className="py-2 pr-3 text-[#a0a0aa]">
                        {w.nonSdm > 0 ? `Rp${w.nonSdm / 1000000} Jt (${w.nonSdmLabel})` : "—"}
                      </td>
                      <td className="py-2 text-right font-bold text-[#10b981]">
                        Rp{w.budget / 1000000} Jt
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-[#f0f0fa]/30 font-bold text-[#f0f0fa]">
                    <td className="py-3 pr-3" colSpan={2}>TOTAL (21 AKTIVITAS WBS)</td>
                    <td className="py-3 text-center text-[#38bdf8]">272j (34 Jt)</td>
                    <td className="py-3 text-center text-[#38bdf8]">300j (30 Jt)</td>
                    <td className="py-3 text-center text-[#38bdf8]">300j (30 Jt)</td>
                    <td className="py-3 text-center text-[#38bdf8]">300j (30 Jt)</td>
                    <td className="py-3 pr-3">Rp41 Jt (CAPEX 26 + OPEX 15)</td>
                    <td className="py-3 text-right text-[#10b981]">Rp165.000.000</td>
                  </tr>
                </tfoot>
              </table>
              <p className="text-[11px] text-[#a0a0aa] mt-3 font-[family-name:var(--font-mono)]">
                *WBS 6.2 mengalokasikan 100% Rp6.000.000 ke kontrak EXT-01; jam kerja supervisi PM (P-01) tercatat di WBS 6.1, 6.3, dan 7.1.
              </p>
            </div>
          )}
          {/* 5-Year TCO Animated SVG Donut Card (Deliverable 3A — Slide 7) */}
          <TcoDonutCard />
        </div>

        {/* Interactive Dual-Model Techno-Economic Simulator */}
        <div className="telemetry-panel p-6 lg:p-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#f0f0fa]/15 pb-6">
            <div>
              <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs text-[#38bdf8] tracking-[0.18em] mb-1">
                <TrendingUp className="w-4 h-4" />
                <span>DUAL-MODEL TECHNO-ECONOMIC SIMULATOR (WBS 4.4 & 5.2)</span>
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold uppercase tracking-wide">
                {activeModel.name}
              </h3>
              <p className="text-sm text-[#a0a0aa] mt-1">{activeModel.desc}</p>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap gap-2 shrink-0">
              <button
                onClick={() => { setModelKey("modelA"); resetSliders(); }}
                className={`px-4 py-2.5 font-[family-name:var(--font-mono)] text-xs cursor-pointer transition whitespace-nowrap ${
                  modelKey === "modelA"
                    ? "bg-[#f0f0fa] text-[#000000] border border-[#f0f0fa] font-bold"
                    : "bg-[#0c0e14] border border-[#f0f0fa]/30 text-[#f0f0fa] hover:border-[#f0f0fa]"
                }`}
              >
                MODEL A: STUDI (RP180 JT)
              </button>
              <button
                onClick={() => { setModelKey("modelB"); resetSliders(); }}
                className={`px-4 py-2.5 font-[family-name:var(--font-mono)] text-xs cursor-pointer transition whitespace-nowrap ${
                  modelKey === "modelB"
                    ? "bg-[#38bdf8] text-[#000000] border border-[#38bdf8] font-bold"
                    : "bg-[#0c0e14] border border-[#f0f0fa]/30 text-[#f0f0fa] hover:border-[#f0f0fa]"
                }`}
              >
                MODEL B: IPAL KOMUNAL (WBS 5.2)
              </button>
            </div>
          </div>

          {/* Scenario Presets + Sliders */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 space-y-6">
              <div>
                <div className="font-[family-name:var(--font-mono)] text-[11px] text-[#a0a0aa] mb-2.5">
                  PILIH SKENARIO DASAR:
                </div>
                <div className="space-y-2">
                  {Object.entries(activeModel.scenarios).map(([key, sc]) => (
                    <button
                      key={key}
                      onClick={() => { setScenarioKey(key); resetSliders(); }}
                      className={`w-full text-left p-3 border font-[family-name:var(--font-mono)] text-xs flex justify-between items-center transition cursor-pointer ${
                        scenarioKey === key
                          ? "border-[#38bdf8] bg-[#38bdf8]/10 text-[#f0f0fa] font-bold"
                          : "border-[#f0f0fa]/15 bg-black/50 text-[#a0a0aa] hover:border-[#f0f0fa]/40"
                      }`}
                    >
                      <span>{sc.label}</span>
                      <span className="text-[10px] text-[#38bdf8]">{sc.efficiency}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Sensitivity Sliders */}
              <div className="p-4 bg-black/60 border border-[#f0f0fa]/15 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-mono)] text-xs text-[#38bdf8] flex items-center gap-1.5">
                    <Sliders className="w-3.5 h-3.5" /> UJI SENSITIVITAS REAL-TIME
                  </span>
                  <button
                    onClick={resetSliders}
                    className="font-[family-name:var(--font-mono)] text-[10px] text-[#a0a0aa] hover:text-[#f0f0fa] underline cursor-pointer"
                  >
                    RESET
                  </button>
                </div>

                <div>
                  <div className="flex justify-between font-[family-name:var(--font-mono)] text-[11px] mb-1">
                    <span className="text-[#a0a0aa]">Discount Rate (r)</span>
                    <span className="text-[#f0f0fa] font-bold">{discountRate}%</span>
                  </div>
                  <input
                    type="range"
                    min={4}
                    max={20}
                    step={1}
                    value={discountRate}
                    onChange={(e) => setDiscountRate(Number(e.target.value))}
                    className="w-full accent-[#38bdf8] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between font-[family-name:var(--font-mono)] text-[11px] mb-1">
                    <span className="text-[#a0a0aa]">Variasi CAPEX Awal (C0)</span>
                    <span className="text-[#f0f0fa] font-bold">{capexMult}% (Rp{simResult.adjC0.toFixed(0)} Jt)</span>
                  </div>
                  <input
                    type="range"
                    min={80}
                    max={130}
                    step={5}
                    value={capexMult}
                    onChange={(e) => setCapexMult(Number(e.target.value))}
                    className="w-full accent-[#38bdf8] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between font-[family-name:var(--font-mono)] text-[11px] mb-1">
                    <span className="text-[#a0a0aa]">Faktor Manfaat Bersih (CFt)</span>
                    <span className="text-[#f0f0fa] font-bold">{benefitMult}%</span>
                  </div>
                  <input
                    type="range"
                    min={70}
                    max={130}
                    step={5}
                    value={benefitMult}
                    onChange={(e) => setBenefitMult(Number(e.target.value))}
                    className="w-full accent-[#38bdf8] cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Live KPI Readout (Slide 7B) + Motion Cash Flow + Step-by-Step Formulas (Slide 7A) */}
            <div className="lg:col-span-8 space-y-6">
              {/* 4 KPI Result Cards: NPV, IRR, ROI (5 Thn), Payback Period (Slide 7B) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
                <div className="p-4 rounded-xl bg-black/75 border border-[#fdfcfa]/15">
                  <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad]">
                    NET PRESENT VALUE (NPV @ {discountRate}%)
                  </div>
                  <div
                    className={`font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold mt-1 ${
                      simResult.npv >= 0 ? "text-[#10b981]" : "text-[#ef4444]"
                    }`}
                  >
                    {simResult.npv >= 0 ? "+" : "-"}Rp{Math.abs(simResult.npv).toFixed(2)} Jt
                  </div>
                  <div className="font-[family-name:var(--font-mono)] text-[10px] mt-1 text-[#a3a3ad]">
                    {simResult.npv >= 0 ? "> 0 // LAYAK FINANSIAL" : "< 0 // TIDAK LAYAK"}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-black/75 border border-[#fdfcfa]/15">
                  <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad]">
                    INTERNAL RATE OF RETURN (IRR)
                  </div>
                  <div
                    className={`font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold mt-1 ${
                      simResult.irr >= discountRate ? "text-[#38bdf8]" : "text-[#ef4444]"
                    }`}
                  >
                    {simResult.irr.toFixed(2)}%
                  </div>
                  <div className="font-[family-name:var(--font-mono)] text-[10px] mt-1 text-[#a3a3ad]">
                    {simResult.irr >= discountRate ? `> HURDLE (${discountRate}%)` : `< HURDLE (${discountRate}%)`}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-black/75 border border-[#fdfcfa]/15">
                  <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad]">
                    RETURN ON INVESTMENT (ROI 5T)
                  </div>
                  <div
                    className={`font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold mt-1 ${
                      simResult.roi >= 0 ? "text-[#10b981]" : "text-[#ef4444]"
                    }`}
                  >
                    {simResult.roi.toFixed(2)}%
                  </div>
                  <div className="font-[family-name:var(--font-mono)] text-[10px] mt-1 text-[#a3a3ad]">
                    KUMULATIF (5 TAHUN)
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-black/75 border border-[#fdfcfa]/15">
                  <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad]">
                    SIMPLE PAYBACK PERIOD (PBP)
                  </div>
                  <div className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold mt-1 text-[#f59e0b]">
                    {simResult.payback !== null ? `${simResult.payback.toFixed(2)} THN` : "> 5 THN"}
                  </div>
                  <div className="font-[family-name:var(--font-mono)] text-[10px] mt-1 text-[#a3a3ad]">
                    {formatYearsMonths(simResult.payback)}
                  </div>
                </div>
              </div>

              {/* Interactive Motion Graphics Cumulative Curve + Annual Diverging Bars */}
              <CashFlowMotionChart
                rows={simResult.rows}
                payback={simResult.payback}
                discountRate={discountRate}
                maxBar={maxBar}
              />

              {/* Keputusan Finansial Banner (Slide 7B) */}
              <div
                className={`p-4 sm:p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  simResult.npv >= 0 && simResult.irr >= discountRate
                    ? "bg-[#10b981]/10 border-[#10b981]/45"
                    : "bg-[#ef4444]/10 border-[#ef4444]/45"
                }`}
              >
                <div className="flex items-start gap-3">
                  {simResult.npv >= 0 && simResult.irr >= discountRate ? (
                    <CheckCircle2 className="w-5 h-5 text-[#10b981] shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-[#ef4444] shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-1">
                    <div className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.14em] text-[#fdfcfa]">
                      KEPUTUSAN FINANSIAL:{" "}
                      <span className={simResult.npv >= 0 && simResult.irr >= discountRate ? "text-[#10b981]" : "text-[#ef4444]"}>
                        {simResult.npv >= 0 && simResult.irr >= discountRate
                          ? "FINANCIALLY FEASIBLE — UNDER CURRENT ASSUMPTIONS"
                          : "NOT FEASIBLE — REVIEW CAPEX / BENEFIT ASSUMPTIONS"}
                      </span>
                    </div>
                    <p className="text-xs text-[#fdfcfa]/80 leading-relaxed">
                      NPV {simResult.npv >= 0 ? "positif" : "negatif"} ({simResult.npv >= 0 ? "+" : "-"}Rp
                      {Math.abs(simResult.npv).toFixed(2)} Jt), IRR {simResult.irr.toFixed(2)}% vs discount rate {discountRate}%,
                      ROI 5 tahun {simResult.roi.toFixed(2)}%, dan investasi kembali dalam{" "}
                      {simResult.payback !== null ? `${simResult.payback.toFixed(2)} tahun (${formatYearsMonths(simResult.payback)})` : "> 5 tahun"}.
                    </p>
                  </div>
                </div>
              </div>

              {/* Deliverable 3B (Slide 7A): Live Step-by-Step Formulas & Calculation Breakdown */}
              <div className="p-5 rounded-2xl bg-black/75 border border-[#fdfcfa]/15 space-y-4">
                <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.16em] text-[#38bdf8]">
                  <Calculator className="w-4 h-4" />
                  <span>PROSES PERHITUNGAN &amp; RUMUS LANGKAH-DEMI-LANGKAH (SLIDE 7A)</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 font-[family-name:var(--font-mono)] text-[11px]">
                  <div className="p-3.5 rounded-xl bg-white/[0.025] border border-[#fdfcfa]/10 space-y-1.5">
                    <div className="text-[#10b981] font-bold">A. NET PRESENT VALUE (NPV)</div>
                    <div className="text-[#a3a3ad]">NPV = −I₀ + Σ [ CFₜ / (1 + r)ᵗ ] (t = 1..5, r = {discountRate}%)</div>
                    <div className="text-[#fdfcfa]/85 break-words">
                      NPV = −{simResult.adjC0.toFixed(0)} + ({simResult.rows.slice(1).map((r) => r.pv.toFixed(2)).join(" + ")})
                    </div>
                    <div className="text-[#fdfcfa] font-bold">
                      NPV = −{simResult.adjC0.toFixed(0)} + {simResult.pvSum.toFixed(2)} ={" "}
                      <span className={simResult.npv >= 0 ? "text-[#10b981]" : "text-[#ef4444]"}>
                        {simResult.npv >= 0 ? "+" : "-"}Rp{Math.abs(simResult.npv).toFixed(2)} Jt
                      </span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/[0.025] border border-[#fdfcfa]/10 space-y-1.5">
                    <div className="text-[#38bdf8] font-bold">B. INTERNAL RATE OF RETURN (IRR)</div>
                    <div className="text-[#a3a3ad]">Tingkat diskonto (IRR) saat NPV = 0:</div>
                    <div className="text-[#fdfcfa]/85">
                      0 = −{simResult.adjC0.toFixed(0)} + Σ [ CFₜ / (1 + IRR)ᵗ ] (diselesaikan numerik)
                    </div>
                    <div className="text-[#fdfcfa] font-bold">
                      IRR ≈ <span className="text-[#38bdf8]">{simResult.irr.toFixed(2)}%</span>{" "}
                      <span className="text-[#a3a3ad] font-normal">
                        ({simResult.irr >= discountRate ? `> r = ${discountRate}%` : `< r = ${discountRate}%`})
                      </span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/[0.025] border border-[#fdfcfa]/10 space-y-1.5">
                    <div className="text-[#10b981] font-bold">C. RETURN ON INVESTMENT (ROI 5 TAHUN)</div>
                    <div className="text-[#a3a3ad]">ROI = [(Total Net CF − I₀) / I₀] × 100%</div>
                    <div className="text-[#fdfcfa]/85">
                      ROI = [({simResult.totalNetCf.toFixed(0)} − {simResult.adjC0.toFixed(0)}) / {simResult.adjC0.toFixed(0)}] × 100%
                    </div>
                    <div className="text-[#fdfcfa] font-bold">
                      ROI = ({(simResult.totalNetCf - simResult.adjC0).toFixed(0)} / {simResult.adjC0.toFixed(0)}) × 100% ={" "}
                      <span className="text-[#10b981]">{simResult.roi.toFixed(2)}%</span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/[0.025] border border-[#fdfcfa]/10 space-y-1.5">
                    <div className="text-[#f59e0b] font-bold">D. SIMPLE PAYBACK PERIOD (PBP)</div>
                    <div className="text-[#a3a3ad]">PBP = Tahun sebelum impas + (|Kumulatif sisa| / CF tahun impas)</div>
                    <div className="text-[#fdfcfa]/85">
                      Total Net CF (t=1..5) = Rp{simResult.totalNetCf.toFixed(0)} Jt | I₀ = Rp{simResult.adjC0.toFixed(0)} Jt
                    </div>
                    <div className="text-[#fdfcfa] font-bold">
                      PBP ={" "}
                      <span className="text-[#f59e0b]">
                        {simResult.payback !== null ? `${simResult.payback.toFixed(2)} tahun (${formatYearsMonths(simResult.payback)})` : "> 5 tahun"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ringkasan Tabel Cash Flow Tahun 0..5 + Total (Slide 7B) */}
              <div className="p-5 rounded-2xl bg-black/75 border border-[#fdfcfa]/15 overflow-x-auto">
                <div className="font-[family-name:var(--font-mono)] text-[11px] text-[#a3a3ad] mb-3">
                  RINGKASAN PROYEKSI CASH FLOW (TAHUN 0 S.D. 5 &amp; TOTAL t=1–5)
                </div>
                <table className="w-full text-left font-[family-name:var(--font-mono)] text-xs min-w-[540px]">
                  <thead>
                    <tr className="text-[#a3a3ad] border-b border-[#fdfcfa]/15">
                      <th className="py-2">PERIODE</th>
                      <th className="py-2 text-right">NET CASH FLOW (CFt)</th>
                      <th className="py-2 text-right">CUMULATIVE CF</th>
                      <th className="py-2 text-right">PV @ {discountRate}%</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#fdfcfa]/10">
                    {simResult.rows.map((r) => (
                      <tr key={r.year} className="hover:bg-white/[0.02]">
                        <td className="py-2 text-[#a3a3ad]">Tahun {r.year}</td>
                        <td className={`py-2 text-right font-bold ${r.cf < 0 ? "text-[#ef4444]" : "text-[#38bdf8]"}`}>
                          {r.cf >= 0 ? "+" : "-"}Rp{Math.abs(r.cf).toFixed(2)} Jt
                        </td>
                        <td className={`py-2 text-right font-bold ${r.cum >= 0 ? "text-[#10b981]" : "text-[#ef4444]/85"}`}>
                          {r.cum >= 0 ? "+" : "-"}Rp{Math.abs(r.cum).toFixed(2)} Jt
                        </td>
                        <td className="py-2 text-right text-[#fdfcfa]/90">
                          {r.pv >= 0 ? "+" : "-"}Rp{Math.abs(r.pv).toFixed(2)} Jt
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-[#fdfcfa]/25 font-bold text-[#fdfcfa]">
                      <td className="py-2.5">Total (t = 1–5)</td>
                      <td className="py-2.5 text-right text-[#38bdf8]">+Rp{simResult.totalNetCf.toFixed(2)} Jt</td>
                      <td className="py-2.5 text-right text-[#a3a3ad]">—</td>
                      <td className="py-2.5 text-right text-[#10b981]">+Rp{simResult.pvSum.toFixed(2)} Jt</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
