import React, { useMemo, useState } from "react";
import {
  Award,
  BookOpen,
  CheckCircle2,
  Download,
  GitBranch,
  ShieldAlert,
  SlidersHorizontal,
  TrendingDown,
  Users,
} from "lucide-react";
import SlideShell from "../components/SlideShell";
import { AnimatedNumber } from "../components/InteractivePrimitives";
import {
  RISK_REGISTER,
  TEAM_MEMBERS,
  WBS_ACTIVITIES,
} from "../data/projectData";

/* ============================================================================
   SLIDE 09 — DELIVERABLE 4A: TIM 5 PERSONEL & INTERACTIVE RACI SPOTLIGHT
   ============================================================================ */
export function Slide09OrgRaci({ meta, onOpenQa }) {
  const [selectedId, setSelectedId] = useState("P-04");

  const activeMember = TEAM_MEMBERS.find((m) => m.id === selectedId) || TEAM_MEMBERS[0];
  const accountableWbs = useMemo(
    () => WBS_ACTIVITIES.filter((a) => a.raci[activeMember.raciKey] === "A"),
    [activeMember.raciKey]
  );
  const responsibleWbs = useMemo(
    () => WBS_ACTIVITIES.filter((a) => a.raci[activeMember.raciKey] === "R"),
    [activeMember.raciKey]
  );

  return (
    <SlideShell
      bg={meta.bg}
      bgOpacity={0.16}
      code={meta.code}
      tag={meta.tag}
      title="TIM 5 PERSONEL &"
      accentWord="RACI Spotlight"
      rightSlot={
        <button
          type="button"
          onClick={onOpenQa}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.05] hover:bg-[#38bdf8]/20 border border-white/12 font-[family-name:var(--font-mono)] text-[10.5px] text-[#38bdf8] cursor-pointer"
        >
          <BookOpen className="w-3.5 h-3.5" /> Matriks Distribusi A (D)
        </button>
      }
    >
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left 6 Cols: Interactive Org Pyramid */}
        <div className="lg:col-span-6 keynote-card rounded-2xl p-5 flex flex-col justify-between gap-3">
          <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.16em] text-[#38bdf8] uppercase flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5" /> KLIK ANGGOTA TIM UNTUK SOROT PERAN RACI
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-[#38bdf8]/10 border border-[#38bdf8]/35 text-center">
              <div className="font-[family-name:var(--font-mono)] text-[9.5px] text-[#38bdf8]">SPONSOR (SPN-01)</div>
              <div className="text-sm font-bold text-white">DLH / Pengelola IPAL</div>
              <div className="text-[10px] text-slate-400">A: Charter (1.2) &amp; Handover (7.2)</div>
            </div>
            <div className="p-3 rounded-xl bg-[#818cf8]/10 border border-[#818cf8]/35 text-center">
              <div className="font-[family-name:var(--font-mono)] text-[9.5px] text-[#a5b4fc]">STEERING (STC-01)</div>
              <div className="text-sm font-bold text-white">Dr. I Ketut A. Enriko</div>
              <div className="text-[10px] text-slate-400">Pengarah Akademik &amp; Mutu</div>
            </div>
          </div>

          {/* Clickable 5 Team Members */}
          <div className="space-y-2.5 flex-1 flex flex-col justify-center">
            {TEAM_MEMBERS.map((m) => {
              const active = m.id === selectedId;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedId(m.id)}
                  className={`keynote-card-interactive w-full rounded-xl px-4 py-3 text-left flex items-center justify-between gap-3 cursor-pointer ${
                    active ? "keynote-spotlight-active" : "opacity-75 hover:opacity-100"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-[family-name:var(--font-mono)] text-[10px] font-bold px-2 py-0.5 rounded ${
                          m.id === "EXT-01"
                            ? "bg-[#f59e0b]/20 text-[#fbbf24]"
                            : "bg-[#38bdf8]/18 text-[#7dd3fc]"
                        }`}
                      >
                        {m.id}
                      </span>
                      <span className="font-bold text-sm sm:text-base text-white truncate">{m.name}</span>
                    </div>
                    <div className="mt-0.5 text-xs text-slate-400 truncate">{m.role}</div>
                  </div>
                  <div className="text-right shrink-0 font-[family-name:var(--font-mono)] text-xs text-slate-300">
                    <div className="font-bold text-white">{m.totalCost.replace(".000.000", " Jt")}</div>
                    <div className="text-[10px] text-slate-400">{m.hours}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right 6 Cols: Dynamic Spotlight Member Card */}
        <div className="lg:col-span-6 keynote-card rounded-2xl p-6 flex flex-col justify-between border-t-2 border-t-[#38bdf8]">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-[family-name:var(--font-mono)] text-xs font-bold px-2.5 py-1 rounded-full bg-[#38bdf8]/15 border border-[#38bdf8]/40 text-[#38bdf8]">
                {activeMember.id} · {activeMember.type}
              </span>
              <span className="font-[family-name:var(--font-mono)] text-xs text-slate-400">
                {activeMember.rate}
              </span>
            </div>

            <h3 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-bold uppercase text-white leading-none">
              {activeMember.name}
            </h3>
            <div className="mt-1 text-base text-[#22d3ee] font-medium">{activeMember.role}</div>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">{activeMember.focus}</p>

            {/* Accountable (A) Badges */}
            <div className="mt-5">
              <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.16em] text-[#fda4af] uppercase mb-2">
                PEMEGANG ACCOUNTABLE (A) — {accountableWbs.length} AKTIVITAS
              </div>
              <div className="flex flex-wrap gap-2">
                {accountableWbs.length > 0 ? (
                  accountableWbs.map((w) => (
                    <span
                      key={w.code}
                      className="px-3 py-1.5 rounded-lg bg-[#f43f5e]/18 border border-[#f43f5e]/45 text-xs text-white"
                    >
                      <strong className="font-[family-name:var(--font-mono)] text-[#fda4af] mr-1">
                        {w.code}
                      </strong>
                      {w.name}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-slate-400">
                    Peran Reviewer Independen — memegang <strong>R</strong> pada WBS 6.2 &amp; <strong>C</strong> pada validasi desain.
                  </span>
                )}
              </div>
            </div>

            {/* Responsible Count */}
            <div className="mt-4 font-[family-name:var(--font-mono)] text-xs text-slate-400">
              Terlibat aktif sebagai <strong className="text-[#38bdf8]">Responsible (R)</strong> pada{" "}
              <strong className="text-white">{responsibleWbs.length} paket kerja</strong> lintas fase.
            </div>
          </div>

          <div className="mt-4 p-4 rounded-xl bg-[#10b981]/10 border border-[#10b981]/35 text-xs sm:text-sm text-slate-200">
            <strong className="text-[#34d399]">Aturan HRM Slide 15 Terpenuhi:</strong> Tepat 1 huruf{" "}
            <strong className="text-[#fda4af]">A</strong> per baris dan terdistribusi ke lead teknis (termasuk{" "}
            <strong>P-04</strong> pada <em>4.4 QA Testing</em>).
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 10 — DELIVERABLE 4B: RESOURCE LOADING & LEVELLING (DRAMATIC TOGGLE)
   ============================================================================ */
export function Slide10ResourceLevelling({ meta }) {
  const [mode, setMode] = useState("before"); // before | after
  const [member, setMember] = useState("p3"); // p1 | p2 | p3 | p4
  const CAPACITY = 20;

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

    const levelled = raw.map((d) => ({ ...d }));
    ["p1", "p2", "p3", "p4"].forEach((key) => {
      for (let iter = 0; iter < 24; iter++) {
        for (let i = 0; i < 24; i++) {
          if (levelled[i][key] > 19.8) {
            let remaining = levelled[i][key] - 19.8;
            for (const offset of [-1, 1, -2, 2, -3, 3, -4, 4]) {
              if (remaining <= 0.001) break;
              const j = i + offset;
              if (j >= 0 && j < 24 && levelled[j][key] < 19.8) {
                const room = 19.8 - levelled[j][key];
                const move = Math.min(remaining, room);
                levelled[i][key] -= move;
                levelled[j][key] += move;
                remaining -= move;
              }
            }
          }
        }
      }
    });
    return { before: raw, after: levelled };
  }, []);

  const series = weeklyData[mode];
  const peak = series.reduce((a, b) => (b[member] > a[member] ? b : a), series[0]);
  const peakVal = peak[member];
  const peakPct = Math.round((peakVal / CAPACITY) * 100);
  const isOver = peakVal > CAPACITY + 0.1;
  const maxAxis = 38;

  const members = [
    { key: "p1", code: "P-01", name: "Ichsan (PM)", before: "127%", after: "98%" },
    { key: "p2", code: "P-02", name: "Salwa (Process)", before: "129%", after: "97%" },
    { key: "p3", code: "P-03", name: "Balqis (IoT/Sim)", before: "154%", after: "99%" },
    { key: "p4", code: "P-04", name: "Malika (Cost/QA)", before: "171%", after: "98%" },
  ];

  return (
    <SlideShell
      bg={meta.bg}
      bgOpacity={0.16}
      code={meta.code}
      tag={meta.tag}
      title="RESOURCE LOADING &"
      accentWord="Resource Levelling"
      rightSlot={
        <div className="inline-flex rounded-full p-0.5 bg-white/[0.06] border border-white/12 font-[family-name:var(--font-mono)] text-[10.5px]">
          <button
            type="button"
            onClick={() => setMode("before")}
            className={`px-3.5 py-1.5 rounded-full cursor-pointer transition-colors ${
              mode === "before" ? "bg-[#f43f5e] text-white font-bold" : "text-slate-300"
            }`}
          >
            Before Levelling (Peak)
          </button>
          <button
            type="button"
            onClick={() => setMode("after")}
            className={`px-3.5 py-1.5 rounded-full cursor-pointer transition-colors ${
              mode === "after" ? "bg-[#10b981] text-black font-bold" : "text-slate-300"
            }`}
          >
            After Levelling (&le; 100%)
          </button>
        </div>
      }
    >
      <div className="flex-1 min-h-0 flex flex-col justify-between gap-5">
        {/* 4 Clean Member Pills */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {members.map((m) => {
            const active = member === m.key;
            return (
              <button
                key={m.key}
                type="button"
                onClick={() => setMember(m.key)}
                className={`keynote-card-interactive rounded-2xl p-4 text-left cursor-pointer ${
                  active ? "keynote-spotlight-active" : "opacity-70 hover:opacity-100"
                }`}
              >
                <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-xs">
                  <span className="font-bold text-[#38bdf8]">{m.code}</span>
                  <span
                    className={`font-bold ${mode === "before" ? "text-[#fda4af]" : "text-[#34d399]"}`}
                  >
                    {mode === "before" ? `Peak ${m.before}` : `Max ${m.after}`}
                  </span>
                </div>
                <div className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold uppercase text-white">
                  {m.name}
                </div>
              </button>
            );
          })}
        </div>

        {/* Dramatic 24-Week Animated Histogram */}
        <div className="keynote-card rounded-2xl p-6 flex-1 min-h-0 flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[11px] text-slate-300 uppercase">
              <SlidersHorizontal className="w-4 h-4 text-[#38bdf8]" />
              BEBAN MINGGUAN W1 – W24 · KAPASITAS NORMAL 20 JAM/MGG
            </div>
            <div
              className={`font-[family-name:var(--font-mono)] text-sm font-bold px-3.5 py-1 rounded-full border ${
                isOver
                  ? "bg-[#f43f5e]/20 border-[#f43f5e]/50 text-[#fda4af]"
                  : "bg-[#10b981]/20 border-[#10b981]/50 text-[#34d399]"
              }`}
            >
              Peak: <AnimatedNumber value={peakVal} decimals={1} suffix=" jam/mgg" duration={450} /> ({peakPct}%) @ W{peak.week}
            </div>
          </div>

          <div className="relative flex-1 min-h-[210px] flex items-end gap-1.5 pt-8 pb-6 px-1">
            {/* Dashed 20h Threshold */}
            <div
              className="absolute left-0 right-0 border-t-2 border-dashed border-[#facc15]/85 pointer-events-none z-10 flex justify-end"
              style={{ bottom: `calc(${(CAPACITY / maxAxis) * 100}% + 24px)` }}
            >
              <span className="font-[family-name:var(--font-mono)] text-[10px] font-bold bg-[#050811] text-[#fde047] px-2 -mt-3 rounded border border-[#facc15]/35">
                BATAS KAPASITAS 20 JAM/MGG (100%)
              </span>
            </div>

            {series.map((d) => {
              const val = d[member];
              const hPct = Math.min(100, (val / maxAxis) * 100);
              const over = val > CAPACITY + 0.1;
              return (
                <div key={d.week} className="flex-1 h-full flex flex-col justify-end items-center group">
                  <div className="font-[family-name:var(--font-mono)] text-[9.5px] text-slate-300 mb-1">
                    {val >= 1 ? Math.round(val) : ""}
                  </div>
                  <div className="w-full flex-1 flex items-end">
                    <div
                      className="w-full rounded-t-md transition-all duration-700"
                      style={{
                        height: `${hPct}%`,
                        background: over
                          ? "linear-gradient(180deg, #f43f5e 0%, #9f1239 100%)"
                          : mode === "after"
                            ? "linear-gradient(180deg, #10b981 0%, #047857 100%)"
                            : "linear-gradient(180deg, #38bdf8 0%, #0369a1 100%)",
                        boxShadow: over ? "0 0 14px rgba(244,63,94,0.35)" : "none",
                      }}
                    />
                  </div>
                  <div className="mt-1.5 font-[family-name:var(--font-mono)] text-[9.5px] text-slate-500">
                    {d.week}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 1-Line Key Takeaway */}
        <div className="rounded-xl bg-[#10b981]/10 border border-[#10b981]/35 px-5 py-3 flex items-center justify-between gap-3 text-sm text-slate-200">
          <span>
            <strong className="text-[#34d399]">Hasil Levelling:</strong> Beban diratakan ke minggu longgar (W15, W19–W20) sehingga seluruh tim <strong>&le; 19,8 jam/mgg (&le; 99%)</strong>.
          </span>
          <span className="shrink-0 font-[family-name:var(--font-mono)] text-xs font-bold text-[#38bdf8]">
            DEADLINE W24 TETAP UTUH
          </span>
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 11 — DELIVERABLE 5: INTERACTIVE RISK RADAR 5x5
   ============================================================================ */
export function Slide11RiskMatrix({ meta, onOpenQa }) {
  const [selectedId, setSelectedId] = useState("RSK-01");
  const activeRisk = RISK_REGISTER.find((r) => r.id === selectedId) || RISK_REGISTER[0];

  const cellColor = (p, i) => {
    const score = p * i;
    if (score >= 15) return "bg-[#f43f5e]/26 border-[#f43f5e]/45";
    if (score >= 8) return "bg-[#f59e0b]/18 border-[#f59e0b]/35";
    return "bg-[#10b981]/10 border-[#10b981]/22";
  };

  return (
    <SlideShell
      bg={meta.bg}
      bgOpacity={0.16}
      code={meta.code}
      tag={meta.tag}
      title="RISK RADAR 5×5 &"
      accentWord="Mitigasi Kunci"
      rightSlot={
        <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[10.5px]">
          <span className="px-3 py-1 rounded-full bg-[#f43f5e]/20 border border-[#f43f5e]/45 text-[#fda4af]">
            3 HIGH RISK
          </span>
          <span className="px-3 py-1 rounded-full bg-[#f59e0b]/20 border border-[#f59e0b]/45 text-[#fcd34d]">
            3 MEDIUM RISK
          </span>
        </div>
      }
    >
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left 6 Cols: Clean 5x5 Interactive Matrix */}
        <div className="lg:col-span-6 keynote-card rounded-2xl p-6 flex flex-col justify-between">
          <div className="font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.16em] text-[#38bdf8] uppercase flex items-center gap-2">
            <ShieldAlert className="w-4 h-4" /> KLIK PIN RISIKO (RSK-01 – RSK-06)
          </div>

          <div className="grid grid-cols-6 gap-2 text-center my-auto py-3">
            {[5, 4, 3, 2, 1].map((p) => (
              <React.Fragment key={p}>
                <div className="flex items-center justify-center font-[family-name:var(--font-mono)] text-xs text-slate-400">
                  P{p}
                </div>
                {[1, 2, 3, 4, 5].map((i) => {
                  const pins = RISK_REGISTER.filter((r) => r.p === p && r.i === i);
                  return (
                    <div
                      key={`${p}-${i}`}
                      className={`min-h-[58px] rounded-xl border p-1 flex flex-col items-center justify-center gap-1 ${cellColor(
                        p,
                        i
                      )}`}
                    >
                      {pins.length > 0 ? (
                        pins.map((r) => (
                          <button
                            key={r.id}
                            type="button"
                            onClick={() => setSelectedId(r.id)}
                            className={`px-2 py-0.5 rounded-md font-[family-name:var(--font-mono)] text-[10.5px] font-bold cursor-pointer transition-all ${
                              selectedId === r.id
                                ? "bg-white text-black scale-110 shadow-[0_0_18px_rgba(255,255,255,0.6)]"
                                : "bg-black/75 text-white hover:bg-[#38bdf8] hover:text-black"
                            }`}
                          >
                            {r.id}
                          </button>
                        ))
                      ) : (
                        <span className="font-[family-name:var(--font-mono)] text-[10px] text-white/20">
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
              <div key={i} className="font-[family-name:var(--font-mono)] text-xs text-slate-400 pt-1">
                I{i}
              </div>
            ))}
          </div>

          <div className="font-[family-name:var(--font-mono)] text-[10px] text-slate-500 text-center">
            Vertikal: Probabilitas (P1–P5) · Horizontal: Dampak (I1–I5)
          </div>
        </div>

        {/* Right 6 Cols: Single Focused Spotlight Risk Card */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-4">
          {/* Quick Pill Selector */}
          <div className="flex flex-wrap gap-2">
            {RISK_REGISTER.map((r) => {
              const active = r.id === selectedId;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setSelectedId(r.id)}
                  className={`px-3 py-1.5 rounded-full font-[family-name:var(--font-mono)] text-[11px] font-bold border transition-all cursor-pointer ${
                    active
                      ? "bg-[#38bdf8] text-black border-[#38bdf8]"
                      : "bg-white/[0.04] text-slate-300 border-white/12 hover:border-white/35"
                  }`}
                >
                  {r.id} ({r.score})
                </button>
              );
            })}
          </div>

          <div className="keynote-card rounded-2xl p-6 flex-1 flex flex-col justify-between border-l-2 border-l-[#f43f5e]">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#38bdf8]">
                  {activeRisk.id} · {activeRisk.wbs} · {activeRisk.category}
                </span>
                <span
                  className={`font-[family-name:var(--font-mono)] text-xs font-bold px-3 py-1 rounded-full ${
                    activeRisk.level === "HIGH"
                      ? "bg-[#f43f5e]/20 text-[#fda4af] border border-[#f43f5e]/45"
                      : "bg-[#f59e0b]/20 text-[#fcd34d] border border-[#f59e0b]/45"
                  }`}
                >
                  {activeRisk.level} · SKOR {activeRisk.score}
                </span>
              </div>

              <h3 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold uppercase text-white leading-tight">
                {activeRisk.event}
              </h3>

              <div className="mt-5 space-y-4">
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                  <div className="font-[family-name:var(--font-mono)] text-[10px] text-slate-400 uppercase">
                    AKAR MASALAH &amp; DAMPAK
                  </div>
                  <p className="mt-1.5 text-sm text-slate-200 leading-relaxed">
                    {activeRisk.cause} → <strong className="text-white">{activeRisk.impactDesc}</strong>
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#10b981]/10 border border-[#10b981]/35">
                  <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#34d399] uppercase">
                    MITIGASI PREVENTIF
                  </div>
                  <p className="mt-1.5 text-sm text-white leading-relaxed">{activeRisk.mitigation}</p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#f59e0b]/10 border border-[#f59e0b]/30">
                  <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#fcd34d] uppercase">
                    RENCANA KONTINGENSI
                  </div>
                  <p className="mt-1 text-sm text-slate-200">{activeRisk.contingency}</p>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="font-[family-name:var(--font-mono)] text-[#38bdf8]">
                Owner: {activeRisk.owner}
              </span>
              <button
                type="button"
                onClick={onOpenQa}
                className="font-[family-name:var(--font-mono)] text-slate-400 hover:text-white cursor-pointer"
              >
                Lihat Semua 6 Risiko (D) →
              </button>
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 12 — DELIVERABLE 6 (OPTIONAL): EVM WEEK 15 & CHANGE REQUEST CR-01
   ============================================================================ */
export function Slide12EvmChange({ meta }) {
  const [tab, setTab] = useState("evm"); // evm | cr01

  return (
    <SlideShell
      bg={meta.bg}
      bgOpacity={0.16}
      code={meta.code}
      tag={meta.tag}
      title="CONTROL SIMULATION:"
      accentWord={tab === "evm" ? "EVM Week 15" : "Change Request CR-01"}
      rightSlot={
        <div className="inline-flex rounded-full p-0.5 bg-white/[0.06] border border-white/12 font-[family-name:var(--font-mono)] text-[10.5px]">
          <button
            type="button"
            onClick={() => setTab("evm")}
            className={`px-3.5 py-1.5 rounded-full cursor-pointer transition-colors ${
              tab === "evm" ? "bg-[#38bdf8] text-black font-bold" : "text-slate-300"
            }`}
          >
            EVM Week 15 (Slide 12)
          </button>
          <button
            type="button"
            onClick={() => setTab("cr01")}
            className={`px-3.5 py-1.5 rounded-full cursor-pointer transition-colors ${
              tab === "cr01" ? "bg-[#38bdf8] text-black font-bold" : "text-slate-300"
            }`}
          >
            Change Request CR-01 (Slide 5)
          </button>
        </div>
      }
    >
      {tab === "evm" ? (
        <div className="flex-1 min-h-0 flex flex-col justify-between gap-5">
          {/* 3 Giant Animated EVM Gauges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="keynote-card rounded-2xl p-5 border-t-2 border-t-[#f43f5e]">
              <div className="font-[family-name:var(--font-mono)] text-[10px] text-slate-400 uppercase">
                SCHEDULE PERFORMANCE (SPI)
              </div>
              <div className="mt-2 font-[family-name:var(--font-display)] text-5xl font-bold text-[#f43f5e]">
                <AnimatedNumber value={0.82} decimals={2} />
              </div>
              <div className="mt-1 text-xs text-slate-300">SV = -Rp14,50 Jt · Behind Schedule</div>
            </div>

            <div className="keynote-card rounded-2xl p-5 border-t-2 border-t-[#f59e0b]">
              <div className="font-[family-name:var(--font-mono)] text-[10px] text-slate-400 uppercase">
                COST PERFORMANCE (CPI)
              </div>
              <div className="mt-2 font-[family-name:var(--font-display)] text-5xl font-bold text-[#f59e0b]">
                <AnimatedNumber value={0.88} decimals={2} />
              </div>
              <div className="mt-1 text-xs text-slate-300">CV = -Rp9,00 Jt · Over Budget</div>
            </div>

            <div className="keynote-card rounded-2xl p-5 border-t-2 border-t-[#a78bfa]">
              <div className="font-[family-name:var(--font-mono)] text-[10px] text-slate-400 uppercase">
                ESTIMATE AT COMPLETION (EAC)
              </div>
              <div className="mt-2 font-[family-name:var(--font-display)] text-5xl font-bold text-[#a78bfa]">
                <AnimatedNumber value={187.5} decimals={1} prefix="Rp" suffix=" Jt" />
              </div>
              <div className="mt-1 text-xs text-slate-300">BAC Rp165 Jt · Butuh recovery plan</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 min-h-0">
            {/* PV / EV / AC Bars */}
            <div className="lg:col-span-6 keynote-card rounded-2xl p-6 flex flex-col justify-between">
              <div className="font-[family-name:var(--font-mono)] text-[10.5px] text-[#38bdf8] uppercase flex items-center gap-2">
                <TrendingDown className="w-4 h-4" /> SNAPSHOT MINGGU 15 (BAC = Rp165 JT)
              </div>
              <div className="space-y-5 my-auto">
                {[
                  { label: "PV — Planned Value (48,8%)", val: "Rp80,50 Jt", w: 84, c: "#38bdf8" },
                  { label: "AC — Actual Cost (45,5%)", val: "Rp75,00 Jt", w: 78, c: "#f59e0b" },
                  { label: "EV — Earned Value (40,0%)", val: "Rp66,00 Jt", w: 68, c: "#10b981" },
                ].map((b) => (
                  <div key={b.label}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-slate-200">{b.label}</span>
                      <span className="font-[family-name:var(--font-mono)] font-bold text-white">{b.val}</span>
                    </div>
                    <div className="h-3.5 rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${b.w}%`, backgroundColor: b.c }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3 Concise Recovery Actions */}
            <div className="lg:col-span-6 keynote-card rounded-2xl p-6 flex flex-col justify-between">
              <div className="font-[family-name:var(--font-mono)] text-[10.5px] text-[#34d399] uppercase">
                3 LANGKAH KOREKTIF TERUKUR
              </div>
              <div className="space-y-3 my-auto">
                {[
                  { n: "01", t: "Fast-Tracking W16–W18", d: "Paralelkan Dashboard (4.3) & Energi (5.1) untuk pulihkan SPI >= 0,98." },
                  { n: "02", t: "Bekukan Fitur Kosmetik", d: "Jaga utilisasi tim <= 19,8 jam/mgg agar lembur nol & CPI stabil." },
                  { n: "03", t: "Kontrol Reserve via CCB", d: "Pelepasan terukur Reserve Rp15 Jt menahan EAC tetap <= Rp180 Jt." },
                ].map((a) => (
                  <div key={a.n} className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
                    <div className="font-bold text-sm text-white">
                      <span className="font-[family-name:var(--font-mono)] text-[#34d399] mr-2">#{a.n}</span>
                      {a.t}
                    </div>
                    <p className="mt-1 text-xs text-slate-300">{a.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 min-h-0 flex flex-col justify-between gap-5">
          <div className="keynote-card rounded-2xl p-5 border-l-2 border-l-[#f59e0b] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#fbbf24] uppercase flex items-center gap-1.5">
                <GitBranch className="w-3.5 h-3.5" /> CHANGE REQUEST CR-01 (MINGGU 13)
              </div>
              <div className="mt-1 text-base sm:text-lg font-bold text-white">
                Sponsor Meminta Prediksi Fouling Berbasis ML + Sensor Optik UV-Vis
              </div>
            </div>
            <span className="shrink-0 font-[family-name:var(--font-mono)] text-xs font-bold px-4 py-1.5 rounded-full bg-[#10b981]/20 border border-[#10b981]/50 text-[#34d399]">
              CCB: APPROVE PARSIAL
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 min-h-0">
            <div className="keynote-card rounded-2xl p-6 flex flex-col justify-between">
              <div className="font-[family-name:var(--font-mono)] text-[10.5px] text-slate-400 uppercase">
                SEBELUM CR-01 (BASELINE)
              </div>
              <div className="space-y-4 my-auto">
                <div className="flex justify-between items-baseline border-b border-white/10 pb-3">
                  <span className="text-slate-300">WBS / Reserve</span>
                  <span className="font-[family-name:var(--font-display)] text-3xl font-bold text-white">
                    Rp165 Jt / Rp15 Jt
                  </span>
                </div>
                <div className="flex justify-between items-baseline border-b border-white/10 pb-3">
                  <span className="text-slate-300">Total Pagu &amp; Durasi</span>
                  <span className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#38bdf8]">
                    Rp180 Jt · 24 Mgg
                  </span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-slate-300">NPV Model B</span>
                  <span className="font-[family-name:var(--font-display)] text-3xl font-bold text-slate-200">
                    +Rp130,37 Jt
                  </span>
                </div>
              </div>
            </div>

            <div className="keynote-card rounded-2xl p-6 border border-[#10b981]/55 bg-[#10b981]/[0.06] flex flex-col justify-between">
              <div className="font-[family-name:var(--font-mono)] text-[10.5px] text-[#34d399] font-bold uppercase">
                SESUDAH CCB: PARAMETRIC FOULING ALERT ✓
              </div>
              <div className="space-y-4 my-auto">
                <div className="flex justify-between items-baseline border-b border-white/10 pb-3">
                  <span className="text-slate-200">Biaya +Rp9 Jt (dari Reserve)</span>
                  <span className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#fbbf24]">
                    Rp174 Jt / Sisa Rp6 Jt
                  </span>
                </div>
                <div className="flex justify-between items-baseline border-b border-white/10 pb-3">
                  <span className="text-slate-200">Total Pagu &amp; Durasi</span>
                  <span className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#34d399]">
                    TETAP Rp180 Jt · 24 Mgg
                  </span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-slate-200">NPV Model B Baru</span>
                  <span className="font-[family-name:var(--font-display)] text-4xl font-bold text-[#34d399]">
                    <AnimatedNumber value={140.86} decimals={2} prefix="+Rp" suffix=" Jt ↑" />
                  </span>
                </div>
              </div>
              <div className="text-xs text-slate-300">
                Opsi Deep Learning + simulasi FTIR penuh ditolak (+2 mgg); tambah <strong>RSK-07 (Med 12)</strong> validitas data optik.
              </div>
            </div>
          </div>
        </div>
      )}
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 13 — CLOSING & Q&A (LIVE AMBIENT PARTICLES)
   ============================================================================ */
export function Slide13Closing({ meta, onJump }) {
  const chain = [
    { d: "D1", t: "Charter", v: "Rp180 Jt · 24 Mgg", slide: 3 },
    { d: "D2", t: "WBS & Gantt", v: "7 Fase · 21 WBS", slide: 4 },
    { d: "D3", t: "Cost & Cash Flow", v: "NPV +130,37 Jt", slide: 7 },
    { d: "D4", t: "Tim & Levelling", v: "5 Orang · <= 99%", slide: 9 },
    { d: "D5+6", t: "Risk, EVM, CR-01", v: "6 Risiko · CCB", slide: 11 },
  ];

  return (
    <SlideShell bg={meta.bg} bgOpacity={0.32} ambientParticles>
      <div className="flex-1 min-h-0 flex flex-col justify-between gap-6 py-2">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-white/12">
          <div>
            <div className="font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.22em] uppercase text-[#38bdf8]">
              SLIDE 13 · ONE PROJECT → FIVE CONNECTED DELIVERABLES
            </div>
            <h2 className="mt-1.5 font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-bold uppercase text-white leading-none">
              KESIAPSIAGAAN PROYEK &amp;{" "}
              <span className="font-[family-name:var(--font-serif)] italic font-normal normal-case text-[#38bdf8]">
                Sesi Tanya Jawab
              </span>
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#10b981]/20 border border-[#10b981]/50 text-[#34d399] font-[family-name:var(--font-mono)] text-xs font-bold">
            <Award className="w-4 h-4" /> 7 / 7 COMPLIANCE PASSED
          </div>
        </div>

        {/* Interactive 5-Step Connected Chain */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {chain.map((c) => (
            <button
              key={c.d}
              type="button"
              onClick={() => onJump(c.slide)}
              className="keynote-card-interactive rounded-2xl p-4 text-left cursor-pointer"
            >
              <div className="font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#38bdf8]">
                {c.d}
              </div>
              <div className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold uppercase text-white">
                {c.t}
              </div>
              <div className="mt-1 font-[family-name:var(--font-mono)] text-[11px] text-slate-400">
                {c.v}
              </div>
            </button>
          ))}
        </div>

        {/* 3 Punchy Closing Statements */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1 items-stretch">
          {[
            {
              n: "01",
              t: "Sinkronisasi Total",
              d: "Seluruh angka kunci (24 mgg, Rp180 Jt, 5 personel, TCO Rp805,56 Jt, NPV +Rp130,37 Jt) konsisten dari Charter hingga Risk Register.",
            },
            {
              n: "02",
              t: "Disiplin Batas Non-Fisik",
              d: "Zero scope creep — termasuk saat mengendalikan Change Request CR-01 tanpa membengkakkan anggaran maupun jadwal.",
            },
            {
              n: "03",
              t: "Siap Keputusan Sponsor",
              d: "Kelayakan tekno-ekonomi positif, beban tim rata <= 99%, dan seluruh instrumen kontrol (EVM & Risk) siap digunakan.",
            },
          ].map((item) => (
            <div key={item.n} className="keynote-card rounded-2xl p-5 flex flex-col justify-center">
              <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-bold text-[#34d399]">
                <CheckCircle2 className="w-4 h-4" /> POIN {item.n}
              </div>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold uppercase text-white">
                {item.t}
              </h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">{item.d}</p>
            </div>
          ))}
        </div>

        {/* Bottom Q&A Strip + Downloads */}
        <div className="keynote-card rounded-2xl px-6 py-4 border border-[#38bdf8]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="font-[family-name:var(--font-display)] text-3xl font-bold uppercase text-white leading-none">
              TERIMA KASIH — Q&amp;A SESSION
            </div>
            <div className="mt-1 text-xs text-slate-300">
              Kelompok 5 · Telkom University · Dr. I Ketut Agung Enriko, S.T., M.Sc.
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="/assets/MPH-2026-01_Gantt_Chart_24_Minggu.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#38bdf8]/20 hover:bg-[#38bdf8]/35 border border-[#38bdf8]/50 text-xs font-[family-name:var(--font-mono)] text-white transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[#38bdf8]" /> Gantt PDF
            </a>
            <a
              href="/assets/MPH-2026-01_Integrated_Project_Plan_v1.0.md"
              download
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.06] hover:bg-white/15 border border-white/15 text-xs font-[family-name:var(--font-mono)] text-slate-200 transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[#22d3ee]" /> Master Plan (.md)
            </a>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
