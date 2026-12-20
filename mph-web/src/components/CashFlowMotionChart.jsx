import React, { useEffect, useState } from "react";
import { Play, BarChart3, TrendingUp } from "lucide-react";
import { playTick } from "../utils/microSound";

export function TcoDonutCard() {
  const [tcoScope, setTcoScope] = useState("pilot"); // pilot (Model B 5-yr) | studi (Kontrak 5-yr)

  const configs = {
    pilot: {
      title: "5-YEAR TCO — IMPLEMENTASI PILOT IPAL (MODEL B WBS 5.2)",
      total: 805.56,
      formula: "TCO = (CAPEX Rp450 Jt + OPEX 5 Thn Rp275 Jt) ÷ (1 − 10%) = Rp805,56 Jt",
      note: "Total sebelum reserve = Rp725,00 Jt | Reserve 10% TCO = Rp80,56 Jt | Annual OPEX = Rp55 Jt/thn",
      segments: [
        { label: "CAPEX Fisik & IoT (I0)", value: 450.0, pct: 55.86, color: "#38bdf8" },
        { label: "OPEX Operasional (5 × Rp55 Jt)", value: 275.0, pct: 34.14, color: "#10b981" },
        { label: "Contingency Reserve (10% TCO)", value: 80.56, pct: 10.0, color: "#f59e0b" },
      ],
    },
    studi: {
      title: "5-YEAR TCO — PROYEK STUDI & CLOUD DIGITAL (MPH-2026-01)",
      total: 210.0,
      formula: "TCO = CAPEX Studi Rp26 Jt + OPEX Impl Rp139 Jt + OPEX Cloud 5 Thn Rp30 Jt + Reserve Rp15 Jt",
      note: "Anggaran Kontrak 24 Minggu terkunci Rp180 Jt (Rp165 Jt WBS + Rp15 Jt Reserve) + Pemeliharaan Cloud Rp6 Jt/thn",
      segments: [
        { label: "CAPEX Studi (Lisensi & Engine)", value: 26.0, pct: 12.38, color: "#38bdf8" },
        { label: "OPEX Implementasi (SDM + EXT-01)", value: 139.0, pct: 66.19, color: "#818cf8" },
        { label: "OPEX Cloud & Update (5 × Rp6 Jt)", value: 30.0, pct: 14.29, color: "#10b981" },
        { label: "Contingency Reserve Kontrak", value: 15.0, pct: 7.14, color: "#f59e0b" },
      ],
    },
  };

  const cfg = configs[tcoScope];
  const radius = 64;
  const circ = 2 * Math.PI * radius;

  let accPct = 0;
  const arcs = cfg.segments.map((seg) => {
    const dashLen = (seg.pct / 100) * circ;
    const dashOffset = -((accPct / 100) * circ);
    accPct += seg.pct;
    return { ...seg, dashLen, dashOffset };
  });

  return (
    <div className="p-5 lg:p-6 rounded-2xl bg-black/75 border border-[#fdfcfa]/14 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#fdfcfa]/12 pb-4">
        <div>
          <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.18em] text-[#38bdf8]">
            DELIVERABLE 3A (SLIDE 7) // TOTAL COST OF OWNERSHIP (5-YEAR TCO)
          </div>
          <h4 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold uppercase tracking-wide text-[#fdfcfa] mt-0.5">
            {cfg.title}
          </h4>
        </div>
        <div className="flex gap-2">
          {[
            { id: "pilot", label: "MODEL B PILOT (RP805,56 JT)" },
            { id: "studi", label: "STUDI DIGITAL (RP210 JT)" },
          ].map((b) => (
            <button
              key={b.id}
              type="button"
              onMouseEnter={() => playTick("hover")}
              onClick={() => {
                playTick("click");
                setTcoScope(b.id);
              }}
              className={`px-3.5 py-1.5 rounded-full font-[family-name:var(--font-mono)] text-[10px] border transition cursor-pointer ${
                tcoScope === b.id
                  ? "bg-[#fdfcfa] text-black border-[#fdfcfa] font-bold"
                  : "border-[#fdfcfa]/22 text-[#a3a3ad] hover:border-[#fdfcfa] hover:text-[#fdfcfa]"
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Animated SVG Donut */}
        <div className="lg:col-span-4 flex justify-center">
          <div className="relative w-[184px] h-[184px] flex items-center justify-center">
            <svg viewBox="0 0 180 180" className="w-full h-full -rotate-90">
              <circle
                cx="90"
                cy="90"
                r={radius}
                fill="none"
                stroke="rgba(253,252,250,0.08)"
                strokeWidth="22"
              />
              {arcs.map((a) => (
                <circle
                  key={a.label}
                  cx="90"
                  cy="90"
                  r={radius}
                  fill="none"
                  stroke={a.color}
                  strokeWidth="22"
                  strokeDasharray={`${a.dashLen} ${circ}`}
                  strokeDashoffset={a.dashOffset}
                  className="transition-all duration-700 ease-out"
                />
              ))}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
              <span className="font-[family-name:var(--font-mono)] text-[9px] tracking-[0.16em] text-[#a3a3ad]">
                5-YEAR TCO
              </span>
              <span className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#fdfcfa] leading-tight">
                Rp{cfg.total.toFixed(cfg.total % 1 === 0 ? 0 : 2)}
              </span>
              <span className="font-[family-name:var(--font-mono)] text-[10px] text-[#38bdf8]">JUTA</span>
            </div>
          </div>
        </div>

        {/* TCO Breakdown Table & Formula */}
        <div className="lg:col-span-8 space-y-4">
          <div className="space-y-2">
            {cfg.segments.map((seg) => (
              <div
                key={seg.label}
                className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-white/[0.025] border border-[#fdfcfa]/10 font-[family-name:var(--font-mono)] text-xs"
              >
                <span className="flex items-center gap-2.5 text-[#fdfcfa]/90">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: seg.color }} />
                  <span className="font-sans text-xs sm:text-sm">{seg.label}</span>
                </span>
                <span className="flex items-center gap-4">
                  <span className="text-[#fdfcfa] font-bold">Rp{seg.value.toFixed(seg.value % 1 === 0 ? 0 : 2)} Jt</span>
                  <span className="text-[#38bdf8] w-14 text-right">{seg.pct.toFixed(2)}%</span>
                </span>
              </div>
            ))}
          </div>

          <div className="p-3.5 rounded-xl bg-[#07090f] border border-[#38bdf8]/25 space-y-1">
            <div className="font-[family-name:var(--font-mono)] text-[11px] text-[#38bdf8] font-semibold">
              RUMUS TCO: {cfg.formula}
            </div>
            <div className="text-[11px] text-[#a3a3ad]">{cfg.note}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CashFlowMotionChart({ rows, payback, discountRate, maxBar }) {
  const [chartView, setChartView] = useState("cumulative"); // cumulative (Slide 7B) | annual
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [animProgress, setAnimProgress] = useState(1);
  const [playNonce, setPlayNonce] = useState(0);

  // Smooth kinetic path-draw reveal whenever rows change or user clicks Play Motion
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setAnimProgress(1);
      return;
    }

    let rafId;
    const duration = 950;
    const start = performance.now();
    setAnimProgress(0);

    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setAnimProgress(eased);
      if (t < 1) rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [rows, playNonce, chartView]);

  // SVG Coordinate geometry for Cumulative Cash Flow Curve (Slide 7B)
  const W = 720;
  const H = 290;
  const padL = 64;
  const padR = 36;
  const padT = 36;
  const padB = 46;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const cumVals = rows.map((r) => r.cum);
  const minVal = Math.min(...cumVals, -50);
  const maxVal = Math.max(...cumVals, 50);
  // Symmetric/padded clean range
  const rangePad = Math.max(40, (maxVal - minVal) * 0.14);
  const yMin = Math.floor((minVal - rangePad) / 50) * 50;
  const yMax = Math.ceil((maxVal + rangePad) / 50) * 50;
  const ySpan = Math.max(1, yMax - yMin);

  const xOf = (yearFloat) => padL + (yearFloat / 5) * plotW;
  const yOf = (val) => padT + ((yMax - val) / ySpan) * plotH;
  const zeroY = yOf(0);

  const pts = rows.map((r) => ({
    ...r,
    x: xOf(r.year),
    y: yOf(r.cum),
  }));

  // Interpolated path length for kinetic draw + moving orb
  const segLengths = [];
  let totalLen = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const len = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
    segLengths.push(len);
    totalLen += len;
  }

  // Compute current head point along curve for glowing motion orb
  const headDist = totalLen * animProgress;
  let rem = headDist;
  let orbPos = { x: pts[0].x, y: pts[0].y };
  for (let i = 0; i < segLengths.length; i++) {
    if (rem <= segLengths[i] || i === segLengths.length - 1) {
      const f = segLengths[i] > 0 ? Math.min(1, rem / segLengths[i]) : 1;
      orbPos = {
        x: pts[i].x + (pts[i + 1].x - pts[i].x) * f,
        y: pts[i].y + (pts[i + 1].y - pts[i].y) * f,
      };
      break;
    }
    rem -= segLengths[i];
  }

  const lineD = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");

  // Build exact deficit (below 0) and profit (above 0) closed polygons split at zero-crossing
  const belowPts = [];
  const abovePts = [];
  let crossX = null;
  if (payback !== null && payback >= 0 && payback <= 5) {
    crossX = xOf(payback);
  }

  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    if (p.cum <= 0) belowPts.push({ x: p.x, y: p.y });
    if (p.cum >= 0) abovePts.push({ x: p.x, y: p.y });
    if (i < pts.length - 1) {
      const nxt = pts[i + 1];
      if ((p.cum < 0 && nxt.cum > 0) || (p.cum > 0 && nxt.cum < 0)) {
        const frac = (0 - p.cum) / (nxt.cum - p.cum);
        const cx = p.x + (nxt.x - p.x) * frac;
        belowPts.push({ x: cx, y: zeroY });
        abovePts.push({ x: cx, y: zeroY });
      }
    }
  }

  const buildAreaPath = (arr) => {
    if (arr.length < 2) return "";
    const sorted = [...arr].sort((a, b) => a.x - b.x);
    const first = sorted[0];
    const last = sorted[sorted.length - 1];
    return (
      `M ${first.x.toFixed(1)} ${zeroY.toFixed(1)} ` +
      sorted.map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ") +
      ` L ${last.x.toFixed(1)} ${zeroY.toFixed(1)} Z`
    );
  };

  const deficitAreaD = buildAreaPath(belowPts);
  const profitAreaD = buildAreaPath(abovePts);

  // Horizontal Y-axis grid ticks (5 steps)
  const yTicks = [yMin, yMin + ySpan * 0.25, 0, yMax - ySpan * 0.25, yMax]
    .map((v) => Math.round(v / 10) * 10)
    .filter((v, idx, arr) => arr.indexOf(v) === idx)
    .sort((a, b) => a - b);

  const activeRow = hoveredIdx !== null ? rows[hoveredIdx] : null;

  return (
    <div className="p-5 rounded-2xl bg-black/75 border border-[#fdfcfa]/15 space-y-4">
      {/* Header + View Switcher + Replay Motion Button */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.16em] text-[#38bdf8]">
            DELIVERABLE 3B (SLIDE 7B) // INTERACTIVE MOTION GRAPHICS CASH FLOW
          </div>
          <div className="font-[family-name:var(--font-mono)] text-xs text-[#fdfcfa] font-semibold mt-0.5">
            {chartView === "cumulative"
              ? "CUMULATIVE CASH FLOW & BREAK-EVEN PAYBACK CURVE (RP JUTA)"
              : "ANNUAL NET CASH FLOW — DIVERGING ZERO-AXIS (RP JUTA)"}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onMouseEnter={() => playTick("hover")}
            onClick={() => {
              playTick("click");
              setChartView("cumulative");
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-[family-name:var(--font-mono)] text-[10px] border transition cursor-pointer ${
              chartView === "cumulative"
                ? "bg-[#38bdf8] text-black border-[#38bdf8] font-bold"
                : "border-[#fdfcfa]/22 text-[#a3a3ad] hover:border-[#fdfcfa]"
            }`}
          >
            <TrendingUp className="w-3 h-3" />
            <span>CUMULATIVE CURVE</span>
          </button>
          <button
            type="button"
            onMouseEnter={() => playTick("hover")}
            onClick={() => {
              playTick("click");
              setChartView("annual");
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-[family-name:var(--font-mono)] text-[10px] border transition cursor-pointer ${
              chartView === "annual"
                ? "bg-[#38bdf8] text-black border-[#38bdf8] font-bold"
                : "border-[#fdfcfa]/22 text-[#a3a3ad] hover:border-[#fdfcfa]"
            }`}
          >
            <BarChart3 className="w-3 h-3" />
            <span>ANNUAL BARS</span>
          </button>
          {chartView === "cumulative" && (
            <button
              type="button"
              onClick={() => {
                playTick("click");
                setPlayNonce((n) => n + 1);
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full font-[family-name:var(--font-mono)] text-[10px] border border-[#10b981]/50 text-[#10b981] hover:bg-[#10b981] hover:text-black transition cursor-pointer"
              title="Putar ulang animasi kurva cash flow"
            >
              <Play className="w-3 h-3" />
              <span>REPLAY</span>
            </button>
          )}
        </div>
      </div>

      {/* VIEW 1: MOTION GRAPHICS CUMULATIVE CASH FLOW CURVE (SLIDE 7B) */}
      {chartView === "cumulative" && (
        <div className="space-y-3">
          <div className="relative w-full overflow-x-auto rounded-xl bg-[#04060b] border border-[#fdfcfa]/12 p-2">
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="w-full min-w-[520px] h-auto select-none"
              role="img"
              aria-label="Interactive Cumulative Cash Flow & Payback Curve"
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <defs>
                <linearGradient id="cfDeficitGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(239,68,68,0.06)" />
                  <stop offset="100%" stopColor="rgba(239,68,68,0.34)" />
                </linearGradient>
                <linearGradient id="cfProfitGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(16,185,129,0.38)" />
                  <stop offset="100%" stopColor="rgba(16,185,129,0.05)" />
                </linearGradient>
                <filter id="cfGlow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="3.5" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <clipPath id="cfRevealClip">
                  <rect x={padL - 8} y={0} width={(plotW + 24) * animProgress} height={H} />
                </clipPath>
              </defs>

              {/* Horizontal Grid Lines + Y Labels */}
              {yTicks.map((val) => {
                const yy = yOf(val);
                const isZero = val === 0;
                return (
                  <g key={val}>
                    <line
                      x1={padL}
                      y1={yy}
                      x2={W - padR}
                      y2={yy}
                      stroke={isZero ? "rgba(253,252,250,0.55)" : "rgba(253,252,250,0.09)"}
                      strokeWidth={isZero ? 1.5 : 1}
                      strokeDasharray={isZero ? "none" : "4 4"}
                    />
                    <text
                      x={padL - 10}
                      y={yy + 3.5}
                      textAnchor="end"
                      fill={isZero ? "#fdfcfa" : "#9ca3af"}
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight={isZero ? "700" : "400"}
                    >
                      {val > 0 ? `+${val}` : val}
                    </text>
                  </g>
                );
              })}

              {/* Vertical Year Guide Lines + X Labels */}
              {pts.map((p) => (
                <g key={`x-${p.year}`}>
                  <line
                    x1={p.x}
                    y1={padT}
                    x2={p.x}
                    y2={H - padB}
                    stroke="rgba(253,252,250,0.06)"
                    strokeWidth="1"
                  />
                  <text
                    x={p.x}
                    y={H - padB + 22}
                    textAnchor="middle"
                    fill={hoveredIdx === p.year ? "#38bdf8" : "#a3a3ad"}
                    fontSize="10.5"
                    fontWeight={hoveredIdx === p.year ? "700" : "500"}
                    fontFamily="JetBrains Mono, monospace"
                  >
                    Y{p.year}
                  </text>
                </g>
              ))}

              {/* Split Red Deficit Fill & Green Profit Fill (Animated Reveal Clip) */}
              <g clipPath="url(#cfRevealClip)">
                {deficitAreaD && <path d={deficitAreaD} fill="url(#cfDeficitGrad)" />}
                {profitAreaD && <path d={profitAreaD} fill="url(#cfProfitGrad)" />}
              </g>

              {/* Main Cumulative Trajectory Curve (Kinetic Sweep) */}
              <path
                d={lineD}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#cfGlow)"
                strokeDasharray={totalLen}
                strokeDashoffset={totalLen * (1 - animProgress)}
              />

              {/* Animated Leading Motion Orb during Draw */}
              {animProgress < 0.99 && (
                <g>
                  <circle cx={orbPos.x} cy={orbPos.y} r="9" fill="rgba(56,189,248,0.28)" />
                  <circle cx={orbPos.x} cy={orbPos.y} r="4.5" fill="#fdfcfa" filter="url(#cfGlow)" />
                </g>
              )}

              {/* Pulsing Payback Crossing Marker on Zero Axis (Slide 7B Signature Callout!) */}
              {crossX !== null && animProgress > payback / 5 && (
                <g>
                  <line
                    x1={crossX}
                    y1={zeroY}
                    x2={crossX}
                    y2={H - padB}
                    stroke="#f59e0b"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                  />
                  {/* Radar pulse ring */}
                  <circle cx={crossX} cy={zeroY} r="10" fill="none" stroke="#f59e0b" strokeWidth="1.4">
                    <animate attributeName="r" values="6;16" dur="2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.85;0" dur="2s" repeatCount="indefinite" />
                  </circle>
                  <circle cx={crossX} cy={zeroY} r="5.5" fill="#000000" stroke="#f59e0b" strokeWidth="2.4" />

                  {/* Payback Callout Pill above crossing */}
                  <g transform={`translate(${Math.min(W - 148, Math.max(padL + 10, crossX - 78))}, ${Math.max(10, zeroY - 46)})`}>
                    <rect
                      x="0"
                      y="0"
                      width="148"
                      height="26"
                      rx="13"
                      fill="#14120a"
                      stroke="#f59e0b"
                      strokeWidth="1.2"
                    />
                    <text
                      x="74"
                      y="16.5"
                      textAnchor="middle"
                      fill="#fbbf24"
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      Payback ≈ {payback.toFixed(2)} thn
                    </text>
                  </g>
                </g>
              )}

              {/* Interactive Hover Crosshair */}
              {hoveredIdx !== null && pts[hoveredIdx] && (
                <line
                  x1={pts[hoveredIdx].x}
                  y1={padT}
                  x2={pts[hoveredIdx].x}
                  y2={H - padB}
                  stroke="rgba(56,189,248,0.5)"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
              )}

              {/* Data Nodes & Value Pills */}
              {pts.map((p, idx) => {
                const isPos = p.cum >= 0;
                const isHov = hoveredIdx === idx;
                const labelY = isPos ? p.y - 16 : p.y + 23;
                const pillBg = isPos ? "#064e3b" : "#7f1d1d";
                const pillStroke = isPos ? "#10b981" : "#ef4444";
                const pillText = isPos ? "#6ee7b7" : "#fca5a5";
                const visibleNode = animProgress >= idx / 5 - 0.05;

                return (
                  <g
                    key={`pt-${p.year}`}
                    className="cursor-pointer"
                    opacity={visibleNode ? 1 : 0}
                    style={{ transition: "opacity 0.25s ease" }}
                    onMouseEnter={() => {
                      setHoveredIdx(idx);
                      playTick("hover");
                    }}
                  >
                    {/* Invisible generous hover hit area */}
                    <circle cx={p.x} cy={p.y} r="20" fill="transparent" />
                    {/* Value Pill */}
                    <rect
                      x={p.x - 24}
                      y={labelY - 12}
                      width="48"
                      height="17"
                      rx="4"
                      fill={pillBg}
                      stroke={pillStroke}
                      strokeWidth={isHov ? "1.6" : "1"}
                    />
                    <text
                      x={p.x}
                      y={labelY - 0.5}
                      textAnchor="middle"
                      fill={pillText}
                      fontSize="9.5"
                      fontWeight="700"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {p.cum > 0 ? `+${p.cum.toFixed(0)}` : p.cum.toFixed(0)}
                    </text>
                    {/* Point Dot */}
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={isHov ? "6.5" : "5"}
                      fill="#000000"
                      stroke={isHov ? "#fdfcfa" : "#38bdf8"}
                      strokeWidth="2.4"
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Live Scrub Telemetry Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-[#fdfcfa]/10 font-[family-name:var(--font-mono)] text-[11px]">
            {activeRow ? (
              <>
                <span className="text-[#38bdf8] font-bold">INSPEKSI TAHUN {activeRow.year}</span>
                <span className="text-[#fdfcfa]">
                  Net CF: <strong className={activeRow.cf < 0 ? "text-[#ef4444]" : "text-[#38bdf8]"}>{activeRow.cf >= 0 ? "+" : ""}Rp{activeRow.cf.toFixed(1)} Jt</strong>
                </span>
                <span className="text-[#fdfcfa]">
                  Kumulatif: <strong className={activeRow.cum >= 0 ? "text-[#10b981]" : "text-[#ef4444]"}>{activeRow.cum >= 0 ? "+" : ""}Rp{activeRow.cum.toFixed(1)} Jt</strong>
                </span>
                <span className="text-[#a3a3ad]">
                  PV @{discountRate}%: <strong className="text-[#fdfcfa]">{activeRow.pv >= 0 ? "+" : ""}Rp{activeRow.pv.toFixed(2)} Jt</strong>
                </span>
              </>
            ) : (
              <>
                <span className="text-[#a3a3ad]">ARAHKAN KURSOR KE TITIK Y0–Y5 UNTUK INSPEKSI TELEMETRI ARUS KAS</span>
                <span className="flex items-center gap-3 text-[10px]">
                  <span className="text-[#ef4444]">● DEFISIT (&lt; 0)</span>
                  <span className="text-[#f59e0b]">◉ TITIK PAYBACK</span>
                  <span className="text-[#10b981]">● SURPLUS (&gt; 0)</span>
                </span>
              </>
            )}
          </div>
        </div>
      )}

      {/* VIEW 2: DIVERGING ZERO-AXIS ANNUAL BARS */}
      {chartView === "annual" && (
        <div className="grid grid-cols-6 gap-3 pt-2">
          {rows.map((r) => {
            const isNeg = r.cf < 0;
            const magPct = Math.max(10, Math.min(100, (Math.abs(r.cf) / maxBar) * 100));
            return (
              <div key={r.year} className="flex flex-col items-center">
                <div className="h-24 w-full flex flex-col justify-end items-center border-b border-[#fdfcfa]/30 pb-0.5">
                  {!isNeg && (
                    <>
                      <span className="font-[family-name:var(--font-mono)] text-[10px] mb-1 text-[#38bdf8] font-bold">
                        +{r.cf.toFixed(0)}
                      </span>
                      <div
                        className="w-full max-w-[42px] bg-[#38bdf8]/85 transition-all duration-300 rounded-t-[3px]"
                        style={{ height: `${magPct * 0.72}%` }}
                      />
                    </>
                  )}
                </div>
                <div className="h-24 w-full flex flex-col justify-start items-center pt-0.5">
                  {isNeg && (
                    <>
                      <div
                        className="w-full max-w-[42px] bg-[#ef4444]/85 transition-all duration-300 rounded-b-[3px]"
                        style={{ height: `${magPct * 0.72}%` }}
                      />
                      <span className="font-[family-name:var(--font-mono)] text-[10px] mt-1 text-[#ef4444] font-bold">
                        {r.cf.toFixed(0)}
                      </span>
                    </>
                  )}
                </div>
                <span className="font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad] mt-1.5">
                  THN {r.year}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
