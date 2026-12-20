import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Presentation } from "lucide-react";
import { PROJECT_META } from "../data/projectData";
import { SECTIONS_RAIL } from "./TelemetryScrollRail";
import { playTick } from "../utils/microSound";

export default function WaveFooter({ onStartPresentation }) {
  const footerRef = useRef(null);
  const [parallax, setParallax] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (!footerRef.current) return;
      const rect = footerRef.current.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const progress = Math.max(0, Math.min(1, (vh - rect.top) / (vh + 240)));
      setParallax(progress);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 4 organic contour wave layers shifting vertically at distinct parallax speeds (motion.zajno.com tribute)
  const shift1 = (1 - parallax) * 26;
  const shift2 = (1 - parallax) * 18;
  const shift3 = (1 - parallax) * 10;
  const shift4 = (1 - parallax) * 4;

  return (
    <div ref={footerRef} className="relative bg-black text-[#fdfcfa] overflow-x-clip">
      {/* 4-Layer Pure OLED Dark Parallax Hydro-Contour SVG Bridge */}
      <div className="relative w-full h-[130px] sm:h-[175px] lg:h-[215px] overflow-hidden -mb-px pointer-events-none select-none">
        <svg
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
          aria-hidden="true"
        >
          {/* Layer 1 */}
          <g style={{ transform: `translate3d(0, ${shift1}px, 0)` }}>
            <path
              d="M-40,140 C110,45 270,130 420,95 C565,62 675,20 825,60 C980,100 1120,25 1290,52 C1365,64 1420,92 1480,74 L1480,260 L-40,260 Z"
              fill="#0a0d14"
              stroke="rgba(56,189,248,0.25)"
              strokeWidth="1"
            />
          </g>
          {/* Layer 2 */}
          <g style={{ transform: `translate3d(0, ${shift2}px, 0)` }}>
            <path
              d="M-40,152 C140,86 290,156 475,112 C640,72 785,126 960,92 C1130,58 1280,115 1480,82 L1480,260 L-40,260 Z"
              fill="#06080c"
              stroke="rgba(253,252,250,0.26)"
              strokeWidth="1.1"
            />
          </g>
          {/* Layer 3 */}
          <g style={{ transform: `translate3d(0, ${shift3}px, 0)` }}>
            <path
              d="M-40,178 C190,112 365,186 585,134 C740,98 920,164 1110,126 C1255,97 1370,145 1480,118 L1480,260 L-40,260 Z"
              fill="#030406"
              stroke="rgba(56,189,248,0.32)"
              strokeWidth="1"
            />
          </g>
          {/* Layer 4 (Seals smoothly into pure #000000 footer) */}
          <g style={{ transform: `translate3d(0, ${shift4}px, 0)` }}>
            <path
              d="M-40,204 C220,146 430,214 680,168 C890,130 1070,192 1265,156 C1360,138 1425,168 1480,154 L1480,260 L-40,260 Z"
              fill="#000000"
              stroke="rgba(253,252,250,0.48)"
              strokeWidth="1.1"
            />
          </g>
        </svg>
      </div>

      {/* Editorial Asymmetric Footer Body (Pure #000000) */}
      <footer id="site-footer" className="bg-black text-[#fdfcfa] pt-10 pb-12 px-6 lg:px-12">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-[#fdfcfa]/14">
            {/* Left ~50%: Giant 3-Line Display Statement */}
            <div className="md:col-span-6 space-y-5">
              <div className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.2em] text-[#38bdf8]">
                {PROJECT_META.id} // BASELINE v1.0
              </div>
              <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-[0.04em] leading-[0.95] text-[#fdfcfa]">
                MICROPLASTIC
                <br />
                HUNTER
                <br />
                PROJECT PLAN
              </h2>
              <p className="font-[family-name:var(--font-serif)] italic text-lg sm:text-xl text-[#fdfcfa]/75 max-w-md leading-snug">
                &ldquo;Studi kelayakan, desain konseptual, dan simulasi digital sistem filtrasi serta pemantauan IoT mikroplastik IPAL komunal.&rdquo;
              </p>
              {onStartPresentation && (
                <button
                  type="button"
                  onClick={() => {
                    playTick("click");
                    onStartPresentation();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#fdfcfa]/35 text-xs font-[family-name:var(--font-mono)] tracking-[0.14em] text-[#fdfcfa] hover:bg-[#fdfcfa] hover:text-[#0c0b0b] transition-all cursor-pointer"
                >
                  <Presentation className="w-3.5 h-3.5" />
                  <span>BUKA MODE PRESENTASI SIDANG</span>
                </button>
              )}
            </div>

            {/* Middle ~25%: N. Navigation Index */}
            <div className="md:col-span-3 space-y-4">
              <div className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.18em] text-[#fdfcfa]">
                N.
              </div>
              <ul className="space-y-2.5">
                {SECTIONS_RAIL.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      onMouseEnter={() => playTick("hover")}
                      onClick={() => playTick("click")}
                      className="inline-flex items-center gap-2 text-sm text-[#fdfcfa]/75 hover:text-[#fdfcfa] hover:underline underline-offset-4 transition-colors"
                    >
                      <span className="font-[family-name:var(--font-mono)] text-[10px] text-[#38bdf8]">
                        {s.num}
                      </span>
                      <span>{s.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right ~25%: D. Deliverables & Academic Links */}
            <div className="md:col-span-3 space-y-4">
              <div className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.18em] text-[#fdfcfa]">
                D.
              </div>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href="./assets/MPH-2026-01_Gantt_Chart_24_Minggu.pdf"
                    download
                    onMouseEnter={() => playTick("hover")}
                    className="inline-flex items-center gap-1.5 text-[#38bdf8] hover:underline underline-offset-4"
                  >
                    <span>Gantt Chart (PDF Vector)</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="./assets/MPH-2026-01_Gantt_Chart_24_Minggu.png"
                    download
                    onMouseEnter={() => playTick("hover")}
                    className="inline-flex items-center gap-1.5 text-[#fdfcfa]/75 hover:text-[#fdfcfa] hover:underline underline-offset-4"
                  >
                    <span>Gantt Chart (PNG HD)</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="./assets/MPH-2026-01_Integrated_Project_Plan_v1.0.md"
                    download
                    onMouseEnter={() => playTick("hover")}
                    className="inline-flex items-center gap-1.5 text-[#fdfcfa]/75 hover:text-[#fdfcfa] hover:underline underline-offset-4"
                  >
                    <span>Integrated Project Plan (.MD)</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
              </ul>

              <div className="pt-5 border-t border-[#fdfcfa]/12 space-y-1.5 text-xs text-[#a3a3ad]">
                <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#fdfcfa]/60 tracking-[0.14em]">
                  AKADEMIK &amp; TIM
                </div>
                <p className="text-[#fdfcfa]/85 font-medium">{PROJECT_META.group}</p>
                <p>Dosen: {PROJECT_META.lecturer}</p>
                <p className="text-[11px] text-[#a3a3ad]/80">
                  Murni studi konseptual &amp; simulasi digital tanpa fabrikasi fisik.
                </p>
              </div>
            </div>
          </div>

          {/* Minimalist Bottom Bar (extra right padding clears floating SoundToggle cleanly) */}
          <div className="pt-6 sm:pr-16 flex flex-col sm:flex-row items-center justify-between gap-3 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.12em] text-[#a3a3ad]">
            <span>{PROJECT_META.id} • TELKOM UNIVERSITY • MANAJEMEN PROYEK</span>
            <span>© 2026 {PROJECT_META.group.toUpperCase()} — ALL RIGHTS RESERVED.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
