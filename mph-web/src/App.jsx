import React, { useState } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import CharterSection from "./components/CharterSection";
import WbsGanttSection from "./components/WbsGanttSection";
import FinancialSection from "./components/FinancialSection";
import ResourceRaciSection from "./components/ResourceRaciSection";
import { RiskSection, ChangeRequestSection } from "./components/RiskAndChangeSection";
import DigitalTwinSection from "./components/DigitalTwinSection";
import TelemetryScrollRail from "./components/TelemetryScrollRail";
import PresentationHud from "./components/PresentationHud";
import SoundToggle from "./components/SoundToggle";
import WaveFooter from "./components/WaveFooter";
import { useActiveSection } from "./hooks/useActiveSection";

export default function App() {
  const [presentationActive, setPresentationActive] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const { activeId, activeSection, isHeaderLight, isRailLight, isBottomLight } = useActiveSection();

  const togglePresentation = () => {
    setPresentationActive((prev) => {
      const next = !prev;
      if (next) setSlideIndex(0);
      return next;
    });
  };

  const startPresentation = () => {
    setSlideIndex(1); // Start straight into Deliverable 01 Charter
    setPresentationActive(true);
    const el = document.getElementById("charter");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-black text-[#f4f4fa]">
      <Navbar
        activeSection={activeSection}
        isLight={isHeaderLight}
        presentationActive={presentationActive}
        onTogglePresentation={togglePresentation}
      />
      <TelemetryScrollRail activeId={activeId} isLight={isRailLight} />
      <SoundToggle isLightSurface={isBottomLight} />
      <PresentationHud
        active={presentationActive}
        slideIndex={slideIndex}
        setSlideIndex={setSlideIndex}
        onClose={() => setPresentationActive(false)}
      />

      <main>
        {/* Slide 6 Logical Flow with Zajno Light/Dark Editorial Rhythm:
            00 Hero (Dark) -> 01 Charter (Ivory) -> 02 WBS (Dark) -> 03 Cost (Dark Slate) ->
            04 Org/RACI (Periwinkle-Ivory) -> 05 Risk (Dark) -> 06 Digital Twin (Dark Lab) ->
            07 Traceability & CR-01 (Ivory) -> 4-Layer Parallax Wave Footer (Dark) */}
        <HeroSection onStartPresentation={startPresentation} />
        <CharterSection />
        <WbsGanttSection />
        <FinancialSection />
        <ResourceRaciSection />
        <RiskSection />
        <DigitalTwinSection />
        <ChangeRequestSection />
      </main>

      <WaveFooter onStartPresentation={startPresentation} />
    </div>
  );
}
