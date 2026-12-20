/**
 * MPH-2026-01 v6 — Matte Editorial Botanical & Mineral Cinema Configuration
 * Single source of truth for all 7 Co-Creation video clips, keyframes,
 * focal origins, and seamless chapter matte surface colors.
 */

export const WORLD_COLORS = {
  intro: "#132627",   // Deep Sea-Teal
  verdict: "#132627", // Deep Sea-Teal
  lab: "#162a2e",     // Tidal Slate
  plan: "#2e4330",    // Rich Forest Olive (Contra Labs Signature!)
  finance: "#18222f", // Mineral Indigo
  team: "#25362b",    // Smoked Botanical Sage
  risk: "#281f1f",    // Warm Umber Charcoal
  closing: "#122728", // Deep Twilight Pine
};

export const CINEMA_CLIPS = {
  heroIntro: {
    id: "heroIntro",
    file: "./videos/00-hero-intro.mp4",
    poster: "./images/v4/world-01-hero-optical.webp",
    mode: "loop",
    priority: "critical",
    label: "Hero Intro Film (Deep Sea-Teal)",
  },
  portal1HeroToLab: {
    id: "portal1HeroToLab",
    file: "./videos/01-hero-to-lab.mp4",
    entryPoster: "./images/v5/kf-01a-optical-aperture.jpg",
    exitPoster: "./images/v4/world-02-biolum-river.webp",
    gateOverlay: "./images/v4/gate-01-optical-aperture.webp",
    midgroundOverlay: "./images/v4/fg-canyon-silhouettes.webp",
    focalOrigin: "50% 50%",
    mode: "scrub",
    priority: "critical",
    label: "Portal 1: Optical Aperture -> Tidal Canyon",
  },
  portal2LabToPlan: {
    id: "portal2LabToPlan",
    file: "./videos/02-lab-to-plan.mp4",
    entryPoster: "./images/v5/kf-02a-nanofiber-portal.jpg",
    exitPoster: "./images/v4/world-03-nanofiber-cathedral.webp",
    gateOverlay: "./images/v4/gate-02-nanofiber-arch.webp",
    midgroundOverlay: "./images/v4/fg-aqueduct-columns.webp",
    focalOrigin: "50% 48%",
    mode: "scrub",
    priority: "high",
    label: "Portal 2: Nanofiber Membrane -> Forest Olive Aqueduct",
  },
  portal3PlanToFinance: {
    id: "portal3PlanToFinance",
    file: "./videos/03-plan-to-finance.mp4",
    entryPoster: "./images/v4/world-03-nanofiber-cathedral.webp",
    exitPoster: "./images/v5/kf-03b-indigo-amber-clouds.jpg",
    gateOverlay: "./images/v4/gate-03-cloud-ring.webp",
    focalOrigin: "50% 45%",
    mode: "scrub",
    priority: "deferred",
    label: "Portal 3: Cloud Ring 360 -> Mineral Indigo Clouds",
  },
  portal4FinanceToTeam: {
    id: "portal4FinanceToTeam",
    file: "./videos/04-finance-to-team.mp4",
    entryPoster: "./images/v5/kf-03b-indigo-amber-clouds.jpg",
    exitPoster: "./images/v5/kf-04b-moss-jade-cavern.jpg",
    gateOverlay: "./images/v4/gate-04-crystal-cavern-arch.webp",
    focalOrigin: "50% 52%",
    mode: "scrub",
    priority: "deferred",
    label: "Portal 4: Hydro Vortex -> Smoked Sage Cavern",
  },
  riskAmbient: {
    id: "riskAmbient",
    file: "./videos/05-risk-ambient.mp4",
    poster: "./images/v5/kf-05-crimson-risk-chamber.jpg",
    mode: "loop",
    priority: "deferred",
    label: "Chapter 6 Ambient: Warm Umber Telemetry Chamber",
  },
  portal5RiskToClosing: {
    id: "portal5RiskToClosing",
    file: "./videos/06-risk-to-closing.mp4",
    entryPoster: "./images/v5/kf-06a-prism-doors-closed.jpg",
    exitPoster: "./images/v5/kf-06b-aurora-sanctuary.jpg",
    gateOverlay: "./images/v4/gate-05-prism-facets.webp",
    focalOrigin: "50% 50%",
    mode: "scrub",
    priority: "deferred",
    label: "Portal 5: Opening Prism Doors -> Twilight Sanctuary",
  },
};

export const PRELOAD_ORDER = [
  "heroIntro",
  "portal1HeroToLab",
  "portal2LabToPlan",
  "portal3PlanToFinance",
  "portal4FinanceToTeam",
  "riskAmbient",
  "portal5RiskToClosing",
];
