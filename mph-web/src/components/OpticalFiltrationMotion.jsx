import React, { useEffect, useRef, useState } from "react";
import { Radio, Zap, AlertTriangle, Cpu } from "lucide-react";

const MODES = {
  optimis: {
    id: "optimis",
    label: "OPTIMIS (92%)",
    removalRate: 0.92,
    flowSpeed: 1.55,
    foulingLevel: 0.14,
    turbidity: "0.7 NTU",
    pressureDrop: "0.42 bar",
    energy: "0.28 kWh/m³",
    accent: "#10b981",
    crScan: false,
  },
  moderat: {
    id: "moderat",
    label: "MODERAT BASELINE (85%)",
    removalRate: 0.85,
    flowSpeed: 1.25,
    foulingLevel: 0.35,
    turbidity: "1.4 NTU",
    pressureDrop: "0.68 bar",
    energy: "0.36 kWh/m³",
    accent: "#38bdf8",
    crScan: false,
  },
  pesimis: {
    id: "pesimis",
    label: "PESIMIS / FOULING (72%)",
    removalRate: 0.72,
    flowSpeed: 0.85,
    foulingLevel: 0.82,
    turbidity: "3.9 NTU",
    pressureDrop: "1.45 bar",
    energy: "0.54 kWh/m³",
    accent: "#ef4444",
    crScan: false,
  },
  cr01: {
    id: "cr01",
    label: "CR-01: UV-VIS PREDICTIVE AI",
    removalRate: 0.90,
    flowSpeed: 1.38,
    foulingLevel: 0.28,
    turbidity: "0.9 NTU",
    pressureDrop: "0.51 bar",
    energy: "0.31 kWh/m³",
    accent: "#f59e0b",
    crScan: true,
  },
};

const POLYMERS = ["PE", "PP", "PET", "PVC"];

export default function OpticalFiltrationMotion() {
  const canvasRef = useRef(null);
  const [modeKey, setModeKey] = useState("moderat");
  const modeRef = useRef(MODES.moderat);
  const [liveStats, setLiveStats] = useState({ influent: 148, captured: 126, effluent: 22 });

  useEffect(() => {
    modeRef.current = MODES[modeKey];
  }, [modeKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId;
    let width = 960;
    let height = 380;

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(260, Math.floor(rect.width));
      height = 380;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);
    let ro;
    if (typeof ResizeObserver !== "undefined" && canvas.parentElement) {
      ro = new ResizeObserver(resize);
      ro.observe(canvas.parentElement);
    }

    // Initialize simulated microplastic particles
    const spawnParticle = (startX = null) => {
      const polymer = POLYMERS[Math.floor(Math.random() * POLYMERS.length)];
      const size = Math.random() * 2.6 + 1.2;
      const stageTarget = Math.random();
      return {
        x: startX !== null ? startX : Math.random() * (width * 0.25),
        y: 62 + Math.random() * (height - 124),
        vx: 0.8 + Math.random() * 1.1,
        vy: (Math.random() - 0.5) * 0.35,
        size,
        polymer,
        stageTarget,
        trapped: false,
        trapAlpha: 1,
        flash: 0,
      };
    };

    const particles = Array.from({ length: 135 }, () => spawnParticle(Math.random() * 900));

    let tick = 0;
    let detectedCount = 0;
    let passedCount = 0;

    const render = () => {
      tick += 0.016;
      const m = modeRef.current;

      // Deep space background with subtle trail
      ctx.fillStyle = "rgba(3, 5, 10, 0.34)";
      ctx.fillRect(0, 0, width, height);

      // Chamber boundaries
      const compact = width < 600;
      const padX = compact ? 14 : 28;
      const topY = 46;
      const botY = height - 46;
      const chamberW = width - padX * 2;
      const s1X = padX + chamberW * 0.28;
      const s2X = padX + chamberW * 0.50;
      const s3X = padX + chamberW * 0.72;
      const laserInX = padX + chamberW * 0.14;
      const laserOutX = padX + chamberW * 0.86;

      // Subtle laminar stream lines
      ctx.strokeStyle = "rgba(56, 189, 248, 0.05)";
      ctx.lineWidth = 1;
      for (let sy = topY + 24; sy < botY; sy += 32) {
        ctx.beginPath();
        ctx.moveTo(padX, sy);
        for (let sx = padX; sx <= width - padX; sx += 24) {
          ctx.lineTo(sx, sy + Math.sin(sx * 0.02 - tick * 2 + sy) * 2.2);
        }
        ctx.stroke();
      }

      // Outer chamber wireframe
      ctx.strokeStyle = "rgba(240, 240, 250, 0.18)";
      ctx.lineWidth = 1.2;
      ctx.strokeRect(padX, topY, chamberW, botY - topY);

      // Draw 3 Filtration Stages
      const drawStage = (x, label, pore, fouling = 0) => {
        ctx.save();
        ctx.strokeStyle = fouling > 0.6 ? "rgba(239, 68, 68, 0.75)" : "rgba(240, 240, 250, 0.45)";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(x, topY);
        ctx.lineTo(x, botY);
        ctx.stroke();
        ctx.setLineDash([]);

        // Mesh core glow
        const grad = ctx.createLinearGradient(x - 10, 0, x + 10, 0);
        const col = fouling > 0.6 ? `rgba(239, 68, 68, ${0.15 + fouling * 0.2})` : `rgba(56, 189, 248, ${0.08 + fouling * 0.12})`;
        grad.addColorStop(0, "transparent");
        grad.addColorStop(0.5, col);
        grad.addColorStop(1, "transparent");
        ctx.fillStyle = grad;
        ctx.fillRect(x - 12, topY + 1, 24, botY - topY - 2);

        // Labels
        ctx.fillStyle = "rgba(240, 240, 250, 0.75)";
        ctx.font = compact ? "600 9px 'JetBrains Mono', monospace" : "600 10px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.fillText(label, x, topY - 16);
        ctx.fillStyle = "rgba(56, 189, 248, 0.85)";
        ctx.font = compact ? "400 8.5px 'JetBrains Mono', monospace" : "400 9px 'JetBrains Mono', monospace";
        ctx.fillText(pore, x, topY - 5);
        ctx.restore();
      };

      drawStage(s1X, compact ? "STG 1" : "STAGE 1: SCREEN", "100 µm", m.foulingLevel * 0.25);
      drawStage(s2X, compact ? "STG 2" : "STAGE 2: MULTI-MEDIA", "25 µm", m.foulingLevel * 0.5);
      drawStage(s3X, compact ? "STG 3: UF" : "STAGE 3: ULTRAFILTRATION", "0.1 µm", m.foulingLevel);

      // Dual Optical Laser Scattering Beams (Inspired by Image 3!)
      const drawLaser = (lx, label, colorStr, offsetPhase = 0) => {
        const emitY = topY;
        const spread = 24 + Math.sin(tick * 2.5 + offsetPhase) * 6;
        const grad = ctx.createLinearGradient(lx, emitY, lx, botY);
        grad.addColorStop(0, colorStr);
        grad.addColorStop(1, "rgba(56, 189, 248, 0.03)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(lx - 2, emitY);
        ctx.lineTo(lx + 2, emitY);
        ctx.lineTo(lx + spread, botY);
        ctx.lineTo(lx - spread, botY);
        ctx.closePath();
        ctx.fill();

        // Sharp laser core lines
        ctx.strokeStyle = colorStr;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(lx, emitY);
        ctx.lineTo(lx - spread * 0.55, botY);
        ctx.moveTo(lx, emitY);
        ctx.lineTo(lx + spread * 0.55, botY);
        ctx.stroke();

        // Emitter lens housing
        ctx.fillStyle = "#f0f0fa";
        ctx.beginPath();
        ctx.arc(lx, emitY, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "rgba(240, 240, 250, 0.8)";
        ctx.font = "600 9px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.fillText(label, lx, botY + 18);
      };

      drawLaser(laserInX, compact ? "OPTICAL IN" : "OPTICAL SENSOR A (INFLUENT)", "rgba(56, 189, 248, 0.28)", 0);
      drawLaser(laserOutX, compact ? "OPTICAL OUT" : "OPTICAL SENSOR B (EFFLUENT)", "rgba(16, 185, 129, 0.28)", 1.5);

      // Optional CR-01 UV-Vis Sweeping Predictive Scan Line
      if (m.crScan) {
        const scanX = s2X + ((Math.sin(tick * 1.8) + 1) / 2) * (s3X - s2X + 36);
        ctx.strokeStyle = "rgba(245, 158, 11, 0.9)";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(scanX, topY + 2);
        ctx.lineTo(scanX, botY - 2);
        ctx.stroke();
        ctx.fillStyle = "#f59e0b";
        ctx.font = "700 9px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.fillText("CR-01 UV-VIS SCAN", scanX, botY + 32);
      }

      // Update & Draw Microplastic Particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!p.trapped) {
          p.x += p.vx * m.flowSpeed;
          p.y += p.vy + Math.sin(tick * 3 + i) * 0.15;
          if (p.y < topY + 8) p.y = topY + 8;
          if (p.y > botY - 8) p.y = botY - 8;

          // Check laser crossing flashes
          if (Math.abs(p.x - laserInX) < 12 || Math.abs(p.x - laserOutX) < 12) {
            p.flash = 1;
          } else {
            p.flash *= 0.88;
          }

          // Stage interception logic matching removalRate
          if (p.x >= s1X - 3 && p.x <= s1X + 4 && p.stageTarget < m.removalRate * 0.35) {
            p.trapped = true;
            p.x = s1X - 2;
            detectedCount++;
          } else if (p.x >= s2X - 3 && p.x <= s2X + 4 && p.stageTarget < m.removalRate * 0.72) {
            p.trapped = true;
            p.x = s2X - 2;
            detectedCount++;
          } else if (p.x >= s3X - 3 && p.x <= s3X + 4 && p.stageTarget < m.removalRate) {
            p.trapped = true;
            p.x = s3X - 2;
            detectedCount++;
          }

          // Respawn at influent after leaving chamber
          if (p.x > width - padX) {
            passedCount++;
            Object.assign(p, spawnParticle(padX + 2));
          }
        } else {
          p.trapAlpha -= 0.012;
          if (p.trapAlpha <= 0) {
            Object.assign(p, spawnParticle(padX + 2));
          }
        }

        // Render particle
        const alpha = p.trapped ? p.trapAlpha : 0.72 + p.flash * 0.28;
        ctx.fillStyle = p.trapped
          ? `rgba(245, 158, 11, ${alpha})`
          : p.flash > 0.25
          ? `rgba(240, 240, 250, ${alpha})`
          : `rgba(56, 189, 248, ${alpha})`;

        ctx.beginPath();
        if (p.polymer === "PE") {
          // Micro-fiber line
          ctx.strokeStyle = ctx.fillStyle;
          ctx.lineWidth = 1.4;
          ctx.moveTo(p.x - 3, p.y - 1);
          ctx.lineTo(p.x + 3, p.y + 1.5);
          ctx.stroke();
        } else {
          ctx.arc(p.x, p.y, p.size + p.flash * 1.4, 0, Math.PI * 2);
          ctx.fill();
        }

        if (p.flash > 0.45 && !p.trapped) {
          ctx.strokeStyle = `rgba(56, 189, 248, ${p.flash * 0.65})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size + 5, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Periodically sync UI stats cleanly
      if (Math.floor(tick * 60) % 45 === 0) {
        const inf = 145 + Math.floor(Math.sin(tick) * 4);
        const eff = Math.max(8, Math.round(inf * (1 - m.removalRate)));
        setLiveStats({ influent: inf, captured: inf - eff, effluent: eff });
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      window.removeEventListener("resize", resize);
      if (ro) ro.disconnect();
      cancelAnimationFrame(animId);
    };
  }, []);

  const current = MODES[modeKey];

  return (
    <div className="telemetry-panel rounded-2xl p-5 sm:p-6 lg:p-8 space-y-6">
      {/* Header + Mode Selector */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#f0f0fa]/15 pb-5">
        <div>
          <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs text-[#38bdf8] tracking-[0.18em] mb-1">
            <Radio className="w-4 h-4 animate-pulse shrink-0" />
            <span>MOTION GRAPHIC 01 // OPTICAL LASER PARTICLE INTERCEPTION (REF: HERO SENSOR MODULE)</span>
          </div>
          <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold uppercase tracking-wide">
            SIMULASI DINAMIKA FILTRASI MIKROPLASTIK & DETEKSI OPTIK
          </h3>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 shrink-0 w-full lg:w-auto">
          {Object.values(MODES).map((m) => (
            <button
              key={m.id}
              onClick={() => setModeKey(m.id)}
              className={`min-h-[42px] px-2.5 py-2 font-[family-name:var(--font-mono)] text-[10px] sm:text-[11px] leading-tight text-center flex items-center justify-center border transition cursor-pointer whitespace-normal ${
                modeKey === m.id
                  ? "bg-[#f0f0fa] text-[#000000] border-[#f0f0fa] font-bold"
                  : "bg-[#0a0c12] text-[#f0f0fa]/80 border-[#f0f0fa]/25 hover:border-[#f0f0fa]"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Live 60FPS Canvas Chamber with Non-Overlapping Telemetry Bar */}
      <div className="border border-[#f0f0fa]/15 bg-[#020306] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 bg-black/80 border-b border-[#f0f0fa]/12 font-[family-name:var(--font-mono)] text-[10px]">
          <span className="text-[#a0a0aa]">
            INFLUENT STREAM: PE / PP / PET / PVC (5–500 µm)
          </span>
          <span className="text-[#10b981]">
            DIGITAL TWIN SIMULASI (NON-EMPIRIS)
          </span>
        </div>
        <canvas ref={canvasRef} className="w-full h-[360px] sm:h-[380px] block" />
      </div>

      {/* Synchronized Telemetry Readouts */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="p-3.5 bg-black/70 border border-[#f0f0fa]/15">
          <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a0a0aa]">INFLUENT PARTIKEL</div>
          <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#38bdf8] mt-0.5">
            {liveStats.influent} /L
          </div>
        </div>
        <div className="p-3.5 bg-black/70 border border-[#f0f0fa]/15">
          <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a0a0aa]">EFFLUENT LOLOS</div>
          <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#f0f0fa] mt-0.5">
            {liveStats.effluent} /L
          </div>
        </div>
        <div className="p-3.5 bg-black/70 border border-[#f0f0fa]/15">
          <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a0a0aa]">REMOVAL EFFICIENCY</div>
          <div
            className="font-[family-name:var(--font-display)] text-2xl font-bold mt-0.5"
            style={{ color: current.accent }}
          >
            {(current.removalRate * 100).toFixed(0)}%
          </div>
        </div>
        <div className="p-3.5 bg-black/70 border border-[#f0f0fa]/15">
          <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a0a0aa]">TURBIDITY SENSOR</div>
          <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#f0f0fa] mt-0.5">
            {current.turbidity}
          </div>
        </div>
        <div className="p-3.5 bg-black/70 border border-[#f0f0fa]/15">
          <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a0a0aa] flex items-center gap-1">
            {modeKey === "pesimis" && <AlertTriangle className="w-3 h-3 text-[#ef4444]" />}
            <span>ΔP MEMBRAN</span>
          </div>
          <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#f0f0fa] mt-0.5">
            {current.pressureDrop}
          </div>
        </div>
        <div className="p-3.5 bg-black/70 border border-[#f0f0fa]/15">
          <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a0a0aa] flex items-center gap-1">
            {current.crScan ? <Cpu className="w-3 h-3 text-[#f59e0b]" /> : <Zap className="w-3 h-3 text-[#38bdf8]" />}
            <span>DAYA SPESIFIK (WBS 5.1)</span>
          </div>
          <div className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold text-[#f0f0fa] mt-0.5 whitespace-nowrap">
            {current.energy}
          </div>
        </div>
      </div>
    </div>
  );
}
