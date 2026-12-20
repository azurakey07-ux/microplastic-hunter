import React, { useEffect, useState } from "react";
import {
  EdgeBlendStrip,
  OpeningSanctuaryPortal,
  ScrollScrubPortal,
  smoothstep,
} from "./CinemaPrimitives";
import { WORLD_COLORS } from "../engine/cinemaConfig";

export { EdgeBlendStrip, OpeningSanctuaryPortal };

export function useViewportProgress(elRef) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = null;
    const update = () => {
      rafId = null;
      const el = elRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, window.innerHeight + rect.height);
      const raw = (window.innerHeight - rect.top) / total;
      setProgress(Math.max(0, Math.min(1, raw)));
    };
    const onScroll = () => {
      if (rafId == null) rafId = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId != null) cancelAnimationFrame(rafId);
    };
  }, [elRef]);

  return progress;
}

/* PORTAL 1: Deep Sea-Teal -> Tidal Slate (Chapter 02 Filtration Lab) */
export function OpticalLensDivePortal() {
  return (
    <ScrollScrubPortal
      clipId="portal1HeroToLab"
      heightClass="h-[220vh]"
      topBlendColor={WORLD_COLORS.verdict}
      bottomBlendColor={WORLD_COLORS.lab}
      renderOverlay={(p) => {
        const textIn = smoothstep(0.24, 0.48, p);
        const textOut = 1 - smoothstep(0.84, 1.0, p);
        const textA = textIn * textOut;
        const textY = (1 - textIn) * 32 - smoothstep(0.84, 1.0, p) * 20;

        return (
          <div
            className="max-w-3xl px-6 sm:px-10 text-center"
            style={{
              opacity: textA,
              transform: `translate3d(0, ${textY.toFixed(1)}px, 0)`,
            }}
          >
            <div className="text-sm text-[#C6F572] mb-4">02 — Sistem Filtrasi &amp; Ruang Lingkup</div>
            <h2 className="font-[family-name:var(--font-serif)] text-4xl sm:text-6xl lg:text-[74px] text-[#F4F1EA] leading-[1.02]">
              Mikroplastik &lt; 5 mm lolos dari IPAL konvensional.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#F4F1EA]/85 max-w-xl mx-auto leading-relaxed">
              Kami merancang dan menguji filtrasi optik bertingkat secara digital terlebih dahulu—sebelum satu rupiah pun dibelanjakan untuk alat fisik.
            </p>
          </div>
        );
      }}
    />
  );
}

/* PORTAL 2: Tidal Slate -> Rich Forest Olive (Chapter 03 Charter, WBS & Gantt) */
export function NanofiberTunnelPortal() {
  return (
    <ScrollScrubPortal
      clipId="portal2LabToPlan"
      heightClass="h-[235vh]"
      topBlendColor={WORLD_COLORS.lab}
      bottomBlendColor={WORLD_COLORS.plan}
      renderOverlay={(p) => {
        const introA = 1 - smoothstep(0.26, 0.42, p);
        const emergeA = smoothstep(0.52, 0.76, p);

        return (
          <>
            <div
              className="absolute max-w-2xl px-6 text-center"
              style={{ opacity: introA }}
            >
              <div className="text-xs tracking-[0.14em] text-[#C6F572] mb-3">
                Membran Ultrafiltrasi 0,1 µm
              </div>
              <h3 className="font-[family-name:var(--font-serif)] text-4xl sm:text-6xl text-[#F4F1EA] leading-tight">
                Menyelam ke rencana kerja 24 minggu.
              </h3>
            </div>

            <div
              className="relative max-w-3xl px-6 text-center"
              style={{
                opacity: emergeA,
                transform: `translate3d(0, ${((1 - emergeA) * 28).toFixed(1)}px, 0)`,
              }}
            >
              <div className="text-sm text-[#C6F572] mb-3">03 — Charter, WBS &amp; Jadwal</div>
              <h2 className="font-[family-name:var(--font-serif)] text-5xl sm:text-6xl lg:text-[74px] text-[#F4F1EA] leading-[1.02]">
                Tujuh fase, 21 aktivitas, satu jalur kritis.
              </h2>
            </div>
          </>
        );
      }}
    />
  );
}

/* PORTAL 3: Rich Forest Olive -> Mineral Indigo (Chapter 04 Cost & Cash Flow) */
export function VolumetricCloudFlyPortal() {
  return (
    <ScrollScrubPortal
      clipId="portal3PlanToFinance"
      heightClass="h-[225vh]"
      topBlendColor={WORLD_COLORS.plan}
      bottomBlendColor={WORLD_COLORS.finance}
      showCloudsWings={true}
      renderOverlay={(p) => {
        const titleA =
          (0.85 + 0.15 * smoothstep(0.0, 0.25, p)) * (1 - smoothstep(0.84, 1.0, p));
        const titleY = (1 - smoothstep(0.0, 0.45, p)) * 28 - smoothstep(0.78, 1.0, p) * 28;

        return (
          <div
            className="max-w-3xl px-6 text-center"
            style={{
              opacity: titleA,
              transform: `translate3d(0, ${titleY.toFixed(1)}px, 0)`,
            }}
          >
            <div className="text-sm text-[#E8C97E] mb-3">04 — Kelayakan Finansial &amp; 5-Year TCO</div>
            <h2 className="font-[family-name:var(--font-serif)] text-5xl sm:text-7xl lg:text-[86px] text-[#F4F1EA] leading-[0.98]">
              Biaya &amp; Arus Kas
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#F4F1EA]/82 max-w-lg mx-auto">
              Dari pagu studi Rp180 juta menuju proyeksi kelayakan IPAL bernilai NPV +Rp130,37 juta.
            </p>
          </div>
        );
      }}
    />
  );
}

/* PORTAL 4: Mineral Indigo -> Smoked Botanical Sage (Chapter 05 Team & Levelling) */
export function HydroVortexPortal() {
  return (
    <ScrollScrubPortal
      clipId="portal4FinanceToTeam"
      heightClass="h-[230vh]"
      topBlendColor={WORLD_COLORS.finance}
      bottomBlendColor={WORLD_COLORS.team}
      renderOverlay={(p) => {
        const titleA = smoothstep(0.46, 0.72, p);
        return (
          <div
            className="max-w-3xl px-6 text-center"
            style={{
              opacity: titleA,
              transform: `translate3d(0, ${((1 - titleA) * 26).toFixed(1)}px, 0)`,
            }}
          >
            <div className="text-sm text-[#C6F572] mb-3">05 — Organisasi, RACI &amp; Resource Levelling</div>
            <h2 className="font-[family-name:var(--font-serif)] text-4xl sm:text-6xl lg:text-[72px] text-[#F4F1EA] leading-[1.02]">
              Lima peran spesialis, beban rata &le; 99%.
            </h2>
          </div>
        );
      }}
    />
  );
}
