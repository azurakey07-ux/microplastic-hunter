import React, { useState } from "react";
import { Shield } from "lucide-react";
import { PROJECT_META, TEAM_MEMBERS, WBS_ACTIVITIES } from "../data/projectData";
import RevealBlock from "./RevealBlock";
import ResourceLoadingPanel from "./ResourceLoadingPanel";
import { playTick } from "../utils/microSound";

const RACI_BADGE = {
  A: "bg-[#f59e0b]/20 text-[#f59e0b] border border-[#f59e0b] font-bold rounded",
  R: "bg-[#38bdf8]/20 text-[#38bdf8] border border-[#38bdf8] font-bold rounded",
  C: "bg-white/10 text-[#fdfcfa] border border-[#fdfcfa]/30 rounded",
  I: "bg-black/40 text-[#a3a3ad]/75 border border-[#fdfcfa]/12 rounded",
};

export default function ResourceRaciSection() {
  const [selectedPerson, setSelectedPerson] = useState(null); // null | 'spn' | 'p1' | 'p2' | 'p3' | 'p4' | 'ext'

  return (
    <section
      id="resource-raci"
      className="relative py-24 lg:py-32 bg-black spacex-grid-bg text-[#fdfcfa] border-b border-[#fdfcfa]/15 overflow-x-clip"
    >
      {/* Crisp Native-Aspect 2K IoT Telemetry Backdrop */}
      <div
        className="absolute right-0 top-0 w-full h-[640px] lg:h-[820px] opacity-32 bg-cover bg-right-top bg-no-repeat pointer-events-none"
        style={{ backgroundImage: "url('./images/iot-telemetry.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/84 to-black/45 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
        {/* Editorial Dark Section Header */}
        <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#fdfcfa]/15">
          <div>
            <div className="tactical-index mb-2">
              [04 // ORG &amp; RACI] — WHO DOES WHAT? (SESUAI SLIDE 15)
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[0.04em] uppercase text-[#fdfcfa] leading-[0.98]">
              STRUKTUR ORGANISASI{" "}
              <span className="font-[family-name:var(--font-serif)] italic font-normal normal-case text-[#fdfcfa]/75">
                &amp; matriks RACI
              </span>
            </h2>
          </div>
          <div className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#10b981] border border-[#10b981]/40 px-4 py-2 rounded-full bg-[#10b981]/10 whitespace-nowrap self-start lg:self-auto">
            5 PERSONEL PROYEK (4 INTERNAL + 1 EKSTERNAL EXT-01) // 1.172 JAM KERJA
          </div>
        </RevealBlock>

        {/* Architectural Org Chart + Interactive 21x6 RACI Panel */}
        <div className="linear-card rounded-2xl p-6 lg:p-8 space-y-7">
          <div className="font-[family-name:var(--font-mono)] text-xs text-[#a3a3ad] tracking-[0.18em]">
            BAGAN ORGANISASI PROYEK (SPONSOR, STEERING COMMITTEE, PM, TIM TEKNIS &amp; VENDOR)
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            <div className="p-5 rounded-2xl border border-[#38bdf8]/45 bg-[#38bdf8]/8">
              <div className="font-[family-name:var(--font-mono)] text-[10px] font-bold text-[#38bdf8]">
                SPN-01 // PROJECT SPONSOR (PEMILIK / PENGGUNA)
              </div>
              <div className="font-[family-name:var(--font-display)] text-xl font-bold uppercase text-[#fdfcfa] mt-1">
                {PROJECT_META.sponsor.name}
              </div>
              <p className="text-xs text-[#a3a3ad] mt-1">Persetujuan Scope Charter &amp; UAT / Handover Akhir</p>
            </div>

            <div className="p-5 rounded-2xl border border-[#f59e0b]/45 bg-[#f59e0b]/8">
              <div className="font-[family-name:var(--font-mono)] text-[10px] font-bold text-[#f59e0b]">
                STC-01 // STEERING COMMITTEE (DOSEN / STAKEHOLDER)
              </div>
              <div className="font-[family-name:var(--font-display)] text-xl font-bold uppercase text-[#fdfcfa] mt-1">
                {PROJECT_META.steeringCommittee.name}
              </div>
              <p className="text-xs text-[#a3a3ad] mt-1">Arahan Strategis, Validasi Metodologi, &amp; Evaluasi Akademik</p>
            </div>
          </div>

          {/* Hairline Org Connector */}
          <div className="hidden md:flex justify-center">
            <div className="w-px h-7 bg-[#fdfcfa]/25" />
          </div>

          {/* PM Node */}
          <button
            type="button"
            onMouseEnter={() => playTick("hover")}
            onClick={() => {
              playTick("click");
              setSelectedPerson(selectedPerson === "p1" ? null : "p1");
            }}
            className={`block w-full max-w-md mx-auto p-5 rounded-2xl border-2 text-center transition-all cursor-pointer ${
              selectedPerson === "p1"
                ? "border-[#38bdf8] bg-[#38bdf8]/15"
                : "border-[#fdfcfa]/80 bg-[#0c0b0b]/85 hover:border-[#38bdf8]"
            }`}
          >
            <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.14em] text-[#38bdf8]">
              P-01 // PROJECT MANAGER (PM) &amp; SYSTEM INTEGRATOR
            </div>
            <div className="font-[family-name:var(--font-display)] text-2xl font-bold uppercase text-[#fdfcfa] mt-0.5">
              Muh. Ichsan Salam
            </div>
            <div className="font-[family-name:var(--font-mono)] text-[11px] text-[#a3a3ad] mt-1">
              272 Jam @ Rp125.000/jam = Rp34.000.000
            </div>
          </button>

          {/* 4 Sub-Units with Zajno Quarter-Circle Dark Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            {TEAM_MEMBERS.slice(1).map((m, idx) => {
              const active = selectedPerson === m.raciKey;
              return (
                <button
                  key={m.id}
                  onMouseEnter={() => playTick("hover")}
                  onClick={() => {
                    playTick("click");
                    setSelectedPerson(active ? null : m.raciKey);
                  }}
                  className={`group relative overflow-hidden text-left p-4.5 rounded-2xl border transition-all cursor-pointer ${
                    active
                      ? "border-[#38bdf8] bg-[#38bdf8]/12"
                      : m.id === "EXT-01"
                      ? "border-dashed border-[#f59e0b]/55 bg-[#f59e0b]/6 hover:border-[#f59e0b]"
                      : "border-[#fdfcfa]/18 bg-[#0c0b0b]/70 hover:border-[#fdfcfa]/55"
                  }`}
                >
                  <span className="quarter-badge-dark">0{idx + 2}</span>
                  <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[10px] mb-1 pr-9">
                    <span className={`font-bold ${m.id === "EXT-01" ? "text-[#f59e0b]" : "text-[#38bdf8]"}`}>
                      {m.id}
                    </span>
                    <span className="text-[#a3a3ad]">{m.hours}</span>
                  </div>
                  <div className="font-[family-name:var(--font-display)] text-lg font-bold uppercase text-[#fdfcfa] pr-6">
                    {m.name}
                  </div>
                  <div className="text-xs text-[#fdfcfa]/75 mt-0.5">{m.role}</div>
                  <div className="font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#10b981] mt-2">
                    {m.totalCost} ({m.rate})
                  </div>
                </button>
              );
            })}
          </div>

          {/* Personnel Pill Filter Strip + RACI Legend */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#fdfcfa]/14">
            <div className="flex flex-wrap gap-2 items-center">
              <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#a3a3ad] mr-1">
                SOROT KOLOM RACI:
              </span>
              {[
                { key: null, label: "SEMUA KOLOM" },
                { key: "spn", label: "SPN-01 (SPONSOR)" },
                { key: "p1", label: "P-01 (ICHSAN)" },
                { key: "p2", label: "P-02 (SALWA)" },
                { key: "p3", label: "P-03 (BALQIS)" },
                { key: "p4", label: "P-04 (MALIKA)" },
                { key: "ext", label: "EXT-01 (VENDOR)" },
              ].map((btn) => (
                <button
                  key={String(btn.key)}
                  onMouseEnter={() => playTick("hover")}
                  onClick={() => {
                    playTick("click");
                    setSelectedPerson(btn.key);
                  }}
                  className={`px-3.5 py-1.5 rounded-full font-[family-name:var(--font-mono)] text-[10px] border transition cursor-pointer ${
                    selectedPerson === btn.key
                      ? "bg-[#fdfcfa] text-[#0c0b0b] border-[#fdfcfa] font-bold"
                      : "border-[#fdfcfa]/22 text-[#a3a3ad] hover:border-[#fdfcfa] hover:text-[#fdfcfa] bg-[#0c0b0b]/60"
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 font-[family-name:var(--font-mono)] text-[10px]">
              <span className="px-2.5 py-1 rounded bg-[#f59e0b]/20 text-[#f59e0b] border border-[#f59e0b] font-bold">
                A = ACCOUNTABLE (1/BARIS)
              </span>
              <span className="px-2.5 py-1 rounded bg-[#38bdf8]/20 text-[#38bdf8] border border-[#38bdf8] font-bold">
                R = RESPONSIBLE
              </span>
              <span className="px-2.5 py-1 rounded bg-white/10 text-[#fdfcfa] border border-[#fdfcfa]/30">
                C = CONSULTED
              </span>
              <span className="px-2.5 py-1 rounded bg-black/50 text-[#a3a3ad] border border-[#fdfcfa]/15">
                I = INFORMED
              </span>
            </div>
          </div>

          {/* Callout of Slide 15 QA Rule */}
          <div className="p-4 rounded-xl border-l-4 border-[#f59e0b] bg-[#f59e0b]/8 flex items-start gap-3">
            <Shield className="w-5 h-5 text-[#f59e0b] shrink-0 mt-0.5" />
            <div className="text-xs text-[#fdfcfa]/85 leading-relaxed">
              <strong className="text-[#f59e0b] font-[family-name:var(--font-mono)]">
                PRINSIP SLIDE 15 DOSEN — &ldquo;ACCOUNTABLE (A) TIDAK SELALU DI PM&rdquo;:
              </strong>{" "}
              Huruf <code className="font-bold text-[#f59e0b]">A</code> ditempatkan pada{" "}
              <strong className="text-[#fdfcfa]">Sponsor (SPN-01)</strong> untuk persetujuan Charter &amp; Handover/UAT (
              <code className="font-semibold text-[#38bdf8]">1.1, 1.2, 7.2</code>),{" "}
              <strong className="text-[#fdfcfa]">Process Lead (P-02)</strong> untuk desain proses (
              <code className="font-semibold text-[#38bdf8]">2.1–2.2, 3.1–3.2</code>),{" "}
              <strong className="text-[#fdfcfa]">IoT/Sim Lead (P-03)</strong> untuk model &amp; dashboard (
              <code className="font-semibold text-[#38bdf8]">3.3, 4.1–4.3</code>), dan{" "}
              <strong className="text-[#fdfcfa]">Cost/QA Lead (P-04)</strong> pada{" "}
              <strong className="text-[#fdfcfa]">WBS 4.4 Verifikasi/Testing</strong> agar tidak terjadi celah
              &ldquo;dashboard selesai tapi tidak ada yang menguji&rdquo;.
            </div>
          </div>

          {/* 21x6 RACI Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left font-[family-name:var(--font-mono)] text-xs border-collapse min-w-[820px]">
              <thead>
                <tr className="border-b border-[#fdfcfa]/20 text-[#a3a3ad] text-[11px]">
                  <th className="py-3 pr-3">WBS</th>
                  <th className="py-3 pr-4">AKTIVITAS PROYEK</th>
                  {[
                    { k: "spn", l: "SPN-01 (Sponsor)" },
                    { k: "p1", l: "P-01 (PM)" },
                    { k: "p2", l: "P-02 (Process)" },
                    { k: "p3", l: "P-03 (IoT/Sim)" },
                    { k: "p4", l: "P-04 (Cost/QA)" },
                    { k: "ext", l: "EXT-01 (Vendor)" },
                  ].map((col) => (
                    <th
                      key={col.k}
                      className={`py-3 text-center px-2 ${
                        selectedPerson === col.k ? "text-[#38bdf8] bg-white/[0.04] font-bold" : ""
                      }`}
                    >
                      {col.l}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#fdfcfa]/10">
                {WBS_ACTIVITIES.map((w) => (
                  <tr key={w.code} className="hover:bg-white/[0.03] transition-colors">
                    <td className="py-2.5 pr-3 text-[#38bdf8] font-bold">{w.code}</td>
                    <td className="py-2.5 pr-4 font-sans text-[#fdfcfa]">{w.name}</td>
                    {["spn", "p1", "p2", "p3", "p4", "ext"].map((colKey) => {
                      const val = w.raci[colKey];
                      const dimmed = selectedPerson && selectedPerson !== colKey;
                      return (
                        <td
                          key={colKey}
                          className={`py-2.5 text-center px-2 transition-opacity ${
                            dimmed ? "opacity-25" : "opacity-100"
                          } ${selectedPerson === colKey ? "bg-white/[0.04]" : ""}`}
                        >
                          <span className={`inline-block w-7 py-0.5 text-[11px] ${RACI_BADGE[val]}`}>
                            {val}
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* HRM Slide 16-17: Resource Loading (Utilization %) & Resource Levelling Before/After */}
        <ResourceLoadingPanel />
      </div>
    </section>
  );
}
