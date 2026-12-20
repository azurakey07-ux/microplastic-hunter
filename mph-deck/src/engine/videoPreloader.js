import { CINEMA_CLIPS, PRELOAD_ORDER } from "./cinemaConfig";

/**
 * Progressive Blob-Backed Video Preloader (Contra Labs Pattern)
 *
 * Fetches all-keyframe MP4 clips into in-memory `blob:` URLs so browser
 * `video.currentTime` scrubbing has ZERO network latency and works identically
 * on GitHub Pages and on our local Rust RAM server (`mph-presentasi.exe`).
 *
 * Gracefully degrades to `status: "fallback"` when MP4 clips have not yet been
 * dropped into `public/videos/`, or when the user enables Save-Data / reduced motion.
 */

const cache = new Map(); // id -> { status: 'idle'|'loading'|'ready'|'fallback', blobUrl: string|null }
const inflight = new Map();
const listeners = new Set();

function shouldSkipVideo() {
  if (typeof window === "undefined") return true;
  const params = new URLSearchParams(window.location.search);
  if (params.get("video") === "off" || params.get("mode") === "lite") return true;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return true;
  if (navigator.connection?.saveData) return true;
  return false;
}

function emit() {
  const snapshot = getCinemaStats();
  listeners.forEach((fn) => {
    try {
      fn(snapshot);
    } catch {
      // ignore subscriber errors
    }
  });
}

export function getClipEntry(id) {
  return cache.get(id) || { status: "idle", blobUrl: null };
}

export function getCinemaStats() {
  let ready = 0;
  let fallback = 0;
  let loading = 0;
  const total = PRELOAD_ORDER.length;
  for (const id of PRELOAD_ORDER) {
    const st = cache.get(id)?.status || "idle";
    if (st === "ready") ready++;
    else if (st === "fallback") fallback++;
    else if (st === "loading") loading++;
  }
  const resolved = ready + fallback;
  return {
    ready,
    fallback,
    loading,
    total,
    percent: Math.round((resolved / total) * 100),
    cinemaActive: ready > 0,
  };
}

export function subscribeCinema(fn) {
  listeners.add(fn);
  fn(getCinemaStats());
  return () => listeners.delete(fn);
}

export async function preloadClip(id) {
  const clip = CINEMA_CLIPS[id];
  if (!clip) return { status: "fallback", blobUrl: null };

  const existing = cache.get(id);
  if (existing && (existing.status === "ready" || existing.status === "fallback")) {
    return existing;
  }
  if (inflight.has(id)) return inflight.get(id);

  if (shouldSkipVideo()) {
    const res = { status: "fallback", blobUrl: null };
    cache.set(id, res);
    emit();
    return res;
  }

  cache.set(id, { status: "loading", blobUrl: null });
  emit();

  const task = (async () => {
    try {
      const resp = await fetch(clip.file, { cache: "force-cache" });
      if (!resp.ok) {
        const res = { status: "fallback", blobUrl: null };
        cache.set(id, res);
        emit();
        return res;
      }
      const ctype = (resp.headers.get("content-type") || "").toLowerCase();
      // Guard against SPA fallback returning index.html on 404
      if (ctype.includes("text/html")) {
        const res = { status: "fallback", blobUrl: null };
        cache.set(id, res);
        emit();
        return res;
      }
      const buf = await resp.arrayBuffer();
      if (buf.byteLength < 8192) {
        const res = { status: "fallback", blobUrl: null };
        cache.set(id, res);
        emit();
        return res;
      }
      const blob = new Blob([buf], { type: "video/mp4" });
      const blobUrl = URL.createObjectURL(blob);
      const res = { status: "ready", blobUrl };
      cache.set(id, res);
      emit();
      return res;
    } catch {
      const res = { status: "fallback", blobUrl: null };
      cache.set(id, res);
      emit();
      return res;
    } finally {
      inflight.delete(id);
    }
  })();

  inflight.set(id, task);
  return task;
}

/**
 * Bootstraps critical clips immediately (Hero + Portal 1), then progressively
 * queues the remaining clips in the background so scroll scrubbing is instant.
 */
let booted = false;
export function bootProgressivePreloader() {
  if (booted || typeof window === "undefined") return;
  booted = true;

  const critical = PRELOAD_ORDER.filter((id) => CINEMA_CLIPS[id].priority === "critical");
  const rest = PRELOAD_ORDER.filter((id) => CINEMA_CLIPS[id].priority !== "critical");

  Promise.all(critical.map((id) => preloadClip(id))).then(async () => {
    for (const id of rest) {
      await preloadClip(id);
    }
  });
}

export function prefetchAhead(currentId) {
  const idx = PRELOAD_ORDER.indexOf(currentId);
  if (idx < 0) return;
  for (let i = idx; i <= Math.min(PRELOAD_ORDER.length - 1, idx + 2); i++) {
    preloadClip(PRELOAD_ORDER[i]);
  }
}
