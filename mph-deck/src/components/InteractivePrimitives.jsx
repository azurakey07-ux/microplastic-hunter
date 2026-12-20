import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ScrollCountUp } from "./CinemaPrimitives";

export const AnimatedNumber = ScrollCountUp;

/* ============================================================================
   1. PRESENTER VIRTUAL LASER POINTER ONLY (Toggle via L key or Menu)
   Zero permanent cursor flashlight gimmick!
   ============================================================================ */
export function CursorGlowAndLaser({ laserMode }) {
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    if (!laserMode) return;
    let rafId = null;
    let mx = -200;
    let my = -200;

    const flush = () => {
      rafId = null;
      if (ringRef.current) {
        ringRef.current.style.opacity = "1";
        ringRef.current.style.transform = `translate3d(${(mx - 14).toFixed(1)}px, ${(my - 14).toFixed(1)}px, 0)`;
      }
      if (dotRef.current) {
        dotRef.current.style.opacity = "1";
        dotRef.current.style.transform = `translate3d(${(mx - 4).toFixed(1)}px, ${(my - 4).toFixed(1)}px, 0)`;
      }
    };

    const onMove = (e) => {
      if (e.pointerType === "touch") return;
      mx = e.clientX;
      my = e.clientY;
      if (!rafId) rafId = requestAnimationFrame(flush);
    };

    const onLeave = () => {
      if (ringRef.current) ringRef.current.style.opacity = "0";
      if (dotRef.current) dotRef.current.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [laserMode]);

  if (!laserMode) return null;

  return createPortal(
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      <div
        ref={ringRef}
        className="mph-gpu fixed top-0 left-0 rounded-full border border-[#C6F572]/70"
        style={{ width: 28, height: 28, opacity: 0 }}
      />
      <div
        ref={dotRef}
        className="mph-gpu fixed top-0 left-0 rounded-full bg-[#C6F572]"
        style={{ width: 8, height: 8, opacity: 0 }}
      />
    </div>,
    document.body
  );
}

/* ============================================================================
   2. SUBTLE AMBIENT MOTES CANVAS (Warm cream dust, zero sci-fi network lines!)
   ============================================================================ */
export function AmbientHydroCanvas({ density = 18 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = null;
    let visible = true;

    const resize = () => {
      canvas.width = Math.min(1280, canvas.offsetWidth || 960);
      canvas.height = Math.min(720, canvas.offsetHeight || 540);
    };
    resize();
    window.addEventListener("resize", resize);

    const obs = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    obs.observe(canvas);

    const pts = Array.from({ length: density }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.14,
      vy: -0.08 - Math.random() * 0.16,
      r: 0.9 + Math.random() * 1.4,
      a: 0.12 + Math.random() * 0.25,
    }));

    const render = () => {
      if (visible) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (const p of pts) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -8) p.y = canvas.height + 8;
          if (p.x < -8) p.x = canvas.width + 8;
          if (p.x > canvas.width + 8) p.x = -8;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(244, 241, 234, ${p.a})`;
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      obs.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none select-none opacity-60"
    />
  );
}

/* ============================================================================
   3. QUIET EDITORIAL OPENING VEIL (Zero sci-fi radar, zero ping rings!)
   ============================================================================ */
export function OpticalEntranceCurtain({ onDone }) {
  const [phase, setPhase] = useState("hold");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("fade"), 320);
    const t2 = setTimeout(() => {
      setPhase("gone");
      onDone?.();
    }, 820);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onDone]);

  if (phase === "gone") return null;

  return createPortal(
    <div
      onClick={() => {
        setPhase("gone");
        onDone?.();
      }}
      className={`fixed inset-0 z-[9998] bg-[#132627] flex flex-col items-center justify-center transition-opacity duration-500 cursor-pointer ${
        phase === "fade" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="text-center space-y-2">
        <div className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl text-[#F4F1EA] tracking-tight">
          Microplastic Hunter
        </div>
        <div className="font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.2em] text-[#92A096]">
          MPH-2026-01
        </div>
      </div>
    </div>,
    document.body
  );
}
