import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CINEMA_CLIPS } from "../engine/cinemaConfig";
import {
  getClipEntry,
  prefetchAhead,
  preloadClip,
  subscribeCinema,
} from "../engine/videoPreloader";

gsap.registerPlugin(ScrollTrigger);

export const clamp01 = (v) => Math.max(0, Math.min(1, v));
export const smoothstep = (e0, e1, x) => {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};

/* ============================================================================
   1. VELVETY EDGE-SEAM FOG MELT STRIP (Contra Labs Seamless Scene Transition)
   ============================================================================ */
export function EdgeBlendStrip({
  fromColor,
  toColor,
  height = "h-36 sm:h-48",
}) {
  return (
    <div
      aria-hidden="true"
      className={`relative w-full ${height} -my-12 sm:-my-16 pointer-events-none select-none z-20`}
      style={{
        background: `linear-gradient(180deg, ${fromColor} 0%, ${fromColor}e6 22%, ${toColor}e6 78%, ${toColor} 100%)`,
      }}
    />
  );
}

/* ============================================================================
   2. SCROLL-TRIGGERED COUNT-UP NUMBER (Starts at 0 when entering viewport)
   ============================================================================ */
export function ScrollCountUp({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 900,
  className = "",
}) {
  const spanRef = useRef(null);
  const hasEnteredRef = useRef(false);
  const currentValRef = useRef(0);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    const animateTo = (fromVal, toVal, dur) => {
      const startTime = performance.now();
      let raf;
      const tick = (now) => {
        const t = Math.min(1, (now - startTime) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        const next = fromVal + (toVal - fromVal) * eased;
        currentValRef.current = next;
        setDisplay(next);
        if (t < 1) {
          raf = requestAnimationFrame(tick);
        } else {
          currentValRef.current = toVal;
          setDisplay(toVal);
        }
      };
      raf = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(raf);
    };

    if (hasEnteredRef.current) {
      return animateTo(currentValRef.current, Number(value) || 0, Math.min(520, duration));
    }

    let cancelAnim = null;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          hasEnteredRef.current = true;
          cancelAnim = animateTo(0, Number(value) || 0, duration);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);

    return () => {
      obs.disconnect();
      if (cancelAnim) cancelAnim();
    };
  }, [value, duration]);

  const formatted = display.toFixed(decimals).replace(".", ",");
  return (
    <span ref={spanRef} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

/* ============================================================================
   3. KINETIC EDITORIAL HEADING (Calm Upward Clip-Mask Reveal)
   ============================================================================ */
export function KineticHeading({ as: Tag = "h3", children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <span ref={ref} className="kinetic-mask">
      <Tag
        style={{ transitionDelay: `${delay}ms` }}
        className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          visible ? "translate-y-0 opacity-100" : "translate-y-[32px] opacity-0"
        } ${className}`}
      >
        {children}
      </Tag>
    </span>
  );
}

/* ============================================================================
   4. AMBIENT CINEMA BACKDROP (Autoplay Blob Loop Video + Ken Burns Fallback)
   ============================================================================ */
export function AmbientCinemaBackdrop({
  clipId,
  posterOverride,
  className = "",
  imgOpacity = "opacity-100",
  overlayGradient = "",
}) {
  const clip = CINEMA_CLIPS[clipId];
  const [blobUrl, setBlobUrl] = useState(() => getClipEntry(clipId).blobUrl);
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    preloadClip(clipId);
    return subscribeCinema(() => {
      const entry = getClipEntry(clipId);
      if (entry.blobUrl) setBlobUrl(entry.blobUrl);
    });
  }, [clipId]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !blobUrl) return;
    v.play().catch(() => {});
  }, [blobUrl]);

  const poster = posterOverride || clip?.poster;

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none select-none ${className}`}>
      {poster && (
        <img
          src={poster}
          alt=""
          decoding="async"
          className={`mph-gpu absolute inset-0 w-full h-full object-cover object-center animate-ken-burns ${imgOpacity}`}
        />
      )}

      {blobUrl && (
        <video
          ref={videoRef}
          src={blobUrl}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onCanPlay={() => setVideoReady(true)}
          className={`mph-gpu absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${
            videoReady ? imgOpacity : "opacity-0"
          }`}
        />
      )}

      {overlayGradient && (
        <div className="absolute inset-0 pointer-events-none" style={{ background: overlayGradient }} />
      )}
    </div>
  );
}

/* ============================================================================
   5. MASTER SCROLL-SCRUBBED INFINITE ZOOM PORTAL (Velvety Fog-Melt Edition)
   - Supports frame-accurate `blob:` MP4 currentTime scrubbing via GSAP + Lenis
   - Clean multi-plane focal zoom fallback with deep 320px fog melt into
     each chapter's flat matte surface (zero boxy seams, zero neon HUD!).
   ============================================================================ */
export function ScrollScrubPortal({
  clipId,
  heightClass = "h-[235vh]",
  topBlendColor = "#132627",
  bottomBlendColor = "#162a2e",
  focalOrigin,
  showCloudsWings = false,
  renderOverlay,
}) {
  const clip = CINEMA_CLIPS[clipId];
  const trackRef = useRef(null);
  const videoRef = useRef(null);
  const videoWrapRef = useRef(null);
  const entryImgRef = useRef(null);
  const exitImgRef = useRef(null);
  const gateImgRef = useRef(null);
  const leftCloudRef = useRef(null);
  const rightCloudRef = useRef(null);

  const [blobUrl, setBlobUrl] = useState(() => getClipEntry(clipId).blobUrl);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [progress, setProgress] = useState(0);

  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const origin = focalOrigin || clip?.focalOrigin || "50% 50%";

  useEffect(() => {
    return subscribeCinema(() => {
      const entry = getClipEntry(clipId);
      if (entry.blobUrl) setBlobUrl(entry.blobUrl);
    });
  }, [clipId]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onEnter: () => prefetchAhead(clipId),
      onEnterBack: () => prefetchAhead(clipId),
      onUpdate: (self) => {
        targetProgressRef.current = self.progress;
      },
    });

    let rafId = null;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const target = targetProgressRef.current;
      const cur = smoothProgressRef.current;
      const diff = target - cur;
      const alpha = 1 - Math.exp(-dt * 11.5);
      const p = Math.abs(diff) < 0.0003 ? target : cur + diff * alpha;
      smoothProgressRef.current = p;

      setProgress((prev) => (Math.abs(prev - p) > 0.0025 ? p : prev));

      const v = videoRef.current;
      if (v && v.readyState >= 2 && Number.isFinite(v.duration) && v.duration > 0.1) {
        const desiredTime = clamp01(p) * (v.duration - 0.04);
        if (!v.seeking && Math.abs(v.currentTime - desiredTime) > 0.014) {
          try {
            v.currentTime = desiredTime;
          } catch {
            // ignore seek exception
          }
        }
        if (videoWrapRef.current) {
          const punch = 1.0 + Math.pow(smoothstep(0.08, 0.88, p), 1.35) * 0.14;
          videoWrapRef.current.style.transform = `scale3d(${punch.toFixed(4)}, ${punch.toFixed(4)}, 1)`;
        }
      }

      if (entryImgRef.current) {
        const entryScale = 1.0 + Math.pow(smoothstep(0.0, 0.65, p), 1.35) * 1.4;
        const entryOp = 1 - smoothstep(0.30, 0.60, p);
        entryImgRef.current.style.transform = `scale3d(${entryScale.toFixed(3)}, ${entryScale.toFixed(3)}, 1)`;
        entryImgRef.current.style.opacity = entryOp.toFixed(3);
      }

      if (exitImgRef.current) {
        const exitScale = 0.84 + smoothstep(0.24, 1.0, p) * 0.22;
        const exitOp = smoothstep(0.24, 0.60, p) * (1 - smoothstep(0.84, 1.0, p) * 0.35);
        exitImgRef.current.style.transform = `scale3d(${exitScale.toFixed(3)}, ${exitScale.toFixed(3)}, 1)`;
        exitImgRef.current.style.opacity = exitOp.toFixed(3);
      }

      if (gateImgRef.current) {
        const gateScale = 0.90 + Math.pow(smoothstep(0.02, 0.68, p), 1.5) * 4.5;
        const gateOp = (1 - smoothstep(0.42, 0.68, p)) * 0.88;
        gateImgRef.current.style.transform = `scale3d(${gateScale.toFixed(3)}, ${gateScale.toFixed(3)}, 1)`;
        gateImgRef.current.style.opacity = gateOp.toFixed(3);
      }

      if (showCloudsWings && leftCloudRef.current && rightCloudRef.current) {
        const spread = smoothstep(0.04, 0.88, p);
        const wingS = 1.0 + spread * 1.1;
        const wingA = (1 - smoothstep(0.70, 0.94, p)) * 0.85;
        leftCloudRef.current.style.transform = `translate3d(${(-spread * 42).toFixed(2)}vw, ${(spread * 10).toFixed(2)}vh, 0) scale3d(${wingS.toFixed(3)}, ${wingS.toFixed(3)}, 1)`;
        leftCloudRef.current.style.opacity = wingA.toFixed(3);
        rightCloudRef.current.style.transform = `translate3d(${(spread * 42).toFixed(2)}vw, ${(spread * 10).toFixed(2)}vh, 0) scale3d(${wingS.toFixed(3)}, ${wingS.toFixed(3)}, 1)`;
        rightCloudRef.current.style.opacity = wingA.toFixed(3);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      trigger.kill();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [clipId, showCloudsWings]);

  return (
    <div
      ref={trackRef}
      className={`relative w-full ${heightClass}`}
      style={{ backgroundColor: topBlendColor }}
    >
      <div className="mph-portal-stage sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {blobUrl && (
          <div
            ref={videoWrapRef}
            className={`mph-gpu absolute inset-0 z-[8] transition-opacity duration-500 ${
              videoLoaded ? "opacity-100" : "opacity-0"
            }`}
            style={{ transformOrigin: origin }}
          >
            <video
              ref={videoRef}
              src={blobUrl}
              muted
              playsInline
              preload="auto"
              onLoadedData={() => setVideoLoaded(true)}
              className="w-full h-full object-cover object-center"
            />
          </div>
        )}

        {!videoLoaded && (
          <>
            {clip?.entryPoster && (
              <img
                ref={entryImgRef}
                src={clip.entryPoster}
                alt=""
                loading="lazy"
                decoding="async"
                className="mph-gpu absolute inset-0 w-full h-full object-cover object-center z-[2]"
                style={{ transformOrigin: origin }}
              />
            )}
            {clip?.exitPoster && (
              <img
                ref={exitImgRef}
                src={clip.exitPoster}
                alt=""
                loading="lazy"
                decoding="async"
                className="mph-gpu absolute inset-0 w-full h-full object-cover object-center z-[3] opacity-0"
                style={{ transformOrigin: origin }}
              />
            )}
            {clip?.gateOverlay && (
              <img
                ref={gateImgRef}
                src={clip.gateOverlay}
                alt=""
                loading="lazy"
                decoding="async"
                className="mph-gpu absolute inset-0 w-full h-full object-cover pointer-events-none select-none z-[15]"
                style={{ transformOrigin: origin }}
              />
            )}
          </>
        )}

        {showCloudsWings && (
          <>
            <img
              ref={leftCloudRef}
              src="./images/v4/fg-clouds-left.webp"
              alt=""
              loading="lazy"
              decoding="async"
              className="mph-gpu absolute bottom-[-6%] left-[-8%] w-[64vw] max-w-[960px] pointer-events-none select-none z-[16]"
            />
            <img
              ref={rightCloudRef}
              src="./images/v4/fg-clouds-right.webp"
              alt=""
              loading="lazy"
              decoding="async"
              className="mph-gpu absolute bottom-[-6%] right-[-8%] w-[64vw] max-w-[960px] pointer-events-none select-none z-[16]"
            />
          </>
        )}

        {/* Velvety 260px Top & 320px Bottom Atmospheric Fog Melt into Solid Matte Chapter */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-52 pointer-events-none z-[17]"
          style={{
            background: `linear-gradient(180deg, ${topBlendColor} 0%, ${topBlendColor}b8 42%, transparent 100%)`,
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-72 pointer-events-none z-[17]"
          style={{
            background: `linear-gradient(0deg, ${bottomBlendColor} 0%, ${bottomBlendColor}dc 36%, transparent 100%)`,
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none z-[11]"
          style={{
            background: `radial-gradient(ellipse 68% 60% at 50% 50%, rgba(16,28,28,0.22) 0%, ${bottomBlendColor}99 100%)`,
          }}
        />

        {/* Editorial Serif Overlay */}
        <div className="relative z-[22] w-full flex flex-col items-center justify-center pointer-events-none">
          {renderOverlay?.(progress, videoLoaded)}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   6. OPENING SANCTUARY DOORS PORTAL (Contra Labs Library -> Sky Tribute)
   ============================================================================ */
export function OpeningSanctuaryPortal({ topBlendColor = "#281f1f", bottomBlendColor = "#122728" }) {
  const clip = CINEMA_CLIPS.portal5RiskToClosing;
  const trackRef = useRef(null);
  const videoRef = useRef(null);
  const [blobUrl, setBlobUrl] = useState(() => getClipEntry("portal5RiskToClosing").blobUrl);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [p, setP] = useState(0);

  const targetRef = useRef(0);
  const smoothRef = useRef(0);

  useEffect(() => {
    return subscribeCinema(() => {
      const entry = getClipEntry("portal5RiskToClosing");
      if (entry.blobUrl) setBlobUrl(entry.blobUrl);
    });
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onEnter: () => prefetchAhead("portal5RiskToClosing"),
      onUpdate: (self) => {
        targetRef.current = self.progress;
      },
    });

    let rafId = null;
    let last = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      const diff = targetRef.current - smoothRef.current;
      const alpha = 1 - Math.exp(-dt * 11);
      const next = Math.abs(diff) < 0.0003 ? targetRef.current : smoothRef.current + diff * alpha;
      smoothRef.current = next;
      setP((prev) => (Math.abs(prev - next) > 0.0025 ? next : prev));

      const v = videoRef.current;
      if (v && v.readyState >= 2 && Number.isFinite(v.duration) && v.duration > 0.1) {
        const desired = clamp01(next) * (v.duration - 0.04);
        if (!v.seeking && Math.abs(v.currentTime - desired) > 0.014) {
          try {
            v.currentTime = desired;
          } catch {
            // ignore
          }
        }
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      trigger.kill();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const openT = smoothstep(0.06, 0.78, p);
  const leftDoorX = -openT * 52;
  const rightDoorX = openT * 52;
  const doorScale = 1 + openT * 0.24;
  const doorOp = 1 - smoothstep(0.68, 0.92, p);
  const auroraScale = 0.86 + smoothstep(0.08, 1.0, p) * 0.2;
  const auroraOp = 0.35 + smoothstep(0.06, 0.62, p) * 0.65;
  const emergeAlpha = smoothstep(0.46, 0.74, p);

  return (
    <div
      ref={trackRef}
      className="relative h-[225vh] w-full"
      style={{ backgroundColor: topBlendColor }}
    >
      <div className="mph-portal-stage sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {blobUrl && (
          <video
            ref={videoRef}
            src={blobUrl}
            muted
            playsInline
            preload="auto"
            onLoadedData={() => setVideoLoaded(true)}
            className={`mph-gpu absolute inset-0 w-full h-full object-cover object-center z-[10] transition-opacity duration-500 ${
              videoLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {!videoLoaded && (
          <>
            <img
              src={clip.exitPoster}
              alt=""
              loading="lazy"
              decoding="async"
              className="mph-gpu absolute inset-0 w-full h-full object-cover object-center z-[2]"
              style={{
                transform: `scale3d(${auroraScale.toFixed(3)}, ${auroraScale.toFixed(3)}, 1)`,
                opacity: auroraOp,
              }}
            />

            <div
              className="mph-gpu absolute inset-0 z-[6] pointer-events-none overflow-hidden"
              style={{
                clipPath: "inset(0 50% 0 0)",
                transform: `translate3d(${leftDoorX.toFixed(2)}vw, 0, 0) scale3d(${doorScale.toFixed(3)}, ${doorScale.toFixed(3)}, 1)`,
                opacity: doorOp,
              }}
            >
              <img src={clip.entryPoster} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover object-center" />
            </div>

            <div
              className="mph-gpu absolute inset-0 z-[6] pointer-events-none overflow-hidden"
              style={{
                clipPath: "inset(0 0 0 50%)",
                transform: `translate3d(${rightDoorX.toFixed(2)}vw, 0, 0) scale3d(${doorScale.toFixed(3)}, ${doorScale.toFixed(3)}, 1)`,
                opacity: doorOp,
              }}
            >
              <img src={clip.entryPoster} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover object-center" />
            </div>
          </>
        )}

        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-48 pointer-events-none z-[12]"
          style={{ background: `linear-gradient(180deg, ${topBlendColor} 0%, transparent 100%)` }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-72 pointer-events-none z-[12]"
          style={{ background: `linear-gradient(0deg, ${bottomBlendColor} 0%, ${bottomBlendColor}e0 38%, transparent 100%)` }}
        />

        <div
          className="relative z-[20] max-w-4xl px-6 text-center pointer-events-none"
          style={{
            opacity: emergeAlpha,
            transform: `translate3d(0, ${((1 - emergeAlpha) * 28).toFixed(1)}px, 0)`,
          }}
        >
          <div className="text-sm tracking-[0.14em] text-[#C6F572] mb-3">07 — Conclusion</div>
          <h2 className="font-[family-name:var(--font-serif)] text-5xl sm:text-6xl lg:text-[82px] text-[#F4F1EA] leading-[1.0]">
            One Project, Five Connected Deliverables.
          </h2>
        </div>
      </div>
    </div>
  );
}
