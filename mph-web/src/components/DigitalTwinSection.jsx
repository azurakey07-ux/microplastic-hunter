import React, { useState } from "react";
import OpticalFiltrationMotion from "./OpticalFiltrationMotion";
import IsometricFlowMotion from "./IsometricFlowMotion";
import InteractiveOrbsMotion from "./InteractiveOrbsMotion";
import RevealBlock from "./RevealBlock";
import { playTick } from "../utils/microSound";

export default function DigitalTwinSection() {
  const [activeMotion, setActiveMotion] = useState("all"); // all | optical | isometric | physics

  return (
    <section
      id="digital-twin"
      className="relative py-24 lg:py-32 bg-black border-b border-[#fdfcfa]/14 overflow-x-clip"
    >
      {/* Crisp Native-Aspect 2K CAD Architecture Backdrop */}
      <div
        className="absolute right-0 top-0 w-full h-[640px] lg:h-[820px] opacity-28 bg-cover bg-right-top bg-no-repeat pointer-events-none"
        style={{ backgroundImage: "url('./images/architecture-grid.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/82 to-black pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
        {/* Header */}
        <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#fdfcfa]/15">
          <div>
            <div className="tactical-index mb-2">
              [06 // DIGITAL TWIN LAB] — CONCEPTUAL &amp; SIMULATION PROOF (WBS 3.2, 3.3, 4.2 &amp; 4.3)
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[0.04em] uppercase leading-[0.98]">
              MOTION TELEMETRY{" "}
              <span className="font-[family-name:var(--font-serif)] italic font-normal normal-case text-[#fdfcfa]/75">
                &amp; simulation lab
              </span>
            </h2>
            <p className="text-sm text-[#a3a3ad] max-w-2xl mt-2.5">
              Visualisasi gerak real-time untuk mengilustrasikan alur filtrasi bertingkat, deteksi optik mikroplastik, skematik proses IoT, dan respon fisika partikel dalam batasan studi simulasi digital.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            {[
              { id: "all", label: "TAMPILKAN SEMUA" },
              { id: "optical", label: "01 // OPTICAL LASER" },
              { id: "isometric", label: "02 // ISOMETRIC PFD" },
              { id: "physics", label: "03 // CURSOR PHYSICS" },
            ].map((t) => (
              <button
                key={t.id}
                onMouseEnter={() => playTick("hover")}
                onClick={() => {
                  playTick("click");
                  setActiveMotion(t.id);
                }}
                className={`px-4 py-2 rounded-full font-[family-name:var(--font-mono)] text-[11px] border transition cursor-pointer ${
                  activeMotion === t.id
                    ? "bg-[#fdfcfa] text-[#0c0b0b] border-[#fdfcfa] font-bold"
                    : "bg-[#11131a] text-[#fdfcfa]/80 border-[#fdfcfa]/22 hover:border-[#fdfcfa]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </RevealBlock>

        {(activeMotion === "all" || activeMotion === "optical") && <OpticalFiltrationMotion />}
        {(activeMotion === "all" || activeMotion === "isometric") && <IsometricFlowMotion />}
        {(activeMotion === "all" || activeMotion === "physics") && <InteractiveOrbsMotion />}
      </div>
    </section>
  );
}
