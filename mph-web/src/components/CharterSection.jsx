import React, { useState } from "react";
import { CheckCircle2, Ban, Target, Users, Layers, ArrowRight, ShieldCheck, FileSignature } from "lucide-react";
import { PROJECT_META, COMPLIANCE_CHECKS, CHARTER_DATA } from "../data/projectData";
import RevealBlock from "./RevealBlock";
import { playTick } from "../utils/microSound";

const TABS = [
  { id: "overview", label: "01 / IDENTITAS & LATAR BELAKANG" },
  { id: "objectives", label: "02 / OBJECTIVES (OBJ-01–06)" },
  { id: "scope", label: "03 / IN-SCOPE VS OUT-OF-SCOPE" },
  { id: "stakeholders", label: "04 / STAKEHOLDERS & DELIVERABLES" },
];

export default function CharterSection() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <section
      id="charter"
      className="relative py-24 lg:py-32 bg-[#020305] text-[#fdfcfa] border-b border-[#fdfcfa]/15 overflow-x-clip"
    >
      {/* Crisp Native-Aspect 2K CAD Architecture Backdrop (Zero Vertical Stretch Blur) */}
      <div
        className="absolute right-0 top-0 w-full lg:w-4/5 h-[620px] lg:h-[820px] opacity-35 bg-cover bg-right-top bg-no-repeat pointer-events-none"
        style={{ backgroundImage: "url('./images/architecture-grid.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#020305] via-[#020305]/85 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#020305]/40 via-transparent to-[#020305] pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Editorial Dark Section Header */}
        <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#fdfcfa]/15">
          <div>
            <div className="tactical-index mb-2">
              [01 // CHARTER] — WHY ARE WE DOING THIS PROJECT?
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[0.04em] uppercase text-[#fdfcfa] leading-[0.98]">
              PROJECT CHARTER{" "}
              <span className="font-[family-name:var(--font-serif)] italic font-normal normal-case text-[#fdfcfa]/75">
                &amp; kepatuhan aturan
              </span>
            </h2>
          </div>
          <div className="font-[family-name:var(--font-mono)] text-xs text-[#a3a3ad] max-w-md leading-relaxed">
            Dosen Pengampu: <span className="text-[#fdfcfa] font-semibold">{PROJECT_META.lecturer}</span>
            <br />
            Sponsor: <span className="text-[#fdfcfa] font-semibold">{PROJECT_META.sponsor.name}</span>
          </div>
        </RevealBlock>

        {/* Executive Review 1-Screen Decision Board (Slide 2 — Conditional GO) */}
        <RevealBlock delayMs={50} className="mt-10 linear-card rounded-2xl p-6 lg:p-7 space-y-6 border-t-2 border-t-[#10b981]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#fdfcfa]/12 pb-4">
            <div>
              <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.2em] text-[#10b981] font-bold">
                EXECUTIVE REVIEW (SLIDE 2) // 1-PAGE DECISION SNAPSHOT
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold uppercase tracking-wide text-[#fdfcfa] mt-0.5">
                RINGKASAN KEPUTUSAN EKSEKUTIF — MICROPLASTIC HUNTER
              </h3>
            </div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#10b981]/15 border border-[#10b981]/50 font-[family-name:var(--font-mono)] text-xs font-bold text-[#10b981]">
              <ShieldCheck className="w-4 h-4" />
              <span>EXECUTIVE RECOMMENDATION: CONDITIONAL GO</span>
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="p-4 rounded-xl bg-black/75 border border-[#fdfcfa]/12">
              <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad]">IMPLEMENTASI STUDI</div>
              <div className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#fdfcfa] mt-0.5">
                24 Weeks
              </div>
              <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#38bdf8] mt-0.5">
                6 Bulan · 7 Fase · M1–M7
              </div>
            </div>
            <div className="p-4 rounded-xl bg-black/75 border border-[#fdfcfa]/12">
              <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad]">5-YEAR TCO (PILOT / STUDI)</div>
              <div className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#38bdf8] mt-0.5">
                Rp805,56 M
              </div>
              <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad] mt-0.5">
                Kontrak Studi: Rp180 M (TCO 5T: Rp210 M)
              </div>
            </div>
            <div className="p-4 rounded-xl bg-black/75 border border-[#fdfcfa]/12">
              <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad]">NPV (MODEL B @10%)</div>
              <div className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#10b981] mt-0.5">
                +Rp130,37 M
              </div>
              <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#10b981] mt-0.5">
                Model A Studi: +Rp62,80 M
              </div>
            </div>
            <div className="p-4 rounded-xl bg-black/75 border border-[#fdfcfa]/12">
              <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad]">IRR · ROI · PAYBACK</div>
              <div className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#f59e0b] mt-0.5">
                20,27%
              </div>
              <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#fdfcfa]/80 mt-0.5">
                ROI 72,22% · PBP 3,09 thn
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-black/60 border border-[#fdfcfa]/10 space-y-2">
              <div className="font-[family-name:var(--font-mono)] text-[10px] font-bold text-[#38bdf8] tracking-[0.14em]">
                GOVERNANCE / RACI SNAPSHOT
              </div>
              <div className="space-y-1.5 text-[#fdfcfa]/85">
                <div className="flex justify-between"><span>Charter &amp; UAT Handover</span><span className="font-[family-name:var(--font-mono)] text-[#f59e0b]">A: SPN-01</span></div>
                <div className="flex justify-between"><span>Conceptual &amp; Sim Engine</span><span className="font-[family-name:var(--font-mono)] text-[#38bdf8]">A: P-02 / P-03</span></div>
                <div className="flex justify-between"><span>Testing &amp; Feasibility (4.4, 5.2)</span><span className="font-[family-name:var(--font-mono)] text-[#10b981]">A: P-04</span></div>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-black/60 border border-[#fdfcfa]/10 space-y-2">
              <div className="font-[family-name:var(--font-mono)] text-[10px] font-bold text-[#f59e0b] tracking-[0.14em]">
                KEY RISKS &amp; MITIGATION
              </div>
              <ul className="space-y-1 text-[#a3a3ad]">
                <li>• <strong className="text-[#fdfcfa]">RSK-01/03:</strong> Bias data polimer &amp; bug simulasi → Kunci M2 &amp; verifikasi modular.</li>
                <li>• <strong className="text-[#fdfcfa]">RSK-02:</strong> Keterlambatan EXT-01 → Kirim TOR W12 + cadangan Rp15 Jt.</li>
              </ul>
            </div>
            <div className="p-4 rounded-xl bg-[#10b981]/8 border border-[#10b981]/30 space-y-1.5">
              <div className="font-[family-name:var(--font-mono)] text-[10px] font-bold text-[#10b981] tracking-[0.14em]">
                SYARAT CONDITIONAL GO
              </div>
              <p className="text-[#fdfcfa]/85 leading-relaxed">
                Lanjutkan rencana 24 minggu dengan syarat: persetujuan anggaran Rp180 Jt, penguncian parameter baku mutu DLH di W8 (M2), serta kepastian SLA reviewer eksternal EXT-01 di W12.
              </p>
            </div>
          </div>
        </RevealBlock>

        {/* Compliance Scorecard Strip with Zajno Dark Quarter-Circle Badges */}
        <RevealBlock delayMs={80} className="mt-10">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.18em] text-[#a3a3ad] uppercase">
              AUDIT KEPATUHAN PANDUAN TUGAS BESAR (4B. TUBES MANPRO + SLIDE 15)
            </div>
            <span className="font-[family-name:var(--font-mono)] text-[10px] px-3 py-1 rounded-full bg-[#10b981]/12 text-[#10b981] border border-[#10b981]/35 font-semibold">
              7 / 7 RULES VERIFIED
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {COMPLIANCE_CHECKS.map((item, idx) => (
              <div
                key={item.rule}
                onMouseEnter={() => playTick("hover")}
                className="group linear-card rounded-2xl overflow-hidden p-4.5 flex flex-col justify-between"
              >
                {/* Zajno Signature Quarter-Circle Index Numeral (Dark Edition) */}
                <span className="quarter-badge-dark">{String(idx + 1).padStart(2, "0")}</span>

                <div className="pr-9">
                  <div className="flex items-center gap-1.5 mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                    <span className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.14em] text-[#10b981] font-bold">
                      {item.status}
                    </span>
                  </div>
                  <div className="font-[family-name:var(--font-display)] text-base font-bold tracking-wider uppercase text-[#fdfcfa] leading-snug">
                    {item.rule}
                  </div>
                </div>
                <div className="mt-3 pt-2.5 border-t border-[#fdfcfa]/12">
                  <div className="font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#38bdf8]">
                    {item.actual}
                  </div>
                  <p className="text-xs text-[#a3a3ad] mt-1 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </RevealBlock>

        {/* Interactive Charter Pill Tabs */}
        <div className="mt-12">
          <div className="flex flex-wrap gap-2 border-b border-[#fdfcfa]/15 pb-4">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onMouseEnter={() => playTick("hover")}
                onClick={() => {
                  playTick("click");
                  setActiveTab(tab.id);
                }}
                className={`px-5 py-2.5 rounded-full font-[family-name:var(--font-mono)] text-xs tracking-[0.12em] transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-[#fdfcfa] text-[#0c0b0b] font-bold border border-[#fdfcfa]"
                    : "border border-[#fdfcfa]/22 text-[#fdfcfa]/75 hover:border-[#fdfcfa] hover:text-[#fdfcfa] bg-[#11131b]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mt-8">
            {activeTab === "overview" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Sticky Left Spec Sheet */}
                <div className="lg:col-span-5 lg:sticky lg:top-24 linear-card rounded-2xl p-6 lg:p-7 space-y-5">
                  <div className="flex items-center justify-between border-b border-[#fdfcfa]/12 pb-3">
                    <span className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.18em] text-[#38bdf8]">
                      PROJECT SPEC SHEET
                    </span>
                    <span className="font-[family-name:var(--font-mono)] text-[10px] px-2.5 py-0.5 rounded-full bg-[#10b981]/12 text-[#10b981] border border-[#10b981]/35 font-bold tracking-[0.12em]">
                      BASELINE v1.0
                    </span>
                  </div>

                  <div>
                    {[
                      { k: "PROJECT ID", v: "MPH-2026-01" },
                      { k: "TIMELINE WINDOW", v: "24 WKS (14 SEP 2026 – 28 FEB 2027)" },
                      { k: "BUDGET CAP", v: "RP 180.0M (RP 165M + RP 15M)" },
                      { k: "STUDI vs FISIK", v: "CAPEX STUDI RP26M // PILOT RP450M" },
                      { k: "TEAM ALLOCATION", v: "4 INTERNAL (1,172H) + 1 EXT-01" },
                      { k: "SCOPE BOUNDARY", v: "KONSEPTUAL & DIGITAL SIMULATION" },
                      { k: "TARGET REJECTION", v: ">= 90% @ < 10 MICRON MESH" },
                    ].map((row) => (
                      <div key={row.k} className="spec-row">
                        <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#a3a3ad]">
                          {row.k}
                        </span>
                        <span className="font-[family-name:var(--font-mono)] text-xs text-[#fdfcfa] font-semibold text-right">
                          {row.v}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-[#fdfcfa]/12 grid grid-cols-2 gap-4">
                    <div>
                      <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad]">
                        PIHAK EKSTERNAL (EXT-01)
                      </div>
                      <div className="text-sm font-bold mt-1 text-[#fdfcfa]">
                        {PROJECT_META.externalEntity.name}
                      </div>
                      <div className="text-[11px] font-medium text-[#38bdf8] mt-0.5">
                        {PROJECT_META.externalEntity.assumedName}
                      </div>
                    </div>
                    <div>
                      <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad]">
                        ALOKASI KONTRAK EXT-01
                      </div>
                      <div className="font-[family-name:var(--font-display)] text-2xl font-bold mt-1 text-[#fdfcfa]">
                        RP 6.000.000
                      </div>
                      <div className="text-[11px] text-[#a3a3ad]">WBS 6.2 &amp; 6.3 (W17–W22)</div>
                    </div>
                  </div>
                </div>

                {/* Scrollytelling Editorial Narrative Column */}
                <div className="lg:col-span-7 space-y-5">
                  <div className="linear-card rounded-2xl p-6 lg:p-7">
                    <h3 className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.18em] text-[#38bdf8] mb-2.5">
                      [01] LATAR BELAKANG &amp; MASALAH
                    </h3>
                    <p className="text-[#fdfcfa]/85 leading-relaxed font-light">{CHARTER_DATA.background}</p>
                  </div>

                  <div className="linear-card rounded-2xl p-6 lg:p-7">
                    <h3 className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.18em] text-[#38bdf8] mb-2.5">
                      [02] BUSINESS JUSTIFICATION
                    </h3>
                    <p className="text-[#fdfcfa]/85 leading-relaxed font-light">{CHARTER_DATA.justification}</p>
                  </div>

                  <div className="linear-card rounded-2xl p-6 lg:p-7">
                    <h3 className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.18em] text-[#38bdf8] mb-2.5">
                      [03] HIGH-LEVEL APPROACH (METODOLOGI)
                    </h3>
                    <p className="font-[family-name:var(--font-mono)] text-xs text-[#fdfcfa]/90 leading-relaxed bg-[#0c0b0b]/75 p-4 rounded-xl border border-[#fdfcfa]/12">
                      {CHARTER_DATA.approach}
                    </p>
                  </div>

                  <div className="linear-card rounded-2xl p-6 lg:p-7">
                    <h3 className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.18em] text-[#10b981] mb-4">
                      [04] MANFAAT UTAMA PROYEK (PROJECT BENEFITS)
                    </h3>
                    <ul className="space-y-3.5">
                      {CHARTER_DATA.benefits.map((b, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-[#fdfcfa]/85 leading-relaxed">
                          <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#38bdf8] mt-0.5 shrink-0">
                            0{i + 1}
                          </span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Proposed System Architecture Flow (Slide 3) */}
                  <div className="linear-card rounded-2xl p-6 lg:p-7 space-y-4">
                    <h3 className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.18em] text-[#38bdf8]">
                      [05] PROPOSED SYSTEM ARCHITECTURE (CONCEPTUAL PIPELINE — SLIDE 3)
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5 items-stretch">
                      {[
                        { step: "01", title: "Influent IPAL", sub: "PE/PP/PET 5–500 µm" },
                        { step: "02", title: "3-Stage Filter", sub: "100→25→0.1 µm UF" },
                        { step: "03", title: "Optical Sensor", sub: "Dual Laser A & B" },
                        { step: "04", title: "IoT Gateway", sub: "MQTT Telemetry" },
                        { step: "05", title: "Sim Dashboard", sub: "Alert & Analytics" },
                      ].map((node, i) => (
                        <div key={node.step} className="relative p-3 rounded-xl bg-black/70 border border-[#fdfcfa]/14 flex flex-col justify-between">
                          <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[9.5px] text-[#38bdf8]">
                            <span>NODE {node.step}</span>
                            {i < 4 && <ArrowRight className="w-3 h-3 text-[#fdfcfa]/45 hidden sm:block" />}
                          </div>
                          <div className="font-[family-name:var(--font-display)] text-sm font-bold uppercase text-[#fdfcfa] mt-1">
                            {node.title}
                          </div>
                          <div className="font-[family-name:var(--font-mono)] text-[9.5px] text-[#a3a3ad] mt-0.5">
                            {node.sub}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Formal Charter Approval Sign-Off Block (Slide 4) */}
                  <div className="linear-card rounded-2xl p-6 lg:p-7 space-y-4">
                    <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.18em] text-[#f59e0b]">
                      <FileSignature className="w-4 h-4" />
                      <span>[06] FORMAL CHARTER APPROVAL &amp; AUTHORIZATION (SLIDE 4)</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      {[
                        { role: "PROJECT SPONSOR", name: "DLH Regional (SPN-01)", sign: "Approved · M1 W2" },
                        { role: "STEERING COMMITTEE", name: "Dr. I K. Agung Enriko", sign: "Academic Gate Review" },
                        { role: "PROJECT MANAGER", name: "Muh. Ichsan Salam (P-01)", sign: "Signed · 14 Sep 2026" },
                      ].map((ap) => (
                        <div key={ap.role} className="p-3.5 rounded-xl bg-black/70 border border-[#fdfcfa]/12 text-center space-y-2">
                          <div className="font-[family-name:var(--font-mono)] text-[9.5px] tracking-[0.14em] text-[#38bdf8]">
                            {ap.role}
                          </div>
                          <div className="font-[family-name:var(--font-serif)] italic text-lg text-[#fdfcfa]/85 py-1 border-b border-dashed border-[#fdfcfa]/25">
                            {ap.name}
                          </div>
                          <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#10b981]">
                            {ap.sign}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "objectives" && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {CHARTER_DATA.objectives.map((obj) => (
                  <div key={obj.id} className="linear-card rounded-2xl p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#38bdf8] flex items-center gap-1.5">
                          <Target className="w-3.5 h-3.5" />
                          {obj.id}
                        </span>
                        <span className="font-[family-name:var(--font-mono)] text-[11px] px-2.5 py-0.5 rounded-full border border-[#fdfcfa]/20 text-[#fdfcfa]/85 bg-[#0c0b0b]/60">
                          {obj.deadline}
                        </span>
                      </div>
                      <h4 className="font-[family-name:var(--font-display)] text-xl font-bold tracking-wider uppercase text-[#fdfcfa] mb-2">
                        {obj.title}
                      </h4>
                      <p className="text-sm text-[#a3a3ad] leading-relaxed">{obj.desc}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#fdfcfa]/12 text-xs font-[family-name:var(--font-mono)] font-semibold text-[#10b981]">
                      SUKSES: {obj.criteria}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "scope" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="linear-card rounded-2xl p-6 lg:p-8 border-t-2 border-t-[#10b981]">
                  <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.18em] text-[#10b981] mb-5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>IN-SCOPE (TERMASUK DALAM PROYEK)</span>
                  </div>
                  <ul className="space-y-3">
                    {CHARTER_DATA.inScope.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-[#fdfcfa]/90">
                        <span className="text-[#10b981] font-[family-name:var(--font-mono)] font-bold">+</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="linear-card rounded-2xl p-6 lg:p-8 border-t-2 border-t-[#ef4444]">
                  <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.18em] text-[#ef4444] mb-5">
                    <Ban className="w-4 h-4" />
                    <span>OUT-OF-SCOPE (DI LUAR PROYEK — DILARANG SCOPE CREEP)</span>
                  </div>
                  <ul className="space-y-3">
                    {CHARTER_DATA.outScope.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-[#fdfcfa]/80">
                        <span className="text-[#ef4444] font-[family-name:var(--font-mono)] font-bold">×</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === "stakeholders" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 linear-card rounded-2xl p-6 overflow-x-auto">
                  <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.18em] text-[#38bdf8] mb-4">
                    <Users className="w-4 h-4" />
                    <span>PEMANGKU KEPENTINGAN UTAMA</span>
                  </div>
                  <table className="w-full text-left text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-[#fdfcfa]/18 font-[family-name:var(--font-mono)] text-[11px] text-[#a3a3ad]">
                        <th className="py-3 pr-4">ID</th>
                        <th className="py-3 pr-4">ENTITAS</th>
                        <th className="py-3 pr-4">PERAN</th>
                        <th className="py-3">EKSPEKTASI UTAMA</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#fdfcfa]/10 text-[#fdfcfa]/85">
                      <tr>
                        <td className="py-3.5 pr-4 font-[family-name:var(--font-mono)] text-xs font-bold text-[#38bdf8]">SPN-01</td>
                        <td className="py-3.5 pr-4 font-semibold text-[#fdfcfa]">{PROJECT_META.sponsor.name}</td>
                        <td className="py-3.5 pr-4 text-xs text-[#a3a3ad]">Project Sponsor</td>
                        <td className="py-3.5 text-xs">{PROJECT_META.sponsor.scope}</td>
                      </tr>
                      <tr>
                        <td className="py-3.5 pr-4 font-[family-name:var(--font-mono)] text-xs font-bold text-[#38bdf8]">STC-01</td>
                        <td className="py-3.5 pr-4 font-semibold text-[#fdfcfa]">{PROJECT_META.steeringCommittee.name}</td>
                        <td className="py-3.5 pr-4 text-xs text-[#a3a3ad]">Steering Committee</td>
                        <td className="py-3.5 text-xs">{PROJECT_META.steeringCommittee.scope}</td>
                      </tr>
                      <tr>
                        <td className="py-3.5 pr-4 font-[family-name:var(--font-mono)] text-xs font-bold text-[#38bdf8]">P-01..04</td>
                        <td className="py-3.5 pr-4 font-semibold text-[#fdfcfa]">Kelompok 5 Project (4 Mahasiswa)</td>
                        <td className="py-3.5 pr-4 text-xs text-[#a3a3ad]">Tim Inti Proyek</td>
                        <td className="py-3.5 text-xs">Eksekusi 21 aktivitas WBS tepat waktu (24 minggu) &amp; biaya (Rp180 Jt).</td>
                      </tr>
                      <tr>
                        <td className="py-3.5 pr-4 font-[family-name:var(--font-mono)] text-xs font-bold text-[#f59e0b]">EXT-01</td>
                        <td className="py-3.5 pr-4 font-semibold text-[#fdfcfa]">{PROJECT_META.externalEntity.name}</td>
                        <td className="py-3.5 pr-4 text-xs text-[#a3a3ad]">External Reviewer</td>
                        <td className="py-3.5 text-xs">Validasi parameter filtrasi &amp; asumsi tekno-ekonomi (WBS 6.2 &amp; 6.3).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="lg:col-span-5 linear-card rounded-2xl p-6">
                  <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.18em] text-[#38bdf8] mb-4">
                    <Layers className="w-4 h-4" />
                    <span>DELIVERABLES PROYEK (D-01 S.D. D-06)</span>
                  </div>
                  <div className="space-y-2.5">
                    {CHARTER_DATA.deliverables.map((d) => (
                      <div
                        key={d.id}
                        className="flex items-center justify-between p-3 rounded-xl border border-[#fdfcfa]/12 bg-[#0c0b0b]/60"
                      >
                        <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#38bdf8]">
                          {d.id}
                        </span>
                        <span className="text-sm font-medium text-[#fdfcfa]/90 text-right">{d.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
