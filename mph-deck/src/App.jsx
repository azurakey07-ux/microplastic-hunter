import React, { useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  LeftStarRail,
  MethodologyDrawer,
  MobileBottomNav,
  TopEditorialRibbon,
} from "./components/ContraChrome";
import {
  CursorGlowAndLaser,
  OpticalEntranceCurtain,
} from "./components/InteractivePrimitives";
import { CHAPTERS } from "./data/chapterMeta";
import { bootProgressivePreloader } from "./engine/videoPreloader";
import {
  Chapter01Intro,
  Chapter02Lab,
  Chapter03Plan,
} from "./chapters/ChaptersPart1";
import {
  Chapter04Finance,
  Chapter05Team,
} from "./chapters/ChaptersPart2";
import {
  Chapter06RiskControl,
  Chapter07Conclusion,
} from "./chapters/ChaptersPart3";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [activeChapterId, setActiveChapterId] = useState(CHAPTERS[0].id);
  const [qaTopicKey, setQaTopicKey] = useState(null);
  const [laserMode, setLaserMode] = useState(false);
  const [showEntrance, setShowEntrance] = useState(true);

  // 1. Boot Progressive Blob Video Preloader + Lenis Smooth Scroll synced with GSAP
  useEffect(() => {
    bootProgressivePreloader();

    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.35,
    });
    window.__mphLenis = lenis;

    lenis.on("scroll", () => {
      ScrollTrigger.update();
    });

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 400);

    return () => {
      clearTimeout(refreshTimer);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      delete window.__mphLenis;
    };
  }, []);

  // 2. Track active chapter for Desktop Left-Rail ✦ & Mobile Bottom Frosted Nav
  useEffect(() => {
    const elements = CHAPTERS.map((c) => document.getElementById(c.id)).filter(Boolean);
    if (elements.length === 0) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveChapterId(visible[0].target.id);
        }
      },
      { rootMargin: "-18% 0px -45% 0px", threshold: [0.02, 0.12, 0.28] }
    );

    elements.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  // 3. Presenter Keyboard Shortcuts (L = Laser, D = Menu & Q&A Drawer, Escape = Close)
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (e.key === "Escape") {
        setQaTopicKey(null);
        setLaserMode(false);
      } else if (e.key.toLowerCase() === "l") {
        e.preventDefault();
        setLaserMode((v) => !v);
      } else if (e.key.toLowerCase() === "d") {
        e.preventDefault();
        setQaTopicKey((cur) => (cur ? null : "verdict"));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div
      className={`min-h-screen w-full bg-[#132627] text-[#F4F1EA] selection:bg-[#C6F572]/30 selection:text-[#F4F1EA] ${
        laserMode ? "laser-cursor-active" : ""
      }`}
    >
      {showEntrance && (
        <OpticalEntranceCurtain onDone={() => setShowEntrance(false)} />
      )}

      <CursorGlowAndLaser laserMode={laserMode} />

      <TopEditorialRibbon
        laserMode={laserMode}
        onToggleLaser={() => setLaserMode((v) => !v)}
        onOpenQa={(k) => setQaTopicKey(k)}
      />

      <LeftStarRail activeChapterId={activeChapterId} />

      <MobileBottomNav
        activeChapterId={activeChapterId}
        onOpenQa={(k) => setQaTopicKey(k)}
      />

      <main>
        <Chapter01Intro onOpenQa={(k) => setQaTopicKey(k)} />
        <Chapter02Lab onOpenQa={(k) => setQaTopicKey(k)} />
        <Chapter03Plan onOpenQa={(k) => setQaTopicKey(k)} />
        <Chapter04Finance onOpenQa={(k) => setQaTopicKey(k)} />
        <Chapter05Team onOpenQa={(k) => setQaTopicKey(k)} />
        <Chapter06RiskControl onOpenQa={(k) => setQaTopicKey(k)} />
        <Chapter07Conclusion onOpenQa={(k) => setQaTopicKey(k)} />
      </main>

      <MethodologyDrawer
        topicKey={qaTopicKey}
        laserMode={laserMode}
        onToggleLaser={() => setLaserMode((v) => !v)}
        onSelectTopic={(k) => setQaTopicKey(k)}
        onClose={() => setQaTopicKey(null)}
      />
    </div>
  );
}
