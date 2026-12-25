import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight, Eye, Flame, Waves, X } from "lucide-react";
import {
  AmbientCinemaBackdrop,
  KineticHeading,
  ScrollCountUp,
} from "../components/CinemaPrimitives";
import { ChartHeaderBar, ScrollReveal } from "../components/ContraChrome";
import {
  NanofiberTunnelPortal,
  OpticalLensDivePortal,
} from "../components/WorldPortals";
import {
  CHARTER_DATA,
  MILESTONES,
  PROJECT_META,
  TEAM_MEMBERS,
  WBS_ACTIVITIES,
  WBS_PHASES,
} from "../data/projectData";

gsap.registerPlugin(ScrollTrigger);

function smoothScrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__mphLenis) {
    window.__mphLenis.scrollTo(el, { offset: 0, duration: 1.25 });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

const INTRO_AVATARS = {
  "P-01": "./images/v4/avatar-p01-ichsan.jpg",
  "P-02": "./images/v4/avatar-p02-salwa.jpg",
  "P-03": "./images/v4/avatar-p03-balqis.jpg",
  "P-04": "./images/v4/avatar-p04-malika.jpg",
  "EXT-01": "./images/v4/avatar-ext01-reviewer.webp",
};

const SHORT_ROLES = {
  "P-01": "Project Manager",
  "P-02": "Process & Filtration Lead",
  "P-03": "IoT & Simulation Lead",
  "P-04": "Cost, Risk & QA Lead",
  "EXT-01": "External Reviewer (W17–22)",
};

const PROBLEM_SOLUTION_MAP = [
  {
    problem: "Partikel PE, PP, PET < 5 mm lolos IPAL konvensional",
    solution: "Filtrasi bertingkat Pre-Filter mekanis + Membran UF 0,1 µm (target ≥ 85%)",
  },
  {
    problem: "Pengadaan alat fisik langsung rawan wrong-sizing & boros CAPEX",
    solution: "Simulasi digital 3 skenario (72% / 85% / 92%) + 5-Year TCO sebelum belanja fisik",
  },
  {
    problem: "Penyumbatan membran (fouling) sulit terdeteksi sebelum rusak",
    solution: "Sensor virtual ΔP & Turbidity + Parametric Early Warning Alert (CR-01)",
  },
  {
    problem: "Kualitas efluen IPAL komunal belum terpantau secara real-time",
    solution: "Arsitektur telemetri IoT virtual 5 lapis + Dashboard pemantauan terpusat",
  },
];

const HLD_LAYERS = [
  {
    step: "01",
    name: "Inlet IPAL Komunal",
    detail: "Karakterisasi debit normal/puncak & fraksi PE, PP, PET, serat < 5 mm",
    tag: "WBS 2.1–2.2",
  },
  {
    step: "02",
    name: "Filtrasi Bertingkat",
    detail: "Pre-Filter mekanis + Membran Ultrafiltrasi (UF) 0,1 µm tekanan rendah",
    tag: "WBS 3.1–3.2",
  },
  {
    step: "03",
    name: "Sensor IoT Virtual",
    detail: "Deteksi laser optik, Differential Pressure (ΔP), Turbidity, & Flowmeter",
    tag: "WBS 3.3",
  },
  {
    step: "04",
    name: "Engine Simulasi",
    detail: "Model penyisihan multi-polimer, kurva fouling membran, & uji sensitivitas",
    tag: "WBS 4.1–4.2",
  },
  {
    step: "05",
    name: "Dashboard & Alert",
    detail: "Visualisasi efisiensi efluen, peringatan dini fouling, & kajian energi",
    tag: "WBS 4.3–4.4",
  },
];

const GANTT_PHASE_SPANS = [
  { id: "1.0", name: "Initiation", start: 1, end: 3, budgetJt: 12, cp: true, milestone: "M1", color: "#86ABB8" },
  { id: "2.0", name: "Research & Requirements", start: 3, end: 8, budgetJt: 22, cp: true, milestone: "M2", color: "#9BB7A7" },
  { id: "3.0", name: "Conceptual Design", start: 9, end: 15, budgetJt: 32, cp: true, milestone: "M3", color: "#A9C695" },
  { id: "4.0", name: "Digital Modeling & Sim", start: 12, end: 22, budgetJt: 52, cp: true, milestone: "M4–M5", color: "#C6F572" },
  { id: "5.0", name: "Feasibility Analysis", start: 16, end: 23, budgetJt: 23, cp: true, milestone: "M6", color: "#E8C97E" },
  { id: "6.0", name: "Risk & External Review", start: 15, end: 22, budgetJt: 14, cp: false, milestone: "EXT-01", color: "#D4A373" },
  { id: "7.0", name: "Documentation & Closing", start: 21, end: 24, budgetJt: 10, cp: true, milestone: "M7", color: "#B8D4A8" },
];

function GanttZoomModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      data-lenis-prevent
      className="fixed inset-0 z-[999] bg-[#0F1B14]/95 backdrop-blur-sm p-4 sm:p-8 flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="Zoom HD Gantt Chart 24 Minggu"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-w-7xl w-full mx-auto flex items-center justify-between pb-3 mb-3 border-b border-[#F4F1EA]/16">
        <div className="font-[family-name:var(--font-serif)] text-2xl sm:text-3xl text-[#F4F1EA]">
          Gantt Chart HD 24 Minggu — Detail 21 Aktivitas WBS
        </div>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#F4F1EA]/24 hover:border-[#F4F1EA]/55 text-xs text-[#F4F1EA] cursor-pointer"
        >
          <X className="w-4 h-4" /> Tutup (Esc)
        </button>
      </div>
      <div className="max-w-7xl w-full mx-auto flex-1 min-h-0 overflow-auto rounded-xl border border-[#F4F1EA]/16 bg-[#132018] p-2 flex items-center justify-center">
        <img
          src="./assets/MPH-2026-01_Gantt_Chart_24_Minggu.png"
          alt="Gantt Chart 24 Minggu MPH-2026-01"
          className="max-w-full max-h-full object-contain rounded"
        />
      </div>
    </div>,
    document.body
  );
}

/* ============================================================================
   LIVE INTERACTIVE FILTRATION LAB CANVAS (60fps Matte Scientific Palette)
   Auto-pauses when off-screen or unmounted when switching to HLD tab.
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
    let visible = true;

    const W = 820;
    const H = 310;
    canvas.width = W;
    canvas.height = H;

    const obs = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    obs.observe(canvas);

    const laserX = Math.round(W * 0.31);
    const membraneX = Math.round(W * 0.58);
    const scanFlashes = [];

    const particles = Array.from({ length: 72 }, (_, i) => ({
      x: Math.random() * W,
      y: 36 + Math.random() * (H - 72),
      vx: 0.92 + Math.random() * 1.4,
      vy: (Math.random() - 0.5) * 0.32,
      r: i % 3 === 0 ? 4.2 : i % 2 === 0 ? 3.1 : 2.1,
      isMp: i % 5 !== 0,
      trapped: false,
      trappedTimer: 0,
      scanned: false,
    }));

    const render = () => {
      if (visible) {
        tick += 1;
        const { filterActive: on, highFlow: peak } = stateRef.current;
        const speedMul = peak ? 1.65 : 1.0;

        ctx.fillStyle = "#0F1F23";
        ctx.fillRect(0, 0, W, H);

        const outletGrad = ctx.createLinearGradient(membraneX, 0, W, 0);
        if (on) {
          outletGrad.addColorStop(0, "rgba(198,245,114,0.02)");
          outletGrad.addColorStop(1, "rgba(134,171,184,0.11)");
        } else {
          outletGrad.addColorStop(0, "rgba(217,107,107,0.03)");
          outletGrad.addColorStop(1, "rgba(217,107,107,0.12)");
        }
        ctx.fillStyle = outletGrad;
        ctx.fillRect(membraneX, 26, W - membraneX, H - 52);

        ctx.strokeStyle = "rgba(244,241,234,0.045)";
        ctx.lineWidth = 1;
        for (let x = 48; x < W; x += 64) {
          ctx.beginPath();
          ctx.moveTo(x, 26);
          ctx.lineTo(x, H - 26);
          ctx.stroke();
        }

        ctx.strokeStyle = "rgba(244,241,234,0.16)";
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(0, 26);
        ctx.lineTo(W, 26);
        ctx.moveTo(0, H - 26);
        ctx.lineTo(W, H - 26);
        ctx.stroke();

        if (on) {
          const beamPulse = 0.14 + Math.sin(tick * 0.07) * 0.04;
          const beamGrad = ctx.createLinearGradient(laserX - 22, 0, laserX + 22, 0);
          beamGrad.addColorStop(0, "rgba(134,171,184,0)");
          beamGrad.addColorStop(0.5, `rgba(134,171,184,${beamPulse})`);
          beamGrad.addColorStop(1, "rgba(134,171,184,0)");
          ctx.fillStyle = beamGrad;
          ctx.fillRect(laserX - 22, 26, 44, H - 52);

          ctx.strokeStyle = "#86ABB8";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(laserX, 26);
          ctx.lineTo(laserX, H - 26);
          ctx.stroke();

          const memWash = ctx.createLinearGradient(membraneX - 12, 0, membraneX + 12, 0);
          memWash.addColorStop(0, "rgba(198,245,114,0)");
          memWash.addColorStop(0.5, "rgba(198,245,114,0.16)");
          memWash.addColorStop(1, "rgba(198,245,114,0)");
          ctx.fillStyle = memWash;
          ctx.fillRect(membraneX - 12, 26, 24, H - 52);

          ctx.strokeStyle = "#C6F572";
          ctx.lineWidth = 3.2;
          ctx.setLineDash([7, 4]);
          ctx.beginPath();
          ctx.moveTo(membraneX, 28);
          ctx.lineTo(membraneX, H - 28);
          ctx.stroke();
          ctx.setLineDash([]);
        } else {
          ctx.strokeStyle = "rgba(217,107,107,0.34)";
          ctx.lineWidth = 1.5;
          ctx.setLineDash([5, 6]);
          ctx.beginPath();
          ctx.moveTo(membraneX, 28);
          ctx.lineTo(membraneX, H - 28);
          ctx.stroke();
          ctx.setLineDash([]);
        }

        particles.forEach((p, idx) => {
          if (p.trapped) {
            p.trappedTimer -= 1;
            p.x = membraneX - 6 + Math.sin(tick * 0.22 + idx) * 1.2;
            if (p.trappedTimer <= 0) {
              p.trapped = false;
              p.x = 6;
              p.y = 36 + Math.random() * (H - 72);
              p.scanned = false;
            }
          } else {
            p.x += p.vx * speedMul;
            p.y += p.vy;
            if (p.y < 36 || p.y > H - 36) p.vy *= -1;

            if (on && p.isMp && !p.scanned && Math.abs(p.x - laserX) < 4) {
              p.scanned = true;
              if (scanFlashes.length < 16) {
                scanFlashes.push({ x: laserX, y: p.y, r: 4, a: 0.72 });
              }
            }

            if (on && p.isMp && p.x >= membraneX - 7 && p.x <= membraneX + 5) {
              const passChance = peak ? 0.14 : 0.1;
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
            ctx.fillStyle = p.trapped ? "#D96B6B" : p.x > membraneX ? "#E08787" : "#E8C97E";
          } else {
            ctx.fillStyle = on && p.x > membraneX ? "#C6F572" : "#86ABB8";
          }
          ctx.fill();
        });

        for (let i = scanFlashes.length - 1; i >= 0; i--) {
          const f = scanFlashes[i];
          f.r += 0.85;
          f.a -= 0.04;
          if (f.a <= 0) {
            scanFlashes.splice(i, 1);
            continue;
          }
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(134,171,184,${f.a})`;
          ctx.lineWidth = 1.25;
          ctx.stroke();
        }

        ctx.font = "500 10.5px 'JetBrains Mono', monospace";
        ctx.fillStyle = "rgba(244,241,234,0.68)";
        ctx.fillText("INLET IPAL (PE · PP · PET < 5 mm)", 16, 17);

        if (on) {
          ctx.fillStyle = "#86ABB8";
          ctx.fillText("SENSOR LASER OPTIK", laserX - 58, H - 8);
          ctx.fillStyle = "#C6F572";
          ctx.fillText("MEMBRAN UF 0,1 µm", membraneX - 56, 17);
          ctx.fillStyle = "#C6F572";
          ctx.fillText(peak ? "OUTLET: 86% TERSARING" : "OUTLET: 90% TERSARING", W - 176, 17);
        } else {
          ctx.fillStyle = "#D96B6B";
          ctx.fillText("TANPA FILTRASI — 100% MIKROPLASTIK LOLOS", W - 310, 17);
        }
      }

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      obs.disconnect();
    };
  }, []);

  return (
    <div className="rounded-xl overflow-hidden border border-[#F4F1EA]/14 bg-[#0F1F23]">
      <canvas ref={canvasRef} className="w-full h-[280px] sm:h-[320px] block" />
    </div>
  );
}

/* ============================================================================
   CHAPTER 01 — UNCLUTTERED HERO + EXECUTIVE SUMMARY 1-LAYAR & TEAM STRIP
   ============================================================================ */
export function Chapter01Intro({ onOpenQa }) {
  const heroWrapRef = useRef(null);
  const heroMediaRef = useRef(null);
  const heroCopyRef = useRef(null);
  const [execTab, setExecTab] = useState("summary");
  const [spotlight, setSpotlight] = useState(null);
  const [execActiveM, setExecActiveM] = useState(0);
  const [execCpOnly, setExecCpOnly] = useState(false);
  const [execZoomOpen, setExecZoomOpen] = useState(false);

  const selectedExecMilestone = MILESTONES[execActiveM];

  useEffect(() => {
    const timer = setTimeout(() => ScrollTrigger.refresh(), 60);
    return () => clearTimeout(timer);
  }, [execTab]);

  useEffect(() => {
    if (!heroWrapRef.current) return;
    const ctx = gsap.context(() => {
      if (heroMediaRef.current) {
        gsap.fromTo(
          heroMediaRef.current,
          { scale: 1.0, yPercent: 0 },
          {
            scale: 1.11,
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: heroWrapRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
      if (heroCopyRef.current) {
        gsap.fromTo(
          heroCopyRef.current,
          { y: 0, opacity: 1 },
          {
            y: -44,
            opacity: 0.22,
            ease: "none",
            scrollTrigger: {
              trigger: heroWrapRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, heroWrapRef);
    return () => ctx.revert();
  }, []);

  const execRows = [
    {
      label: "Problem",
      text: "Mikroplastik < 5 mm (PE, PP, PET) lolos dari IPAL konvensional; pengadaan alat fisik tanpa pemodelan berisiko wrong-sizing dan fouling dini.",
    },
    {
      label: "Solution",
      text: "Komparasi ≥ 3 metode filtrasi (Pre-Filter + UF 0,1 µm), desain arsitektur IoT virtual, dan simulasi digital 3 skenario sebelum belanja fisik.",
    },
    {
      label: "Key Targets",
      text: "Efisiensi desain ≥ 85%, beban tim ≤ 19,8 jam/mgg, 5 Connected Deliverables terintegrasi, audit independen EXT-01, dan UAT Sponsor SPN-01.",
    },
    {
      label: "Verdict",
      text: "Conditional GO — 24 minggu (14 Sep 2026 – 28 Feb 2027), pagu studi Rp180 Jt (100% konseptual non-fisik), NPV Model B +Rp130,37 Jt.",
      accent: true,
    },
  ];

  const pillars = [
    {
      index: "01",
      title: "Jadwal & Beban Terkendali",
      metric: "24 Mgg · ≤ 99%",
      point:
        "7 fase dan 21 WBS terkunci lewat M1–M7. Setelah Resource Levelling & Smoothing, seluruh tim berada di ≤ 19,8 jam/mgg tanpa menggeser tenggat W24.",
    },
    {
      index: "02",
      title: "Kelayakan Finansial Solid",
      metric: "IRR 20,27% · ROI 72,22%",
      point:
        "NPV Model B +Rp130,37 Jt (positif) dengan balik modal 3,09 tahun pada discount rate 10% (Gross Benefit ~Rp210 Jt/thn − OPEX Rp55 Jt/thn).",
    },
    {
      index: "03",
      title: "Risiko & Scope Terjaga",
      metric: "Reserve Rp15 Jt · Non-Fisik",
      point:
        "3 risiko tinggi (data polimer, vendor EXT-01, konvergensi simulasi) memiliki mitigasi terukur dan cadangan siap pakai tanpa fabrikasi fisik.",
    },
  ];

  return (
    <section id="ch-intro" className="relative w-full bg-[#132627]">
      {/* PART A: PURE UNCLUTTERED EDITORIAL HERO */}
      <div
        ref={heroWrapRef}
        className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#132627]"
      >
        <div ref={heroMediaRef} className="mph-gpu absolute inset-0">
          <AmbientCinemaBackdrop
            clipId="heroIntro"
            overlayGradient="linear-gradient(90deg, rgba(19,38,39,0.88) 0%, rgba(19,38,39,0.52) 48%, rgba(19,38,39,0.18) 100%)"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-64 pointer-events-none"
            style={{
              background:
                "linear-gradient(0deg, #132627 0%, rgba(19,38,39,0.78) 42%, transparent 100%)",
            }}
          />
        </div>

        <div
          ref={heroCopyRef}
          className="relative z-10 max-w-[1220px] w-full mx-auto px-6 sm:px-10 md:pl-20 lg:pl-24 pt-24 pb-8 flex flex-col justify-between flex-1"
        >
          <div className="h-4" aria-hidden="true" />

          <div className="max-w-3xl my-auto py-8">
            <div className="text-xs sm:text-sm tracking-[0.06em] text-[#C6F572] mb-5">
              {PROJECT_META.id} — Feasibility &amp; Digital Simulation Study
            </div>
            <KineticHeading
              as="h1"
              className="font-[family-name:var(--font-serif)] text-6xl sm:text-8xl lg:text-[118px] font-normal tracking-[-0.025em] leading-[0.94] text-[#F4F1EA]"
            >
              Microplastic
              <br />
              <span className="italic text-[#F4F1EA]/92">Hunter</span>
            </KineticHeading>
            <p className="mt-7 text-base sm:text-xl text-[#F4F1EA]/84 max-w-xl leading-relaxed font-normal">
              Studi kelayakan, desain konseptual, dan simulasi digital sistem filtrasi serta pemantauan IoT mikroplastik pada air limbah — teruji sebelum pengadaan fisik.
            </p>
          </div>

          <div className="pt-5 border-t border-[#F4F1EA]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#C5CDC7]">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-[family-name:var(--font-mono)] text-[#F4F1EA]">
                {PROJECT_META.id}
              </span>
              <span className="text-[#F4F1EA]/25">·</span>
              <span>Telkom University Jakarta · Manajemen Proyek 2026/2027</span>
              <span className="text-[#F4F1EA]/25">·</span>
              <span>{PROJECT_META.group}</span>
            </div>

            <button
              type="button"
              onClick={() => smoothScrollToId("verdict-stage")}
              className="inline-flex items-center gap-2 text-[#F4F1EA] hover:text-[#C6F572] transition-colors cursor-pointer self-start sm:self-auto"
            >
              <span>Mulai Presentasi</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* PART B: EXECUTIVE SUMMARY 1-LAYAR + GANTT & MILESTONES TOGGLE (#132627) */}
      <div
        id="verdict-stage"
        className="relative py-28 sm:py-36 px-6 sm:px-10 md:pl-20 lg:pl-24 bg-[#132627]"
      >
        <div className="max-w-[1160px] mx-auto">
          <ScrollReveal>
            <ChartHeaderBar
              indexLabel={
                execTab === "summary"
                  ? "01 — Executive Review & Decision"
                  : "01 — Executive Schedule · Gantt Chart & Milestones"
              }
              title={
                execTab === "summary"
                  ? "Ringkasan Eksekutif: Conditional GO"
                  : "Gantt Chart 24 Minggu & 7 Milestones"
              }
              subtitle={
                execTab === "summary"
                  ? "NPV +Rp130,37 juta (IRR 20,27%) pada pagu studi terkunci Rp180 juta dalam 24 minggu, dengan syarat disiplin tiga gerbang kontrol."
                  : "Linimasa kerja 14 Sep 2026 – 28 Feb 2027 (7 fase, 21 aktivitas WBS senilai Rp165 juta) yang dikunci pada 7 gerbang milestone M1–M7."
              }
              qaKey={execTab === "summary" ? "verdict" : "plan"}
              onOpenQa={onOpenQa}
              actionSlot={
                <div className="inline-flex rounded-full p-0.5 bg-[#0D1B1C] border border-[#F4F1EA]/15 text-xs">
                  <button
                    type="button"
                    onClick={() => setExecTab("summary")}
                    className={`px-3.5 py-1.5 rounded-full cursor-pointer transition-colors ${
                      execTab === "summary"
                        ? "bg-[#C6F572] text-[#132627] font-semibold"
                        : "text-[#C5CDC7] hover:text-[#F4F1EA]"
                    }`}
                  >
                    Ringkasan Eksekutif
                  </button>
                  <button
                    type="button"
                    onClick={() => setExecTab("schedule")}
                    className={`px-3.5 py-1.5 rounded-full cursor-pointer transition-colors ${
                      execTab === "schedule"
                        ? "bg-[#C6F572] text-[#132627] font-semibold"
                        : "text-[#C5CDC7] hover:text-[#F4F1EA]"
                    }`}
                  >
                    Gantt &amp; Milestone
                  </button>
                </div>
              }
            />
          </ScrollReveal>

          {execTab === "summary" ? (
            <>
              {/* 4-Row Crisp Hairline Executive Summary (Problem -> Solution -> Targets -> Verdict) */}
              <ScrollReveal delay={40} className="divide-y divide-[#F4F1EA]/12 border-t border-[#F4F1EA]/14 mb-2">
                {execRows.map((row) => (
                  <div
                    key={row.label}
                    className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-6 items-baseline"
                  >
                    <div
                      className={`sm:col-span-2 font-[family-name:var(--font-mono)] text-[11px] ${
                        row.accent ? "text-[#C6F572]" : "text-[#92A096]"
                      }`}
                    >
                      {row.label}
                    </div>
                    <div
                      className={`sm:col-span-10 text-sm leading-relaxed ${
                        row.accent ? "text-[#F4F1EA] font-medium" : "text-[#D6DDD7]"
                      }`}
                    >
                      {row.text}
                    </div>
                  </div>
                ))}
              </ScrollReveal>

              {/* 4 Editorial Hairline KPI Figures */}
              <ScrollReveal
                delay={75}
                className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6 py-10 ed-rule-y"
              >
                {[
                  {
                    k: "5-Year TCO Pilot",
                    v: 805.56,
                    d: 2,
                    p: "Rp",
                    s: " Jt",
                    sub: "Pagu Studi Rp180 Jt · TCO Studi Rp210 Jt",
                    c: "#F4F1EA",
                  },
                  {
                    k: "Net Present Value",
                    v: 130.37,
                    d: 2,
                    p: "+Rp",
                    s: " Jt",
                    sub: "Model B Moderat (r = 10%)",
                    c: "#C6F572",
                  },
                  {
                    k: "Internal Rate (IRR)",
                    v: 20.27,
                    d: 2,
                    p: "",
                    s: "%",
                    sub: "2× di atas hurdle rate 10%",
                    c: "#F4F1EA",
                  },
                  {
                    k: "Payback Period",
                    v: 3.09,
                    d: 2,
                    p: "",
                    s: " Thn",
                    sub: "ROI 5 Tahun: 72,22%",
                    c: "#F4F1EA",
                  },
                ].map((m) => (
                  <div key={m.k}>
                    <div className="text-xs text-[#92A096] tracking-wide">{m.k}</div>
                    <div
                      className="mt-2 font-[family-name:var(--font-serif)] text-5xl sm:text-[58px] font-normal leading-none whitespace-nowrap"
                      style={{ color: m.c }}
                    >
                      <ScrollCountUp value={m.v} decimals={m.d} prefix={m.p} suffix={m.s} />
                    </div>
                    <div className="mt-2.5 text-xs text-[#C5CDC7]">{m.sub}</div>
                  </div>
                ))}
              </ScrollReveal>

              {/* 3 Open Flat Editorial Columns (Control Gates Spotlight) */}
              <ScrollReveal delay={110} className="mt-8">
                <div className="flex items-center justify-between mb-3 text-xs text-[#92A096]">
                  <span>Tiga pilar kendali utama (klik untuk sorot saat berbicara)</span>
                  {spotlight !== null && (
                    <button
                      type="button"
                      onClick={() => setSpotlight(null)}
                      className="text-[#C6F572] hover:underline cursor-pointer"
                    >
                      Tampilkan semua
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#F4F1EA]/14 ed-rule-b">
                  {pillars.map((p, idx) => {
                    const active = spotlight === idx;
                    const dim = spotlight !== null && spotlight !== idx;
                    return (
                      <button
                        key={p.title}
                        type="button"
                        onClick={() => setSpotlight(active ? null : idx)}
                        className={`text-left py-7 lg:py-8 lg:px-7 first:lg:pl-0 last:lg:pr-0 transition-opacity duration-300 cursor-pointer ${
                          dim ? "opacity-30" : "opacity-100"
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs mb-3.5">
                          <span className="font-[family-name:var(--font-mono)] text-[#92A096]">
                            {p.index}
                          </span>
                          <span
                            className={`font-[family-name:var(--font-mono)] text-[11px] ${
                              active ? "text-[#C6F572]" : "text-[#C5CDC7]"
                            }`}
                          >
                            {p.metric}
                          </span>
                        </div>
                        <h4 className="font-[family-name:var(--font-serif)] text-3xl text-[#F4F1EA] leading-tight font-normal">
                          {p.title}
                        </h4>
                        <p className="mt-2.5 text-sm text-[#C5CDC7] leading-relaxed">{p.point}</p>
                      </button>
                    );
                  })}
                </div>
              </ScrollReveal>

              {/* Quiet Early 5-Personel Intro Strip (Existing Avatars, 0 Extra Assets) */}
              <ScrollReveal delay={140} className="mt-8">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4 text-xs text-[#92A096]">
                  <span>
                    Tim Proyek ({PROJECT_META.group} · 4 Internal + 1 Eksternal)
                  </span>
                  <span>
                    STC-01: <strong className="text-[#F4F1EA] font-medium">{PROJECT_META.lecturer}</strong> · SPN-01: DLH Regional
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 pt-4 border-t border-[#F4F1EA]/12">
                  {TEAM_MEMBERS.map((m) => (
                    <div key={m.id} className="flex items-center gap-3 min-w-0">
                      <img
                        src={INTRO_AVATARS[m.id]}
                        alt={m.name}
                        loading="lazy"
                        decoding="async"
                        className="w-9 h-9 rounded-full object-cover border border-[#F4F1EA]/18 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#C6F572]">
                          {m.id}
                        </div>
                        <div className="text-xs font-medium text-[#F4F1EA] truncate">
                          {m.id === "EXT-01" ? "PT Tirta Enviro*" : m.name}
                        </div>
                        <div className="text-[11px] text-[#92A096] truncate">
                          {SHORT_ROLES[m.id]}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </>
          ) : (
            /* EXECUTIVE GANTT CHART + 7 MILESTONES (M1–M7) IN-PLACE VIEW */
            <div className="space-y-8">
              {/* Top Meta & Controls Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-[#F4F1EA]/14">
                <div className="font-[family-name:var(--font-mono)] text-[11.5px] text-[#C5CDC7]">
                  <span className="text-[#C6F572]">14 Sep 2026 – 28 Feb 2027</span> · 24 Minggu · 7 Fase · 21 WBS (Rp165 Jt) · 7 Milestones
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setExecCpOnly((v) => !v)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs cursor-pointer transition-colors ${
                      execCpOnly
                        ? "bg-[#D96B6B] border-[#D96B6B] text-[#132627] font-semibold"
                        : "border-[#F4F1EA]/22 text-[#F4F1EA] hover:border-[#F4F1EA]/55"
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    {execCpOnly ? "Jalur Kritis Aktif" : "Sorot Jalur Kritis"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setExecZoomOpen(true)}
                    className="px-3.5 py-1.5 rounded-full border border-[#F4F1EA]/22 hover:border-[#C6F572]/60 text-xs text-[#F4F1EA] hover:text-[#C6F572] transition-colors cursor-pointer"
                  >
                    Zoom HD Gantt (21 WBS)
                  </button>
                </div>
              </div>

              {/* 24-Week Interactive Gantt Chart synced with Active Milestone Guideline */}
              <div className="space-y-3 py-5 ed-rule-y">
                {/* Month Ruler */}
                <div className="grid grid-cols-12 gap-3 pb-2 border-b border-[#F4F1EA]/12">
                  <div className="col-span-4 lg:col-span-3 text-xs text-[#92A096]">
                    Fase WBS &amp; Pagu
                  </div>
                  <div className="col-span-8 lg:col-span-9 grid grid-cols-6 gap-1.5 text-center font-[family-name:var(--font-mono)] text-[11px] text-[#C5CDC7]">
                    {["Sep '26", "Okt '26", "Nov '26", "Des '26", "Jan '27", "Feb '27"].map((m) => (
                      <div key={m} className="py-1 border-b border-[#F4F1EA]/10">
                        {m}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Milestone Marker Rail aligned to the 24-week coordinate track */}
                <div className="grid grid-cols-12 gap-3 items-center pb-1">
                  <div className="col-span-4 lg:col-span-3 font-[family-name:var(--font-mono)] text-[10.5px] text-[#C6F572]">
                    Gerbang M1–M7
                  </div>
                  <div className="col-span-8 lg:col-span-9 relative h-6">
                    <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-[#F4F1EA]/12" />
                    {MILESTONES.map((m, idx) => {
                      const active = idx === execActiveM;
                      const leftPct = ((m.week - 0.5) / 24) * 100;
                      return (
                        <button
                          key={m.code}
                          type="button"
                          onClick={() => setExecActiveM(idx)}
                          title={`${m.code} · W${m.week} (${m.date}) — ${m.name}`}
                          style={{ left: `${leftPct}%` }}
                          className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 group cursor-pointer flex flex-col items-center"
                        >
                          <span
                            className={`block w-2.5 h-2.5 rotate-45 border transition-all ${
                              active
                                ? "bg-[#C6F572] border-[#C6F572] scale-125"
                                : "bg-[#132627] border-[#F4F1EA]/55 group-hover:border-[#C6F572]"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 7 Phase Bars with vertical active-milestone week hairline */}
                <div className="relative space-y-2.5">
                  {GANTT_PHASE_SPANS.map((p) => {
                    const leftPct = ((p.start - 1) / 24) * 100;
                    const widthPct = ((p.end - p.start + 1) / 24) * 100;
                    const dimmed = execCpOnly && !p.cp;
                    const markerPct = ((selectedExecMilestone.week - 0.5) / 24) * 100;
                    return (
                      <div
                        key={p.id}
                        className={`grid grid-cols-12 gap-3 items-center transition-opacity duration-300 ${
                          dimmed ? "opacity-25" : "opacity-100"
                        }`}
                      >
                        <div className="col-span-4 lg:col-span-3 pr-2 flex items-baseline justify-between gap-2 min-w-0">
                          <span className="truncate text-[13px] text-[#F4F1EA]">
                            <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#C6F572] mr-1.5">
                              {p.id}
                            </span>
                            {p.name}
                          </span>
                          <span className="hidden sm:inline shrink-0 font-[family-name:var(--font-mono)] text-[10.5px] text-[#92A096]">
                            Rp{p.budgetJt}Jt
                          </span>
                        </div>

                        <div className="col-span-8 lg:col-span-9 relative h-7 rounded-full bg-[#0D1B1C] overflow-hidden">
                          {/* Active Milestone Vertical Week Guide */}
                          <span
                            aria-hidden="true"
                            className="absolute top-0 bottom-0 w-px bg-[#C6F572]/55 z-10 pointer-events-none transition-all duration-300"
                            style={{ left: `${markerPct}%` }}
                          />
                          <div
                            className="absolute top-1 bottom-1 rounded-full flex items-center justify-between gap-1 px-2.5 overflow-hidden font-[family-name:var(--font-mono)] text-[10px] font-semibold transition-colors duration-300"
                            style={{
                              left: `${leftPct}%`,
                              width: `${widthPct}%`,
                              backgroundColor: p.cp && execCpOnly ? "#D96B6B" : p.color,
                              color: "#132627",
                            }}
                          >
                            <span className="whitespace-nowrap truncate">
                              W{p.start}–W{p.end}
                            </span>
                            {p.end - p.start >= 5 && (
                              <span className="hidden md:inline text-[9.5px] whitespace-nowrap shrink-0 opacity-85">
                                {p.milestone}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Critical Path Summary Line */}
                <div className="pt-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 font-[family-name:var(--font-mono)] text-[11px] text-[#C5CDC7]">
                  <span>
                    <strong className="text-[#E8C97E] font-medium">Critical Path A (10 Aktivitas · 0 Slack):</strong>{" "}
                    1.1 → 1.3 → 2.1 → 2.3 (M2) → 3.1 → 3.2 (M3) → 4.2 (M4) → 4.4 (M5) → 5.3 (M6) → 7.2 (M7)
                  </span>
                  <span className="text-[#C6F572] shrink-0">
                    Sorotan: {selectedExecMilestone.code} (W{selectedExecMilestone.week})
                  </span>
                </div>
              </div>

              {/* 7 Milestones (M1–M7) Hairline Executive Matrix */}
              <div>
                <div className="flex items-baseline justify-between gap-2 mb-3 text-xs text-[#92A096]">
                  <span>7 Gerbang Milestone Utama (klik untuk menyorot minggu pada Gantt di atas)</span>
                  <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#C5CDC7]">
                    Sign-off: SPN-01 · STC-01 · P-01
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 border-y border-[#F4F1EA]/15 divide-y sm:divide-y-0 lg:divide-x divide-[#F4F1EA]/12">
                  {MILESTONES.map((m, idx) => {
                    const active = idx === execActiveM;
                    return (
                      <button
                        key={m.code}
                        type="button"
                        onClick={() => setExecActiveM(idx)}
                        className={`relative p-3.5 text-left transition-colors cursor-pointer ${
                          active
                            ? "bg-[#F4F1EA]/[0.07] text-[#F4F1EA]"
                            : "text-[#C5CDC7] hover:bg-[#F4F1EA]/[0.03] hover:text-[#F4F1EA]"
                        }`}
                      >
                        {active && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-0 bottom-0 h-0.5 bg-[#C6F572]"
                          />
                        )}
                        <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[11px]">
                          <span className={active ? "text-[#C6F572] font-semibold" : "text-[#F4F1EA]"}>
                            {m.code}
                          </span>
                          <span className="text-[10px] text-[#92A096]">W{m.week}</span>
                        </div>
                        <div className="mt-1.5 text-xs font-medium text-[#F4F1EA] leading-snug">
                          {m.name}
                        </div>
                        <div className="mt-1 font-[family-name:var(--font-mono)] text-[10px] text-[#92A096]">
                          {m.date}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Active Milestone Gate Detail Strip */}
                <div className="py-4 border-b border-[#F4F1EA]/12 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
                  <div className="text-sm text-[#D6DDD7] leading-relaxed">
                    <span className="font-[family-name:var(--font-mono)] text-xs text-[#C6F572] mr-2">
                      {selectedExecMilestone.code} · Minggu {selectedExecMilestone.week} ({selectedExecMilestone.date})
                    </span>
                    <strong className="text-[#F4F1EA] font-medium mr-1.5">
                      {selectedExecMilestone.name}:
                    </strong>
                    {selectedExecMilestone.desc}
                  </div>
                  <button
                    type="button"
                    onClick={() => smoothScrollToId("ch-plan")}
                    className="shrink-0 text-xs text-[#C6F572] hover:underline cursor-pointer self-start sm:self-auto"
                  >
                    Lihat WBS detail di Bab 03 →
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <GanttZoomModal open={execZoomOpen} onClose={() => setExecZoomOpen(false)} />
    </section>
  );
}

/* ============================================================================
   CHAPTER 02 — PORTAL 1 + PROBLEM->SOLUTION + LIVE LAB / 5-LAYER HLD (#162A2E)
   ============================================================================ */
export function Chapter02Lab({ onOpenQa }) {
  const [labTab, setLabTab] = useState("sim");
  const [filterActive, setFilterActive] = useState(true);
  const [highFlow, setHighFlow] = useState(false);
  const eff = !filterActive ? 0 : highFlow ? 86 : 90;

  return (
    <section id="ch-lab" className="relative w-full bg-[#162A2E]">
      <OpticalLensDivePortal />

      <div id="lab-stage" className="relative scroll-mt-6 pt-32 pb-28 sm:pt-36 sm:pb-36 bg-[#162A2E]">
        <div className="max-w-[1160px] mx-auto px-6 sm:px-10 md:pl-20 lg:pl-24">
          <ScrollReveal>
            <ChartHeaderBar
              indexLabel="02 — Scope, Filtration Lab & Conceptual Architecture"
              title={
                labTab === "sim"
                  ? "Uji Filtrasi Optik & Membran UF"
                  : "Arsitektur Sistem 5-Layer (HLD)"
              }
              subtitle="Filtrasi bertingkat Pre-Filter + UF 0,1 µm menyisihkan 90% partikel membran bersih (dikunci konservatif ≥ 85%) sebelum pengadaan fisik."
              qaKey="lab"
              onOpenQa={onOpenQa}
              actionSlot={
                <div className="inline-flex rounded-full p-0.5 bg-[#0F1F23] border border-[#F4F1EA]/15 text-xs">
                  <button
                    type="button"
                    onClick={() => setLabTab("sim")}
                    className={`px-3.5 py-1.5 rounded-full cursor-pointer transition-colors ${
                      labTab === "sim"
                        ? "bg-[#C6F572] text-[#132627] font-semibold"
                        : "text-[#C5CDC7] hover:text-[#F4F1EA]"
                    }`}
                  >
                    Simulasi 60fps
                  </button>
                  <button
                    type="button"
                    onClick={() => setLabTab("hld")}
                    className={`px-3.5 py-1.5 rounded-full cursor-pointer transition-colors ${
                      labTab === "hld"
                        ? "bg-[#C6F572] text-[#132627] font-semibold"
                        : "text-[#C5CDC7] hover:text-[#F4F1EA]"
                    }`}
                  >
                    Arsitektur 5-Layer (HLD)
                  </button>
                </div>
              }
            />
          </ScrollReveal>

          {/* Compact 4-Row 1-to-1 Problem -> Solution Hairline Grid */}
          <ScrollReveal delay={40} className="mb-10 ed-rule-y">
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#F4F1EA]/12">
              {PROBLEM_SOLUTION_MAP.map((row, idx) => (
                <div
                  key={row.problem}
                  className={`py-4 md:px-6 ${idx % 2 === 0 ? "md:pl-0" : "md:pr-0"} ${
                    idx >= 2 ? "md:border-t md:border-[#F4F1EA]/12" : ""
                  }`}
                >
                  <div className="text-xs text-[#92A096] leading-relaxed">{row.problem}</div>
                  <div className="mt-1 flex items-start gap-2 text-xs sm:text-[13px] text-[#F4F1EA] leading-relaxed">
                    <ArrowRight className="w-3.5 h-3.5 text-[#C6F572] shrink-0 mt-0.5" />
                    <span>{row.solution}</span>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {labTab === "sim" ? (
            <ScrollReveal delay={70} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-8 flex flex-col gap-5">
                {/* Inline Matte Controls directly above Canvas */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex rounded-full p-0.5 bg-[#0F1F23] border border-[#F4F1EA]/15 text-xs">
                    <button
                      type="button"
                      onClick={() => setFilterActive(false)}
                      className={`px-3.5 py-1.5 rounded-full cursor-pointer transition-colors ${
                        !filterActive
                          ? "bg-[#D96B6B] text-[#132627] font-semibold"
                          : "text-[#C5CDC7] hover:text-[#F4F1EA]"
                      }`}
                    >
                      Tanpa Filter (0%)
                    </button>
                    <button
                      type="button"
                      onClick={() => setFilterActive(true)}
                      className={`px-3.5 py-1.5 rounded-full cursor-pointer transition-colors ${
                        filterActive
                          ? "bg-[#C6F572] text-[#132627] font-semibold"
                          : "text-[#C5CDC7] hover:text-[#F4F1EA]"
                      }`}
                    >
                      UF + Laser
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setHighFlow((v) => !v)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs cursor-pointer transition-colors ${
                      highFlow
                        ? "bg-[#E8C97E]/16 border-[#E8C97E]/50 text-[#E8C97E]"
                        : "border-[#F4F1EA]/18 text-[#C5CDC7] hover:text-[#F4F1EA]"
                    }`}
                  >
                    {highFlow ? (
                      <Flame className="w-3.5 h-3.5" />
                    ) : (
                      <Waves className="w-3.5 h-3.5" />
                    )}
                    {highFlow ? "Debit Puncak" : "Debit Normal"}
                  </button>
                </div>

                <InteractiveFiltrationCanvas filterActive={filterActive} highFlow={highFlow} />

                <div className="grid grid-cols-3 gap-6 py-5 ed-rule-y">
                  <div>
                    <div className="text-xs text-[#92A096]">Efisiensi Penyisihan</div>
                    <div
                      className={`mt-1 font-[family-name:var(--font-serif)] text-5xl font-normal leading-none ${
                        filterActive ? "text-[#C6F572]" : "text-[#D96B6B]"
                      }`}
                    >
                      <ScrollCountUp value={eff} suffix="%" duration={450} />
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#92A096]">Sensor IoT</div>
                    <div
                      className={`mt-1 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-normal leading-none pt-1 ${
                        filterActive ? "text-[#F4F1EA]" : "text-[#92A096]"
                      }`}
                    >
                      {filterActive ? "Laser Active" : "Offline"}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#92A096]">Status Outlet</div>
                    <div
                      className={`mt-1 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-normal leading-none pt-1 ${
                        filterActive ? "text-[#C6F572]" : "text-[#D96B6B]"
                      }`}
                    >
                      {filterActive ? "Aman Baku Mutu" : "Tercemar"}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-[#C5CDC7] leading-relaxed">
                  <span className="text-[#F4F1EA] font-medium">Sinkronisasi angka:</span> 90% adalah efisiensi simulasi membran bersih (debit puncak 86%), lalu dikunci konservatif pada{" "}
                  <strong className="text-[#C6F572] font-medium">&ge; 85%</strong> untuk Baseline siklus operasi di Bab 04.
                </p>
              </div>

              {/* Clean Hairline In-Scope / Out-of-Scope Columns */}
              <div className="lg:col-span-4 space-y-7 lg:pl-6 lg:border-l lg:border-[#F4F1EA]/14">
                <div>
                  <div className="text-xs font-medium text-[#C6F572] mb-3">
                    In-Scope — Dikerjakan
                  </div>
                  <ul className="space-y-2.5 text-sm text-[#E5E8E3] leading-relaxed">
                    <li className="flex gap-2.5">
                      <span className="text-[#C6F572]">—</span>
                      <span>Desain konsep filtrasi (&ge; 3 alternatif) &amp; IoT</span>
                    </li>
                    <li className="flex gap-2.5">
                      <span className="text-[#C6F572]">—</span>
                      <span>Engine simulasi digital &amp; dashboard visual</span>
                    </li>
                    <li className="flex gap-2.5">
                      <span className="text-[#C6F572]">—</span>
                      <span>Studi kelayakan NPV, IRR, ROI &amp; 5-Yr TCO</span>
                    </li>
                    <li className="flex gap-2.5">
                      <span className="text-[#C6F572]">—</span>
                      <span>Independent Technical Review (EXT-01)</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-6 ed-rule-t">
                  <div className="text-xs font-medium text-[#D96B6B] mb-3">
                    Out-of-Scope — Dilarang
                  </div>
                  <ul className="space-y-2.5 text-sm text-[#C5CDC7] leading-relaxed">
                    <li className="flex gap-2.5">
                      <span className="text-[#D96B6B]">—</span>
                      <span>
                        <strong className="text-[#F4F1EA] font-medium">Tidak</strong> ada pengadaan hardware fisik
                      </span>
                    </li>
                    <li className="flex gap-2.5">
                      <span className="text-[#D96B6B]">—</span>
                      <span>
                        <strong className="text-[#F4F1EA] font-medium">Tidak</strong> ada konstruksi atau instalasi IPAL
                      </span>
                    </li>
                    <li className="flex gap-2.5">
                      <span className="text-[#D96B6B]">—</span>
                      <span>
                        <strong className="text-[#F4F1EA] font-medium">Tidak</strong> ada sampling uji lab basah
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          ) : (
            /* GOLDEN TECHNICAL TAB: 5-LAYER CONCEPTUAL HLD + VIRTUAL TELEMETRY JSON */
            <div className="space-y-10">
              {/* 5-Layer Horizontal Hairline Architecture Flow */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-y border-[#F4F1EA]/15 divide-y sm:divide-y-0 lg:divide-x divide-[#F4F1EA]/12">
                {HLD_LAYERS.map((layer, idx) => (
                  <div
                    key={layer.step}
                    className={`py-6 lg:px-5 first:lg:pl-0 last:lg:pr-0 ${
                      idx === 1 || idx === 3 ? "bg-[#F4F1EA]/[0.025]" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[11px] mb-3">
                      <span className="text-[#C6F572]">Layer {layer.step}</span>
                      <span className="text-[#92A096]">{layer.tag}</span>
                    </div>
                    <h4 className="font-[family-name:var(--font-serif)] text-2xl text-[#F4F1EA] font-normal leading-snug">
                      {layer.name}
                    </h4>
                    <p className="mt-2 text-xs text-[#C5CDC7] leading-relaxed">{layer.detail}</p>
                  </div>
                ))}
              </div>

              {/* Operating Parameters + Virtual JSON Telemetry Schema */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-6 divide-y divide-[#F4F1EA]/12 border-t border-[#F4F1EA]/12">
                  {[
                    { k: "Objek Kajian Target", v: "IPAL Komunal Regional DLH (1–3 titik simulasi)" },
                    { k: "Spektrum Polimer", v: "PE, PP, PET & serat sintetis ukuran < 5 mm hingga 0,1 µm" },
                    { k: "Ambang Penyisihan", v: "≥ 85% Baseline siklus operasi (90% membran bersih)" },
                    { k: "Indikator Fouling", v: "Kenaikan Differential Pressure (ΔP) + Turbidity memicu early warning" },
                    { k: "Batas Implementasi", v: "100% desain konseptual & simulasi digital (0 belanja fisik)" },
                  ].map((item) => (
                    <div key={item.k} className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 text-xs">
                      <span className="text-[#92A096] shrink-0">{item.k}</span>
                      <span className="text-[#F4F1EA] sm:text-right">{item.v}</span>
                    </div>
                  ))}
                </div>

                <div className="lg:col-span-6">
                  <div className="flex items-center justify-between text-xs mb-2.5">
                    <span className="text-[#C6F572]">Skema Payload Telemetri Virtual (WBS 3.3 &amp; 4.2)</span>
                    <span className="font-[family-name:var(--font-mono)] text-[10.5px] text-[#92A096]">
                      JSON · Simulasi Digital
                    </span>
                  </div>
                  <pre className="rounded-xl border border-[#F4F1EA]/14 bg-[#0F1F23] p-4 overflow-x-auto font-[family-name:var(--font-mono)] text-[11.5px] leading-relaxed text-[#E5E8E3]">
{`{
  "node_id": "IPAL-SIM-01",
  "flow_mode": "normal",
  "inlet_mp_particles_l": 420,
  "outlet_mp_particles_l": 42,
  "removal_eff_pct": 90.0,
  "design_baseline_pct": 85.0,
  "delta_p_kpa": 48.2,
  "turbidity_ntu": 1.8,
  "fouling_alert": "NORMAL_OPERATION"
}`}
                  </pre>
                  <p className="mt-2.5 text-[11.5px] text-[#92A096]">
                    Payload di atas adalah model data simulasi konseptual untuk integrasi dashboard WBS 4.3 — bukan protokol perangkat fisik lapangan.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Flat Hairline WBS 3.1 3-Alternative Selection Table */}
          <ScrollReveal delay={120} className="mt-14 pt-8 ed-rule-t">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-5">
              <div className="text-xs text-[#92A096]">
                Perbandingan 3 Alternatif Filtrasi —{" "}
                <span className="font-[family-name:var(--font-mono)] text-[#F4F1EA]">WBS 3.1</span>
              </div>
              <button
                type="button"
                onClick={() => onOpenQa("lab")}
                className="text-xs text-[#C6F572] hover:underline cursor-pointer self-start sm:self-auto"
              >
                Lihat matriks evaluasi lengkap →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#F4F1EA]/12 ed-rule-b">
              <div className="py-5 md:pr-6">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-medium text-[#F4F1EA]">1. Sand / GAC</span>
                  <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#92A096]">
                    60–72%
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[#C5CDC7] leading-relaxed">
                  Biaya rendah, namun gagal menahan fraksi mikroplastik halus &lt; 100{" "}
                  <span className="normal-case">µm</span> secara konsisten.
                </p>
              </div>

              <div className="py-5 md:px-6 bg-[#F4F1EA]/[0.03]">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-medium text-[#C6F572]">
                    2. Pre-Filter + UF 0,1 <span className="normal-case">µm</span>
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#C6F572]">
                    Terpilih · &ge; 85%
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[#E5E8E3] leading-relaxed">
                  Titik optimum antara efisiensi penyisihan, tekanan rendah, OPEX moderat, dan kemudahan pemantauan ΔP.
                </p>
              </div>

              <div className="py-5 md:pl-6">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-medium text-[#F4F1EA]">3. Reverse Osmosis</span>
                  <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#92A096]">
                    &gt; 95%
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[#C5CDC7] leading-relaxed">
                  Penyisihan tertinggi, tetapi konsumsi energi pompa tekanan tinggi dan CAPEX membebani TCO IPAL.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   CHAPTER 03 — RICH FOREST OLIVE (#2E4330): CHARTER, 21-WBS TREE & GANTT
   ============================================================================ */
export function Chapter03Plan({ onOpenQa }) {
  const [charterTab, setCharterTab] = useState("milestones");
  const [wbsView, setWbsView] = useState("phase");
  const [activeM, setActiveM] = useState(0);
  const [selectedPhaseId, setSelectedPhaseId] = useState("4.0");
  const [cpOnly, setCpOnly] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [ganttEntered, setGanttEntered] = useState(false);
  const ganttRef = useRef(null);

  const currentM = MILESTONES[activeM];
  const phaseActs = useMemo(
    () => WBS_ACTIVITIES.filter((a) => a.phase === selectedPhaseId),
    [selectedPhaseId]
  );

  useEffect(() => {
    const el = ganttRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setGanttEntered(true);
          obs.disconnect();
        }
      },
      { threshold: 0.18 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const roleMap = { spn: "SPN-01", p1: "P-01", p2: "P-02", p3: "P-03", p4: "P-04", ext: "EXT-01" };
  const getA = (raci) => {
    const found = Object.entries(raci).find(([, val]) => val === "A");
    return found ? roleMap[found[0]] : "P-01";
  };
  const getRs = (raci) =>
    Object.entries(raci)
      .filter(([, val]) => val === "R")
      .map(([k]) => roleMap[k])
      .join(", ");

  const phaseSpans = GANTT_PHASE_SPANS;

  return (
    <section id="ch-plan" className="relative w-full bg-[#2E4330]">
      <NanofiberTunnelPortal />

      <div className="relative py-28 sm:py-36 bg-[#2E4330]">
        <div className="max-w-[1160px] mx-auto px-6 sm:px-10 md:pl-20 lg:pl-24 space-y-28">
          {/* 3A: Project Charter (7 Milestones | Ringkasan Charter & Stakeholder) */}
          <ScrollReveal>
            <ChartHeaderBar
              indexLabel="03A — Deliverable 1 · Project Charter"
              title="Mandat Sponsor & 7 Milestones"
              subtitle="Mandat resmi 24 minggu (Rp180 juta, 100% konseptual non-fisik) dikunci pada 7 gerbang M1–M7 bersama SPN-01 dan STC-01."
              qaKey="plan"
              onOpenQa={onOpenQa}
              actionSlot={
                <div className="inline-flex rounded-full p-0.5 bg-[#223324] border border-[#F4F1EA]/15 text-xs">
                  <button
                    type="button"
                    onClick={() => setCharterTab("milestones")}
                    className={`px-3.5 py-1.5 rounded-full cursor-pointer transition-colors ${
                      charterTab === "milestones"
                        ? "bg-[#C6F572] text-[#132627] font-semibold"
                        : "text-[#C5CDC7] hover:text-[#F4F1EA]"
                    }`}
                  >
                    7 Milestones (M1–M7)
                  </button>
                  <button
                    type="button"
                    onClick={() => setCharterTab("charter")}
                    className={`px-3.5 py-1.5 rounded-full cursor-pointer transition-colors ${
                      charterTab === "charter"
                        ? "bg-[#C6F572] text-[#132627] font-semibold"
                        : "text-[#C5CDC7] hover:text-[#F4F1EA]"
                    }`}
                  >
                    Ringkasan Charter
                  </button>
                </div>
              }
            />

            {charterTab === "milestones" ? (
              <div className="space-y-9 pt-2">
                <div className="relative px-2 pt-2">
                  <div className="absolute left-6 right-6 top-7 h-px bg-[#F4F1EA]/20" />
                  <div
                    className="absolute left-6 top-7 h-0.5 bg-[#C6F572] transition-all duration-500"
                    style={{ width: `calc(${(activeM / (MILESTONES.length - 1)) * 100}% - 12px)` }}
                  />
                  <div className="relative z-10 grid grid-cols-7 gap-2">
                    {MILESTONES.map((m, idx) => {
                      const selected = idx === activeM;
                      const passed = idx < activeM;
                      return (
                        <button
                          key={m.code}
                          type="button"
                          onClick={() => setActiveM(idx)}
                          className="flex flex-col items-center group cursor-pointer"
                        >
                          <span
                            className={`w-10 h-10 rounded-full flex items-center justify-center font-[family-name:var(--font-mono)] text-xs font-semibold border transition-all duration-250 ${
                              selected
                                ? "bg-[#C6F572] text-[#132627] border-[#C6F572] scale-110"
                                : passed
                                  ? "bg-[#223424] text-[#C6F572] border-[#C6F572]/55"
                                  : "bg-[#243626] text-[#F4F1EA]/80 border-[#F4F1EA]/22 group-hover:border-[#C6F572]/70"
                            }`}
                          >
                            {m.code}
                          </span>
                          <span className="mt-2 font-[family-name:var(--font-mono)] text-[10.5px] text-[#C5CDC7]">
                            W{m.week}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="ed-rule-y py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="font-[family-name:var(--font-mono)] text-[11px] text-[#C6F572]">
                      Gerbang {currentM.code} · Minggu {currentM.week} ({currentM.date})
                    </div>
                    <div className="mt-1.5 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl text-[#F4F1EA] font-normal">
                      {currentM.name}
                    </div>
                    <p className="mt-1.5 text-sm text-[#D6DDD7] max-w-2xl">{currentM.desc}</p>
                  </div>
                  <div className="shrink-0 font-[family-name:var(--font-mono)] text-xs text-[#C5CDC7]">
                    Sign-off: SPN-01 · STC-01 · P-01
                  </div>
                </div>
              </div>
            ) : (
              /* Project Charter Summary matching Dr. Enriko's Slide 4 */
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 ed-rule-y py-7">
                <div className="lg:col-span-7 divide-y divide-[#F4F1EA]/12">
                  {[
                    { k: "Nama & Kode", v: `${PROJECT_META.id} — ${PROJECT_META.name}` },
                    { k: "Justifikasi", v: CHARTER_DATA.justification },
                    {
                      k: "Waktu & Biaya",
                      v: `24 Minggu (${PROJECT_META.startDate} – ${PROJECT_META.endDate}) · Rp180.000.000 (WBS Rp165 Jt + Reserve Rp15 Jt)`,
                    },
                    {
                      k: "6 Deliverables",
                      v: CHARTER_DATA.deliverables.map((d) => `${d.id} ${d.name}`).join(" · "),
                    },
                    {
                      k: "Kualitas & Risiko",
                      v: "Efisiensi desain ≥ 85%, konvergensi simulasi 3 skenario, audit EXT-01, bebas scope creep fisik (mitigasi RSK-01..06).",
                    },
                  ].map((r) => (
                    <div key={r.k} className="py-3.5 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 text-xs">
                      <div className="sm:col-span-3 font-[family-name:var(--font-mono)] text-[#C6F572]">
                        {r.k}
                      </div>
                      <div className="sm:col-span-9 text-[#E5E8E3] leading-relaxed">{r.v}</div>
                    </div>
                  ))}
                </div>

                <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-[#F4F1EA]/14 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <div className="text-xs font-medium text-[#C6F572]">
                      Tata Kelola &amp; Pemangku Kepentingan
                    </div>
                    <div className="divide-y divide-[#F4F1EA]/12 border-t border-[#F4F1EA]/12 text-xs">
                      {[
                        { role: "SPN-01 · Sponsor", name: PROJECT_META.sponsor.name },
                        { role: "STC-01 · Steering", name: PROJECT_META.steeringCommittee.name },
                        { role: "P-01 · Project Mgr", name: "Muh. Ichsan Salam (+ Salwa, Balqis, Malika)" },
                        { role: "EXT-01 · Eksternal", name: PROJECT_META.externalEntity.assumedName },
                      ].map((s) => (
                        <div key={s.role} className="py-2.5">
                          <div className="font-[family-name:var(--font-mono)] text-[10.5px] text-[#E8C97E]">
                            {s.role}
                          </div>
                          <div className="text-[#F4F1EA] mt-0.5">{s.name}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#F4F1EA]/12 flex items-center justify-between font-[family-name:var(--font-mono)] text-[11px] text-[#C5CDC7]">
                    <span>Approval Charter (M1)</span>
                    <span className="text-[#C6F572]">Signed · 14 Sep 2026</span>
                  </div>
                </div>
              </div>
            )}
          </ScrollReveal>

          {/* 3B: WBS 7-Phase (Per Fase | Peta 21 WBS 1-Layar) */}
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
              <div>
                <div className="text-xs text-[#C6F572]/90 tracking-[0.06em] mb-2">
                  03B — Deliverable 2A · Work Breakdown Structure · 7 Fase · 21 Aktivitas · Rp165 Juta
                </div>
                <h3 className="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl lg:text-[54px] font-normal text-[#F4F1EA] leading-[1.04]">
                  Struktur Kerja 21 Aktivitas WBS
                </h3>
                <p className="mt-2.5 text-sm text-[#D6DDD7] max-w-xl">
                  Fase 4 (Pemodelan &amp; Simulasi Digital) menyerap porsi terbesar Rp52 juta (31,5% subtotal WBS), terhubung ke jadwal, biaya, dan RACI.
                </p>
              </div>

              <div className="inline-flex rounded-full p-0.5 bg-[#223324] border border-[#F4F1EA]/15 text-xs self-start md:self-auto shrink-0">
                <button
                  type="button"
                  onClick={() => setWbsView("phase")}
                  className={`px-3.5 py-1.5 rounded-full cursor-pointer transition-colors ${
                    wbsView === "phase"
                      ? "bg-[#C6F572] text-[#132627] font-semibold"
                      : "text-[#C5CDC7] hover:text-[#F4F1EA]"
                  }`}
                >
                  Per Fase
                </button>
                <button
                  type="button"
                  onClick={() => setWbsView("tree")}
                  className={`px-3.5 py-1.5 rounded-full cursor-pointer transition-colors ${
                    wbsView === "tree"
                      ? "bg-[#C6F572] text-[#132627] font-semibold"
                      : "text-[#C5CDC7] hover:text-[#F4F1EA]"
                  }`}
                >
                  Peta 21 WBS (1 Layar)
                </button>
              </div>
            </div>

            {wbsView === "phase" ? (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 border-y border-[#F4F1EA]/16 divide-y sm:divide-y-0 sm:divide-x divide-[#F4F1EA]/12 mb-8">
                  {WBS_PHASES.map((p) => {
                    const active = p.id === selectedPhaseId;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSelectedPhaseId(p.id)}
                        className={`p-4 text-left cursor-pointer transition-colors relative ${
                          active
                            ? "bg-[#F4F1EA]/10 text-[#F4F1EA]"
                            : "text-[#C5CDC7] hover:bg-[#F4F1EA]/[0.05] hover:text-[#F4F1EA]"
                        }`}
                      >
                        {active && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-0 bottom-0 h-0.5 bg-[#C6F572]"
                          />
                        )}
                        <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[11px]">
                          <span className={active ? "text-[#C6F572] font-semibold" : "text-[#C5CDC7]"}>
                            {p.id}
                          </span>
                          <span className="text-[10px] text-[#B8C4BA]">{p.weeks}</span>
                        </div>
                        <div className="my-2 text-sm font-medium leading-snug text-[#F4F1EA]">
                          {p.name}
                        </div>
                        <div className="font-[family-name:var(--font-mono)] text-xs text-[#D6DDD7]">
                          Rp{p.budget / 1e6} Jt
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 border-b border-[#F4F1EA]/14">
                  {phaseActs.map((act) => (
                    <div
                      key={act.code}
                      className="py-5 border-t border-[#F4F1EA]/14 flex flex-col justify-between gap-2.5"
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-[15px] font-medium text-[#F4F1EA]">
                          <span className="font-[family-name:var(--font-mono)] text-xs text-[#C6F572] mr-2.5">
                            {act.code}
                          </span>
                          {act.name}
                        </span>
                        {act.critical && (
                          <span className="shrink-0 font-[family-name:var(--font-mono)] text-[10px] text-[#E8C97E]">
                            Critical
                          </span>
                        )}
                      </div>

                      <div className="text-sm text-[#D6DDD7] leading-relaxed">{act.output}</div>

                      {act.code === "6.2" && (
                        <div className="text-xs text-[#E8C97E] pt-1">
                          Catatan: Fixed-fee EXT-01 Rp6 Jt (0 jam internal); supervisi TOR oleh P-01 tercatat di WBS 6.1, 6.3, dan 7.1.
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-2 font-[family-name:var(--font-mono)] text-[11px] text-[#B8C4BA] pt-1">
                        <span>
                          W{act.startW}–W{act.endW}
                        </span>
                        <span>
                          A: <strong className="text-[#F4F1EA] font-medium">{getA(act.raci)}</strong> · R: {getRs(act.raci)}
                        </span>
                        <span className="text-[#C6F572]">Rp{act.budget / 1e6} Jt</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              /* 1-Screen Complete 7-Phase × 21-Activity WBS Tree */
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 border-y border-[#F4F1EA]/16 divide-y sm:divide-y-0 lg:divide-x divide-[#F4F1EA]/12">
                  {WBS_PHASES.map((phase) => {
                    const acts = WBS_ACTIVITIES.filter((a) => a.phase === phase.id);
                    return (
                      <div key={phase.id} className="p-3.5 flex flex-col gap-3">
                        <div className="pb-2.5 border-b border-[#F4F1EA]/14">
                          <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[10.5px]">
                            <span className="text-[#C6F572] font-semibold">{phase.id}</span>
                            <span className="text-[#B8C4BA]">{phase.weeks}</span>
                          </div>
                          <div className="mt-1 text-xs font-medium text-[#F4F1EA] leading-snug">
                            {phase.name}
                          </div>
                          <div className="mt-1 font-[family-name:var(--font-mono)] text-[10.5px] text-[#E8C97E]">
                            Rp{phase.budget / 1e6} Jt
                          </div>
                        </div>

                        <div className="space-y-2.5 flex-1">
                          {acts.map((act) => (
                            <button
                              key={act.code}
                              type="button"
                              onClick={() => {
                                setSelectedPhaseId(phase.id);
                                setWbsView("phase");
                              }}
                              className="w-full text-left group cursor-pointer"
                            >
                              <div className="flex items-center justify-between gap-1 font-[family-name:var(--font-mono)] text-[10px]">
                                <span className="text-[#F4F1EA] group-hover:text-[#C6F572] transition-colors">
                                  {act.code}
                                </span>
                                <span className="flex items-center gap-1">
                                  {act.milestone && (
                                    <span className="text-[#C6F572] font-semibold">
                                      {act.milestone}
                                    </span>
                                  )}
                                  {act.critical && (
                                    <span
                                      className="w-1.5 h-1.5 rounded-full bg-[#E8C97E]"
                                      title="Critical Path"
                                    />
                                  )}
                                </span>
                              </div>
                              <div className="text-[11px] text-[#D6DDD7] leading-snug mt-0.5">
                                {act.name}
                              </div>
                              <div className="font-[family-name:var(--font-mono)] text-[9.5px] text-[#B8C4BA] mt-0.5">
                                W{act.startW}–{act.endW} · Rp{act.budget / 1e6}Jt
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#C5CDC7]">
                  <span>
                    Subtotal 21 Aktivitas: <strong className="text-[#F4F1EA] font-medium">Rp165 Jt</strong> + Contingency Reserve <strong className="text-[#C6F572] font-medium">Rp15 Jt</strong> = Rp180 Jt.
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-[11px] inline-flex items-center gap-3">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E8C97E]" /> Critical Path
                    </span>
                    <span className="text-[#C6F572]">M1–M7 Milestone</span>
                  </span>
                </div>
              </div>
            )}
          </ScrollReveal>

          {/* 3C: Matte 24-Week Gantt Chart & Critical Path */}
          <ScrollReveal>
            <ChartHeaderBar
              indexLabel="03C — Deliverable 2B · Timeline 24 Minggu"
              title="Gantt Chart & Jalur Kritis"
              subtitle="Jalur kritis 10 aktivitas (1.1 → 7.2) mengunci durasi tepat 24 minggu tanpa kelonggaran hingga serah terima M7."
              qaKey="plan"
              onOpenQa={onOpenQa}
              actionLabel="Zoom HD Gantt (21 WBS)"
              onAction={() => setZoomOpen(true)}
              actionSlot={
                <button
                  type="button"
                  onClick={() => setCpOnly((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full border text-xs cursor-pointer transition-colors ${
                    cpOnly
                      ? "bg-[#D96B6B] border-[#D96B6B] text-[#132627] font-semibold"
                      : "border-[#F4F1EA]/24 text-[#F4F1EA] hover:border-[#F4F1EA]/55"
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  {cpOnly ? "Jalur Kritis Aktif" : "Sorot Jalur Kritis"}
                </button>
              }
            />

            <div ref={ganttRef} className="space-y-3.5 py-6 ed-rule-y">
              <div className="grid grid-cols-12 gap-3 pb-3 border-b border-[#F4F1EA]/14">
                <div className="col-span-4 lg:col-span-3 text-xs text-[#C5CDC7]">Fase WBS</div>
                <div className="col-span-8 lg:col-span-9 grid grid-cols-6 gap-1.5 text-center font-[family-name:var(--font-mono)] text-[11px] text-[#D6DDD7]">
                  {["Sep '26", "Okt '26", "Nov '26", "Des '26", "Jan '27", "Feb '27"].map((m) => (
                    <div key={m} className="py-1 border-b border-[#F4F1EA]/12">
                      {m}
                    </div>
                  ))}
                </div>
              </div>

              {phaseSpans.map((p, idx) => {
                const leftPct = ((p.start - 1) / 24) * 100;
                const widthPct = ((p.end - p.start + 1) / 24) * 100;
                const dimmed = cpOnly && !p.cp;
                return (
                  <div
                    key={p.id}
                    className={`grid grid-cols-12 gap-3 items-center transition-opacity duration-300 ${
                      dimmed ? "opacity-25" : "opacity-100"
                    }`}
                  >
                    <div className="col-span-4 lg:col-span-3 pr-2 truncate text-sm text-[#F4F1EA]">
                      <span className="font-[family-name:var(--font-mono)] text-xs text-[#C6F572] mr-2">
                        {p.id}
                      </span>
                      {p.name}
                    </div>
                    <div className="col-span-8 lg:col-span-9 relative h-8 rounded-full bg-[#1F3121]/70 overflow-hidden">
                      <div
                        className="absolute top-1 bottom-1 rounded-full flex items-center justify-between gap-1 px-2.5 sm:px-3 overflow-hidden font-[family-name:var(--font-mono)] text-[10px] sm:text-[11px] font-semibold transition-all duration-700 ease-out"
                        style={{
                          left: `${leftPct}%`,
                          width: ganttEntered ? `${widthPct}%` : "0%",
                          transitionDelay: `${idx * 60}ms`,
                          backgroundColor: p.cp && cpOnly ? "#D96B6B" : p.color,
                          color: "#132627",
                        }}
                      >
                        <span className="whitespace-nowrap truncate">
                          W{p.start}–W{p.end}
                        </span>
                        {p.end - p.start >= 5 && (
                          <span className="hidden md:inline text-[10px] whitespace-nowrap shrink-0 opacity-85">
                            {p.milestone}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              <div className="pt-4 font-[family-name:var(--font-mono)] text-xs text-[#D6DDD7]">
                <strong className="text-[#E8C97E] font-medium">Critical Path A:</strong> 1.1 → 1.3 → 2.1 → 2.3 (M2) → 3.1 → 3.2 (M3) → 4.2 (M4) → 4.4 (M5) → 5.3 (M6) → 7.2 (M7)
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      <GanttZoomModal open={zoomOpen} onClose={() => setZoomOpen(false)} />
    </section>
  );
}
