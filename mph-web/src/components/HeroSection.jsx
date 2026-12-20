import React, { useEffect, useRef } from "react";
import { ArrowDownRight, ChevronDown, Activity, Play, Presentation } from "lucide-react";
import { useCountUp } from "../hooks/useCountUp";
import { playTick } from "../utils/microSound";

export default function HeroSection({ onStartPresentation }) {
  const particleCanvasRef = useRef(null);
  const weeksCount = useCountUp(24, 900, 0);
  const budgetCount = useCountUp(180.0, 1100, 1);
  const teamCount = useCountUp(5, 700, 0);
  const npvCount = useCountUp(130.37, 1250, 2);

  const HERO_STATS = [
    { label: "PROJECT DURATION", value: `${weeksCount} WEEKS`, sub: "14 SEP 2026 — 28 FEB 2027" },
    { label: "APPROVED BUDGET", value: `RP ${budgetCount.toFixed(1)}M`, sub: "WBS RP165M + RESERVE RP15M" },
    { label: "PROJECT TEAM", value: `${teamCount} PERSONNEL`, sub: "4 INTERNAL + 1 EXTERNAL EXT-01" },
    { label: "SIMULATED BASELINE NPV", value: `+RP ${npvCount.toFixed(2)}M`, sub: "IRR 20.27% // PAYBACK 3.09 YR" },
  ];

  useEffect(() => {
    const canvas = particleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const resize = () => {
      if (!canvas) return;
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);

    const specks = Array.from({ length: 44 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: -0.22 - Math.random() * 0.4,
      vy: (Math.random() - 0.5) * 0.16,
      r: Math.random() * 1.4 + 0.5,
      a: Math.random() * 0.42 + 0.14,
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
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-black border-b border-[#fdfcfa]/15"
    >
      {/* Full-Bleed Crisp 2K HD Hero Render (Zero Scale Blur, Zero Grain Noise) */}
      <div
        className="absolute inset-0 bg-cover bg-right lg:bg-center bg-no-repeat"
        style={{ backgroundImage: "url('./images/hero-filtration.jpg')" }}
      />
      {/* Directional contrast gradient into pure OLED black */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/55" />

      {/* Subtle Ambient Micro-Particle Motion Layer */}
      <canvas ref={particleCanvasRef} className="absolute inset-0 pointer-events-none z-[1] opacity-75" />

      {/* Zajno Signature Minimal Hairline Horizon + Centered Focal Ring (Clean Black Sky Above Sensor) */}
      <div
        aria-hidden="true"
        className="hidden lg:flex items-center justify-end absolute inset-x-0 top-[18%] z-[2] pointer-events-none px-12"
      >
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#fdfcfa]/12 to-[#fdfcfa]/25" />
        <div className="relative shrink-0 w-24 h-24 rounded-full border border-[#fdfcfa]/30 flex items-center justify-center backdrop-blur-[2px] mr-8">
          <div className="w-2.5 h-2.5 rounded-full bg-[#fdfcfa] shadow-[0_0_16px_rgba(56,189,248,0.8)]" />
          <span className="absolute -bottom-6 font-[family-name:var(--font-mono)] text-[9px] tracking-[0.22em] text-[#fdfcfa]/55 whitespace-nowrap">
            0.1 µm OPTICAL FOCUS
          </span>
        </div>
      </div>

      {/* Top Safe Clearance & Main Content Block */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-6 lg:px-12 pt-28 sm:pt-28 lg:pt-24 pb-6 lg:pb-10 flex flex-col justify-start sm:justify-end flex-1">
        <div className="max-w-3xl space-y-3.5 sm:space-y-4 lg:space-y-5">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#fdfcfa]/22 bg-[#0c0b0b]/70 backdrop-blur-md">
            <Activity className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" />
            <span className="font-[family-name:var(--font-mono)] text-[10px] sm:text-[11px] tracking-[0.14em] sm:tracking-[0.18em] text-[#fdfcfa]/90 uppercase leading-snug">
              TELKOM UNIVERSITY • TUGAS BESAR MANAJEMEN PROYEK • KELOMPOK 5
            </span>
          </div>

          <div>
            <h1 className="font-[family-name:var(--font-display)] text-5xl sm:text-6xl lg:text-[78px] font-extrabold tracking-[0.05em] leading-[0.92] uppercase text-[#fdfcfa]">
              MICROPLASTIC
              <br />
              HUNTER
            </h1>
            <p className="font-[family-name:var(--font-serif)] italic text-xl sm:text-2xl lg:text-[28px] text-[#fdfcfa]/80 mt-2.5 leading-snug">
              Engineering feasibility through kinetic clarity — before physical fabrication.
            </p>
          </div>

          <p className="text-sm sm:text-base text-[#fdfcfa]/80 max-w-2xl font-light leading-relaxed tracking-wide">
            <span className="font-[family-name:var(--font-mono)] text-xs text-[#38bdf8] block mb-1 tracking-[0.18em]">
              PROJECT ID: MPH-2026-01 // INTEGRATED PROJECT PLAN (BASELINE v1.0)
            </span>
            Studi kelayakan, desain konseptual, dan simulasi digital sistem filtrasi serta pemantauan IoT mikroplastik pada efluen IPAL komunal regional.
          </p>

          <div className="inline-block border-l-2 border-[#38bdf8] pl-3.5 py-1 bg-[#0c0b0b]/50">
            <p className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.12em] text-[#a3a3ad] uppercase">
              SCOPE NOTE: KONSEPTUAL & SIMULASI DIGITAL — TANPA FABRIKASI / INSTALASI ALAT FISIK
            </p>
          </div>

          {/* Refined Pill CTAs */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-3.5 pt-1">
            <a
              href="#charter"
              onMouseEnter={() => playTick("hover")}
              onClick={() => playTick("click")}
              className="spacex-btn spacex-btn-pill px-6 sm:px-7 py-2.5 sm:py-3.5 text-[11px] sm:text-xs"
            >
              <span>EXPLORE PROJECT PLAN (01 CHARTER)</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>
            <a
              href="#digital-twin"
              onMouseEnter={() => playTick("hover")}
              onClick={() => playTick("click")}
              className="spacex-btn spacex-btn-pill px-5 sm:px-6 py-2.5 sm:py-3.5 text-[11px] sm:text-xs border-[#fdfcfa]/40 text-[#fdfcfa]"
            >
              <Play className="w-3.5 h-3.5" />
              <span>DIGITAL TWIN LAB</span>
            </a>
            {onStartPresentation && (
              <button
                type="button"
                onMouseEnter={() => playTick("hover")}
                onClick={() => {
                  playTick("click");
                  onStartPresentation();
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 sm:py-3 rounded-full border border-[#38bdf8]/55 bg-[#38bdf8]/12 text-[#38bdf8] hover:bg-[#38bdf8] hover:text-[#0c0b0b] transition-all font-[family-name:var(--font-mono)] text-[11px] tracking-[0.12em] uppercase cursor-pointer"
              >
                <Presentation className="w-3.5 h-3.5" />
                <span>MODE PRESENTASI SIDANG</span>
              </button>
            )}
          </div>
        </div>

        {/* Bottom Telemetry Bar */}
        <div className="mt-8 lg:mt-10 pt-5 border-t border-[#fdfcfa]/15 grid grid-cols-2 lg:grid-cols-4 gap-5 items-end">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.18em] text-[#a3a3ad]">
                {stat.label}
              </div>
              <div className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-[0.06em] text-[#fdfcfa]">
                {stat.value}
              </div>
              <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.1em] text-[#38bdf8]/90">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <a
        href="#charter"
        aria-label="Scroll ke Project Charter"
        className="relative z-10 mx-auto mb-5 text-[#fdfcfa]/55 hover:text-[#fdfcfa] transition animate-bounce"
      >
        <ChevronDown className="w-6 h-6" />
      </a>
    </section>
  );
}
