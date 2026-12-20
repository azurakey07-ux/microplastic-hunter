import React, { useState } from "react";
import { ShieldAlert, GitCompare, CheckCircle2, AlertOctagon, Clock } from "lucide-react";
import { RISK_REGISTER, TRACEABILITY_ROWS, CHANGE_REQUEST_MODES } from "../data/projectData";
import RevealBlock from "./RevealBlock";
import EvmControlPanel from "./EvmControlPanel";
import { playTick } from "../utils/microSound";

const CR01_UPDATE_TABLE = [
  {
    element: "WBS & Deliverables",
    baseline: "21 Aktivitas (WBS 4.1–4.3 fokus filtrasi & IoT standar)",
    updated: "Tambah sub-tugas 4.2.a Modul Indeks Fouling Parametrik & 4.3.a Panel Alert Dashboard",
  },
  {
    element: "Gantt Chart & Durasi",
    baseline: "24 Minggu (14 Sep 2026 – 28 Feb 2027)",
    updated: "Tetap 24 Minggu (via Crashing paralel pada W16–W19; M4 tetap selesai W20)",
  },
  {
    element: "Cost & Reserve",
    baseline: "Aktivitas WBS Rp165 Jt + Contingency Reserve Rp15 Jt = Rp180 Jt",
    updated: "Aktivitas WBS Rp174 Jt (+Rp9 Jt) + Sisa Reserve Rp6 Jt = Tetap Rp180 Jt",
  },
  {
    element: "Resource & RACI",
    baseline: "P-01 272j, P-02 300j, P-03 300j, P-04 300j",
    updated: "P-01 276j, P-02 310j, P-03 335j, P-04 302j; EXT-01 tetap R di 6.2 (+audit optik)",
  },
  {
    element: "Risk Register",
    baseline: "6 Risiko (RSK-01 s.d. RSK-06)",
    updated: "Ditambah RSK-07 (Validitas data empiris sensor optik, Skor 3x4 = 12 Med, Owner: P-03)",
  },
];

export function RiskSection() {
  const [selectedRisk, setSelectedRisk] = useState(RISK_REGISTER[0]);

  const getRisksAt = (p, i) => RISK_REGISTER.filter((r) => r.p === p && r.i === i);

  return (
    <section id="risk" className="relative py-24 lg:py-32 bg-[#020305] border-b border-[#fdfcfa]/15 overflow-x-clip">
      {/* Crisp Native-Aspect 2K Hydro Horizon Backdrop (Restored Original Beloved Theme) */}
      <div
        className="absolute inset-x-0 bottom-0 h-[620px] lg:h-[780px] opacity-55 bg-cover bg-bottom bg-no-repeat pointer-events-none"
        style={{ backgroundImage: "url('./images/hydro-horizon.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#020305] via-[#020305]/72 to-[#020305]/88 pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
        <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#fdfcfa]/15">
          <div>
            <div className="tactical-index mb-2">
              [05 // RISK] — WHAT COULD GO WRONG?
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[0.04em] uppercase leading-[0.98]">
              RISK MATRIX 5×5{" "}
              <span className="font-[family-name:var(--font-serif)] italic font-normal normal-case text-[#fdfcfa]/75">
                &amp; register mitigasi
              </span>
            </h2>
          </div>
          <div className="font-[family-name:var(--font-mono)] text-xs text-[#a3a3ad]">
            3 HIGH RISKS (15–16) // 3 MEDIUM RISKS (9–12) // TERMASUK RISIKO EKSTERNAL RSK-02
          </div>
        </RevealBlock>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sticky 5x5 Interactive Matrix */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 linear-card rounded-2xl p-6 space-y-4">
            <div className="font-[family-name:var(--font-mono)] text-xs text-[#38bdf8] tracking-[0.16em]">
              MATRIKS PROBABILITAS × DAMPAK (KLIK RISIKO UNTUK DETAIL)
            </div>

            <div className="space-y-1.5">
              <div className="grid grid-cols-6 gap-1.5 text-center font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad]">
                <div>P \ I</div>
                <div>1</div>
                <div>2</div>
                <div>3</div>
                <div>4</div>
                <div>5</div>
              </div>
              {[5, 4, 3, 2, 1].map((p) => (
                <div key={p} className="grid grid-cols-6 gap-1.5">
                  <div className="flex items-center justify-center font-[family-name:var(--font-mono)] text-xs text-[#a3a3ad] bg-black/40 border border-[#fdfcfa]/10 rounded-lg">
                    P={p}
                  </div>
                  {[1, 2, 3, 4, 5].map((i) => {
                    const score = p * i;
                    const risksHere = getRisksAt(p, i);
                    const cellBg =
                      score >= 15
                        ? "bg-[#ef4444]/20 border-[#ef4444]/40"
                        : score >= 6
                        ? "bg-[#f59e0b]/15 border-[#f59e0b]/30"
                        : "bg-white/[0.03] border-[#fdfcfa]/10";

                    return (
                      <div
                        key={i}
                        className={`min-h-[54px] p-1 border rounded-lg flex flex-col items-center justify-center gap-1 ${cellBg}`}
                      >
                        {risksHere.length > 0 ? (
                          risksHere.map((r) => (
                            <button
                              key={r.id}
                              onMouseEnter={() => playTick("hover")}
                              onClick={() => {
                                playTick("click");
                                setSelectedRisk(r);
                              }}
                              className={`px-1.5 py-0.5 rounded font-[family-name:var(--font-mono)] text-[10px] font-bold transition cursor-pointer ${
                                selectedRisk.id === r.id
                                  ? "bg-[#fdfcfa] text-[#0c0b0b] scale-105"
                                  : "bg-[#0c0b0b]/85 text-[#fdfcfa] border border-[#fdfcfa]/40 hover:border-[#fdfcfa]"
                              }`}
                            >
                              {r.id}
                            </button>
                          ))
                        ) : (
                          <span className="font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad]/50">
                            {score}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Risk Detail Card */}
            <div className="mt-4 p-5 rounded-xl bg-[#0c0b0b]/80 border border-[#fdfcfa]/18 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#38bdf8]">
                  {selectedRisk.id} // {selectedRisk.category} ({selectedRisk.wbs})
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full font-[family-name:var(--font-mono)] text-[10px] font-bold whitespace-nowrap ${
                    selectedRisk.level === "HIGH"
                      ? "bg-[#ef4444]/20 text-[#ef4444] border border-[#ef4444]"
                      : "bg-[#f59e0b]/20 text-[#f59e0b] border border-[#f59e0b]"
                  }`}
                >
                  SKOR {selectedRisk.score} ({selectedRisk.level})
                </span>
              </div>
              <div className="text-xs text-[#fdfcfa]/90 leading-relaxed space-y-1.5">
                <p>
                  <strong className="text-[#a3a3ad]">Sebab:</strong> {selectedRisk.cause}
                </p>
                <p>
                  <strong className="text-[#a3a3ad]">Risiko:</strong> {selectedRisk.event}
                </p>
                <p>
                  <strong className="text-[#a3a3ad]">Dampak:</strong> {selectedRisk.impactDesc}
                </p>
              </div>
              <div className="pt-3 border-t border-[#fdfcfa]/14 text-xs space-y-2">
                <p className="text-[#10b981]">
                  <strong className="font-[family-name:var(--font-mono)]">MITIGASI: </strong>
                  {selectedRisk.mitigation}
                </p>
                <p className="text-[#38bdf8]">
                  <strong className="font-[family-name:var(--font-mono)]">KONTINGENSI: </strong>
                  {selectedRisk.contingency}
                </p>
                <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#fdfcfa]">
                  RISK OWNER: {selectedRisk.owner}
                </p>
              </div>
            </div>
          </div>

          {/* Full Risk Register List */}
          <div className="lg:col-span-7 space-y-3">
            {RISK_REGISTER.map((r) => (
              <button
                key={r.id}
                onMouseEnter={() => playTick("hover")}
                onClick={() => {
                  playTick("click");
                  setSelectedRisk(r);
                }}
                className={`w-full text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                  selectedRisk.id === r.id
                    ? "border-[#fdfcfa] bg-white/[0.07]"
                    : "border-[#fdfcfa]/15 bg-[#111218]/80 hover:border-[#fdfcfa]/45"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2.5">
                    <ShieldAlert
                      className={`w-4 h-4 ${r.level === "HIGH" ? "text-[#ef4444]" : "text-[#f59e0b]"}`}
                    />
                    <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#fdfcfa]">
                      {r.id} — {r.category}
                    </span>
                    <span className="font-[family-name:var(--font-mono)] text-[10px] text-[#38bdf8]">
                      ({r.wbs})
                    </span>
                  </div>
                  <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#a3a3ad]">
                    P:{r.p} × I:{r.i} ={" "}
                    <strong className={r.level === "HIGH" ? "text-[#ef4444]" : "text-[#f59e0b]"}>
                      {r.score}
                    </strong>
                  </span>
                </div>
                <p className="text-sm text-[#fdfcfa]/85">
                  {r.event} {r.impactDesc}
                </p>
                <div className="mt-2 font-[family-name:var(--font-mono)] text-[11px] text-[#a3a3ad]">
                  OWNER: <span className="text-[#fdfcfa]">{r.owner}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ChangeRequestSection() {
  const [crMode, setCrMode] = useState("partial"); // baseline | partial | full
  const activeCr = CHANGE_REQUEST_MODES[crMode];

  return (
    <section
      id="change-request"
      className="relative py-24 lg:py-32 bg-black spacex-grid-bg text-[#fdfcfa] overflow-x-clip"
    >
      {/* Crisp Native-Aspect 2K Hydro Horizon Backdrop */}
      <div
        className="absolute inset-x-0 bottom-0 h-[600px] lg:h-[760px] opacity-45 bg-cover bg-bottom bg-no-repeat pointer-events-none"
        style={{ backgroundImage: "url('./images/hydro-horizon.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/82 to-black/92 pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Zajno Asymmetric Editorial Layout: Left Vertical Rotated Serif Strip + Main Traceability/CR-01 Studio */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          {/* Zajno Homage Vertical Rotated Editorial Serif Column (Desktop XL+) */}
          <div className="hidden xl:flex xl:col-span-1 border-r border-[#fdfcfa]/14 pr-4 items-center justify-center">
            <div
              className="font-[family-name:var(--font-serif)] italic text-2xl tracking-wide text-[#fdfcfa]/45 whitespace-nowrap select-none"
              style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
            >
              Always iterate with discipline — never lose your baseline.
            </div>
          </div>

          <div className="xl:col-span-11 space-y-16">
            {/* Cross-Document Traceability */}
            <div className="space-y-6">
              <RevealBlock className="pb-6 border-b border-[#fdfcfa]/15">
                <div className="tactical-index mb-2">
                  [07 // TRACEABILITY &amp; CR-01] — ONE PROJECT → FIVE CONNECTED DELIVERABLES
                </div>
                <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-bold tracking-[0.04em] uppercase text-[#fdfcfa] leading-[0.98]">
                  KETERTELUSURAN SILANG{" "}
                  <span className="font-[family-name:var(--font-serif)] italic font-normal normal-case text-[#fdfcfa]/75">
                    antar-dokumen
                  </span>
                </h2>
              </RevealBlock>

              <div className="linear-card rounded-2xl overflow-x-auto p-5">
                <table className="w-full text-left text-xs border-collapse min-w-[860px]">
                  <thead>
                    <tr className="border-b border-[#fdfcfa]/20 font-[family-name:var(--font-mono)] text-[11px] text-[#a3a3ad]">
                      <th className="py-3 pr-4">CHARTER (OBJ)</th>
                      <th className="py-3 pr-4">WBS &amp; MILESTONE</th>
                      <th className="py-3 pr-4">BIAYA (D3)</th>
                      <th className="py-3 pr-4">PIC &amp; RACI (D4)</th>
                      <th className="py-3">RISIKO TERKAIT (D5)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#fdfcfa]/10">
                    {TRACEABILITY_ROWS.map((row) => (
                      <tr key={row.obj} className="hover:bg-white/[0.03] transition-colors">
                        <td className="py-3.5 pr-4 font-semibold text-[#fdfcfa]">{row.obj}</td>
                        <td className="py-3.5 pr-4 font-[family-name:var(--font-mono)] font-bold text-[#38bdf8]">
                          {row.wbs}
                        </td>
                        <td className="py-3.5 pr-4 font-[family-name:var(--font-mono)] font-bold text-[#10b981]">
                          {row.cost}
                        </td>
                        <td className="py-3.5 pr-4 font-[family-name:var(--font-mono)] text-[11px] text-[#fdfcfa]/80">
                          {row.raci}
                        </td>
                        <td className="py-3.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#f59e0b]">
                          {row.risk}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Deliverable 6 (Optional — Slide 12): Earned Value Management (EVM) */}
            <EvmControlPanel />

            {/* Bonus Slide 5 Change Request Simulator */}
            <div className="linear-card rounded-2xl p-6 lg:p-10 space-y-8 border-t-2 border-t-[#38bdf8]">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#fdfcfa]/15 pb-6">
                <div>
                  <div className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.18em] text-[#f59e0b] mb-2">
                    <GitCompare className="w-4 h-4" />
                    <span>BONUS / OPTIONAL CHALLENGE (SLIDE 5) // CHANGE REQUEST CR-01</span>
                  </div>
                  <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-5xl font-bold tracking-[0.04em] uppercase text-[#fdfcfa] leading-none">
                    WHAT HAPPENS WHEN THE PROJECT CHANGES?
                  </h2>
                  <p className="text-sm text-[#a3a3ad] max-w-3xl mt-2.5 leading-relaxed">
                    Skenario W13 dari Sponsor (<strong className="text-[#fdfcfa]">DLH Regional</strong>):
                    &ldquo;Tambahkan modul Prediksi Kekeruhan &amp; Fouling Membran Berbasis Machine Learning
                    serta simulasi Sensor Spektroskopi Optik (UV-Vis/FTIR Online) ke dashboard.&rdquo;
                  </p>
                </div>

                {/* CCB Mode Pill Switch */}
                <div className="flex flex-wrap gap-2 shrink-0">
                  {[
                    { id: "baseline", label: "BASELINE v1.0" },
                    { id: "partial", label: "APPROVE PARSIAL (CR-01)" },
                    { id: "full", label: "FULL ML (REJECTED)" },
                  ].map((m) => (
                    <button
                      key={m.id}
                      onMouseEnter={() => playTick("hover")}
                      onClick={() => {
                        playTick("click");
                        setCrMode(m.id);
                      }}
                      className={`px-4 py-2.5 rounded-full font-[family-name:var(--font-mono)] text-[11px] transition cursor-pointer ${
                        crMode === m.id
                          ? m.id === "partial"
                            ? "bg-[#10b981] text-[#0c0b0b] font-bold border border-[#10b981]"
                            : m.id === "full"
                            ? "bg-[#ef4444] text-[#fdfcfa] font-bold border border-[#ef4444]"
                            : "bg-[#fdfcfa] text-[#0c0b0b] font-bold border border-[#fdfcfa]"
                          : "border border-[#fdfcfa]/25 text-[#fdfcfa]/80 hover:border-[#fdfcfa] bg-[#0c0b0b]/60"
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Impact Comparison */}
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-[#0c0b0b]/75 border border-[#fdfcfa]/15">
                  <div>
                    <span className="font-[family-name:var(--font-mono)] text-[10px] font-bold text-[#38bdf8]">
                      {activeCr.badge}
                    </span>
                    <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold uppercase text-[#fdfcfa] mt-0.5">
                      {activeCr.title}
                    </h3>
                    <p className="text-sm text-[#a3a3ad] mt-1">{activeCr.summary}</p>
                  </div>
                  <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-bold px-3.5 py-2 rounded-full border border-[#fdfcfa]/25 bg-[#11131b] text-[#fdfcfa]">
                    {crMode === "partial" && <CheckCircle2 className="w-4 h-4 text-[#10b981]" />}
                    {crMode === "full" && <AlertOctagon className="w-4 h-4 text-[#ef4444]" />}
                    {crMode === "baseline" && <Clock className="w-4 h-4 text-[#38bdf8]" />}
                    <span>{activeCr.decision}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                  <div className="hairline-card rounded-xl p-4">
                    <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad]">
                      01 // SCHEDULE IMPACT
                    </div>
                    <div className="font-[family-name:var(--font-display)] text-xl font-bold text-[#fdfcfa] mt-1">
                      {activeCr.duration}
                    </div>
                  </div>
                  <div className="hairline-card rounded-xl p-4">
                    <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad]">
                      02 // WBS COST &amp; RESERVE
                    </div>
                    <div className="font-[family-name:var(--font-display)] text-xl font-bold text-[#38bdf8] mt-1">
                      {activeCr.wbsBudget}
                    </div>
                    <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad] mt-1">
                      Reserve: {activeCr.reserve}
                    </div>
                  </div>
                  <div className="hairline-card rounded-xl p-4">
                    <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad]">
                      03 // MODEL B NPV (WBS 5.2)
                    </div>
                    <div className="font-[family-name:var(--font-display)] text-xl font-bold text-[#10b981] mt-1">
                      {activeCr.modelBNpv}
                    </div>
                  </div>
                  <div className="hairline-card rounded-xl p-4">
                    <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad]">
                      04 // RESOURCE HOURS
                    </div>
                    <div className="font-[family-name:var(--font-mono)] text-xs text-[#fdfcfa] mt-1.5 leading-relaxed">
                      {activeCr.hours}
                    </div>
                  </div>
                  <div className="hairline-card rounded-xl p-4">
                    <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad]">
                      05 // RISK IMPACT
                    </div>
                    <div className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#f59e0b] mt-1.5 leading-relaxed">
                      {activeCr.riskNote}
                    </div>
                  </div>
                </div>

                {/* CR-01 Step 4: Update Project Plan Comparison Table (Slide 5) */}
                <div className="pt-4 border-t border-[#fdfcfa]/14 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.16em] text-[#38bdf8]">
                      TAHAP 4 CCB // UPDATE PROJECT PLAN PASCA-PERSETUJUAN PARSIAL CR-01
                    </div>
                    <div className="font-[family-name:var(--font-mono)] text-[10px] font-bold text-[#10b981] border border-[#10b981]/35 px-3 py-1 rounded-full bg-[#10b981]/10">
                      APPROVE WITH CONDITION (SLIDE 5 COMPLIANCE)
                    </div>
                  </div>

                  <div className="overflow-x-auto rounded-2xl border border-[#fdfcfa]/15 bg-[#0c0b0b]/70">
                    <table className="w-full text-left text-xs border-collapse min-w-[740px]">
                      <thead>
                        <tr className="border-b border-[#fdfcfa]/20 font-[family-name:var(--font-mono)] text-[11px] text-[#a3a3ad] bg-white/[0.03]">
                          <th className="py-3 px-4">ELEMEN PROJECT PLAN</th>
                          <th className="py-3 px-4">BASELINE AWAL (SEBELUM CR-01)</th>
                          <th className="py-3 px-4 text-[#10b981]">PEMBARUAN TERKENDALI (CR-01 PARSIAL)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#fdfcfa]/10">
                        {CR01_UPDATE_TABLE.map((row) => (
                          <tr key={row.element} className="hover:bg-white/[0.03] transition-colors">
                            <td className="py-3 px-4 font-bold text-[#fdfcfa] whitespace-nowrap">
                              {row.element}
                            </td>
                            <td className="py-3 px-4 text-[#a3a3ad]">{row.baseline}</td>
                            <td className="py-3 px-4 font-[family-name:var(--font-mono)] text-[#fdfcfa]/95">
                              {row.updated}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function RiskAndChangeSection() {
  return (
    <>
      <RiskSection />
      <ChangeRequestSection />
    </>
  );
}
