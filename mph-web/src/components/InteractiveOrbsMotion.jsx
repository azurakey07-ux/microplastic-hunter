import React, { useEffect, useRef } from "react";
import { Sparkles } from "lucide-react";

const ORBS = [
  {
    id: "realtime",
    index: "01",
    title: "Real-Time Optical",
    subtitle: "Partikel mikroplastik langsung bereaksi & berpendar terhadap sorotan sensor optik saat kursor melintas.",
    mode: "repel",
    accent: "#38bdf8",
  },
  {
    id: "damped",
    index: "02",
    title: "Staged Membrane Damping",
    subtitle: "Filtrasi 3 tahap (100 µm → 25 µm → 0.1 µm) meredam energi partikel secara inersial tanpa gejolak tekanan.",
    mode: "damp",
    accent: "#10b981",
  },
  {
    id: "predictive",
    index: "03",
    title: "CR-01 Harmonic Scan",
    subtitle: "Pemindaian UV-Vis parametrik menyelaraskan partikel ke orbit evaluasi fouling sebelum ΔP melewati ambang.",
    mode: "orbit",
    accent: "#f59e0b",
  },
];

function PhysicsOrb({ orb }) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: -999, y: -999, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const size = 240;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = size / 2;
    const cy = size / 2;
    const radius = 94;

    const dots = Array.from({ length: 28 }, (_, i) => {
      const angle = (i / 28) * Math.PI * 2 + (i % 3) * 0.25;
      const dist = 20 + ((i * 19) % 62);
      const bx = cx + Math.cos(angle) * dist;
      const by = cy + Math.sin(angle) * dist;
      return {
        x: bx,
        y: by,
        bx,
        by,
        vx: 0,
        vy: 0,
        r: 2.2 + (i % 3) * 1.1,
        angle,
        dist,
      };
    });

    let rafId;
    let tick = 0;

    const render = () => {
      tick += 0.018;
      ctx.clearRect(0, 0, size, size);

      // Outer hairline circle (Zajno signature minimal ring)
      ctx.strokeStyle = pointerRef.current.active ? orb.accent : "rgba(253, 252, 250, 0.26)";
      ctx.lineWidth = pointerRef.current.active ? 1.5 : 1;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Subtle crosshair hairlines
      ctx.strokeStyle = "rgba(253, 252, 250, 0.06)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - radius, cy);
      ctx.lineTo(cx + radius, cy);
      ctx.moveTo(cx, cy - radius);
      ctx.lineTo(cx, cy + radius);
      ctx.stroke();

      // Optional harmonic scan ring for CR-01 orb
      if (orb.mode === "orbit") {
        const scanR = 26 + ((Math.sin(tick * 1.6) + 1) / 2) * (radius - 30);
        ctx.strokeStyle = "rgba(245, 158, 11, 0.35)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(cx, cy, scanR, 0, Math.PI * 2);
        ctx.stroke();
      }

      const ptr = pointerRef.current;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        let tx = d.bx + Math.cos(tick * 0.9 + i) * 4;
        let ty = d.by + Math.sin(tick * 1.1 + i) * 4;

        if (orb.mode === "orbit") {
          const speed = ptr.active ? 1.6 : 0.45;
          const a = d.angle + tick * speed;
          const targetDist = ptr.active ? 44 + (i % 4) * 11 : d.dist;
          tx = cx + Math.cos(a) * targetDist;
          ty = cy + Math.sin(a) * targetDist;
        }

        if (ptr.active && (orb.mode === "repel" || orb.mode === "damp")) {
          const dx = d.x - ptr.x;
          const dy = d.y - ptr.y;
          const dist = Math.hypot(dx, dy) || 1;
          const influence = orb.mode === "repel" ? 72 : 52;
          if (dist < influence) {
            const force = ((influence - dist) / influence) * (orb.mode === "repel" ? 5.5 : 1.4);
            d.vx += (dx / dist) * force;
            d.vy += (dy / dist) * force;
          }
        }

        const spring = orb.mode === "damp" ? 0.025 : 0.085;
        const friction = orb.mode === "damp" ? 0.86 : 0.78;
        d.vx = (d.vx + (tx - d.x) * spring) * friction;
        d.vy = (d.vy + (ty - d.y) * spring) * friction;
        d.x += d.vx;
        d.y += d.vy;

        // Clamp inside circle
        const fromCenter = Math.hypot(d.x - cx, d.y - cy);
        if (fromCenter > radius - 8) {
          const ratio = (radius - 8) / fromCenter;
          d.x = cx + (d.x - cx) * ratio;
          d.y = cy + (d.y - cy) * ratio;
        }

        const speedMag = Math.hypot(d.vx, d.vy);
        ctx.fillStyle = speedMag > 1.2 || ptr.active ? orb.accent : "rgba(253, 252, 250, 0.72)";
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r + Math.min(1.6, speedMag * 0.25), 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(rafId);
  }, [orb]);

  const handleMove = (e) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    pointerRef.current = {
      x: ((clientX - rect.left) / rect.width) * 240,
      y: ((clientY - rect.top) / rect.height) * 240,
      active: true,
    };
  };

  const handleLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <div className="group linear-card rounded-2xl p-6 flex flex-col items-center text-center transition-all duration-300 hover:border-[#fdfcfa]/40">
      <div className="w-full flex items-center justify-between font-[family-name:var(--font-mono)] text-[10px] text-[#a3a3ad] mb-2">
        <span>PRINCIPLE {orb.index}</span>
        <span className="text-[10px]" style={{ color: orb.accent }}>
          INTERACTIVE
        </span>
      </div>

      <div
        className="relative my-2 cursor-crosshair select-none touch-none"
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        onTouchMove={handleMove}
        onTouchEnd={handleLeave}
      >
        <canvas ref={canvasRef} className="w-[210px] h-[210px] sm:w-[230px] sm:h-[230px] block" />
      </div>

      <h4 className="font-[family-name:var(--font-display)] text-xl font-bold uppercase tracking-wider text-[#fdfcfa] mt-2">
        {orb.title}
      </h4>
      <p className="text-xs text-[#a3a3ad] leading-relaxed mt-1.5 max-w-[270px]">
        {orb.subtitle}
      </p>
    </div>
  );
}

export default function InteractiveOrbsMotion() {
  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs text-[#38bdf8] tracking-[0.18em] mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>MOTION GRAPHIC 03 // KINETIC CURSOR-PHYSICS PRINCIPLES</span>
          </div>
          <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold uppercase tracking-wide text-[#fdfcfa]">
            RESPON REAL-TIME VS REDAMAN MEMBRAN{" "}
            <span className="font-[family-name:var(--font-serif)] italic font-normal normal-case text-[#fdfcfa]/80">
              — gerakkan kursor di dalam lingkaran
            </span>
          </h3>
        </div>
        <span className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.14em] text-[#a3a3ad]">
          HOVER / DRAG PARTICLE FIELD
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {ORBS.map((orb) => (
          <PhysicsOrb key={orb.id} orb={orb} />
        ))}
      </div>
    </div>
  );
}
