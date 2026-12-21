import React, { useEffect, useMemo, useRef, useState } from "react";
import { Sliders, SlidersHorizontal } from "lucide-react";
import { EdgeBlendStrip, ScrollCountUp } from "../components/CinemaPrimitives";
import { ChartHeaderBar, ScrollReveal } from "../components/ContraChrome";
import {
  HydroVortexPortal,
  VolumetricCloudFlyPortal,
} from "../components/WorldPortals";
import { WORLD_COLORS } from "../engine/cinemaConfig";
import {
  exportLevellingChartToPng,
  exportSvgToPng,
} from "../engine/chartExport";
import {
  FINANCIAL_PRESETS,
  TEAM_MEMBERS,
  WBS_ACTIVITIES,
  WBS_PHASES,
} from "../data/projectData";

/* Exact Financial Engine (NPV @10%, IRR, ROI, Simple Payback + Year-by-Year PV Table) */
function computeFinancials(c0, cfs, r = 0.1) {
  const cum = [-c0];
  const pvs = [-c0];
  let sumPv = 0;
  cfs.forEach((cf, i) => {
    cum.push(cum[cum.length - 1] + cf);
    const pv = cf / Math.pow(1 + r, i + 1);
    pvs.push(pv);
    sumPv += pv;
  });
  const npv = sumPv - c0;
  const totalCf = cfs.reduce((a, b) => a + b, 0);
  const roi = ((totalCf - c0) / c0) * 100;

  let lo = -0.5;
  let hi = 2.0;
  for (let iter = 0; iter < 50; iter++) {
    const mid = (lo + hi) / 2;
    let npvMid = -c0;
    cfs.forEach((cf, i) => {
      npvMid += cf / Math.pow(1 + mid, i + 1);
    });
    if (npvMid > 0) lo = mid;
    else hi = mid;
  }
  const irr = ((lo + hi) / 2) * 100;

  let pbp = 5.0;
  let recovered = false;
  let pbpYearBefore = 4;
  let pbpCumBefore = Math.abs(cum[4]);
  let pbpCfYear = cfs[4];
  for (let yr = 1; yr <= 5; yr++) {
    if (cum[yr] >= 0) {
      pbpYearBefore = yr - 1;
      pbpCumBefore = Math.abs(cum[yr - 1]);
      pbpCfYear = cfs[yr - 1];
      pbp = yr - 1 + pbpCumBefore / pbpCfYear;
      recovered = true;
      break;
    }
  }
  return {
    cum,
    pvs,
    npv,
    irr,
    roi,
    pbp,
    recovered,
    pbpYearBefore,
    pbpCumBefore,
    pbpCfYear,
    totalCf,
    sumPv,
  };
}

const fmtId = (n, dec = 2) => n.toFixed(dec).replace(".", ",");

/* ============================================================================
   CHAPTER 04 — MINERAL INDIGO (#18222F): TCO + CASH FLOW & 7A FORMULAS/PV
   ============================================================================ */
export function Chapter04Finance({ onOpenQa }) {
  const [tcoView, setTcoView] = useState("study");
  const [cfView, setCfView] = useState("chart");
  const [modelKey, setModelKey] = useState("modelB");
  const [scenarioKey, setScenarioKey] = useState("moderat");
  const [hoverIdx, setHoverIdx] = useState(null);
  const [animKey, setAnimKey] = useState(0);
  const [cfEntered, setCfEntered] = useState(false);

  const tcoSvgRef = useRef(null);
  const cfSvgRef = useRef(null);
  const cashFlowStageRef = useRef(null);

  useEffect(() => {
    const el = cashFlowStageRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCfEntered(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const tco =
    tcoView === "pilot"
      ? {
          lensLabel: "Lensa 2 · Simulasi Pra-Investasi (WBS 5.2)",
          leftTitle: "Komponen Simulasi Pilot IPAL",
          leftTotal: 805.56,
          leftTotalDec: 2,
          leftSubNote:
            "Objek kajian pra-investasi 1 unit IPAL komunal (bukan belanja fisik saat ini). Rumus TCO: (450 + 275) ÷ 0,90.",
          rows: [
            {
              tag: "CAPEX Pilot · 55,9% dari TCO",
              val: 450,
              dec: 0,
              prefix: "Rp",
              t: "Unit Filtrasi UF + Gateway & Sensor IoT",
              d: "Investasi awal (I₀) simulasi implementasi 1 unit IPAL komunal pada WBS 5.2",
              c: "#F4F1EA",
            },
            {
              tag: "OPEX Operasional 5 Thn · 34,1% dari TCO",
              val: 275,
              dec: 0,
              prefix: "Rp",
              t: "Energi, Membran, IoT & Maintenance",
              d: "5 tahun × Rp55 Jt/thn (Energi Rp20 Jt · Membran Rp18 Jt · Cloud/IoT Rp10 Jt · Maint. Rp7 Jt)",
              c: "#C6F572",
            },
            {
              tag: "Contingency Reserve · 10,0% dari TCO",
              val: 80.56,
              dec: 2,
              prefix: "Rp",
              t: "Cadangan Risiko Implementasi (÷ 0,90)",
              d: "Cadangan 10% dari total TCO sesuai rumus Slide 7 untuk mengantisipasi deviasi biaya",
              c: "#E8C97E",
            },
          ],
          bridgeTitle: "Jembatan Parameter ke Analisis Finansial — Model B Baseline (Simulasi Pilot WBS 5.2)",
          bridgeItems: [
            { k: "Initial Investment (I₀)", v: "Rp450 Jt (Simulasi)" },
            { k: "Annual Gross Benefit", v: "~Rp210 Jt/thn" },
            { k: "Annual OPEX", v: "Rp55 Jt/thn" },
            { k: "Annual Net Cash Flow", v: "Rp135–175 Jt/thn" },
            { k: "Evaluation Period", v: "5 Tahun (r = 10%)" },
          ],
          title: "5-Year TCO Pilot IPAL (Model B)",
          num: 805.56,
          bubbles: [
            {
              id: "b1",
              label: "CAPEX Pilot",
              val: "Rp450 Jt",
              pct: "55,9%",
              r: 96,
              cx: 152,
              cy: 154,
              tex: "./images/v4/tex-bubble-crystal.webp",
              ink: "#F4F1EA",
            },
            {
              id: "b2",
              label: "OPEX 5 Thn",
              val: "Rp275 Jt",
              pct: "34,1%",
              r: 74,
              cx: 326,
              cy: 184,
              fill: "#8FA895",
              ink: "#132627",
            },
            {
              id: "b3",
              label: "Reserve 10%",
              val: "Rp80,6 Jt",
              pct: "10,0%",
              r: 49,
              cx: 292,
              cy: 66,
              fill: "#C6F572",
              ink: "#132627",
            },
          ],
        }
      : {
          lensLabel: "Lensa 1 · Anggaran Proyek Studi Nyata (24 Minggu)",
          leftTitle: "Pagu Proyek Studi (24 Mgg)",
          leftTotal: 180.0,
          leftTotalDec: 0,
          leftSubNote:
            "Rp139 Jt + Rp26 Jt + Rp15 Jt = Rp180 Jt terkunci (WBS Rp165 Jt + Reserve Rp15 Jt). Ditambah Cloud 5 thn Rp30 Jt → TCO Rp210 Jt.",
          rows: [
            {
              tag: "OPEX Studi · 77,2% dari Rp180 Jt",
              val: 139,
              dec: 0,
              prefix: "Rp",
              t: "Tim 4 Internal, Riset & EXT-01",
              d: "P-01 Rp34 Jt · 3 Specialist Rp90 Jt · Komputasi Rp9 Jt · EXT-01 Rp6 Jt",
              c: "#F4F1EA",
            },
            {
              tag: "CAPEX Digital · 14,4% dari Rp180 Jt",
              val: 26,
              dec: 0,
              prefix: "Rp",
              t: "Software CAD, Engine & Dashboard",
              d: "100% aset digital (Software CAD Rp6 Jt · Engine Rp14 Jt · Dashboard Rp6 Jt)",
              c: "#C6F572",
            },
            {
              tag: "Contingency Reserve · 8,3% dari Rp180 Jt",
              val: 15,
              dec: 0,
              prefix: "Rp",
              t: "Cadangan Risiko Terkendali",
              d: "9,09% dari subtotal 21 WBS Rp165 Jt untuk kendali risiko & CCB",
              c: "#E8C97E",
            },
            {
              tag: "OPEX Pasca-Studi (5 Thn) · +14,3% TCO",
              val: 30,
              dec: 0,
              prefix: "+Rp",
              t: "Cloud Hosting & Server Simulasi",
              d: "5 tahun × Rp6 Jt/thn di luar pagu 24 minggu → Total 5-Year TCO Studi Rp210 Jt",
              c: "#8FA895",
            },
          ],
          bridgeTitle: "Jembatan Parameter ke Analisis Finansial — Model A Baseline (Cost-Avoidance Studi Rp180 Jt)",
          bridgeItems: [
            { k: "Initial Investment (I₀)", v: "Rp180 Jt (Pagu Nyata)" },
            { k: "Basis Manfaat", v: "Rework Avoidance (2 IPAL)" },
            { k: "Annual Net Cash Flow", v: "Rp55–75 Jt/thn" },
            { k: "NPV & IRR (Moderat)", v: "+Rp62,80 Jt · 22,13%" },
            { k: "Evaluation Period", v: "5 Tahun (r = 10%)" },
          ],
          title: "5-Year TCO Proyek Studi Digital",
          num: 210.0,
          bubbles: [
            {
              id: "s1",
              label: "OPEX Tim & EXT",
              val: "Rp139 Jt",
              pct: "66,2%",
              r: 96,
              cx: 152,
              cy: 154,
              tex: "./images/v4/tex-bar-botanical-hydro.webp",
              ink: "#F4F1EA",
            },
            {
              id: "s2",
              label: "Cloud 5 Thn",
              val: "Rp30 Jt",
              pct: "14,3%",
              r: 56,
              cx: 322,
              cy: 184,
              fill: "#C6F572",
              ink: "#132627",
            },
            {
              id: "s3",
              label: "CAPEX Digital",
              val: "Rp26 Jt",
              pct: "12,4%",
              r: 52,
              cx: 300,
              cy: 72,
              fill: "#8FA895",
              ink: "#132627",
            },
            {
              id: "s4",
              label: "Reserve",
              val: "Rp15 Jt",
              pct: "7,1%",
              r: 39,
              cx: 232,
              cy: 256,
              fill: "#E8C97E",
              ink: "#132627",
            },
          ],
        };

  const preset = FINANCIAL_PRESETS[modelKey].scenarios[scenarioKey];
  const calc = useMemo(
    () => computeFinancials(preset.c0, preset.cfs, 0.1),
    [preset.c0, preset.cfs]
  );

  const minVal = Math.min(...calc.cum);
  const maxVal = Math.max(...calc.cum);
  const yMin = Math.floor((minVal - 45) / 50) * 50;
  const yMax = Math.ceil((maxVal + 55) / 50) * 50;

  const W = 1120;
  const H = 410;
  const padL = 64;
  const padR = 52;
  const padT = 38;
  const padB = 64;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const xOf = (idx) => padL + (idx / 5) * plotW;
  const yOf = (val) => padT + ((yMax - val) / (yMax - yMin)) * plotH;
  const zeroY = yOf(0);
  const pbpX = padL + (Math.min(5, calc.pbp) / 5) * plotW;

  const points = calc.cum.map((v, i) => ({ x: xOf(i), y: yOf(v), val: v, label: `Y${i}` }));
  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");

  const negPts = points.filter((p) => p.val <= 0);
  const deficitPath = [
    `M ${points[0].x} ${zeroY}`,
    ...negPts.map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`),
    `L ${pbpX.toFixed(1)} ${zeroY}`,
    "Z",
  ].join(" ");

  const posPts = points.filter((p) => p.val >= 0);
  const profitPath = calc.recovered
    ? [
        `M ${pbpX.toFixed(1)} ${zeroY}`,
        ...posPts.map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`),
        `L ${points[5].x} ${zeroY}`,
        "Z",
      ].join(" ")
    : "";

  const feasible = calc.npv > 0 && calc.irr > 10;

  return (
    <section id="ch-finance" className="relative w-full bg-[#18222F]">
      <VolumetricCloudFlyPortal />

      {/* 4A: BORDERLESS MATTE PACKED BUBBLE 5-YEAR TCO */}
      <div className="relative py-28 sm:py-36 bg-[#18222F]">
        <div className="max-w-[1160px] mx-auto px-6 sm:px-10 md:pl-20 lg:pl-24">
          <ScrollReveal>
            <ChartHeaderBar
              indexLabel="04A — Deliverable 3A · Cost & 5-Year TCO"
              title="Anggaran Studi & 5-Year TCO"
              subtitle="Pagu proyek studi terkunci Rp180 juta (TCO digital Rp210 juta); proyeksi 5-Year TCO Pilot IPAL Model B Rp805,56 juta termasuk reserve 10%."
              qaKey="tco"
              onOpenQa={onOpenQa}
              onExportPng={() =>
                exportSvgToPng({
                  svgElement: tcoSvgRef.current,
                  filename: `MPH-2026-01_TCO_${tcoView}.png`,
                  title: tco.title,
                  subtitle: `Total 5-Year TCO: Rp${tco.num.toFixed(2).replace(".", ",")} Juta | Anggaran Studi: Rp180 Juta`,
                  bgColor: "#18222f",
                })
              }
              actionSlot={
                <div className="inline-flex rounded-full p-0.5 bg-[#121B26] border border-[#F4F1EA]/15 text-xs">
                  <button
                    type="button"
                    onClick={() => setTcoView("study")}
                    className={`px-3.5 py-1.5 rounded-full cursor-pointer transition-colors ${
                      tcoView === "study"
                        ? "bg-[#C6F572] text-[#132627] font-semibold"
                        : "text-[#C5CDC7] hover:text-[#F4F1EA]"
                    }`}
                  >
                    Studi Digital (Rp180 Jt · TCO Rp210 Jt)
                  </button>
                  <button
                    type="button"
                    onClick={() => setTcoView("pilot")}
                    className={`px-3.5 py-1.5 rounded-full cursor-pointer transition-colors ${
                      tcoView === "pilot"
                        ? "bg-[#C6F572] text-[#132627] font-semibold"
                        : "text-[#C5CDC7] hover:text-[#F4F1EA]"
                    }`}
                  >
                    Pilot Model B (TCO Rp805,56 Jt)
                  </button>
                </div>
              }
            />

            <p className="mb-10 pb-6 border-b border-[#F4F1EA]/12 text-xs sm:text-[13px] text-[#C5CDC7] leading-relaxed">
              <strong className="text-[#F4F1EA] font-medium">Dua lensa evaluasi:</strong> Anggaran proyek studi nyata terkunci pada{" "}
              <strong className="text-[#F4F1EA] font-medium">Rp180 Jt</strong> (Model A), sedangkan CAPEX Pilot{" "}
              <strong className="text-[#C6F572] font-medium">Rp450 Jt</strong> dan TCO{" "}
              <strong className="text-[#C6F572] font-medium">Rp805,56 Jt</strong> merupakan objek simulasi pra-investasi WBS 5.2 (bukan belanja fisik saat ini).
            </p>
          </ScrollReveal>

          <ScrollReveal delay={70} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6">
              <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-[#F4F1EA]/16">
                <div>
                  <div className="font-[family-name:var(--font-mono)] text-[10.5px] text-[#C6F572]">
                    {tco.lensLabel}
                  </div>
                  <div className="mt-0.5 font-[family-name:var(--font-serif)] text-2xl sm:text-3xl text-[#F4F1EA]">
                    {tco.leftTitle}
                  </div>
                </div>
                <div className="font-[family-name:var(--font-serif)] text-4xl text-[#C6F572] whitespace-nowrap">
                  <ScrollCountUp
                    value={tco.leftTotal}
                    decimals={tco.leftTotalDec}
                    prefix="Rp"
                    suffix=" Jt"
                    duration={520}
                  />
                </div>
              </div>

              <div className="divide-y divide-[#F4F1EA]/12">
                {tco.rows.map((b) => (
                  <div key={b.tag} className="py-5 flex items-center justify-between gap-4">
                    <div>
                      <div className="text-xs font-medium" style={{ color: b.c }}>
                        {b.tag}
                      </div>
                      <div className="mt-1 font-[family-name:var(--font-serif)] text-2xl sm:text-[28px] text-[#F4F1EA] leading-tight font-normal">
                        {b.t}
                      </div>
                      <div className="mt-1 text-xs sm:text-[13px] text-[#C5CDC7] leading-relaxed">
                        {b.d}
                      </div>
                    </div>
                    <div
                      className="shrink-0 font-[family-name:var(--font-serif)] text-3xl sm:text-[42px] font-normal whitespace-nowrap"
                      style={{ color: b.c }}
                    >
                      <ScrollCountUp
                        value={b.val}
                        decimals={b.dec}
                        prefix={b.prefix}
                        suffix=" Jt"
                        duration={520}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <p className="pt-4 border-t border-[#F4F1EA]/12 text-[11.5px] text-[#92A096] leading-relaxed">
                {tco.leftSubNote}
              </p>
            </div>

            <div className="lg:col-span-6 flex flex-col items-center">
              <div className="w-full flex items-baseline justify-between mb-3 pb-3 border-b border-[#F4F1EA]/12">
                <div className="font-[family-name:var(--font-serif)] text-2xl text-[#F4F1EA]">
                  {tco.title}
                </div>
                <div className="font-[family-name:var(--font-serif)] text-4xl text-[#C6F572] whitespace-nowrap">
                  <ScrollCountUp value={tco.num} decimals={2} prefix="Rp" suffix=" Jt" duration={600} />
                </div>
              </div>

              <svg ref={tcoSvgRef} viewBox="0 0 430 310" className="w-full max-w-[460px] h-[310px]">
                <defs>
                  {tco.bubbles
                    .filter((b) => b.tex)
                    .map((b) => (
                      <clipPath key={`clip-${b.id}`} id={`clip-${b.id}`}>
                        <circle cx={b.cx} cy={b.cy} r={b.r} />
                      </clipPath>
                    ))}
                </defs>

                {tco.bubbles.map((b) => (
                  <g key={b.id} className="transition-all duration-500">
                    {b.tex ? (
                      <>
                        <image
                          href={b.tex}
                          x={b.cx - b.r}
                          y={b.cy - b.r}
                          width={b.r * 2}
                          height={b.r * 2}
                          preserveAspectRatio="xMidYMid slice"
                          clipPath={`url(#clip-${b.id})`}
                        />
                        <circle cx={b.cx} cy={b.cy} r={b.r} fill="#18222F" opacity="0.42" />
                      </>
                    ) : (
                      <circle cx={b.cx} cy={b.cy} r={b.r} fill={b.fill} />
                    )}
                    <text
                      x={b.cx}
                      y={b.cy - 11}
                      textAnchor="middle"
                      fill={b.ink}
                      fontSize={b.r > 65 ? "13" : "10.5"}
                      fontWeight="500"
                      fontFamily="Barlow, sans-serif"
                    >
                      {b.label}
                    </text>
                    <text
                      x={b.cx}
                      y={b.cy + 12}
                      textAnchor="middle"
                      fill={b.ink}
                      fontSize={b.r > 65 ? "22" : "15"}
                      fontWeight="400"
                      fontFamily="'Instrument Serif', Georgia, serif"
                    >
                      {b.val}
                    </text>
                    <text
                      x={b.cx}
                      y={b.cy + 29}
                      textAnchor="middle"
                      fill={b.ink}
                      fontSize="10.5"
                      opacity="0.82"
                      fontFamily="'JetBrains Mono', monospace"
                    >
                      {b.pct}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </ScrollReveal>

          {/* Dynamic Bridge Strip to Financial Analysis (Synced with Active TCO Lens) */}
          <ScrollReveal delay={110} className="mt-12 pt-6 ed-rule-t">
            <div className="text-[11px] text-[#92A096] mb-3">{tco.bridgeTitle}</div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
              {tco.bridgeItems.map((item) => (
                <div key={item.k}>
                  <div className="text-[11px] text-[#92A096]">{item.k}</div>
                  <div className="mt-1 font-[family-name:var(--font-mono)] text-xs sm:text-[13px] text-[#F4F1EA]">
                    {item.v}
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* 4B: CUMULATIVE CASH FLOW & DYNAMIC 7A FORMULAS / PV TABLE */}
      <div
        ref={cashFlowStageRef}
        className="relative py-24 sm:py-32 px-6 sm:px-10 md:pl-20 lg:pl-24 bg-[#18222F] border-t border-[#F4F1EA]/12"
      >
        <div className="max-w-[1160px] mx-auto">
          <ScrollReveal>
            <ChartHeaderBar
              indexLabel="04B — Deliverable 3B · Financial Analysis (7A & 7B)"
              title={
                cfView === "chart"
                  ? "Cumulative Cash Flow & Kelayakan"
                  : "Rumus & Tabel Perhitungan PV (7A)"
              }
              subtitle="Skenario moderat 85% menghasilkan NPV +Rp130,37 juta (IRR 20,27%, balik modal 3,09 tahun); break-even efisiensi berada di ~78–80%."
              qaKey="cashflow"
              onOpenQa={onOpenQa}
              onExportPng={
                cfView === "chart"
                  ? () =>
                      exportSvgToPng({
                        svgElement: cfSvgRef.current,
                        filename: `MPH-2026-01_CashFlow_${modelKey}_${scenarioKey}.png`,
                        title: `Cumulative Cash Flow — ${modelKey === "modelB" ? "Model B (Pilot Rp450 Jt)" : "Model A (Studi Rp180 Jt)"}`,
                        subtitle: `Skenario ${scenarioKey.toUpperCase()} (${preset.efficiency}) | NPV ${calc.npv >= 0 ? "+" : "-"}Rp${fmtId(Math.abs(calc.npv))} Jt · IRR ${fmtId(calc.irr)}% · PBP ${fmtId(calc.pbp)} thn`,
                        bgColor: "#18222f",
                      })
                  : undefined
              }
              actionLabel={cfView === "chart" ? "Replay Animasi" : undefined}
              onAction={cfView === "chart" ? () => setAnimKey((k) => k + 1) : undefined}
              actionSlot={
                <div className="inline-flex rounded-full p-0.5 bg-[#121B26] border border-[#F4F1EA]/15 text-xs">
                  <button
                    type="button"
                    onClick={() => setCfView("chart")}
                    className={`px-3.5 py-1.5 rounded-full cursor-pointer transition-colors ${
                      cfView === "chart"
                        ? "bg-[#C6F572] text-[#132627] font-semibold"
                        : "text-[#C5CDC7] hover:text-[#F4F1EA]"
                    }`}
                  >
                    Grafik Arus Kas
                  </button>
                  <button
                    type="button"
                    onClick={() => setCfView("formula")}
                    className={`px-3.5 py-1.5 rounded-full cursor-pointer transition-colors ${
                      cfView === "formula"
                        ? "bg-[#C6F572] text-[#132627] font-semibold"
                        : "text-[#C5CDC7] hover:text-[#F4F1EA]"
                    }`}
                  >
                    Rumus &amp; Tabel PV (7A)
                  </button>
                </div>
              }
            />
          </ScrollReveal>

          {/* Model + Scenario Controls (Synchronized for Both Chart & Formula Views) */}
          <ScrollReveal delay={50} className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-full p-0.5 bg-[#121B26] border border-[#F4F1EA]/15 text-xs mr-1">
                <button
                  type="button"
                  onClick={() => {
                    setModelKey("modelB");
                    setAnimKey((k) => k + 1);
                  }}
                  className={`px-3 py-1 rounded-full cursor-pointer transition-colors ${
                    modelKey === "modelB"
                      ? "bg-[#F4F1EA] text-[#132627] font-semibold"
                      : "text-[#C5CDC7] hover:text-[#F4F1EA]"
                  }`}
                >
                  Model B (Pilot 450Jt)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setModelKey("modelA");
                    setAnimKey((k) => k + 1);
                  }}
                  className={`px-3 py-1 rounded-full cursor-pointer transition-colors ${
                    modelKey === "modelA"
                      ? "bg-[#F4F1EA] text-[#132627] font-semibold"
                      : "text-[#C5CDC7] hover:text-[#F4F1EA]"
                  }`}
                >
                  Model A (Studi 180Jt)
                </button>
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs text-[#92A096]">
                <Sliders className="w-3.5 h-3.5" />
              </span>
              {(modelKey === "modelB"
                ? [
                    { key: "pesimis", label: "Pesimis (72%)" },
                    { key: "moderat", label: "Moderat · Baseline (85%)" },
                    { key: "optimis", label: "Optimis (92%)" },
                  ]
                : [
                    { key: "pesimis", label: "Pesimis (1 IPAL)" },
                    { key: "moderat", label: "Moderat · Baseline (2 IPAL)" },
                    { key: "optimis", label: "Optimis (3 IPAL)" },
                  ]
              ).map((sc) => {
                const active = scenarioKey === sc.key;
                return (
                  <button
                    key={sc.key}
                    type="button"
                    onClick={() => {
                      setScenarioKey(sc.key);
                      setAnimKey((k) => k + 1);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
                      active
                        ? "bg-[#C6F572] text-[#132627] border-[#C6F572] font-semibold"
                        : "border-[#F4F1EA]/18 text-[#C5CDC7] hover:text-[#F4F1EA] hover:border-[#F4F1EA]/40"
                    }`}
                  >
                    {sc.label}
                  </button>
                );
              })}
            </div>
            <div className="font-[family-name:var(--font-mono)] text-xs text-[#C5CDC7]">
              I₀ = Rp{preset.c0} Jt · {preset.efficiency}
            </div>
          </ScrollReveal>

          {cfView === "chart" ? (
            <div className="py-2">
              <svg
                ref={cfSvgRef}
                key={`${modelKey}-${scenarioKey}-${animKey}-${cfEntered}`}
                viewBox={`0 0 ${W} ${H}`}
                className="w-full h-[300px] sm:h-[380px] block"
              >
                <defs>
                  <linearGradient id="v6Deficit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#D96B6B" stopOpacity="0.06" />
                    <stop offset="100%" stopColor="#D96B6B" stopOpacity="0.26" />
                  </linearGradient>
                  <linearGradient id="v6Profit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#C6F572" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#8FA895" stopOpacity="0.04" />
                  </linearGradient>
                </defs>

                {[yMin, Math.round(yMin / 2), 0, Math.round(yMax / 2), yMax].map((v) => {
                  const y = yOf(v);
                  return (
                    <g key={v}>
                      <line
                        x1={padL}
                        y1={y}
                        x2={W - padR}
                        y2={y}
                        stroke={v === 0 ? "rgba(232,201,126,0.55)" : "rgba(244,241,234,0.09)"}
                        strokeWidth={v === 0 ? 1.4 : 1}
                        strokeDasharray={v === 0 ? "5 5" : "none"}
                      />
                      <text
                        x={padL - 14}
                        y={y + 4}
                        textAnchor="end"
                        fill="rgba(244,241,234,0.58)"
                        fontSize="11.5"
                        fontFamily="'JetBrains Mono', monospace"
                      >
                        {v}
                      </text>
                    </g>
                  );
                })}

                <path d={deficitPath} fill="url(#v6Deficit)" />
                {profitPath && <path d={profitPath} fill="url(#v6Profit)" />}

                <path
                  d={linePath}
                  fill="none"
                  stroke="#C6F572"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={cfEntered ? "animate-draw-curve" : ""}
                />

                {calc.recovered && (
                  <g>
                    <line
                      x1={pbpX}
                      y1={zeroY - 26}
                      x2={pbpX}
                      y2={zeroY}
                      stroke="#E8C97E"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />
                    <circle cx={pbpX} cy={zeroY} r="5.5" fill="#18222F" stroke="#E8C97E" strokeWidth="2.2" />
                    <text
                      x={Math.min(W - 90, Math.max(padL + 90, pbpX))}
                      y={zeroY - 34}
                      textAnchor="middle"
                      fill="#E8C97E"
                      fontSize="12"
                      fontWeight="600"
                      fontFamily="'JetBrains Mono', monospace"
                    >
                      Payback ≈ {fmtId(calc.pbp)} thn
                    </text>
                  </g>
                )}

                {points.map((pt, i) => {
                  const isPos = pt.val >= 0;
                  const active = hoverIdx === i;
                  return (
                    <g
                      key={pt.label}
                      onMouseEnter={() => setHoverIdx(i)}
                      onMouseLeave={() => setHoverIdx(null)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={active ? 7.5 : 5}
                        fill="#18222F"
                        stroke={isPos ? "#C6F572" : "#D96B6B"}
                        strokeWidth="2.4"
                      />
                      <text
                        x={pt.x}
                        y={H - 14}
                        textAnchor="middle"
                        fill={active ? "#C6F572" : "rgba(244,241,234,0.75)"}
                        fontSize="12"
                        fontWeight="500"
                        fontFamily="'JetBrains Mono', monospace"
                      >
                        {pt.label}
                      </text>
                      <text
                        x={pt.x}
                        y={isPos ? pt.y - 16 : pt.y + 22}
                        textAnchor="middle"
                        fill={isPos ? "#C6F572" : "#E59898"}
                        fontSize="12"
                        fontWeight="600"
                        fontFamily="'JetBrains Mono', monospace"
                      >
                        {pt.val > 0 ? `+${pt.val}` : pt.val}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          ) : (
            /* DR. ENRIKO SLIDE 8 (7A): LIVE YEAR-BY-YEAR PV TABLE + STEP-BY-STEP FORMULAS */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-6 ed-rule-t items-start">
              <div className="lg:col-span-5 overflow-x-auto">
                <div className="text-xs text-[#C6F572] mb-3">
                  Proyeksi Cash Flow &amp; Present Value (r = 10% · Rp Juta)
                </div>
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="border-y border-[#F4F1EA]/16 text-[#92A096] font-[family-name:var(--font-mono)] text-[10.5px]">
                      <th className="py-2.5 text-left font-medium">Tahun</th>
                      <th className="py-2.5 text-right font-medium">Net CF</th>
                      <th className="py-2.5 text-right font-medium">Kumulatif</th>
                      <th className="py-2.5 text-right font-medium">PV @10%</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F4F1EA]/10 font-[family-name:var(--font-mono)]">
                    {[0, 1, 2, 3, 4, 5].map((yr) => {
                      const cf = yr === 0 ? -preset.c0 : preset.cfs[yr - 1];
                      const cumVal = calc.cum[yr];
                      const pvVal = calc.pvs[yr];
                      return (
                        <tr key={yr}>
                          <td className="py-2.5 text-[#C5CDC7]">Y{yr}</td>
                          <td
                            className={`py-2.5 text-right ${
                              cf < 0 ? "text-[#D96B6B]" : "text-[#F4F1EA]"
                            }`}
                          >
                            {cf > 0 ? `+${cf}` : cf}
                          </td>
                          <td
                            className={`py-2.5 text-right ${
                              cumVal < 0 ? "text-[#D96B6B]" : "text-[#C6F572]"
                            }`}
                          >
                            {cumVal > 0 ? `+${cumVal}` : cumVal}
                          </td>
                          <td className="py-2.5 text-right text-[#E5E8E3]">
                            {pvVal >= 0 ? `+${fmtId(pvVal)}` : fmtId(pvVal)}
                          </td>
                        </tr>
                      );
                    })}
                    <tr className="border-t border-[#F4F1EA]/24 font-semibold">
                      <td className="py-3 text-[#F4F1EA]">Total (1–5)</td>
                      <td className="py-3 text-right text-[#F4F1EA]">+{calc.totalCf}</td>
                      <td className="py-3 text-right text-[#C6F572]">
                        {calc.cum[5] >= 0 ? `+${calc.cum[5]}` : calc.cum[5]}
                      </td>
                      <td className="py-3 text-right text-[#C6F572]">
                        ΣPV = {fmtId(calc.sumPv)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="lg:col-span-7 lg:pl-8 lg:border-l lg:border-[#F4F1EA]/14 divide-y divide-[#F4F1EA]/12">
                <div className="py-4 first:pt-0">
                  <div className="text-xs text-[#C6F572]">A. Net Present Value (NPV)</div>
                  <div className="mt-1.5 font-[family-name:var(--font-mono)] text-[11.5px] text-[#E5E8E3] leading-relaxed">
                    NPV = -I₀ + Σ CFₜ / (1 + 0,10)ᵗ = -{preset.c0} + (
                    {calc.pvs
                      .slice(1)
                      .map((v) => fmtId(v))
                      .join(" + ")}
                    ) = -{preset.c0} + {fmtId(calc.sumPv)} ={" "}
                    <strong className={calc.npv >= 0 ? "text-[#C6F572]" : "text-[#D96B6B]"}>
                      {calc.npv >= 0 ? `+Rp${fmtId(calc.npv)} Jt` : `-Rp${fmtId(Math.abs(calc.npv))} Jt`}
                    </strong>
                  </div>
                </div>

                <div className="py-4">
                  <div className="text-xs text-[#C6F572]">B. Internal Rate of Return (IRR)</div>
                  <div className="mt-1.5 font-[family-name:var(--font-mono)] text-[11.5px] text-[#E5E8E3] leading-relaxed">
                    0 = -{preset.c0} + Σ CFₜ / (1 + IRR)ᵗ ⇒{" "}
                    <strong className="text-[#F4F1EA]">IRR = {fmtId(calc.irr)}%</strong>{" "}
                    ({calc.irr > 10 ? "> 10% hurdle rate → layak" : "< 10% hurdle rate → perlu mitigasi"})
                  </div>
                </div>

                <div className="py-4">
                  <div className="text-xs text-[#C6F572]">C. Return on Investment (ROI 5 Tahun)</div>
                  <div className="mt-1.5 font-[family-name:var(--font-mono)] text-[11.5px] text-[#E5E8E3] leading-relaxed">
                    ROI = ((ΣCFₜ − I₀) ÷ I₀) × 100% = (({calc.totalCf} − {preset.c0}) ÷ {preset.c0}) × 100% ={" "}
                    <strong className="text-[#F4F1EA]">{fmtId(calc.roi)}%</strong>
                  </div>
                </div>

                <div className="py-4 last:pb-0">
                  <div className="text-xs text-[#C6F572]">D. Simple Payback Period (PBP)</div>
                  <div className="mt-1.5 font-[family-name:var(--font-mono)] text-[11.5px] text-[#E5E8E3] leading-relaxed">
                    PBP = t_sebelum + (|Cum_sebelum| ÷ CF_impas) = {calc.pbpYearBefore} + ({calc.pbpCumBefore} ÷{" "}
                    {calc.pbpCfYear}) = <strong className="text-[#F4F1EA]">{fmtId(calc.pbp)} tahun</strong>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Flat Hairline KPI Strip */}
          <div className="mt-4 py-7 ed-rule-y grid grid-cols-2 lg:grid-cols-5 gap-6 items-center">
            <div>
              <div className="text-xs text-[#92A096]">NPV (r = 10%)</div>
              <div
                className={`mt-1 font-[family-name:var(--font-serif)] text-4xl sm:text-[44px] leading-none whitespace-nowrap font-normal ${
                  calc.npv >= 0 ? "text-[#C6F572]" : "text-[#D96B6B]"
                }`}
              >
                <ScrollCountUp
                  value={Math.abs(calc.npv)}
                  decimals={2}
                  prefix={calc.npv >= 0 ? "+Rp" : "-Rp"}
                  suffix=" Jt"
                  duration={480}
                />
              </div>
            </div>

            <div>
              <div className="text-xs text-[#92A096]">IRR</div>
              <div className="mt-1 font-[family-name:var(--font-serif)] text-4xl sm:text-[44px] leading-none whitespace-nowrap font-normal text-[#F4F1EA]">
                <ScrollCountUp value={calc.irr} decimals={2} suffix="%" duration={480} />
              </div>
            </div>

            <div>
              <div className="text-xs text-[#92A096]">ROI (5 Thn)</div>
              <div className="mt-1 font-[family-name:var(--font-serif)] text-4xl sm:text-[44px] leading-none whitespace-nowrap font-normal text-[#F4F1EA]">
                <ScrollCountUp value={calc.roi} decimals={2} suffix="%" duration={480} />
              </div>
            </div>

            <div>
              <div className="text-xs text-[#92A096]">Payback</div>
              <div className="mt-1 font-[family-name:var(--font-serif)] text-4xl sm:text-[44px] leading-none whitespace-nowrap font-normal text-[#F4F1EA]">
                <ScrollCountUp value={calc.pbp} decimals={2} suffix=" Thn" duration={480} />
              </div>
            </div>

            <div className="col-span-2 lg:col-span-1 lg:text-right">
              <span
                className={`inline-block rounded-full px-4 py-2 text-xs font-medium border ${
                  feasible
                    ? "border-[#C6F572]/50 text-[#C6F572]"
                    : "border-[#E8C97E]/50 text-[#E8C97E]"
                }`}
              >
                {feasible
                  ? "Feasible · Layak"
                  : modelKey === "modelB"
                    ? "Perlu Mitigasi Fouling"
                    : "Perlu Adopsi ≥ 2 IPAL"}
              </span>
            </div>
          </div>

          <div className="mt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 text-xs text-[#C5CDC7] leading-relaxed">
            {!feasible ? (
              modelKey === "modelB" ? (
                <span>
                  <strong className="text-[#E8C97E] font-medium">Kenapa tetap Conditional GO?</strong> Efisiensi 72% berada di bawah titik <em>break-even</em> (~78–80%) — justru inilah alasan studi simulasi dan modul anti-fouling (CR-01) wajib diselesaikan sebelum pengadaan fisik.
                </span>
              ) : (
                <span>
                  <strong className="text-[#E8C97E] font-medium">Batas kelayakan Model A:</strong> Jika hasil studi hanya dipakai parsial pada 1 IPAL (NPV -Rp11,29 Jt, IRR 7,61%), manfaat belum menutup pagu Rp180 Jt — desain direkomendasikan direplikasi minimal pada 2 IPAL komunal binaan DLH.
                </span>
              )
            ) : (
              <span>
                <strong className="text-[#F4F1EA] font-medium">
                  Asal Net CF ({modelKey === "modelB" ? "Model B" : "Model A"}):
                </strong>{" "}
                {modelKey === "modelB"
                  ? "Gross Benefit (cost-avoidance & compliance saving) rata-rata Rp210 Jt/thn dikurangi OPEX operasional Rp55 Jt/thn (energi, membran, IoT, pemeliharaan) pada r = 10%."
                  : "Nilai penghematan rekayasa ulang (rework avoidance) dan pencegahan wrong-sizing pada 1–3 IPAL komunal binaan DLH pada r = 10%."}
              </span>
            )}
            <button
              type="button"
              onClick={() => onOpenQa("cashflow")}
              className="shrink-0 text-[#C6F572] hover:underline cursor-pointer self-start sm:self-auto"
            >
              Rincian asumsi &amp; OPEX →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   CHAPTER 05 — SMOKED BOTANICAL SAGE (#25362B): ORG, FULL RACI & SMOOTHING
   ============================================================================ */
const TEAM_PORTRAIT_META = {
  "P-01": { shortName: "Ichsan", avatar: "./images/v4/avatar-p01-ichsan.jpg", barPct: 86, hoursLabel: "272 Jam", barColor: "#8FA895" },
  "P-02": { shortName: "Salwa", avatar: "./images/v4/avatar-p02-salwa.jpg", barPct: 96, hoursLabel: "300 Jam", barColor: "#8FA895" },
  "P-03": { shortName: "Balqis", avatar: "./images/v4/avatar-p03-balqis.jpg", barPct: 96, hoursLabel: "300 Jam", barColor: "#8FA895" },
  "P-04": { shortName: "Malika", avatar: "./images/v4/avatar-p04-malika.jpg", barPct: 96, hoursLabel: "300 Jam", barColor: "#8FA895" },
  "EXT-01": { shortName: "EXT-01", avatar: "./images/v4/avatar-ext01-reviewer.webp", barPct: 54, hoursLabel: "SLA W17–22", barColor: "#D4A373" },
};

const MEMBER_LABELS = {
  p1: "P-01 Muh. Ichsan Salam",
  p2: "P-02 Salwa Niko Agustine",
  p3: "P-03 Balqis Safira Putri",
  p4: "P-04 Malika Putri Rizani",
};

const LEVELLING_STRATEGIES = {
  p1: "P-01 (25,3j @ W21 → 19,5j / 98%): porsi integrasi WBS 7.1 didistribusikan merata di W21–W23 tanpa menggeser M7 (W24).",
  p2: "P-02 (25,8j @ W12 → 19,4j / 97%): dokumentasi non-kritis WBS 3.3 dan dukungan 3.2 diratakan ke celah W15 sebelum M3.",
  p3: "P-03 (30,8j @ W12–14 → 19,8j / 99%): porsi non-kritis WBS 4.1 memanfaatkan free float ke celah W15 (5j → 19,8j) tanpa mengubah M4 (W20).",
  p4: "P-04 (34,2j @ W21 → 19,6j / 98%): pemodelan biaya non-kritis WBS 5.2 (float 1 mgg) diratakan lebih awal di W19–W20 tanpa menyentuh jalur kritis M5→M6→M7.",
};

function raciCellStyle(letter) {
  if (letter === "A") return "bg-[#C6F572] text-[#132627] font-bold";
  if (letter === "R") return "text-[#F4F1EA] font-semibold";
  if (letter === "C") return "text-[#E8C97E]";
  return "text-[#92A096]/60";
}

export function Chapter05Team({ onOpenQa }) {
  const [teamTab, setTeamTab] = useState("roles");
  const [raciPhaseFilter, setRaciPhaseFilter] = useState("all");
  const [selectedId, setSelectedId] = useState("P-03");
  const [mode, setMode] = useState("before");
  const [member, setMember] = useState("p3");
  const [barsEntered, setBarsEntered] = useState(false);
  const histRef = useRef(null);
  const CAPACITY = 20;

  useEffect(() => {
    const el = histRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setBarsEntered(true);
          obs.disconnect();
        }
      },
      { threshold: 0.18 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const activeMember = TEAM_MEMBERS.find((m) => m.id === selectedId) || TEAM_MEMBERS[0];
  const accountableWbs = useMemo(
    () => WBS_ACTIVITIES.filter((a) => a.raci[activeMember.raciKey] === "A"),
    [activeMember.raciKey]
  );

  const filteredRaciRows = useMemo(
    () =>
      raciPhaseFilter === "all"
        ? WBS_ACTIVITIES
        : WBS_ACTIVITIES.filter((a) => a.phase === raciPhaseFilter),
    [raciPhaseFilter]
  );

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

  return (
    <section id="ch-team" className="relative w-full bg-[#25362B]">
      <HydroVortexPortal />

      <div className="relative py-28 sm:py-36 bg-[#25362B]">
        <div className="max-w-[1160px] mx-auto px-6 sm:px-10 md:pl-20 lg:pl-24 space-y-28">
          {/* 5A: PORTRAIT BARS & NON-SDM DIGITAL RESOURCES | ORG CHART & FULL 21-WBS RACI MATRIX */}
          <ScrollReveal>
            <ChartHeaderBar
              indexLabel="05A — Deliverable 4A · Organization & RACI"
              title={
                teamTab === "roles"
                  ? "Kontribusi Tim & Distribusi Accountable"
                  : "Struktur Organisasi & Matriks RACI (21 WBS)"
              }
              subtitle="Lima personel (4 internal 1.172 jam + EXT-01) berbagi tanggung jawab RACI secara merata dengan tepat satu Accountable (A) di seluruh 21 WBS."
              qaKey="team"
              onOpenQa={onOpenQa}
              actionSlot={
                <div className="inline-flex rounded-full p-0.5 bg-[#1B2920] border border-[#F4F1EA]/15 text-xs">
                  <button
                    type="button"
                    onClick={() => setTeamTab("roles")}
                    className={`px-3.5 py-1.5 rounded-full cursor-pointer transition-colors ${
                      teamTab === "roles"
                        ? "bg-[#C6F572] text-[#132627] font-semibold"
                        : "text-[#C5CDC7] hover:text-[#F4F1EA]"
                    }`}
                  >
                    Kontribusi &amp; Peran
                  </button>
                  <button
                    type="button"
                    onClick={() => setTeamTab("raci")}
                    className={`px-3.5 py-1.5 rounded-full cursor-pointer transition-colors ${
                      teamTab === "raci"
                        ? "bg-[#C6F572] text-[#132627] font-semibold"
                        : "text-[#C5CDC7] hover:text-[#F4F1EA]"
                    }`}
                  >
                    Struktur Org &amp; Matriks RACI
                  </button>
                </div>
              }
            />

            {teamTab === "roles" ? (
              <>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
                  <div className="lg:col-span-7 pt-2">
                    <div className="grid grid-cols-5 gap-2.5 sm:gap-5 items-end h-[340px] sm:h-[390px] border-b border-[#F4F1EA]/16 pb-3">
                      {TEAM_MEMBERS.map((m) => {
                        const meta = TEAM_PORTRAIT_META[m.id];
                        const active = m.id === selectedId;
                        return (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => setSelectedId(m.id)}
                            className="h-full flex flex-col justify-end items-center group cursor-pointer"
                          >
                            <div
                              className={`w-13 h-13 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 mb-3 transition-all duration-250 ${
                                active
                                  ? "border-[#C6F572] scale-105"
                                  : "border-[#F4F1EA]/16 opacity-80 group-hover:opacity-100"
                              }`}
                            >
                              <img
                                src={meta.avatar}
                                alt={m.name}
                                className="w-full h-full object-cover"
                              />
                            </div>

                            <div
                              className="w-full rounded-t-lg flex flex-col items-center justify-between py-3 px-1 transition-colors duration-300"
                              style={{
                                height: `${meta.barPct * 0.62}%`,
                                backgroundColor: active ? "#C6F572" : meta.barColor,
                                opacity: active ? 1 : 0.72,
                                color: "#132627",
                              }}
                            >
                              <span className="font-[family-name:var(--font-mono)] text-[9px] sm:text-[11px] font-semibold whitespace-nowrap">
                                {meta.hoursLabel}
                              </span>
                              <span className="font-[family-name:var(--font-mono)] text-[9px] sm:text-[10px] font-semibold opacity-80 whitespace-nowrap">
                                {m.id}
                              </span>
                            </div>

                            <div
                              className={`mt-2.5 text-center text-[11px] sm:text-xs font-medium truncate w-full ${
                                active ? "text-[#C6F572]" : "text-[#F4F1EA]"
                              }`}
                            >
                              {meta.shortName}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-[#F4F1EA]/14 flex flex-col justify-between min-h-[360px]">
                    <div>
                      <div className="flex items-center justify-between gap-2 font-[family-name:var(--font-mono)] text-xs">
                        <span className="text-[#C6F572]">
                          {activeMember.id} · {activeMember.hours}
                        </span>
                        <span className="text-[#F4F1EA]">
                          {activeMember.totalCost.replace(".000.000", " Jt")}
                        </span>
                      </div>
                      <h4 className="mt-3 font-[family-name:var(--font-serif)] text-4xl text-[#F4F1EA] leading-tight font-normal">
                        {activeMember.name}
                      </h4>
                      <div className="text-sm text-[#C5CDC7] mt-1">{activeMember.role}</div>
                      <p className="mt-3 text-sm text-[#D6DDD7] leading-relaxed">{activeMember.focus}</p>

                      <div className="mt-6">
                        <div className="text-xs text-[#E8C97E] mb-2.5">
                          Pemegang Accountable (A) — {accountableWbs.length} Aktivitas
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {accountableWbs.length > 0 ? (
                            accountableWbs.map((w) => (
                              <span
                                key={w.code}
                                className="px-2.5 py-1 rounded-full bg-[#F4F1EA]/[0.05] border border-[#F4F1EA]/16 text-xs text-[#F4F1EA]"
                              >
                                <span className="font-[family-name:var(--font-mono)] text-[#C6F572] mr-1">
                                  {w.code}
                                </span>
                                {w.name}
                              </span>
                            ))
                          ) : (
                            <span className="text-xs text-[#D6DDD7] leading-relaxed">
                              Reviewer Eksternal Independen — memegang <strong className="text-[#F4F1EA]">R</strong> pada WBS 6.2 serta <strong className="text-[#F4F1EA]">C</strong> validasi desain teknis.
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#F4F1EA]/14 space-y-1.5 text-xs text-[#C5CDC7] leading-relaxed">
                      <div>
                        <strong className="text-[#F4F1EA] font-medium">Prinsip RACI:</strong> Tepat satu huruf A per aktivitas (terdistribusi ke spesialis, tidak menumpuk di PM).
                      </div>
                      <div>
                        Total <strong className="text-[#F4F1EA] font-medium">21/21 WBS</strong>: Tim 18 WBS (P-01: 5 · P-02: 4 · P-03: 4 · P-04: 5) +{" "}
                        <strong className="text-[#E8C97E] font-medium">Sponsor SPN-01: 3 WBS</strong> (1.1, 1.2, 7.2).
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quiet Non-SDM Digital & External Resource Strip (0 Physical Hardware) */}
                <div className="mt-10 pt-6 ed-rule-t">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3 text-xs">
                    <span className="text-[#92A096]">
                      Sumber Daya Non-SDM (Aset Digital &amp; Eksternal — 0 Hardware Fisik)
                    </span>
                    <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#C6F572]">
                      Non-SDM Rp41 Jt + SDM Rp124 Jt = Rp165 Jt WBS (+ Rp15 Jt Reserve)
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#F4F1EA]/12 ed-rule-b text-xs">
                    <div className="py-4 md:pr-5">
                      <div className="font-[family-name:var(--font-mono)] text-[#C6F572]">
                        CAPEX Digital · Rp26 Jt
                      </div>
                      <div className="mt-1 text-[#D6DDD7]">
                        Software CAD Rp6 Jt · Engine Simulasi Rp14 Jt · Modul Dashboard IoT Rp6 Jt.
                      </div>
                    </div>
                    <div className="py-4 md:px-5">
                      <div className="font-[family-name:var(--font-mono)] text-[#F4F1EA]">
                        OPEX Komputasi &amp; Data · Rp9 Jt
                      </div>
                      <div className="mt-1 text-[#D6DDD7]">
                        Data Baku Mutu Rp2 Jt · Jurnal Q1/Q2 Rp2 Jt · Cloud Server Rp3 Jt · Admin Rp2 Jt.
                      </div>
                    </div>
                    <div className="py-4 md:pl-5">
                      <div className="font-[family-name:var(--font-mono)] text-[#E8C97E]">
                        Pihak Eksternal EXT-01 · Rp6 Jt
                      </div>
                      <div className="mt-1 text-[#D6DDD7]">
                        1 Paket kontrak review independen PT Tirta Enviro Konsultan (WBS 6.2 · SLA W17–22).
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              /* DR. ENRIKO HRM SLIDE 15 & TUBES SLIDE 10: HIERARCHICAL ORG CHART + FULL 21-WBS RACI */
              <div className="space-y-10">
                {/* Clean Flat Hairline Org Chart */}
                <div className="ed-rule-y py-7 space-y-6">
                  <div className="text-xs text-[#C6F572]">
                    Struktur Organisasi Proyek (Format Slide 15 — Tata Kelola &amp; Garis Koordinasi)
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
                    <div className="p-4 border border-[#F4F1EA]/20 bg-[#F4F1EA]/[0.03]">
                      <div className="font-[family-name:var(--font-mono)] text-[10.5px] text-[#E8C97E]">
                        SPN-01 · Project Sponsor (Pemilik / Pengguna)
                      </div>
                      <div className="text-sm font-medium text-[#F4F1EA] mt-1">
                        Dinas Lingkungan Hidup (DLH) Regional
                      </div>
                      <div className="text-xs text-[#C5CDC7] mt-0.5">
                        Persetujuan Scope, Charter (M1), &amp; Handover UAT (M7)
                      </div>
                    </div>
                    <div className="p-4 border border-[#F4F1EA]/20 bg-[#F4F1EA]/[0.03]">
                      <div className="font-[family-name:var(--font-mono)] text-[10.5px] text-[#E8C97E]">
                        STC-01 · Steering Committee (Dosen / Evaluator)
                      </div>
                      <div className="text-sm font-medium text-[#F4F1EA] mt-1">
                        Dr. I Ketut Agung Enriko, S.T., M.Sc.
                      </div>
                      <div className="text-xs text-[#C5CDC7] mt-0.5">
                        Arahan strategis &amp; evaluasi 5 Connected Deliverables
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <div className="w-px h-5 bg-[#F4F1EA]/25" />
                  </div>

                  <div className="max-w-md mx-auto p-4 border border-[#C6F572]/55 bg-[#F4F1EA]/[0.04] text-center">
                    <div className="font-[family-name:var(--font-mono)] text-[10.5px] text-[#C6F572]">
                      P-01 · Project Manager &amp; System Integrator
                    </div>
                    <div className="text-base font-medium text-[#F4F1EA] mt-0.5">
                      Muh. Ichsan Salam
                    </div>
                    <div className="text-xs text-[#C5CDC7] mt-0.5">
                      Planning, Coordination, EXT-01 Management, &amp; Integration (272 Jam)
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <div className="w-px h-5 bg-[#F4F1EA]/25" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {[
                      { id: "P-02", name: "Salwa Niko Agustine", role: "Process & Filtration Lead", detail: "Riset IPAL & Desain Proses (300 Jam)", dashed: false },
                      { id: "P-03", name: "Balqis Safira Putri", role: "IoT & Simulation Lead", detail: "Arsitektur IoT, Engine & Dashboard (300 Jam)", dashed: false },
                      { id: "P-04", name: "Malika Putri Rizani", role: "Cost, Risk & QA Lead", detail: "QA Testing (4.4), NPV/IRR & Risk (300 Jam)", dashed: false },
                      { id: "EXT-01", name: "PT Tirta Enviro Konsultan*", role: "External Technical Reviewer", detail: "Kontrak Review Independen WBS 6.2 (Rp6 Jt)", dashed: true },
                    ].map((node) => (
                      <div
                        key={node.id}
                        className={`p-3.5 border ${
                          node.dashed
                            ? "border-dashed border-[#E8C97E]/45 bg-[#F4F1EA]/[0.02]"
                            : "border-[#F4F1EA]/16 bg-[#F4F1EA]/[0.03]"
                        }`}
                      >
                        <div className="font-[family-name:var(--font-mono)] text-[10.5px] text-[#C6F572]">
                          {node.id} · {node.role}
                        </div>
                        <div className="text-sm font-medium text-[#F4F1EA] mt-1">{node.name}</div>
                        <div className="text-[11.5px] text-[#C5CDC7] mt-1">{node.detail}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Complete 21-Activity RACI Matrix Table */}
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs text-[#C6F572]">
                      Matriks RACI Penuh (Tepat 1 huruf A per baris · Pemisahan Builder 4.3 → QA 4.4)
                    </div>
                    <div className="flex flex-wrap gap-1.5 font-[family-name:var(--font-mono)] text-[10.5px]">
                      <button
                        type="button"
                        onClick={() => setRaciPhaseFilter("all")}
                        className={`px-2.5 py-1 rounded-full cursor-pointer transition-colors ${
                          raciPhaseFilter === "all"
                            ? "bg-[#C6F572] text-[#132627] font-semibold"
                            : "border border-[#F4F1EA]/16 text-[#C5CDC7] hover:text-[#F4F1EA]"
                        }`}
                      >
                        Semua (21)
                      </button>
                      {WBS_PHASES.map((ph) => (
                        <button
                          key={ph.id}
                          type="button"
                          onClick={() => setRaciPhaseFilter(ph.id)}
                          className={`px-2.5 py-1 rounded-full cursor-pointer transition-colors ${
                            raciPhaseFilter === ph.id
                              ? "bg-[#C6F572] text-[#132627] font-semibold"
                              : "border border-[#F4F1EA]/16 text-[#C5CDC7] hover:text-[#F4F1EA]"
                          }`}
                        >
                          {ph.id}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div
                    data-lenis-prevent
                    className="overflow-x-auto max-h-[400px] overflow-y-auto border-y border-[#F4F1EA]/16"
                  >
                    <table className="w-full min-w-[640px] text-xs border-collapse">
                      <thead className="sticky top-0 bg-[#25362B] z-10 border-b border-[#F4F1EA]/16">
                        <tr className="font-[family-name:var(--font-mono)] text-[10.5px] text-[#C5CDC7]">
                          <th className="py-2.5 px-2 text-left font-medium w-14">WBS</th>
                          <th className="py-2.5 px-2 text-left font-medium">Aktivitas</th>
                          <th className="py-2.5 px-2 text-center font-medium w-16">SPN-01</th>
                          <th className="py-2.5 px-2 text-center font-medium w-14">P-01</th>
                          <th className="py-2.5 px-2 text-center font-medium w-14">P-02</th>
                          <th className="py-2.5 px-2 text-center font-medium w-14">P-03</th>
                          <th className="py-2.5 px-2 text-center font-medium w-14">P-04</th>
                          <th className="py-2.5 px-2 text-center font-medium w-16">EXT-01</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F4F1EA]/10">
                        {filteredRaciRows.map((act) => (
                          <tr
                            key={act.code}
                            className={
                              act.code === "4.4" || act.code === "6.2"
                                ? "bg-[#F4F1EA]/[0.03]"
                                : ""
                            }
                          >
                            <td className="py-2 px-2 font-[family-name:var(--font-mono)] text-[#C6F572]">
                              {act.code}
                            </td>
                            <td className="py-2 px-2 text-[#F4F1EA]">{act.name}</td>
                            {["spn", "p1", "p2", "p3", "p4", "ext"].map((rk) => (
                              <td
                                key={rk}
                                className="py-2 px-2 text-center font-[family-name:var(--font-mono)]"
                              >
                                <span
                                  className={`inline-flex items-center justify-center w-6 h-6 rounded ${raciCellStyle(
                                    act.raci[rk]
                                  )}`}
                                >
                                  {act.raci[rk]}
                                </span>
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#C5CDC7]">
                    <span>
                      <strong className="text-[#C6F572] font-medium">A</strong> = Accountable (21/21: SPN 3 · P-01 5 · P-02 4 · P-03 4 · P-04 5) ·{" "}
                      <strong className="text-[#F4F1EA] font-medium">R</strong> = Responsible ·{" "}
                      <strong className="text-[#E8C97E] font-medium">C</strong> = Consulted · I = Informed
                    </span>
                  </div>
                </div>
              </div>
            )}
          </ScrollReveal>

          {/* 5B: MATTE RESOURCE LOADING, LEVELLING & SMOOTHING HISTOGRAM */}
          <ScrollReveal>
            <ChartHeaderBar
              indexLabel="05B — Deliverable 4B · Resource Loading, Levelling & Smoothing"
              title="Resource Loading & Levelling"
              subtitle="Penyeimbangan beban (Resource Levelling & Smoothing) menurunkan puncak overallocation 127%–171% menjadi ≤ 99% tanpa menggeser tenggat W24."
              qaKey="team"
              onOpenQa={onOpenQa}
              onExportPng={() =>
                exportLevellingChartToPng({
                  series,
                  memberKey: member,
                  memberLabel: MEMBER_LABELS[member],
                  mode,
                  peakVal,
                  peakPct,
                  peakWeek: peak.week,
                })
              }
              actionSlot={
                <div className="inline-flex rounded-full p-0.5 bg-[#1B2920] border border-[#F4F1EA]/15 text-xs">
                  <button
                    type="button"
                    onClick={() => setMode("before")}
                    className={`px-3.5 py-1.5 rounded-full cursor-pointer transition-colors ${
                      mode === "before"
                        ? "bg-[#D96B6B] text-[#132627] font-semibold"
                        : "text-[#C5CDC7] hover:text-[#F4F1EA]"
                    }`}
                  >
                    Before Levelling
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode("after")}
                    className={`px-3.5 py-1.5 rounded-full cursor-pointer transition-colors ${
                      mode === "after"
                        ? "bg-[#C6F572] text-[#132627] font-semibold"
                        : "text-[#C5CDC7] hover:text-[#F4F1EA]"
                    }`}
                  >
                    After Levelling (&le; 100%)
                  </button>
                </div>
              }
            />

            <div ref={histRef} className="space-y-6 py-6 ed-rule-y">
              {/* Utilization Formula Bar (Matches Dr. Enriko HRM Slides 16-17) */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#F4F1EA]/12 text-xs">
                <span className="font-[family-name:var(--font-mono)] text-[#E8C97E]">
                  Utilization = (Assigned Workload ÷ 20 jam/mgg) × 100%
                </span>
                <span className="text-[#C5CDC7]">
                  Metode: <strong className="text-[#F4F1EA] font-medium">Resource Smoothing</strong> dalam batas free float (deadline W24 tidak bergeser)
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {[
                    { key: "p1", label: "P-01 Ichsan" },
                    { key: "p2", label: "P-02 Salwa" },
                    { key: "p3", label: "P-03 Balqis" },
                    { key: "p4", label: "P-04 Malika" },
                  ].map((m) => (
                    <button
                      key={m.key}
                      type="button"
                      onClick={() => setMember(m.key)}
                      className={`px-3.5 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
                        member === m.key
                          ? "bg-[#F4F1EA] text-[#132627] border-[#F4F1EA] font-semibold"
                          : "border-[#F4F1EA]/18 text-[#C5CDC7] hover:text-[#F4F1EA] hover:border-[#F4F1EA]/40"
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                <div
                  className={`font-[family-name:var(--font-mono)] text-xs font-medium inline-flex items-center gap-1.5 ${
                    isOver ? "text-[#D96B6B]" : "text-[#C6F572]"
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  Peak: <ScrollCountUp value={peakVal} decimals={1} suffix=" jam/mgg" duration={450} /> ({peakPct}%) @ W{peak.week}
                </div>
              </div>

              <div className="relative h-[260px] flex items-end gap-1.5 pt-8 pb-6">
                <div
                  className="absolute left-0 right-0 border-t border-dashed border-[#E8C97E]/80 pointer-events-none z-10 flex justify-end"
                  style={{ bottom: `calc(${(CAPACITY / maxAxis) * 100}% + 24px)` }}
                >
                  <span className="font-[family-name:var(--font-mono)] text-[10px] bg-[#25362B] text-[#E8C97E] px-2 -mt-2.5">
                    Kapasitas 20 jam/mgg (100%)
                  </span>
                </div>

                {series.map((d, idx) => {
                  const val = d[member];
                  const hPct = Math.min(100, (val / maxAxis) * 100);
                  const over = val > CAPACITY + 0.1;
                  return (
                    <div key={d.week} className="flex-1 h-full flex flex-col justify-end items-center">
                      <div className="font-[family-name:var(--font-mono)] text-[9.5px] text-[#C5CDC7] mb-1">
                        {val >= 1 ? Math.round(val) : ""}
                      </div>
                      <div className="w-full flex-1 flex items-end">
                        <div
                          className="w-full rounded-t-sm transition-all duration-700 ease-out"
                          style={{
                            height: barsEntered ? `${hPct}%` : "0%",
                            transitionDelay: `${idx * 16}ms`,
                            backgroundColor: over
                              ? "#D96B6B"
                              : mode === "after"
                                ? "#C6F572"
                                : "#8FA895",
                          }}
                        />
                      </div>
                      <div className="mt-1.5 font-[family-name:var(--font-mono)] text-[9.5px] text-[#92A096]">
                        {d.week}
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="text-xs text-[#D6DDD7] leading-relaxed">
                {mode === "after" ? (
                  <>
                    <strong className="text-[#C6F572] font-medium">Mekanisme float (W24 tetap):</strong>{" "}
                    {LEVELLING_STRATEGIES[member]}
                  </>
                ) : (
                  <>
                    <strong className="text-[#E59898] font-medium">Status Before Levelling:</strong> Aktivitas paralel menumpuk di atas 20 jam/mgg — pilih{" "}
                    <strong className="text-[#F4F1EA] font-medium">After Levelling (&le; 100%)</strong> untuk melihat strategi pergeseran float tanpa menunda tenggat W24.
                  </>
                )}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>

      <EdgeBlendStrip fromColor={WORLD_COLORS.team} toColor={WORLD_COLORS.risk} />
    </section>
  );
}
