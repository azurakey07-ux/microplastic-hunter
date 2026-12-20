import React, { useState } from "react";
import { Cpu, Layers, Activity, ShieldAlert } from "lucide-react";

const NODES = {
  intake: {
    id: "intake",
    code: "NODE 01 // WBS 2.1 & 3.2",
    title: "EQUALIZATION & INTAKE TANK",
    subtitle: "Penampung Efluen Sekunder IPAL Komunal DLH",
    specs: [
      "Kapasitas Simulasi: 25–50 m³/hari",
      "Sensor Awal: pH, Suhu, TDS, & Debit Ultrasonik",
      "Fungsi: Menstabilkan fluktuasi aliran & TSS masuk",
    ],
    risk: "RSK-01 (High 16): Bias variasi ukuran mikroplastik awal",
    owner: "P-02 (Salwa — Process Lead)",
  },
  membranes: {
    id: "membranes",
    code: "NODE 02 // WBS 3.1 & 3.2",
    title: "3-VESSEL PARALLEL MEMBRANE ARRAY",
    subtitle: "Unit Filtrasi Bertingkat Konseptual (Skema Isometrik)",
    specs: [
      "Konfigurasi: 3 Tabung Membran Paralel (Redundansi N+1)",
      "Mekanisme: Cross-flow filtration mencegah fouling dini",
      "Target Penyisihan: 85% Baseline (92% Optimis)",
    ],
    risk: "RSK-04 (Med 12): Scope creep menuju detail fabrikasi fisik",
    owner: "P-02 (Salwa) & P-01 (Ichsan)",
  },
  iot: {
    id: "iot",
    code: "NODE 03 // WBS 3.3 & 4.2",
    title: "IoT OPTICAL TURBIDITY & ΔP GATEWAY",
    subtitle: "Arsitektur Akuisisi Data & Prediksi Berbasis Simulasi",
    specs: [
      "Sensor: Optical Scattering + Differential Pressure Transmitter",
      "Protokol Konseptual: MQTT / LoRaWAN Edge Telemetry",
      "Output: Dashboard Visualisasi WBS 4.3 + Alert WBS 4.4",
    ],
    risk: "RSK-03 (High 15): Kompleksitas rumus efisiensi & logika IoT",
    owner: "P-03 (Balqis — IoT & Sim Lead)",
  },
  recirc: {
    id: "recirc",
    code: "NODE 04 // WBS 5.1 & 6.2",
    title: "EFFLUENT OUTLET & BACKWASH LOOP",
    subtitle: "Sirkulasi Pembersihan & Verifikasi Eksternal EXT-01",
    specs: [
      "Konsumsi Daya Pompa: 0.36 kWh/m³ (Baseline WBS 5.1)",
      "Backwash Otomatis: Terpicu saat ΔP > 1.2 bar",
      "Validasi Teknis: Diaudit EXT-01 pada WBS 6.2 (W17–W18)",
    ],
    risk: "RSK-02 (High 16): Keterlambatan review pihak eksternal EXT-01",
    owner: "P-01 (Ichsan) & EXT-01",
  },
};

export default function IsometricFlowMotion() {
  const [activeNode, setActiveNode] = useState("membranes");
  const info = NODES[activeNode];

  return (
    <div className="telemetry-panel rounded-2xl p-6 lg:p-8 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#f0f0fa]/15 pb-5">
        <div>
          <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs text-[#38bdf8] tracking-[0.18em] mb-1">
            <Layers className="w-4 h-4" />
            <span>MOTION GRAPHIC 02 // ANIMATED ISOMETRIC CAD & IoT CLOSED-LOOP (REF: ARCHITECTURE GRID)</span>
          </div>
          <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold uppercase tracking-wide">
            SKEMATIK ALIR PROSES KONSEPTUAL & TELEMETRI IoT
          </h3>
        </div>
        <div className="font-[family-name:var(--font-mono)] text-[11px] text-[#a0a0aa]">
          KLIK SUBSISTEM PADA DIAGRAM UNTUK INSPEKSI SPESIFIKASI WBS
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-center">
        {/* Animated Isometric SVG Canvas (Directly Inspired by Image 2) */}
        <div className="xl:col-span-8 relative border border-[#f0f0fa]/15 bg-[#030508] p-4 overflow-hidden">
          <svg
            viewBox="0 0 820 460"
            className="w-full h-auto select-none"
            role="img"
            aria-label="Animated Isometric Closed-Loop Microplastic Filtration Schematic"
          >
            <defs>
              <filter id="cyanGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <linearGradient id="vesselGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(56,189,248,0.28)" />
                <stop offset="50%" stopColor="rgba(240,240,250,0.08)" />
                <stop offset="100%" stopColor="rgba(56,189,248,0.22)" />
              </linearGradient>
            </defs>

            {/* Isometric Floor Grid */}
            <g stroke="rgba(240,240,250,0.06)" strokeWidth="1">
              {[0, 1, 2, 3, 4, 5, 6].map((k) => (
                <line
                  key={`g1-${k}`}
                  x1={100 + k * 75}
                  y1={360 - k * 35}
                  x2={420 + k * 75}
                  y2={520 - k * 35}
                />
              ))}
              {[0, 1, 2, 3, 4, 5, 6].map((k) => (
                <line
                  key={`g2-${k}`}
                  x1={100 + k * 55}
                  y1={360 + k * 25}
                  x2={520 + k * 55}
                  y2={140 + k * 25}
                />
              ))}
            </g>

            {/* Closed-Loop Isometric Piping (Base Frame) */}
            <g fill="none" stroke="rgba(240,240,250,0.24)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M 150 220 L 245 270 L 340 220 L 495 140 L 650 220 L 500 305 L 365 380 L 210 295 Z" />
            </g>

            {/* Animated Fluid Flow Stream inside Pipes */}
            <g fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="10 14" filter="url(#cyanGlow)">
              <path d="M 150 220 L 245 270 L 340 220 L 495 140 L 650 220 L 500 305 L 365 380 L 210 295 Z">
                <animate attributeName="stroke-dashoffset" from="120" to="0" dur="3.5s" repeatCount="indefinite" />
              </path>
            </g>

            {/* Moving Fluid Packet Glows along Closed Loop */}
            {[0, 1.4, 2.8].map((delay, idx) => (
              <circle key={`pkt-${idx}`} r="4.5" fill="#f0f0fa" filter="url(#cyanGlow)">
                <animateMotion
                  dur="4.2s"
                  begin={`${delay}s`}
                  repeatCount="indefinite"
                  path="M 150 220 L 245 270 L 340 220 L 495 140 L 650 220 L 500 305 L 365 380 L 210 295 Z"
                />
              </circle>
            ))}

            {/* NODE 01: INTAKE RESERVOIR TANK (Left) */}
            <g
              onClick={() => setActiveNode("intake")}
              className="cursor-pointer transition-opacity"
              opacity={activeNode === "intake" ? 1 : 0.78}
            >
              <ellipse cx="145" cy="175" rx="44" ry="20" fill="rgba(16,24,38,0.9)" stroke={activeNode === "intake" ? "#38bdf8" : "#f0f0fa"} strokeWidth="1.6" />
              <path d="M 101 175 L 101 255 A 44 20 0 0 0 189 255 L 189 175" fill="rgba(10,16,26,0.85)" stroke={activeNode === "intake" ? "#38bdf8" : "#f0f0fa"} strokeWidth="1.6" />
              {/* Animated Oscillating Water Level inside Tank */}
              <ellipse cx="145" cy="210" rx="41" ry="17" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" strokeWidth="1">
                <animate attributeName="cy" values="206;213;206" dur="3s" repeatCount="indefinite" />
              </ellipse>
              <text x="145" y="294" textAnchor="middle" fill="#f0f0fa" fontSize="10" fontFamily="JetBrains Mono, monospace">
                01 // INTAKE TANK
              </text>
            </g>

            {/* NODE 02: 3 PARALLEL MEMBRANE VESSELS (Center — Signature of Image 2!) */}
            <g
              onClick={() => setActiveNode("membranes")}
              className="cursor-pointer"
              opacity={activeNode === "membranes" ? 1 : 0.8}
            >
              {[0, 1, 2].map((idx) => {
                const bx = 335 + idx * 52;
                const by = 215 + idx * 28;
                return (
                  <g key={`ves-${idx}`} transform={`translate(${bx}, ${by}) rotate(-27)`}>
                    <rect
                      x="-48"
                      y="-18"
                      width="96"
                      height="36"
                      rx="14"
                      fill="url(#vesselGlow)"
                      stroke={activeNode === "membranes" ? "#38bdf8" : "rgba(240,240,250,0.65)"}
                      strokeWidth="1.6"
                    />
                    {/* Animated Cross-flow Laser/Particle Core inside Vessel */}
                    <line x1="-38" y1="-7" x2="38" y2="7" stroke="#38bdf8" strokeWidth="1.3" strokeDasharray="6 6">
                      <animate attributeName="stroke-dashoffset" from="24" to="0" dur={`${1.4 + idx * 0.2}s`} repeatCount="indefinite" />
                    </line>
                    <line x1="-38" y1="7" x2="38" y2="-7" stroke="#f0f0fa" strokeWidth="1.1" strokeDasharray="5 7">
                      <animate attributeName="stroke-dashoffset" from="0" to="24" dur={`${1.6 + idx * 0.2}s`} repeatCount="indefinite" />
                    </line>
                    <circle cx="0" cy="0" r="3" fill="#f0f0fa">
                      <animate attributeName="opacity" values="0.3;1;0.3" dur="1.5s" begin={`${idx * 0.3}s`} repeatCount="indefinite" />
                    </circle>
                  </g>
                );
              })}
              <text x="415" y="335" textAnchor="middle" fill="#38bdf8" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                02 // 3-VESSEL MEMBRANE ARRAY
              </text>
            </g>

            {/* NODE 03: IoT OPTICAL SENSOR & GATEWAY (Upper Right) */}
            <g
              onClick={() => setActiveNode("iot")}
              className="cursor-pointer"
              opacity={activeNode === "iot" ? 1 : 0.8}
            >
              <polygon
                points="500,98 545,120 500,142 455,120"
                fill="rgba(16,28,42,0.9)"
                stroke={activeNode === "iot" ? "#10b981" : "#38bdf8"}
                strokeWidth="1.8"
              />
              {/* Pulsing Wireless Signal Rings */}
              {[1, 2, 3].map((ring) => (
                <circle
                  key={`sig-${ring}`}
                  cx="500"
                  cy="92"
                  r={8 * ring}
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="1.2"
                >
                  <animate attributeName="r" values={`${6 * ring};${14 * ring}`} dur="2.2s" begin={`${ring * 0.4}s`} repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.8;0" dur="2.2s" begin={`${ring * 0.4}s`} repeatCount="indefinite" />
                </circle>
              ))}
              <circle cx="500" cy="118" r="4" fill="#10b981" />
              <text x="500" y="72" textAnchor="middle" fill="#f0f0fa" fontSize="10" fontFamily="JetBrains Mono, monospace">
                03 // IoT TELEMETRY NODE
              </text>
            </g>

            {/* NODE 04: RECIRCULATION PUMP & BACKWASH LOOP (Right/Bottom) */}
            <g
              onClick={() => setActiveNode("recirc")}
              className="cursor-pointer"
              opacity={activeNode === "recirc" ? 1 : 0.8}
            >
              <circle
                cx="645"
                cy="220"
                r="26"
                fill="rgba(12,16,24,0.95)"
                stroke={activeNode === "recirc" ? "#f59e0b" : "#f0f0fa"}
                strokeWidth="1.8"
              />
              {/* Rotating Impeller Blades */}
              <g transform="translate(645, 220)">
                <g>
                  <line x1="-15" y1="0" x2="15" y2="0" stroke="#38bdf8" strokeWidth="2" />
                  <line x1="0" y1="-15" x2="0" y2="15" stroke="#38bdf8" strokeWidth="2" />
                  <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="2.6s" repeatCount="indefinite" />
                </g>
              </g>
              <text x="684" y="215" textAnchor="start" fill="#f0f0fa" fontSize="10" fontFamily="JetBrains Mono, monospace">
                <tspan x="684" dy="0">04 // PUMP &amp;</tspan>
                <tspan x="684" dy="14">BACKWASH LOOP</tspan>
              </text>
            </g>
          </svg>

          {/* Bottom Interactive Selector Strip */}
          <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
            {Object.values(NODES).map((n) => (
              <button
                key={n.id}
                onClick={() => setActiveNode(n.id)}
                className={`min-h-[40px] px-3 py-2 font-[family-name:var(--font-mono)] text-[10px] border transition cursor-pointer ${
                  activeNode === n.id
                    ? "bg-[#38bdf8] text-[#000000] border-[#38bdf8] font-bold"
                    : "bg-black/70 text-[#f0f0fa]/75 border-[#f0f0fa]/20 hover:border-[#f0f0fa]"
                }`}
              >
                {n.code.split("//")[0].trim()}
              </button>
            ))}
          </div>
        </div>

        {/* Subsystem Engineering Telemetry Card */}
        <div className="xl:col-span-4 space-y-4">
          <div className="p-6 bg-black/75 border border-[#f0f0fa]/20 space-y-5">
            <div>
              <div className="font-[family-name:var(--font-mono)] text-[11px] text-[#38bdf8] flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5" />
                <span>{info.code}</span>
              </div>
              <h4 className="font-[family-name:var(--font-display)] text-2xl font-bold uppercase tracking-wide mt-1">
                {info.title}
              </h4>
              <p className="text-xs text-[#a0a0aa] mt-1">{info.subtitle}</p>
            </div>

            <div className="space-y-2.5 pt-3 border-t border-[#f0f0fa]/15">
              <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#a0a0aa]">
                SPESIFIKASI KONSEPTUAL:
              </div>
              {info.specs.map((sp, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-[#f0f0fa]/90">
                  <Activity className="w-3.5 h-3.5 text-[#10b981] shrink-0 mt-0.5" />
                  <span>{sp}</span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#f0f0fa]/15 space-y-2 font-[family-name:var(--font-mono)] text-[11px]">
              <div className="flex items-start gap-2 text-[#f59e0b]">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{info.risk}</span>
              </div>
              <div className="text-[#a0a0aa]">
                OWNER: <span className="text-[#f0f0fa]">{info.owner}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
