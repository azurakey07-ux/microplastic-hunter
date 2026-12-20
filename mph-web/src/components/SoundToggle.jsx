import React, { useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { isSoundEnabled, setSoundEnabled, playTick } from "../utils/microSound";

export default function SoundToggle({ isLightSurface = false }) {
  const [on, setOn] = useState(isSoundEnabled());

  const toggle = () => {
    const next = setSoundEnabled(!on);
    setOn(next);
    if (next) playTick("click");
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={on ? "Matikan efek suara klik halus" : "Aktifkan efek suara klik halus"}
      title={on ? "Micro-Sound: ON" : "Micro-Sound: OFF (Klik untuk aktifkan)"}
      className={`fixed bottom-5 right-5 z-30 w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 cursor-pointer backdrop-blur-md ${
        on
          ? "bg-[#fdfcfa] text-[#0c0b0b] border-[#0c0b0b]/40 shadow-lg"
          : isLightSurface
          ? "bg-[#fdfcfa]/85 text-[#0c0b0b]/75 border-[#0c0b0b]/25 hover:border-[#0c0b0b] hover:text-[#0c0b0b]"
          : "bg-[#0c0b0b]/80 text-[#fdfcfa]/75 border-[#fdfcfa]/25 hover:border-[#fdfcfa] hover:text-[#fdfcfa]"
      }`}
    >
      {on ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
    </button>
  );
}
