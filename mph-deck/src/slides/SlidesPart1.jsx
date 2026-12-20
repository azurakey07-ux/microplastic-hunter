import React, { useEffect, useRef, useState } from "react";
import {
  Activity,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Droplets,
  Flame,
  Play,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Waves,
  XCircle,
} from "lucide-react";
import SlideShell from "../components/SlideShell";
import { AnimatedNumber } from "../components/InteractivePrimitives";
import { MILESTONES, PROJECT_META } from "../data/projectData";

/* ============================================================================
   LIVE INTERACTIVE FILTRATION & OPTICAL LASER LAB (Slide 03 Centerpiece)
   ============================================================================ */
function InteractiveFiltrationCanvas({ filterActive, highFlow }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({ filterActive, highFlow });

  useEffect(() => {
    stateRef.current = { filterActive, highFlow };
  }, [filterActive, highFlow]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;
    let tick = 0;

    const W = 740;
    const H = 310;
    canvas.width = W;
    canvas.height = H;

    const laserX = Math.round(W * 0.31);
    const membraneX = Math.round(W * 0.58);
    const scanFlashes = [];

    const particles = Array.from({ length: 68 }, (_, i) => ({
      x: Math.random() * W,
      y: 36 + Math.random() * (H - 72),
      vx: 0.95 + Math.random() * 1.45,
      vy: (Math.random() - 0.5) * 0.35,
      r: i % 3 === 0 ? 4.2 : i % 2 === 0 ? 3.1 : 2.1,
      isMp: i % 5 !== 0, // 80% microplastic particles (PE/PP/PET), 20% clean water molecules
      trapped: false,
      trappedTimer: 0,
      scanned: false,
    }));

    const render = () => {
      tick += 1;
      const { filterActive: on, highFlow: peak } = stateRef.current;
      const speedMul = peak ? 1.65 : 1.0;

      // Deep chamber background
      ctx.fillStyle = "#040811";
      ctx.fillRect(0, 0, W, H);

      // Outlet tint (Murky orange/red when filter OFF, clean emerald/cyan when filter ON)
      const outletGrad = ctx.createLinearGradient(membraneX, 0, W, 0);
      if (on) {
        outletGrad.addColorStop(0, "rgba(16,185,129,0.03)");
        outletGrad.addColorStop(1, "rgba(16,185,129,0.16)");
      } else {
        outletGrad.addColorStop(0, "rgba(244,63,94,0.04)");
        outletGrad.addColorStop(1, "rgba(244,63,94,0.18)");
      }
      ctx.fillStyle = outletGrad;
      ctx.fillRect(membraneX, 24, W - membraneX, H - 48);

      // Subtle hydraulic grid
      ctx.strokeStyle = "rgba(56,189,248,0.06)";
      ctx.lineWidth = 1;
      for (let x = 40; x < W; x += 50) {
        ctx.beginPath();
        ctx.moveTo(x, 24);
        ctx.lineTo(x, H - 24);
        ctx.stroke();
      }

      // Chamber top & bottom glass pipes
      ctx.strokeStyle = "rgba(248,250,252,0.16)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, 24);
      ctx.lineTo(W, 24);
      ctx.moveTo(0, H - 24);
      ctx.lineTo(W, H - 24);
      ctx.stroke();

      // Optical Laser Sensor Beam (Active only when Microplastic Hunter ON)
      if (on) {
        const beamPulse = 0.25 + Math.sin(tick * 0.08) * 0.08;
        const beamGrad = ctx.createLinearGradient(laserX - 24, 0, laserX + 24, 0);
        beamGrad.addColorStop(0, "rgba(34,211,238,0)");
        beamGrad.addColorStop(0.5, `rgba(34,211,238,${beamPulse})`);
        beamGrad.addColorStop(1, "rgba(34,211,238,0)");
        ctx.fillStyle = beamGrad;
        ctx.fillRect(laserX - 24, 24, 48, H - 48);

        ctx.strokeStyle = "#22d3ee";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(laserX, 24);
        ctx.lineTo(laserX, H - 24);
        ctx.stroke();

        // Nanofiber UF Membrane Barrier
        const memGlow = ctx.createLinearGradient(membraneX - 14, 0, membraneX + 14, 0);
        memGlow.addColorStop(0, "rgba(129,140,248,0)");
        memGlow.addColorStop(0.5, "rgba(129,140,248,0.34)");
        memGlow.addColorStop(1, "rgba(129,140,248,0)");
        ctx.fillStyle = memGlow;
        ctx.fillRect(membraneX - 14, 24, 28, H - 48);

        ctx.strokeStyle = "#818cf8";
        ctx.lineWidth = 4;
        ctx.setLineDash([7, 4]);
        ctx.beginPath();
        ctx.moveTo(membraneX, 26);
        ctx.lineTo(membraneX, H - 26);
        ctx.stroke();
        ctx.setLineDash([]);
      } else {
        // Dashed ghost outline when filter is bypassed
        ctx.strokeStyle = "rgba(244,63,94,0.28)";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([5, 6]);
        ctx.beginPath();
        ctx.moveTo(membraneX, 26);
        ctx.lineTo(membraneX, H - 26);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Update & draw particles
      particles.forEach((p, idx) => {
        if (p.trapped) {
          p.trappedTimer -= 1;
          p.x = membraneX - 6 + Math.sin(tick * 0.25 + idx) * 1.4;
          if (p.trappedTimer <= 0) {
            p.trapped = false;
            p.x = 6;
            p.y = 36 + Math.random() * (H - 72);
            p.scanned = false;
          }
        } else {
          p.x += p.vx * speedMul;
          p.y += p.vy;
          if (p.y < 34 || p.y > H - 34) p.vy *= -1;

          // Laser detection flash
          if (on && p.isMp && !p.scanned && Math.abs(p.x - laserX) < 4) {
            p.scanned = true;
            if (scanFlashes.length < 18) {
              scanFlashes.push({ x: laserX, y: p.y, r: 4, a: 0.9 });
            }
          }

          // Membrane interception (~88% blocked when ON)
          if (on && p.isMp && p.x >= membraneX - 7 && p.x <= membraneX + 5) {
            const passChance = peak ? 0.14 : 0.1; // 86% - 90% retained
            if ((idx % 10) / 10 >= passChance) {
              p.trapped = true;
              p.trappedTimer = 42 + (idx % 30);
            }
          }

          if (p.x > W - 4) {
            p.x = 6;
            p.y = 36 + Math.random() * (H - 72);
            p.scanned = false;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        if (p.isMp) {
          if (p.trapped) {
            ctx.fillStyle = "#f43f5e";
          } else if (p.x > membraneX) {
            ctx.fillStyle = "#fb7185";
          } else {
            ctx.fillStyle = "#fb923c";
          }
        } else {
          ctx.fillStyle = on && p.x > membraneX ? "#10b981" : "#38bdf8";
        }
        ctx.fill();
      });

      // Draw laser scan pulse rings
      for (let i = scanFlashes.length - 1; i >= 0; i--) {
        const f = scanFlashes[i];
        f.r += 0.9;
        f.a -= 0.045;
        if (f.a <= 0) {
          scanFlashes.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(34,211,238,${f.a})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // Clean HUD Labels inside chamber
      ctx.font = "600 10.5px monospace";
      ctx.fillStyle = "rgba(248,250,252,0.7)";
      ctx.fillText("INLET IPAL (PE · PP · PET < 5mm)", 14, 16);

      if (on) {
        ctx.fillStyle = "#22d3ee";
        ctx.fillText("SENSOR LASER OPTIK", laserX - 58, H - 8);
        ctx.fillStyle = "#a5b4fc";
        ctx.fillText("MEMBRAN UF NANOFIBER", membraneX - 64, 16);
        ctx.fillStyle = "#34d399";
        ctx.fillText(peak ? "OUTLET: 86% TERSARING ✓" : "OUTLET: 90% TERSARING ✓", W - 180, 16);
      } else {
        ctx.fillStyle = "#fda4af";
        ctx.fillText("TANPA FILTRASI — 100% MIKROPLASTIK LOLOS KE SUNGAI", W - 360, 16);
      }

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="rounded-2xl overflow-hidden border border-white/12 bg-[#040811] shadow-2xl">
      <canvas ref={canvasRef} className="w-full h-[265px] sm:h-[300px] block" />
    </div>
  );
}

/* ============================================================================
   SLIDE 01 — COVER (EXACT MICROPLASTIC HUNTER SIGNATURE ENTRANCE THEME)
   ============================================================================ */
export function Slide01Cover({ meta, onJump }) {
  const particleCanvasRef = useRef(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setEntered(true), 60);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const canvas = particleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId;
    let w = (canvas.width = canvas.offsetWidth || 1440);
    let h = (canvas.height = canvas.offsetHeight || 820);

    const resize = () => {
      if (!canvas) return;
      w = canvas.width = canvas.offsetWidth || 1440;
      h = canvas.height = canvas.offsetHeight || 820;
    };
    window.addEventListener("resize", resize);

    const specks = Array.from({ length: 48 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: -0.26 - Math.random() * 0.45,
      vy: (Math.random() - 0.5) * 0.16,
      r: Math.random() * 1.6 + 0.5,
      a: Math.random() * 0.45 + 0.15,
    }));

    const render = () => {
      ctx.clearRect(0, 0, w, h);
      for (const s of specks) {
        s.x += s.vx;
        s.y += s.vy;
        if (s.x < 0) s.x = w;
        if (s.y < 0) s.y = h;
        if (s.y > h) s.y = 0;
        ctx.fillStyle = `rgba(186, 230, 253, ${s.a})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      animId = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div className="relative w-full h-full flex flex-col justify-between overflow-hidden bg-black">
      {/* Full-Bleed Crisp 2K HD Hero Render — Identical to Main Entrance Theme */}
      <div
        className={`absolute inset-0 bg-cover bg-right lg:bg-center bg-no-repeat transition-transform duration-1000 ease-out ${
          entered ? "scale-100 opacity-100" : "scale-105 opacity-0"
        }`}
        style={{ backgroundImage: `url('${meta.bg}')` }}
      />

      {/* Directional OLED Contrast Gradient (Preserves Full 2K HD Hardware Clarity on Right) */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/72 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/55 pointer-events-none" />

      {/* Leftward-Drifting Ambient Micro-Particle Motion Layer */}
      <canvas
        ref={particleCanvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-[1] opacity-80"
      />

      {/* Signature Minimal Hairline Horizon + Centered Focal Ring (0.1 µm OPTICAL FOCUS) */}
      <div
        aria-hidden="true"
        className={`hidden lg:flex items-center justify-end absolute inset-x-0 top-[15%] z-[2] pointer-events-none px-12 transition-all duration-1000 delay-150 ${
          entered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
        }`}
      >
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#fdfcfa]/12 to-[#fdfcfa]/28" />
        <div className="relative shrink-0 w-24 h-24 rounded-full border border-[#fdfcfa]/35 flex items-center justify-center backdrop-blur-[2px] mr-8">
          <div className="w-2.5 h-2.5 rounded-full bg-[#fdfcfa] shadow-[0_0_18px_rgba(56,189,248,0.9)] animate-pulse" />
          <span className="absolute -bottom-6 font-[family-name:var(--font-mono)] text-[9px] tracking-[0.22em] text-[#fdfcfa]/60 whitespace-nowrap">
            0.1 µm OPTICAL FOCUS
          </span>
        </div>
      </div>

      {/* Main Content Block — Exact Editorial Composition */}
      <div className="relative z-10 max-w-[1380px] w-full mx-auto px-6 sm:px-10 lg:px-14 py-6 lg:py-8 flex flex-col justify-between flex-1 min-h-0">
        {/* Top Context Pill + Lecturer Credit */}
        <div
          className={`flex flex-wrap items-center justify-between gap-3 transition-all duration-700 ${
            entered ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-3"
          }`}
        >
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#fdfcfa]/22 bg-[#0c0b0b]/75 backdrop-blur-md">
            <Activity className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" />
            <span className="font-[family-name:var(--font-mono)] text-[10px] sm:text-[11px] tracking-[0.16em] text-[#fdfcfa]/90 uppercase">
              TELKOM UNIVERSITY • TUGAS BESAR MANAJEMEN PROYEK • {PROJECT_META.group}
            </span>
          </div>
          <div className="font-[family-name:var(--font-mono)] text-[10px] sm:text-[11px] tracking-[0.14em] text-[#fdfcfa]/75">
            DOSEN: <strong className="text-white">Dr. I Ketut Agung Enriko, S.T., M.Sc.</strong>
          </div>
        </div>

        {/* Center Hero Typography + Signature CTAs */}
        <div
          className={`max-w-3xl space-y-4 my-auto transition-all duration-700 delay-150 ${
            entered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          <div>
            <div className="font-[family-name:var(--font-mono)] text-[11px] text-[#38bdf8] tracking-[0.2em] uppercase mb-2">
              PROJECT ID: {PROJECT_META.id} // INTERACTIVE PRESENTATION DECK
            </div>
            <h1 className="font-[family-name:var(--font-display)] text-6xl sm:text-7xl lg:text-[84px] font-extrabold tracking-[0.04em] leading-[0.90] uppercase text-[#fdfcfa]">
              MICROPLASTIC
              <br />
              HUNTER
            </h1>
            <p className="font-[family-name:var(--font-serif)] italic text-2xl sm:text-[28px] lg:text-[31px] text-[#fdfcfa]/82 mt-3 leading-snug">
              Engineering feasibility through kinetic clarity — before physical fabrication.
            </p>
          </div>

          <div className="inline-block border-l-2 border-[#38bdf8] pl-3.5 py-1 bg-[#0c0b0b]/60">
            <p className="font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.12em] text-[#cbd5e1] uppercase">
              SCOPE NOTE: KONSEPTUAL &amp; SIMULASI DIGITAL — TANPA FABRIKASI / INSTALASI ALAT FISIK
            </p>
          </div>

          {/* Signature Pill CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onJump(1)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#fdfcfa]/80 bg-[#fdfcfa] text-[#05070b] hover:bg-[#38bdf8] hover:border-[#38bdf8] transition-all font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.14em] uppercase cursor-pointer shadow-[0_0_24px_rgba(253,252,250,0.2)]"
            >
              <span>MULAI PRESENTASI</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onJump(2)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#38bdf8]/55 bg-[#38bdf8]/12 text-[#38bdf8] hover:bg-[#38bdf8] hover:text-[#05070b] transition-all font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.14em] uppercase cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>INTERACTIVE FILTRATION LAB</span>
            </button>
          </div>
        </div>

        {/* Bottom Signature Telemetry Bar (Identical Structure to Main Web) */}
        <div
          className={`pt-4 border-t border-[#fdfcfa]/16 grid grid-cols-2 lg:grid-cols-4 gap-5 items-end transition-all duration-700 delay-300 ${
            entered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <button type="button" onClick={() => onJump(5)} className="text-left group cursor-pointer space-y-0.5">
            <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.18em] text-[#a3a3ad]">
              PROJECT DURATION
            </div>
            <div className="font-[family-name:var(--font-display)] text-3xl lg:text-[34px] font-bold tracking-[0.05em] text-[#fdfcfa] group-hover:text-[#38bdf8] transition-colors">
              <AnimatedNumber value={24} suffix=" WEEKS" />
            </div>
            <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.1em] text-[#38bdf8]/90">
              14 SEP 2026 — 28 FEB 2027
            </div>
          </button>

          <button type="button" onClick={() => onJump(6)} className="text-left group cursor-pointer space-y-0.5">
            <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.18em] text-[#a3a3ad]">
              APPROVED BUDGET
            </div>
            <div className="font-[family-name:var(--font-display)] text-3xl lg:text-[34px] font-bold tracking-[0.05em] text-[#fdfcfa] group-hover:text-[#38bdf8] transition-colors">
              <AnimatedNumber value={180.0} decimals={1} prefix="RP " suffix="M" />
            </div>
            <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.1em] text-[#38bdf8]/90">
              WBS RP165M + RESERVE RP15M
            </div>
          </button>

          <button type="button" onClick={() => onJump(8)} className="text-left group cursor-pointer space-y-0.5">
            <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.18em] text-[#a3a3ad]">
              PROJECT TEAM
            </div>
            <div className="font-[family-name:var(--font-display)] text-3xl lg:text-[34px] font-bold tracking-[0.05em] text-[#fdfcfa] group-hover:text-[#38bdf8] transition-colors">
              <AnimatedNumber value={5} suffix=" PERSONNEL" />
            </div>
            <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.1em] text-[#38bdf8]/90">
              4 INTERNAL + 1 EXTERNAL EXT-01
            </div>
          </button>

          <button type="button" onClick={() => onJump(7)} className="text-left group cursor-pointer space-y-0.5">
            <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.18em] text-[#a3a3ad]">
              SIMULATED BASELINE NPV
            </div>
            <div className="font-[family-name:var(--font-display)] text-3xl lg:text-[34px] font-bold tracking-[0.05em] text-[#10b981] group-hover:text-[#34d399] transition-colors">
              <AnimatedNumber value={130.37} decimals={2} prefix="+RP " suffix="M" />
            </div>
            <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.1em] text-[#38bdf8]/90">
              IRR 20.27% // PAYBACK 3.09 YR
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 02 — EXECUTIVE REVIEW (SPOTLIGHT PILLARS + ANIMATED VERDICT)
   ============================================================================ */
export function Slide02Executive({ meta, onOpenQa }) {
  const [spotlight, setSpotlight] = useState(null); // 0 | 1 | 2 | null

  const pillars = [
    {
      icon: Activity,
      color: "#38bdf8",
      title: "Jadwal & Beban Terkendali",
      metric: "24 Mgg · ≤ 99%",
      point: "7 fase & 21 WBS terkunci lewat M1–M7. Setelah Resource Levelling, seluruh tim di ≤ 19,8 jam/mgg tanpa mundur deadline.",
    },
    {
      icon: Sparkles,
      color: "#10b981",
      title: "Kelayakan Finansial Solid",
      metric: "IRR 20,27% · ROI 72,2%",
      point: "NPV Model B +Rp130,37 Jt (jauh di atas 0) dengan balik modal 3,09 tahun pada discount rate 10%.",
    },
    {
      icon: ShieldAlert,
      color: "#f59e0b",
      title: "Risiko & Scope Terjaga",
      metric: "Reserve Rp15 Jt · Non-Fisik",
      point: "3 High Risk (data polimer, vendor EXT-01, konvergensi simulasi) memiliki mitigasi preventif & cadangan kontingensi.",
    },
  ];

  return (
    <SlideShell
      bg={meta.bg}
      bgOpacity={0.16}
      code={meta.code}
      tag={meta.tag}
      title="EXECUTIVE REVIEW:"
      accentWord="Conditional GO"
      rightSlot={
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#10b981]/15 border border-[#10b981]/50 text-[#34d399] font-[family-name:var(--font-mono)] text-xs font-bold tracking-wider shadow-[0_0_24px_rgba(16,185,129,0.2)]">
          <ShieldCheck className="w-4 h-4" /> KEPUTUSAN: CONDITIONAL GO
        </div>
      }
    >
      <div className="flex-1 min-h-0 flex flex-col justify-between gap-6">
        {/* 4 Giant Animated Executive KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="keynote-card rounded-2xl p-5">
            <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.16em] text-slate-400 uppercase">
              5-YEAR TCO PILOT
            </div>
            <div className="mt-2 font-[family-name:var(--font-display)] text-4xl lg:text-5xl font-bold text-[#38bdf8]">
              <AnimatedNumber value={805.56} decimals={2} prefix="Rp" suffix=" Jt" />
            </div>
            <div className="mt-1.5 text-xs text-slate-400">Studi Digital: Rp210,00 Jt</div>
          </div>

          <div className="keynote-card rounded-2xl p-5">
            <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.16em] text-slate-400 uppercase">
              NET PRESENT VALUE
            </div>
            <div className="mt-2 font-[family-name:var(--font-display)] text-4xl lg:text-5xl font-bold text-[#10b981]">
              <AnimatedNumber value={130.37} decimals={2} prefix="+Rp" suffix=" Jt" />
            </div>
            <div className="mt-1.5 text-xs text-slate-400">Model B Moderat (r = 10%)</div>
          </div>

          <div className="keynote-card rounded-2xl p-5">
            <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.16em] text-slate-400 uppercase">
              INTERNAL RATE OF RETURN
            </div>
            <div className="mt-2 font-[family-name:var(--font-display)] text-4xl lg:text-5xl font-bold text-[#22d3ee]">
              <AnimatedNumber value={20.27} decimals={2} suffix="%" />
            </div>
            <div className="mt-1.5 text-xs text-slate-400">2× lebih tinggi dari r = 10%</div>
          </div>

          <div className="keynote-card rounded-2xl p-5">
            <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.16em] text-slate-400 uppercase">
              PAYBACK PERIOD
            </div>
            <div className="mt-2 font-[family-name:var(--font-display)] text-4xl lg:text-5xl font-bold text-[#a78bfa]">
              <AnimatedNumber value={3.09} decimals={2} suffix=" Thn" />
            </div>
            <div className="mt-1.5 text-xs text-slate-400">ROI 5 Tahun: 72,22%</div>
          </div>
        </div>

        {/* 3 Click-to-Spotlight Pillars */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <span className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.18em] text-slate-400 uppercase">
              3 PILAR KEPUTUSAN (KLIK KARTU UNTUK SPOTLIGHT)
            </span>
            {spotlight !== null && (
              <button
                type="button"
                onClick={() => setSpotlight(null)}
                className="font-[family-name:var(--font-mono)] text-[10px] text-[#38bdf8] hover:underline cursor-pointer"
              >
                Reset Spotlight
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {pillars.map((p, idx) => {
              const Icon = p.icon;
              const isActive = spotlight === idx;
              const isDim = spotlight !== null && spotlight !== idx;
              return (
                <button
                  key={p.title}
                  type="button"
                  onClick={() => setSpotlight(isActive ? null : idx)}
                  className={`keynote-card-interactive rounded-2xl p-5 text-left cursor-pointer flex flex-col justify-between min-h-[175px] ${
                    isActive ? "keynote-spotlight-active" : isDim ? "keynote-spotlight-dim" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <Icon className="w-5 h-5" style={{ color: p.color }} />
                      <span
                        className="font-[family-name:var(--font-mono)] text-[10.5px] font-bold px-2.5 py-0.5 rounded-full bg-white/[0.06]"
                        style={{ color: p.color }}
                      >
                        {p.metric}
                      </span>
                    </div>
                    <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold uppercase text-white">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">{p.point}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Minimalist Verdict Footer */}
        <div className="rounded-2xl border border-[#10b981]/40 bg-[#10b981]/10 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-sm sm:text-base text-slate-100">
            <strong className="text-[#34d399]">Syarat GO:</strong> Kunci data polimer di <strong>M2 (W8)</strong>, kirim TOR <strong>EXT-01</strong> maks W12, &amp; jaga batas <strong>100% studi digital</strong>.
          </div>
          <button
            type="button"
            onClick={onOpenQa}
            className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/50 hover:bg-[#38bdf8]/20 border border-white/15 font-[family-name:var(--font-mono)] text-[10.5px] text-[#38bdf8] cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" /> Detail Syarat (D)
          </button>
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 03 — INTERACTIVE FILTRATION LAB & SCOPE BOUNDARY
   ============================================================================ */
export function Slide03FiltrationLab({ meta, onOpenQa }) {
  const [filterActive, setFilterActive] = useState(true);
  const [highFlow, setHighFlow] = useState(false);

  const eff = !filterActive ? 0 : highFlow ? 86 : 90;

  return (
    <SlideShell
      bg={meta.bg}
      bgOpacity={0.16}
      code={meta.code}
      tag={meta.tag}
      title="INTERACTIVE FILTRATION LAB &"
      accentWord="Scope Boundary"
      rightSlot={
        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-full p-0.5 bg-white/[0.06] border border-white/12 font-[family-name:var(--font-mono)] text-[10px]">
            <button
              type="button"
              onClick={() => setFilterActive(false)}
              className={`px-3 py-1 rounded-full cursor-pointer transition-colors ${
                !filterActive ? "bg-[#f43f5e] text-white font-bold" : "text-slate-300"
              }`}
            >
              Tanpa Filter (0%)
            </button>
            <button
              type="button"
              onClick={() => setFilterActive(true)}
              className={`px-3 py-1 rounded-full cursor-pointer transition-colors ${
                filterActive ? "bg-[#10b981] text-black font-bold" : "text-slate-300"
              }`}
            >
              Microplastic Hunter UF + Laser
            </button>
          </div>
          <button
            type="button"
            onClick={() => setHighFlow((v) => !v)}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full border font-[family-name:var(--font-mono)] text-[10px] cursor-pointer transition-colors ${
              highFlow
                ? "bg-[#f59e0b]/20 border-[#f59e0b]/50 text-[#fcd34d]"
                : "bg-white/[0.05] border-white/12 text-slate-300 hover:text-white"
            }`}
          >
            {highFlow ? <Flame className="w-3 h-3" /> : <Waves className="w-3 h-3" />}
            {highFlow ? "Debit Puncak" : "Debit Normal"}
          </button>
        </div>
      }
    >
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left 8 Cols: Live Interactive Chamber + 3 Live Telemetry Metrics */}
        <div className="lg:col-span-8 flex flex-col justify-between gap-4">
          <InteractiveFiltrationCanvas filterActive={filterActive} highFlow={highFlow} />

          <div className="grid grid-cols-3 gap-3.5">
            <div className="keynote-card rounded-2xl p-4">
              <div className="font-[family-name:var(--font-mono)] text-[9.5px] text-slate-400 uppercase">
                EFISIENSI PENYISIHAN
              </div>
              <div
                className={`mt-1 font-[family-name:var(--font-display)] text-4xl font-bold ${
                  filterActive ? "text-[#10b981]" : "text-[#f43f5e]"
                }`}
              >
                <AnimatedNumber value={eff} suffix="%" duration={450} />
              </div>
              <div className="text-[11px] text-slate-400">
                {filterActive ? "Target >= 85% tercapai" : "Mikroplastik lolos bebas"}
              </div>
            </div>

            <div className="keynote-card rounded-2xl p-4">
              <div className="font-[family-name:var(--font-mono)] text-[9.5px] text-slate-400 uppercase">
                STATUS SENSOR IOT
              </div>
              <div
                className={`mt-1 font-[family-name:var(--font-display)] text-3xl font-bold uppercase ${
                  filterActive ? "text-[#22d3ee]" : "text-slate-500"
                }`}
              >
                {filterActive ? "LASER ACTIVE" : "OFFLINE"}
              </div>
              <div className="text-[11px] text-slate-400">
                {filterActive ? "Turbidity · ΔP · Debit · Optik" : "Tanpa deteksi real-time"}
              </div>
            </div>

            <div className="keynote-card rounded-2xl p-4">
              <div className="font-[family-name:var(--font-mono)] text-[9.5px] text-slate-400 uppercase">
                KUALITAS OUTLET
              </div>
              <div
                className={`mt-1 font-[family-name:var(--font-display)] text-3xl font-bold uppercase ${
                  filterActive ? "text-[#34d399]" : "text-[#fb7185]"
                }`}
              >
                {filterActive ? "AMAN BAKU MUTU" : "TERCEMAR"}
              </div>
              <div className="text-[11px] text-slate-400">
                {highFlow ? "Mode beban puncak IPAL" : "Mode operasi harian"}
              </div>
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Ultra-Clean Scope Boundary */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-4">
          <div className="keynote-card rounded-2xl p-5 border-l-2 border-l-[#10b981] flex-1 flex flex-col justify-center">
            <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.16em] text-[#34d399] uppercase mb-3">
              <CheckCircle2 className="w-4 h-4" /> IN-SCOPE (DIKERJAKAN)
            </div>
            <ul className="space-y-2.5 text-sm text-slate-200">
              <li>• Desain konsep filtrasi (&ge; 3 alternatif) &amp; IoT</li>
              <li>• Engine simulasi digital &amp; dashboard visual</li>
              <li>• Studi kelayakan NPV, IRR, ROI &amp; 5-Yr TCO</li>
              <li>• Independent Technical Review (EXT-01)</li>
            </ul>
          </div>

          <div className="keynote-card rounded-2xl p-5 border-l-2 border-l-[#f43f5e] flex-1 flex flex-col justify-center">
            <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.16em] text-[#fda4af] uppercase mb-3">
              <XCircle className="w-4 h-4" /> OUT-OF-SCOPE (DILARANG)
            </div>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>• <strong>TIDAK</strong> ada pengadaan membran/sensor fisik</li>
              <li>• <strong>TIDAK</strong> ada konstruksi atau instalasi IPAL</li>
              <li>• <strong>TIDAK</strong> ada uji lab basah lapangan</li>
            </ul>
          </div>

          <button
            type="button"
            onClick={onOpenQa}
            className="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-[#38bdf8]/15 border border-white/10 font-[family-name:var(--font-mono)] text-[11px] text-[#38bdf8] flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            <Droplets className="w-4 h-4" /> Buka Arsitektur 5-Layer &amp; Kriteria Sukses (D)
          </button>
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 04 — DELIVERABLE 1: PROJECT CHARTER & INTERACTIVE MILESTONE TRACK
   ============================================================================ */
export function Slide04Charter({ meta }) {
  const [activeM, setActiveM] = useState(0);
  const currentM = MILESTONES[activeM];

  return (
    <SlideShell
      bg={meta.bg}
      bgOpacity={0.16}
      code={meta.code}
      tag={meta.tag}
      title="PROJECT CHARTER &"
      accentWord="7 Milestones"
      rightSlot={
        <span className="font-[family-name:var(--font-mono)] text-[11px] px-3.5 py-1 rounded-full bg-[#10b981]/15 border border-[#10b981]/40 text-[#34d399]">
          ✓ APPROVED BY SPN-01 · STC-01 · PM
        </span>
      }
    >
      <div className="flex-1 min-h-0 flex flex-col justify-between gap-6">
        {/* Top 4 Minimalist Mandate Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              k: "MANDAT UTAMA",
              v: "Desain & Simulasi",
              d: "Paket konsep filtrasi mikroplastik + IoT dan studi kelayakan siap keputusan DLH.",
              c: "#38bdf8",
            },
            {
              k: "5 DELIVERABLES",
              v: "Terintegrasi 100%",
              d: "Charter, WBS & Gantt, Cost & NPV/IRR, Org/RACI/Levelling, dan Risk Register.",
              c: "#22d3ee",
            },
            {
              k: "PAGU & DURASI",
              v: "Rp180 Jt · 24 Mgg",
              d: "WBS Rp165 Jt + Reserve Rp15 Jt. 14 Sep 2026 sampai 28 Feb 2027.",
              c: "#818cf8",
            },
            {
              k: "OTORITAS SIGN-OFF",
              v: "3 Pihak Kunci",
              d: "SPN-01 (Sponsor DLH), Dr. I Ketut A. Enriko (Steering), & Muh. Ichsan (PM).",
              c: "#10b981",
            },
          ].map((card) => (
            <div key={card.k} className="keynote-card rounded-2xl p-5 flex flex-col justify-between">
              <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.16em] text-slate-400 uppercase">
                {card.k}
              </div>
              <div
                className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold uppercase leading-tight"
                style={{ color: card.c }}
              >
                {card.v}
              </div>
              <p className="mt-2.5 text-xs sm:text-[13px] text-slate-300 leading-relaxed">{card.d}</p>
            </div>
          ))}
        </div>

        {/* Bottom Interactive Horizontal Milestone Track */}
        <div className="keynote-card rounded-2xl p-6 flex-1 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.18em] text-[#38bdf8] uppercase">
              LINTASAN 7 MILESTONES PENGUNCI (KLIK M1 – M7)
            </span>
            <span className="font-[family-name:var(--font-mono)] text-xs text-slate-400">
              MINGGU {currentM.week} · {currentM.date}
            </span>
          </div>

          {/* Interactive Track Line */}
          <div className="relative my-5 px-2">
            <div className="absolute left-6 right-6 top-5 h-0.5 bg-white/12" />
            <div
              className="absolute left-6 top-5 h-0.5 bg-gradient-to-r from-[#38bdf8] to-[#10b981] transition-all duration-500"
              style={{ width: `calc(${(activeM / (MILESTONES.length - 1)) * 100}% - 12px)` }}
            />
            <div className="relative z-10 grid grid-cols-7 gap-2">
              {MILESTONES.map((m, idx) => {
                const isSelected = idx === activeM;
                const isPassed = idx < activeM;
                return (
                  <button
                    key={m.code}
                    type="button"
                    onClick={() => setActiveM(idx)}
                    className="flex flex-col items-center group cursor-pointer"
                  >
                    <span
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-[family-name:var(--font-mono)] text-xs font-bold border transition-all duration-300 ${
                        isSelected
                          ? "bg-[#38bdf8] text-black border-[#38bdf8] scale-115 shadow-[0_0_24px_rgba(56,189,248,0.75)]"
                          : isPassed
                            ? "bg-[#0d2238] text-[#38bdf8] border-[#38bdf8]/60"
                            : "bg-[#080d18] text-slate-300 border-white/20 group-hover:border-[#38bdf8]/60"
                      }`}
                    >
                      {m.code}
                    </span>
                    <span className="mt-2 font-[family-name:var(--font-mono)] text-[10px] text-slate-400">
                      W{m.week}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Milestone Spotlight Readout */}
          <div className="rounded-xl bg-white/[0.03] border border-[#38bdf8]/30 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#38bdf8] uppercase">
                GERBANG {currentM.code} · TARGET MINGGU {currentM.week} ({currentM.date})
              </div>
              <div className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold uppercase text-white">
                {currentM.name}
              </div>
              <p className="mt-1 text-sm text-slate-300">{currentM.desc}</p>
            </div>
            <span className="shrink-0 font-[family-name:var(--font-mono)] text-[11px] px-3.5 py-1.5 rounded-full bg-[#38bdf8]/15 border border-[#38bdf8]/40 text-[#7dd3fc]">
              GATE {activeM + 1} / 7
            </span>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
