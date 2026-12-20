import React, { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, SlidersHorizontal } from "lucide-react";
import { WBS_ACTIVITIES } from "../data/projectData";
import { playTick } from "../utils/microSound";

const CAPACITY_PER_WEEK = 20; // Kapasitas normal mahasiswa part-time proyek (20 jam/minggu)

const ALLOCATION_SUMMARY = [
  { id: "P-01", name: "Muh. Ichsan Salam", role: "Project Manager (PM)", weeks: "W1–W24", peakBefore: "25,3 jam (W21)", peakAfter: "19,5 jam", note: "Supervisi lintas 7 fase & koordinasi EXT-01" },
  { id: "P-02", name: "Salwa Niko Agustine", role: "Process & Filtration Lead", weeks: "W1–W24 (Inti W3–W15)", peakBefore: "25,8 jam (W12)", peakAfter: "19,4 jam", note: "Riset IPAL, evaluasi alternatif & konsep filtrasi" },
  { id: "P-03", name: "Balqis Safira Putri", role: "IoT & Digital Sim Lead", weeks: "W1–W24 (Inti W12–W20)", peakBefore: "30,8 jam (W12–W14)", peakAfter: "19,8 jam", note: "Arsitektur IoT, rumus simulasi, engine & dashboard" },
  { id: "P-04", name: "Malika Putri Rizani", role: "Cost, Risk & QA Lead", weeks: "W1–W24 (Inti W16–W23)", peakBefore: "34,2 jam (W21)", peakAfter: "19,6 jam", note: "QA Testing (4.4), kelayakan finansial & Risk Register" },
  { id: "EXT-01", name: "Konsultan Teknik Lingkungan", role: "External Reviewer", weeks: "W17–W18 & W21–W22", peakBefore: "1 Paket Kontrak", peakAfter: "Sesuai SLA (10 HK)", note: "Independent Technical Review desain & asumsi" },
];

export default function ResourceLoadingPanel() {
  const [mode, setMode] = useState("before"); // before (actual WBS peaks) | after (levelled <= 20h)
  const [focusMember, setFocusMember] = useState("p3"); // p1 | p2 | p3 | p4

  // Compute real weekly loading across W1..W24 directly from locked 21 WBS_ACTIVITIES
  const weeklyData = useMemo(() => {
    const raw = Array.from({ length: 24 }, (_, idx) => ({
      week: idx + 1,
      p1: 0,
      p2: 0,
      p3: 0,
      p4: 0,
    }));

    WBS_ACTIVITIES.forEach((act) => {
      const dur = act.endW - act.startW + 1;
      for (let w = act.startW; w <= act.endW; w++) {
        raw[w - 1].p1 += act.hours.p1 / dur;
        raw[w - 1].p2 += act.hours.p2 / dur;
        raw[w - 1].p3 += act.hours.p3 / dur;
        raw[w - 1].p4 += act.hours.p4 / dur;
      }
    });

    // Levelled schedule: smoothly redistributes peak slack across adjacent weeks without shifting W24 deadline
    const levelled = raw.map((d) => ({ ...d }));
    ["p1", "p2", "p3", "p4"].forEach((key) => {
      // Iterative smoothing pass moving excess > 19.8h into adjacent weeks within phase window
      for (let iter = 0; iter < 12; iter++) {
        for (let i = 0; i < 24; i++) {
          if (levelled[i][key] > 19.8) {
            const excess = levelled[i][key] - 19.8;
            const targets = [];
            for (const offset of [-1, 1, -2, 2, -3, 3]) {
              const j = i + offset;
              if (j >= 0 && j < 24 && levelled[j][key] < 19.2) targets.push(j);
            }
            if (targets.length > 0) {
              const share = excess / targets.length;
              levelled[i][key] -= excess;
              targets.forEach((j) => {
                levelled[j][key] += share;
              });
            }
          }
        }
      }
    });

    return { before: raw, after: levelled };
  }, []);

  const activeSeries = weeklyData[mode];
  const memberMeta = {
    p1: { code: "P-01", name: "Muh. Ichsan Salam (PM)", color: "#38bdf8" },
    p2: { code: "P-02", name: "Salwa Niko Agustine (Process)", color: "#22d3ee" },
    p3: { code: "P-03", name: "Balqis Safira Putri (IoT/Sim)", color: "#818cf8" },
    p4: { code: "P-04", name: "Malika Putri Rizani (Cost/QA)", color: "#a78bfa" },
  }[focusMember];

  const peakWeekObj = activeSeries.reduce(
    (best, cur) => (cur[focusMember] > best[focusMember] ? cur : best),
    activeSeries[0]
  );
  const peakHours = peakWeekObj[focusMember];
  const peakUtil = Math.round((peakHours / CAPACITY_PER_WEEK) * 100);
  const isOver = peakHours > CAPACITY_PER_WEEK + 0.1;
  const maxAxis = 38; // hours

  return (
    <div className="linear-card rounded-2xl p-6 lg:p-8 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#fdfcfa]/14 pb-5">
        <div>
          <div className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.18em] text-[#38bdf8] mb-1">
            HRM SLIDE 16–17 &amp; DELIVERABLE 4 // RESOURCE LOADING &amp; RESOURCE LEVELLING
          </div>
          <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold uppercase tracking-wide text-[#fdfcfa]">
            BEBAN KERJA MINGGUAN (W1–W24) &amp;{" "}
            <span className="font-[family-name:var(--font-serif)] italic font-normal normal-case text-[#fdfcfa]/75">
              before vs after levelling
            </span>
          </h3>
          <p className="text-xs text-[#a3a3ad] mt-1 max-w-2xl">
            Dihitung langsung dari jam kerja 21 aktivitas WBS terhadap kapasitas normal mahasiswa paruh waktu{" "}
            <strong className="text-[#fdfcfa]">20 jam/minggu</strong> (garis putus-putus). Klik toggle untuk melihat efek{" "}
            <em>Resource Levelling</em> tanpa menggeser target selesai 24 minggu.
          </p>
        </div>

        {/* Before vs After Levelling Switch */}
        <div className="flex flex-wrap gap-2 shrink-0">
          <button
            type="button"
            onMouseEnter={() => playTick("hover")}
            onClick={() => {
              playTick("click");
              setMode("before");
            }}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-[family-name:var(--font-mono)] text-[11px] border transition cursor-pointer ${
              mode === "before"
                ? "bg-[#ef4444] text-white border-[#ef4444] font-bold"
                : "border-[#fdfcfa]/22 text-[#a3a3ad] hover:border-[#fdfcfa]"
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>BEFORE LEVELLING (PEAK)</span>
          </button>
          <button
            type="button"
            onMouseEnter={() => playTick("hover")}
            onClick={() => {
              playTick("click");
              setMode("after");
            }}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-[family-name:var(--font-mono)] text-[11px] border transition cursor-pointer ${
              mode === "after"
                ? "bg-[#10b981] text-black border-[#10b981] font-bold"
                : "border-[#fdfcfa]/22 text-[#a3a3ad] hover:border-[#fdfcfa]"
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>AFTER LEVELLING (&le; 100%)</span>
          </button>
        </div>
      </div>

      {/* Member Selector + Live Utilization Formula Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {[
            { k: "p1", l: "P-01 (ICHSAN)" },
            { k: "p2", l: "P-02 (SALWA)" },
            { k: "p3", l: "P-03 (BALQIS — W12–14)" },
            { k: "p4", l: "P-04 (MALIKA — W21)" },
          ].map((m) => (
            <button
              key={m.k}
              type="button"
              onMouseEnter={() => playTick("hover")}
              onClick={() => {
                playTick("click");
                setFocusMember(m.k);
              }}
              className={`px-3.5 py-1.5 rounded-full font-[family-name:var(--font-mono)] text-[10px] border transition cursor-pointer ${
                focusMember === m.k
                  ? "bg-[#fdfcfa] text-black border-[#fdfcfa] font-bold"
                  : "border-[#fdfcfa]/20 text-[#a3a3ad] hover:text-[#fdfcfa]"
              }`}
            >
              {m.l}
            </button>
          ))}
        </div>

        <div
          className={`inline-flex items-center gap-3 px-4 py-2 rounded-xl border font-[family-name:var(--font-mono)] text-xs ${
            isOver
              ? "bg-[#ef4444]/12 border-[#ef4444]/50 text-[#fca5a5]"
              : "bg-[#10b981]/12 border-[#10b981]/50 text-[#6ee7b7]"
          }`}
        >
          <SlidersHorizontal className="w-4 h-4 shrink-0" />
          <span>
            Peak {memberMeta.code} (W{peakWeekObj.week}):{" "}
            <strong className="text-[#fdfcfa]">{peakHours.toFixed(1)} / {CAPACITY_PER_WEEK} jam</strong> ={" "}
            <strong className={isOver ? "text-[#ef4444]" : "text-[#10b981]"}>{peakUtil}%</strong>{" "}
            {isOver ? `(OVERALLOCATED +${(peakHours - CAPACITY_PER_WEEK).toFixed(1)}j)` : "(WITHIN CAPACITY)"}
          </span>
        </div>
      </div>

      {/* 24-Week Animated Resource Loading Bar Chart with 20h Capacity Dashed Line */}
      <div className="p-4 sm:p-5 rounded-xl bg-black/75 border border-[#fdfcfa]/12 overflow-x-auto">
        <div className="min-w-[680px]">
          <div className="relative h-48 flex items-end gap-1.5 pt-6 pb-2 border-b border-[#fdfcfa]/20">
            {/* Dashed 20h/wk Normal Capacity Line */}
            <div
              className="absolute left-0 right-0 border-t-2 border-dashed border-[#f59e0b]/85 pointer-events-none z-10 flex justify-end"
              style={{ bottom: `${(CAPACITY_PER_WEEK / maxAxis) * 100}%` }}
            >
              <span className="-translate-y-5 px-2 py-0.5 rounded bg-black/90 border border-[#f59e0b]/60 font-[family-name:var(--font-mono)] text-[9.5px] text-[#fbbf24]">
                KAPASITAS NORMAL: {CAPACITY_PER_WEEK} JAM/MGG (100%)
              </span>
            </div>

            {activeSeries.map((d) => {
              const val = d[focusMember];
              const pctH = Math.min(100, (val / maxAxis) * 100);
              const over = val > CAPACITY_PER_WEEK + 0.1;
              return (
                <div key={d.week} className="flex-1 flex flex-col items-center justify-end h-full group relative">
                  <span
                    className={`font-[family-name:var(--font-mono)] text-[9px] mb-1 transition-opacity ${
                      over ? "text-[#ef4444] font-bold opacity-100" : "text-[#a3a3ad] opacity-75 group-hover:opacity-100"
                    }`}
                  >
                    {val > 0 ? val.toFixed(0) : ""}
                  </span>
                  <div
                    className="w-full rounded-t-[3px] transition-all duration-500 ease-out"
                    style={{
                      height: `${Math.max(val > 0 ? 4 : 0, pctH)}%`,
                      backgroundColor: over ? "#ef4444" : memberMeta.color,
                      opacity: over ? 0.92 : 0.82,
                    }}
                    title={`W${d.week}: ${val.toFixed(1)} jam (${Math.round((val / CAPACITY_PER_WEEK) * 100)}%)`}
                  />
                </div>
              );
            })}
          </div>

          <div className="flex gap-1.5 mt-2">
            {activeSeries.map((d) => (
              <div
                key={`lbl-${d.week}`}
                className="flex-1 text-center font-[family-name:var(--font-mono)] text-[9px] text-[#a3a3ad]"
              >
                W{d.week}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Resource Allocation Summary Table (Slide 10) + Before/After Callout (HRM Slide 17) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <div className="xl:col-span-8 overflow-x-auto rounded-xl border border-[#fdfcfa]/12 bg-black/60">
          <table className="w-full text-left text-xs border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-[#fdfcfa]/15 font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad] bg-white/[0.02]">
                <th className="py-2.5 px-3.5">ROLE / PERSONEL</th>
                <th className="py-2.5 px-3.5">KETERLIBATAN</th>
                <th className="py-2.5 px-3.5">PEAK AWAL</th>
                <th className="py-2.5 px-3.5 text-[#10b981]">PASCA-LEVELLING</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#fdfcfa]/10">
              {ALLOCATION_SUMMARY.map((row) => (
                <tr key={row.id} className="hover:bg-white/[0.02]">
                  <td className="py-2.5 px-3.5">
                    <span className="font-[family-name:var(--font-mono)] text-[10px] font-bold text-[#38bdf8] mr-1.5">
                      {row.id}
                    </span>
                    <span className="font-semibold text-[#fdfcfa]">{row.role}</span>
                  </td>
                  <td className="py-2.5 px-3.5 font-[family-name:var(--font-mono)] text-[11px] text-[#fdfcfa]/85">
                    {row.weeks}
                  </td>
                  <td className="py-2.5 px-3.5 font-[family-name:var(--font-mono)] text-[11px] text-[#f59e0b]">
                    {row.peakBefore}
                  </td>
                  <td className="py-2.5 px-3.5 font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#10b981]">
                    {row.peakAfter}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="xl:col-span-4 p-4 rounded-xl bg-[#07090f] border border-[#38bdf8]/30 space-y-2.5 text-xs">
          <div className="font-[family-name:var(--font-mono)] text-[10px] font-bold tracking-[0.16em] text-[#38bdf8]">
            STRATEGI RESOURCE LEVELLING (SLIDE 17)
          </div>
          <p className="text-[#fdfcfa]/85 leading-relaxed">
            <strong>Konflik Utama:</strong> Pada <code className="text-[#ef4444]">W12–W14</code>, aktivitas paralel{" "}
            <code className="text-[#38bdf8]">3.3 &amp; 4.1</code> mendorong beban <strong>P-03 (Balqis)</strong> ke{" "}
            <strong>30,8 jam/mgg (154%)</strong> sementara <code className="text-[#10b981]">W15</code> hanya terisi 5 jam (25%).
          </p>
          <p className="text-[#a3a3ad] leading-relaxed">
            <strong>Solusi Terkendali:</strong> Menggeser porsi dokumentasi non-kritis <code>WBS 4.1</code> ke{" "}
            <code>W15</code> dan meratakan awal <code>WBS 5.2</code> (P-04) ke <code>W19–W20</code> menurunkan seluruh beban ke{" "}
            <strong className="text-[#10b981]">&le; 20 jam/mgg (&le; 100%)</strong> tanpa mengubah jalur kritis 24 minggu.
          </p>
        </div>
      </div>
    </div>
  );
}
