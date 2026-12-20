import React from "react";
import { AmbientHydroCanvas } from "./InteractivePrimitives";

export default function SlideShell({
  bg,
  bgOpacity = 0.2,
  ambientParticles = false,
  code,
  tag,
  title,
  accentWord,
  rightSlot,
  children,
}) {
  return (
    <div className="relative w-full h-full flex flex-col overflow-hidden bg-[#030509]">
      {/* Native 2K HD 16:9 Backdrop — Zero Noise, Zero Blur */}
      {bg && (
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          <img
            src={bg}
            alt=""
            className="w-full h-full object-cover object-center"
            style={{ opacity: bgOpacity }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 80% 70% at 50% 35%, rgba(5,10,20,0.42) 0%, rgba(3,5,9,0.88) 72%, rgba(2,4,8,0.97) 100%)",
            }}
          />
          {/* Linear-style subtle top horizon glow */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[180px]"
            style={{
              background:
                "radial-gradient(ellipse at top, rgba(56,189,248,0.12) 0%, rgba(56,189,248,0) 72%)",
            }}
          />
        </div>
      )}

      {/* Optional Ambient Hydro Particles on Cover & Closing */}
      {ambientParticles && <AmbientHydroCanvas density={30} />}

      {/* Generous Keynote Content Frame */}
      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 py-4 sm:py-5 lg:py-6 flex-1 flex flex-col min-h-0">
        {title && (
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 mb-5 border-b border-white/[0.08] shrink-0">
            <div className="min-w-0">
              <div className="flex items-center gap-2.5 font-[family-name:var(--font-mono)] text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[#38bdf8]">
                <span className="px-2 py-0.5 rounded-md bg-[#38bdf8]/12 border border-[#38bdf8]/30 font-bold">
                  {code}
                </span>
                <span className="text-slate-400 truncate">{tag}</span>
              </div>
              <h2 className="mt-1.5 font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-[42px] font-bold uppercase tracking-wide leading-[1.02] text-white truncate">
                {title}{" "}
                {accentWord && (
                  <span className="font-[family-name:var(--font-serif)] italic font-normal normal-case text-[#38bdf8]">
                    {accentWord}
                  </span>
                )}
              </h2>
            </div>
            {rightSlot && <div className="shrink-0">{rightSlot}</div>}
          </div>
        )}

        <div className="flex-1 min-h-0 flex flex-col">{children}</div>
      </div>
    </div>
  );
}
