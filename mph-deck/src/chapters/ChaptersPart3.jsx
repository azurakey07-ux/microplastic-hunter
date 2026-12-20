import React, { useState } from "react";
import { Download } from "lucide-react";
import { AmbientHydroCanvas } from "../components/InteractivePrimitives";
import {
  AmbientCinemaBackdrop,
  OpeningSanctuaryPortal,
  ScrollCountUp,
} from "../components/CinemaPrimitives";
import { ChartHeaderBar, ScrollReveal } from "../components/ContraChrome";
import { WORLD_COLORS } from "../engine/cinemaConfig";
import { exportRiskMatrixToPng } from "../engine/chartExport";
import {
  CHANGE_REQUEST_MODES,
  CHARTER_DATA,
  RISK_REGISTER,
} from "../data/projectData";

function smoothScrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__mphLenis) {
    window.__mphLenis.scrollTo(el, { offset: 0, duration: 1.25 });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

const CONCLUSION_POINTS = [
  {
    n: "01",
    title: "Masalah Terjawab Tanpa Belanja Fisik",
    desc: "Komparasi ≥ 3 metode memilih Pre-Filter + UF 0,1 µm (≥ 85% baseline, 90% bersih) divalidasi digital sebelum CAPEX alat.",
  },
  {
    n: "02",
    title: "Jadwal 24 Minggu & Beban ≤ 99%",
    desc: "7 fase, 21 WBS, dan 7 milestone M1–M7 terkunci; Resource Smoothing meratakan seluruh tim di ≤ 19,8 jam/mgg.",
  },
  {
    n: "03",
    title: "Layak Finansial pada 2 Lensa",
    desc: "Dana studi nyata Rp180 Jt (Model A NPV +Rp62,80 Jt) & simulasi pilot WBS 5.2 (Model B NPV +Rp130,37 Jt, IRR 20,27%).",
  },
  {
    n: "04",
    title: "Risiko & Kendali Terukur",
    desc: "6 risiko bermitigasi, EVM W15 terpulihkan via reserve (TCPI 0,94), dan CR-01 parsial ΔP menaikkan NPV ke +Rp140,86 Jt.",
  },
  {
    n: "05",
    title: "Terverifikasi & Siap Handover",
    desc: "Audit independen EXT-01, 7/7 kepatuhan rubrik, dan 5 Connected Deliverables siap disahkan Sponsor SPN-01 di M7.",
  },
];

/* ============================================================================
   CHAPTER 06 — WARM UMBER CHARCOAL (#281F1F): RISK 5×5 + INDEX, EVM & CR-01
   ============================================================================ */
export function Chapter06RiskControl({ onOpenQa }) {
  const [selectedRiskId, setSelectedRiskId] = useState("RSK-01");
  const [controlTab, setControlTab] = useState("evm");

  const activeRisk = RISK_REGISTER.find((r) => r.id === selectedRiskId) || RISK_REGISTER[0];

  const cellColor = (p, i) => {
    const score = p * i;
    if (score >= 15) return "bg-[#D96B6B]/22 border-[#D96B6B]/34";
    if (score >= 8) return "bg-[#E8C97E]/13 border-[#E8C97E]/25";
    return "bg-[#8FA895]/10 border-[#8FA895]/18";
  };

  return (
    <section
      id="ch-risk"
      className="relative overflow-hidden py-28 sm:py-36 px-6 sm:px-10 md:pl-20 lg:pl-24 bg-[#281F1F]"
    >
      <AmbientCinemaBackdrop
        clipId="riskAmbient"
        imgOpacity="opacity-14"
        overlayGradient="linear-gradient(180deg, #281f1f 0%, rgba(40,31,31,0.72) 22%, rgba(40,31,31,0.88) 72%, #281f1f 100%)"
      />

      <div className="relative z-10 max-w-[1160px] mx-auto space-y-28">
        {/* 6A: Matte Risk Matrix 5x5 + Detail Panel + Scannable 6-Risk Hairline Index */}
        <ScrollReveal>
          <ChartHeaderBar
            indexLabel="06A — Deliverable 5 · Risk Register"
            title="Risk Radar 5×5 & Mitigasi"
            subtitle="Tiga risiko tinggi (RSK-01 bias polimer, RSK-02 vendor EXT-01, RSK-03 konvergensi) terpetakan lengkap dengan mitigasi, kontingensi, dan cadangan Rp15 juta."
            qaKey="risk"
            onOpenQa={onOpenQa}
            onExportPng={() => exportRiskMatrixToPng(RISK_REGISTER)}
            actionSlot={
              <div className="flex items-center gap-3 font-[family-name:var(--font-mono)] text-[11px]">
                <span className="text-[#D96B6B]">3 High</span>
                <span className="text-[#F4F1EA]/25">·</span>
                <span className="text-[#E8C97E]">3 Medium</span>
              </div>
            }
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6">
              <div className="text-xs text-[#92A096] mb-3">
                Matriks Probabilitas (P) × Dampak (I) —{" "}
                <span className="font-[family-name:var(--font-mono)] text-[#F4F1EA]">RSK-01 – RSK-06</span>
              </div>
              <div className="grid grid-cols-6 gap-2 text-center">
                {[5, 4, 3, 2, 1].map((p) => (
                  <React.Fragment key={p}>
                    <div className="flex items-center justify-center font-[family-name:var(--font-mono)] text-xs text-[#C5CDC7]">
                      P{p}
                    </div>
                    {[1, 2, 3, 4, 5].map((i) => {
                      const pins = RISK_REGISTER.filter((r) => r.p === p && r.i === i);
                      return (
                        <div
                          key={`${p}-${i}`}
                          className={`min-h-[56px] rounded-lg border p-1 flex flex-col items-center justify-center gap-1 ${cellColor(
                            p,
                            i
                          )}`}
                        >
                          {pins.length > 0 ? (
                            pins.map((r) => (
                              <button
                                key={r.id}
                                type="button"
                                onClick={() => setSelectedRiskId(r.id)}
                                className={`px-2 py-0.5 rounded font-[family-name:var(--font-mono)] text-[10.5px] font-semibold cursor-pointer transition-colors ${
                                  selectedRiskId === r.id
                                    ? "bg-[#C6F572] text-[#132627]"
                                    : "bg-[#1C1515]/90 text-[#F4F1EA] hover:bg-[#F4F1EA] hover:text-[#132627]"
                                }`}
                              >
                                {r.id}
                              </button>
                            ))
                          ) : (
                            <span className="font-[family-name:var(--font-mono)] text-[10px] text-[#F4F1EA]/22">
                              {p * i}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </React.Fragment>
                ))}
                <div />
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="font-[family-name:var(--font-mono)] text-xs text-[#C5CDC7] pt-1">
                    I{i}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 lg:pl-8 lg:border-l lg:border-[#F4F1EA]/14 flex flex-col justify-between min-h-[370px]">
              <div>
                <div className="flex items-center justify-between gap-2 font-[family-name:var(--font-mono)] text-xs">
                  <span className="text-[#C5CDC7]">
                    {activeRisk.id} · {activeRisk.wbs}
                  </span>
                  <span
                    className={
                      activeRisk.level === "HIGH" ? "text-[#D96B6B]" : "text-[#E8C97E]"
                    }
                  >
                    {activeRisk.level} · Skor {activeRisk.score} ({activeRisk.p}×{activeRisk.i})
                  </span>
                </div>

                <h4 className="mt-3 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl text-[#F4F1EA] leading-tight font-normal">
                  {activeRisk.event}
                </h4>

                <div className="mt-5 divide-y divide-[#F4F1EA]/12 border-t border-[#F4F1EA]/12">
                  <div className="py-3.5">
                    <div className="text-xs text-[#92A096] mb-1">Penyebab &amp; Dampak</div>
                    <p className="text-sm text-[#E5E8E3] leading-relaxed">
                      {activeRisk.cause} → {activeRisk.impactDesc}
                    </p>
                  </div>
                  <div className="py-3.5">
                    <div className="text-xs text-[#C6F572] mb-1">Mitigasi Preventif</div>
                    <p className="text-sm text-[#F4F1EA] leading-relaxed">{activeRisk.mitigation}</p>
                  </div>
                  <div className="py-3.5">
                    <div className="text-xs text-[#E8C97E] mb-1">Kontingensi</div>
                    <p className="text-sm text-[#D6DDD7] leading-relaxed">{activeRisk.contingency}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#F4F1EA]/12 font-[family-name:var(--font-mono)] text-xs text-[#C5CDC7]">
                Owner: <strong className="text-[#F4F1EA] font-medium">{activeRisk.owner}</strong>
              </div>
            </div>
          </div>

          {/* Compact Scannable 6-Risk Hairline Index (All 6 Risks Readable in 1 View) */}
          <div className="mt-10 ed-rule-y">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#F4F1EA]/12">
              {RISK_REGISTER.map((r, idx) => {
                const active = r.id === selectedRiskId;
                const isHigh = r.level === "HIGH";
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setSelectedRiskId(r.id)}
                    className={`p-4 text-left cursor-pointer transition-colors ${
                      idx >= 3 ? "lg:border-t lg:border-[#F4F1EA]/12" : ""
                    } ${idx >= 2 ? "md:border-t md:border-[#F4F1EA]/12 lg:border-t-0" : ""} ${
                      active ? "bg-[#F4F1EA]/[0.06]" : "hover:bg-[#F4F1EA]/[0.03]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-[family-name:var(--font-mono)] text-[10.5px]">
                      <span className={active ? "text-[#C6F572] font-semibold" : "text-[#F4F1EA]"}>
                        {r.id} · {r.category}
                      </span>
                      <span className={isHigh ? "text-[#D96B6B]" : "text-[#E8C97E]"}>
                        {r.level} ({r.score})
                      </span>
                    </div>
                    <div className="mt-1.5 text-xs text-[#E5E8E3] leading-snug line-clamp-2">
                      {r.event}
                    </div>
                    <div className="mt-2.5 flex items-center justify-between gap-3">
                      <span className="font-[family-name:var(--font-mono)] text-[10px] text-[#92A096] truncate">
                        {r.owner.split("—")[0].trim()}
                      </span>
                      <div className="w-16 h-1 rounded-full bg-[#F4F1EA]/12 overflow-hidden shrink-0">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${(r.score / 20) * 100}%`,
                            backgroundColor: active
                              ? "#C6F572"
                              : isHigh
                                ? "#D96B6B"
                                : "#E8C97E",
                          }}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* 6B: Deliverable 6 (Optional Bonus) — EVM Week 15 & Change Request CR-01 */}
        <ScrollReveal>
          <ChartHeaderBar
            indexLabel="06B — Deliverable 6 · Project Control (Optional Bonus)"
            title={
              controlTab === "evm"
                ? "Earned Value Analysis (Minggu 15)"
                : "Change Request CR-01 (CCB)"
            }
            subtitle="Pada simulasi EVM Minggu 15 (SPI 0,82 · CPI 0,88), pelepasan reserve menekan TCPI ke 0,94; CR-01 parsial menaikkan NPV ke +Rp140,86 juta tanpa geser W24."
            qaKey="risk"
            onOpenQa={onOpenQa}
            actionSlot={
              <div className="inline-flex rounded-full p-0.5 bg-[#1D1616] border border-[#F4F1EA]/15 text-xs">
                <button
                  type="button"
                  onClick={() => setControlTab("evm")}
                  className={`px-3.5 py-1.5 rounded-full cursor-pointer transition-colors ${
                    controlTab === "evm"
                      ? "bg-[#C6F572] text-[#132627] font-semibold"
                      : "text-[#C5CDC7] hover:text-[#F4F1EA]"
                  }`}
                >
                  EVM Week 15
                </button>
                <button
                  type="button"
                  onClick={() => setControlTab("cr01")}
                  className={`px-3.5 py-1.5 rounded-full cursor-pointer transition-colors ${
                    controlTab === "cr01"
                      ? "bg-[#C6F572] text-[#132627] font-semibold"
                      : "text-[#C5CDC7] hover:text-[#F4F1EA]"
                  }`}
                >
                  Change Request CR-01
                </button>
              </div>
            }
          />

          {controlTab === "evm" ? (
            <div className="space-y-10">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 py-8 ed-rule-y">
                <div>
                  <div className="text-xs text-[#92A096]">SPI (EV ÷ PV)</div>
                  <div className="mt-1.5 font-[family-name:var(--font-serif)] text-6xl font-normal leading-none text-[#D96B6B]">
                    <ScrollCountUp value={0.82} decimals={2} />
                  </div>
                  <div className="text-xs text-[#C5CDC7] mt-2">
                    SV = -Rp14,50 Jt · Behind Schedule
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#92A096]">CPI (EV ÷ AC)</div>
                  <div className="mt-1.5 font-[family-name:var(--font-serif)] text-6xl font-normal leading-none text-[#E8C97E]">
                    <ScrollCountUp value={0.88} decimals={2} />
                  </div>
                  <div className="text-xs text-[#C5CDC7] mt-2">
                    CV = -Rp9,00 Jt · Over Budget
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#92A096]">EAC (BAC ÷ CPI)</div>
                  <div className="mt-1.5 font-[family-name:var(--font-serif)] text-6xl font-normal leading-none text-[#F4F1EA]">
                    <ScrollCountUp value={187.5} decimals={1} prefix="Rp" suffix=" Jt" />
                  </div>
                  <div className="text-xs text-[#C5CDC7] mt-2">
                    BAC Rp165 Jt ·{" "}
                    <strong className="text-[#C6F572] font-medium">
                      TCPI target Rp180 Jt = 0,94
                    </strong>{" "}
                    (&lt; 1,0 · Realistis)
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <div className="space-y-5">
                  <div className="text-xs text-[#C5CDC7]">PV vs AC vs EV (Minggu 15 · Weighted by Cost)</div>
                  {[
                    { l: "PV — Planned Value (48,8%)", v: "Rp80,50 Jt", w: 84, c: "#86ABB8" },
                    { l: "AC — Actual Cost (45,5%)", v: "Rp75,00 Jt", w: 78, c: "#E8C97E" },
                    { l: "EV — Earned Value (40,0%)", v: "Rp66,00 Jt", w: 68, c: "#C6F572" },
                  ].map((b) => (
                    <div key={b.l}>
                      <div className="flex justify-between text-xs mb-2">
                        <span className="text-[#E5E8E3]">{b.l}</span>
                        <span className="font-[family-name:var(--font-mono)] text-[#F4F1EA]">
                          {b.v}
                        </span>
                      </div>
                      <div className="h-2.5 rounded-full bg-[#F4F1EA]/10 overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${b.w}%`, backgroundColor: b.c }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Corrective Action Plan with Explicit PIC (Matches Dr. Enriko Slide 12) */}
                <div className="lg:pl-8 lg:border-l lg:border-[#F4F1EA]/14">
                  <div className="text-xs text-[#C6F572] mb-3">
                    3 Tindakan Korektif Terukur &amp; PIC
                  </div>
                  <div className="divide-y divide-[#F4F1EA]/12 border-t border-[#F4F1EA]/12">
                    {[
                      {
                        code: "01",
                        pic: "P-03 · IoT/Sim",
                        text: "Fast-tracking paralel Dashboard (4.3) dan Energi (5.1) di W16–W18 untuk memulihkan SPI >= 0,98.",
                      },
                      {
                        code: "02",
                        pic: "P-01 · PM",
                        text: "Membekukan fitur kosmetik dan menjaga Resource Smoothing <= 19,8 jam/mgg agar lembur nol.",
                      },
                      {
                        code: "03",
                        pic: "P-04 · Cost/QA",
                        text: "Pelepasan terukur Contingency Reserve Rp15 Jt melalui CCB menahan EAC <= Rp180 Jt.",
                      },
                    ].map((item) => (
                      <div key={item.code} className="py-3.5 flex items-start justify-between gap-4">
                        <div className="text-sm text-[#E5E8E3] leading-relaxed">
                          <span className="font-[family-name:var(--font-mono)] text-xs text-[#C6F572] mr-2">
                            {item.code}.
                          </span>
                          {item.text}
                        </div>
                        <span className="shrink-0 font-[family-name:var(--font-mono)] text-[10.5px] text-[#E8C97E] pt-0.5">
                          {item.pic}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 py-8 ed-rule-y">
                <div className="space-y-4">
                  <div className="text-xs text-[#E8C97E]">
                    Permintaan Sponsor · Minggu 13 · Simulasi Digital
                  </div>
                  <h4 className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl text-[#F4F1EA] leading-snug font-normal">
                    Tambahan Prediksi Fouling Berbasis ML &amp; Simulasi Sensor UV-Vis/FTIR
                  </h4>
                  <p className="text-sm text-[#D6DDD7] leading-relaxed">
                    CCB menolak opsi{" "}
                    <strong className="text-[#F4F1EA] font-medium">
                      Deep Learning + simulasi FTIR penuh (+2 mgg → 26 mgg, RSK-03 naik ke 20 Critical)
                    </strong>
                    , lalu menyetujui versi{" "}
                    <strong className="text-[#C6F572] font-medium">
                      Parametric Early Warning Fouling berbasis ΔP
                    </strong>{" "}
                    secara parsial.
                  </p>
                  <div className="pt-3 border-t border-[#F4F1EA]/12 font-[family-name:var(--font-mono)] text-xs text-[#92A096]">
                    Baseline Awal: WBS Rp165 Jt · Reserve Rp15 Jt · NPV +Rp130,37 Jt
                  </div>
                </div>

                <div className="lg:pl-8 lg:border-l lg:border-[#F4F1EA]/14 flex flex-col justify-between space-y-5">
                  <div className="text-xs font-medium text-[#C6F572]">
                    Keputusan CCB — Approve Parsial
                  </div>
                  <div className="divide-y divide-[#F4F1EA]/12 border-y border-[#F4F1EA]/12">
                    <div className="py-3.5 flex justify-between items-baseline gap-4">
                      <span className="text-xs text-[#C5CDC7]">Tambahan Biaya (+Rp9 Jt)</span>
                      <span className="font-[family-name:var(--font-serif)] text-2xl sm:text-3xl text-[#E8C97E]">
                        Diserap Reserve (Sisa Rp6 Jt)
                      </span>
                    </div>
                    <div className="py-3.5 flex justify-between items-baseline gap-4">
                      <span className="text-xs text-[#C5CDC7]">Total Pagu &amp; Durasi</span>
                      <span className="font-[family-name:var(--font-serif)] text-2xl sm:text-3xl text-[#F4F1EA]">
                        Tetap Rp180 Jt · 24 Mgg
                      </span>
                    </div>
                    <div className="py-3.5 flex justify-between items-baseline gap-4">
                      <span className="text-xs text-[#C5CDC7]">NPV Model B Baru</span>
                      <span className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl text-[#C6F572]">
                        <ScrollCountUp value={140.86} decimals={2} prefix="+Rp" suffix=" Jt ↑" />
                      </span>
                    </div>
                  </div>
                  <div className="text-xs text-[#C5CDC7] leading-relaxed">
                    Update Plan Step 4: Tambah <strong className="text-[#F4F1EA] font-medium">RSK-07 (Med 12)</strong> validitas data optik di bawah P-03 · Priority Gate: ditunda bila CPI &lt; 0,90.
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#F4F1EA]/12 ed-rule-b">
                {[
                  CHANGE_REQUEST_MODES.baseline,
                  CHANGE_REQUEST_MODES.partial,
                  CHANGE_REQUEST_MODES.full,
                ].map((opt) => {
                  const isChosen = opt.id === "partial";
                  const isRejected = opt.id === "full";
                  return (
                    <div
                      key={opt.id}
                      className={`py-5 md:px-6 first:md:pl-0 last:md:pr-0 ${
                        isChosen ? "bg-[#F4F1EA]/[0.03]" : isRejected ? "opacity-75" : ""
                      }`}
                    >
                      <div
                        className={`font-[family-name:var(--font-mono)] text-[10.5px] ${
                          isChosen
                            ? "text-[#C6F572]"
                            : isRejected
                              ? "text-[#D96B6B]"
                              : "text-[#92A096]"
                        }`}
                      >
                        {opt.badge}
                      </div>
                      <div className="mt-1.5 text-sm font-medium text-[#F4F1EA]">{opt.title}</div>
                      <div className="mt-2 font-[family-name:var(--font-mono)] text-[11px] text-[#C5CDC7] space-y-1">
                        <div>
                          Durasi: <strong className="text-[#F4F1EA] font-medium">{opt.duration.split("(")[0].trim()}</strong>
                        </div>
                        <div>
                          WBS: <strong className="text-[#F4F1EA] font-medium">{opt.wbsBudget}</strong> · Reserve: {opt.reserve.split("(")[0].trim()}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}

/* ============================================================================
   CHAPTER 07 — TWILIGHT PINE (#122728): 5 CONCLUSION POINTS | UAT CRITERIA
   ============================================================================ */
export function Chapter07Conclusion({ onOpenQa }) {
  const [closingTab, setClosingTab] = useState("summary");

  const links = [
    { d: "D1", t: "Project Charter", id: "ch-plan" },
    { d: "D2", t: "WBS & Gantt 24 Mgg", id: "ch-plan" },
    { d: "D3", t: "TCO & Cash Flow", id: "ch-finance" },
    { d: "D4", t: "Tim, RACI & Levelling", id: "ch-team" },
    { d: "D5+6", t: "Risk, EVM & CR-01", id: "ch-risk" },
  ];

  return (
    <footer id="ch-closing" className="relative w-full bg-[#122728]">
      <OpeningSanctuaryPortal
        topBlendColor={WORLD_COLORS.risk}
        bottomBlendColor={WORLD_COLORS.closing}
      />

      <div className="relative min-h-[86vh] flex flex-col justify-between overflow-hidden bg-[#122728]">
        <img
          src="./images/v5/kf-06b-aurora-sanctuary.jpg"
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none opacity-22"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, #122728 0%, rgba(18,39,40,0.68) 45%, #122728 100%)",
          }}
        />

        <AmbientHydroCanvas density={18} />

        <div className="relative z-10 max-w-[1160px] w-full mx-auto px-6 sm:px-10 md:pl-20 lg:pl-24 py-24 pb-28 md:pb-24 flex-1 flex flex-col justify-between gap-12">
          <ScrollReveal className="text-center max-w-3xl mx-auto">
            <button
              type="button"
              onClick={() => onOpenQa?.("compliance")}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#C6F572]/45 text-[#C6F572] hover:bg-[#C6F572]/10 text-xs font-medium mb-7 transition-colors cursor-pointer"
              title="Klik untuk membuka bukti 7/7 Rubrik & Matriks Ketertelusuran 5 Deliverables"
            >
              7 / 7 Rubric Compliance Passed · Lihat Bukti &amp; Traceability ↗
            </button>
            <h2 className="font-[family-name:var(--font-serif)] text-5xl sm:text-6xl lg:text-[74px] font-normal text-[#F4F1EA] leading-[1.03]">
              Siap Menjadi Dasar Keputusan Investasi DLH.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#C5CDC7] max-w-2xl mx-auto leading-relaxed">
              Satu rencana proyek yang realistis, konsisten dari Charter hingga Risk Register, bebas scope creep fisik, dan siap dieksekusi.
            </p>
          </ScrollReveal>

          {/* Toggleable 5-Point Conclusion | Verification & UAT Acceptance Criteria */}
          <ScrollReveal delay={70} className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-[#92A096]">
                {closingTab === "summary"
                  ? "Ringkasan 5 Poin Keputusan Proyek"
                  : "Kriteria Keberhasilan & Verifikasi UAT (OBJ-01 – OBJ-06 · WBS 1.3, 4.4, 7.2)"}
              </div>
              <div className="inline-flex rounded-full p-0.5 bg-[#0D1E1F] border border-[#F4F1EA]/15 text-xs">
                <button
                  type="button"
                  onClick={() => setClosingTab("summary")}
                  className={`px-3.5 py-1.5 rounded-full cursor-pointer transition-colors ${
                    closingTab === "summary"
                      ? "bg-[#C6F572] text-[#132627] font-semibold"
                      : "text-[#C5CDC7] hover:text-[#F4F1EA]"
                  }`}
                >
                  5 Poin Kesimpulan
                </button>
                <button
                  type="button"
                  onClick={() => setClosingTab("uat")}
                  className={`px-3.5 py-1.5 rounded-full cursor-pointer transition-colors ${
                    closingTab === "uat"
                      ? "bg-[#C6F572] text-[#132627] font-semibold"
                      : "text-[#C5CDC7] hover:text-[#F4F1EA]"
                  }`}
                >
                  Kriteria Sukses &amp; UAT
                </button>
              </div>
            </div>

            {closingTab === "summary" ? (
              <div className="grid grid-cols-1 md:grid-cols-5 border-y border-[#F4F1EA]/15 divide-y md:divide-y-0 md:divide-x divide-[#F4F1EA]/12">
                {CONCLUSION_POINTS.map((pt) => (
                  <div key={pt.n} className="py-5 md:px-4 first:md:pl-0 last:md:pr-0">
                    <div className="font-[family-name:var(--font-mono)] text-[11px] text-[#C6F572]">
                      {pt.n}
                    </div>
                    <div className="mt-1.5 text-sm font-medium text-[#F4F1EA] leading-snug">
                      {pt.title}
                    </div>
                    <p className="mt-2 text-xs text-[#C5CDC7] leading-relaxed">{pt.desc}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-y border-[#F4F1EA]/15 divide-y md:divide-y-0 md:divide-x divide-[#F4F1EA]/12">
                  {CHARTER_DATA.objectives.map((obj, idx) => (
                    <div
                      key={obj.id}
                      className={`p-4 ${idx >= 3 ? "lg:border-t lg:border-[#F4F1EA]/12" : ""}`}
                    >
                      <div className="flex items-center justify-between gap-2 font-[family-name:var(--font-mono)] text-[10.5px]">
                        <span className="text-[#C6F572]">{obj.id}</span>
                        <span className="text-[#92A096]">{obj.deadline}</span>
                      </div>
                      <div className="mt-1 text-sm font-medium text-[#F4F1EA]">{obj.title}</div>
                      <p className="mt-1.5 text-xs text-[#D6DDD7] leading-relaxed">
                        {obj.criteria}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                  {[
                    { k: "Target Penyisihan", v: "≥ 85% Baseline (90% Bersih)" },
                    { k: "Uji Sensitivitas (M5)", v: "3 Skenario (72% / 85% / 92%)" },
                    { k: "Batas Utilisasi SDM", v: "≤ 19,8 jam/mgg (≤ 99%)" },
                    { k: "Gerbang Akhir (M7)", v: "Audit EXT-01 + UAT SPN-01" },
                  ].map((p) => (
                    <div key={p.k}>
                      <div className="text-[#92A096]">{p.k}</div>
                      <div className="mt-0.5 font-[family-name:var(--font-mono)] text-[#F4F1EA]">
                        {p.v}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </ScrollReveal>

          <ScrollReveal delay={100} className="space-y-10">
            {/* 5 Flat Hairline Deliverable Quick-Links */}
            <div className="grid grid-cols-2 sm:grid-cols-5 border-y border-[#F4F1EA]/15 divide-y sm:divide-y-0 sm:divide-x divide-[#F4F1EA]/12">
              {links.map((l) => (
                <button
                  key={l.d}
                  type="button"
                  onClick={() => smoothScrollToId(l.id)}
                  className="py-4 px-4 text-left hover:bg-[#F4F1EA]/[0.04] transition-colors cursor-pointer group"
                >
                  <div className="font-[family-name:var(--font-mono)] text-[11px] text-[#C6F572]">
                    {l.d}
                  </div>
                  <div className="mt-1 text-sm font-medium text-[#F4F1EA] group-hover:text-[#C6F572] transition-colors">
                    {l.t}
                  </div>
                </button>
              ))}
            </div>

            {/* Quiet Closing & Q&A Footer Row */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div>
                <div className="text-xs text-[#C6F572] mb-1.5">Sesi Tanya Jawab (Q&amp;A)</div>
                <div className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl text-[#F4F1EA] font-normal">
                  Terima Kasih — Kelompok 5 Project
                </div>
                <div className="mt-2 text-xs text-[#C5CDC7]">
                  Muh. Ichsan Salam · Salwa Niko Agustine · Balqis Safira Putri · Malika Putri Rizani · Telkom University Jakarta
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href="./assets/MPH-2026-01_Gantt_Chart_24_Minggu.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="ed-accent-pill ed-slide-cta inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  <span className="slide-track">
                    <span className="slide-text-start">Gantt Chart PDF</span>
                    <span className="slide-text-end" aria-hidden="true">Unduh PDF ↗</span>
                  </span>
                </a>
                <a
                  href="./assets/MPH-2026-01_Integrated_Project_Plan_v1.0.md"
                  download
                  className="ed-slide-cta inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#F4F1EA]/24 hover:border-[#F4F1EA]/55 text-xs text-[#F4F1EA] transition-colors"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  <span className="slide-track">
                    <span className="slide-text-start">Master Plan (.md)</span>
                    <span className="slide-text-end" aria-hidden="true">Unduh Dokumen ↓</span>
                  </span>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </footer>
  );
}
