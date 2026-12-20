import React from "react";
import { playTick } from "../utils/microSound";

export const SECTIONS_RAIL = [
  { id: "hero", num: "00", label: "MISSION OVERVIEW", short: "overview" },
  { id: "charter", num: "01", label: "PROJECT CHARTER", short: "project charter" },
  { id: "wbs-gantt", num: "02", label: "WBS & GANTT", short: "wbs & gantt" },
  { id: "financials", num: "03", label: "COST & FINANCIALS", short: "cost & financials" },
  { id: "resource-raci", num: "04", label: "ORG & RACI", short: "org & raci" },
  { id: "risk", num: "05", label: "RISK REGISTER", short: "risk register" },
  { id: "digital-twin", num: "06", label: "DIGITAL TWIN LAB", short: "digital twin lab" },
  { id: "change-request", num: "07", label: "TRACEABILITY & CR-01", short: "traceability & cr-01" },
];

export default function TelemetryScrollRail({ activeId = "hero", isLight = false }) {
  return (
    <aside
      aria-label="Navigasi Cepat Seksi Proyek"
      className="fixed right-3 2xl:right-5 top-1/2 -translate-y-1/2 z-30 hidden xl:flex flex-col items-end gap-2.5 pointer-events-none"
    >
      {SECTIONS_RAIL.map((s) => {
        const active = activeId === s.id;
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            aria-label={`${s.num} ${s.label}`}
            onMouseEnter={() => playTick("hover")}
            onClick={() => playTick("click")}
            className="group relative flex items-center justify-end py-1 pl-3 pointer-events-auto"
          >
            {/* Hover-only floating pill label — zero overlap at rest on 1440px viewports */}
            <span
              className={`pointer-events-none absolute right-8 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.14em] px-2.5 py-1 rounded-full border whitespace-nowrap opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-lg ${
                isLight
                  ? "bg-[#0c0b0b] text-[#fdfcfa] border-[#0c0b0b]"
                  : "bg-[#fdfcfa] text-[#0c0b0b] border-[#fdfcfa]"
              }`}
            >
              {s.num} · {s.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                active
                  ? isLight
                    ? "w-6 h-[2.5px] bg-[#0c0b0b]"
                    : "w-6 h-[2.5px] bg-[#38bdf8] shadow-[0_0_8px_rgba(56,189,248,0.85)]"
                  : isLight
                  ? "w-2.5 h-[1.5px] bg-[#0c0b0b]/35 group-hover:w-5 group-hover:bg-[#0c0b0b]"
                  : "w-2.5 h-[1.5px] bg-[#fdfcfa]/35 group-hover:w-5 group-hover:bg-[#fdfcfa]"
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
}
