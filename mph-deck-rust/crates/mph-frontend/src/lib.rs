mod canvas;
mod data;
mod engine;
mod sections;

use canvas::{draw_hydro_vortex, draw_nanofiber_tunnel, AmbientFieldSim, FiltrationLabSim};
use data::CHAPTERS;
use engine::*;
use sections::build_full_app_html;
use std::cell::RefCell;
use std::rc::Rc;
use wasm_bindgen::prelude::*;
use wasm_bindgen::JsCast;
use web_sys::{
    CanvasRenderingContext2d, Document, Element, HtmlCanvasElement, HtmlElement,
    IntersectionObserver, IntersectionObserverEntry, IntersectionObserverInit, KeyboardEvent,
    MouseEvent, PointerEvent, ScrollBehavior, ScrollIntoViewOptions, ScrollLogicalPosition, Window,
};

fn clamp01(v: f64) -> f64 {
    v.clamp(0.0, 1.0)
}

fn smoothstep(e0: f64, e1: f64, x: f64) -> f64 {
    let t = clamp01((x - e0) / (e1 - e0));
    t * t * (3.0 - 2.0 * t)
}

fn by_id(doc: &Document, id: &str) -> Option<HtmlElement> {
    doc.get_element_by_id(id)
        .and_then(|e| e.dyn_into::<HtmlElement>().ok())
}

fn canvas_ctx(doc: &Document, id: &str) -> Option<CanvasRenderingContext2d> {
    doc.get_element_by_id(id)
        .and_then(|e| e.dyn_into::<HtmlCanvasElement>().ok())
        .and_then(|c| c.get_context("2d").ok().flatten())
        .and_then(|ctx| ctx.dyn_into::<CanvasRenderingContext2d>().ok())
}

fn set_style(el: &Option<HtmlElement>, prop: &str, val: &str) {
    if let Some(e) = el {
        let _ = e.style().set_property(prop, val);
    }
}

struct ScrollDom {
    // Portal 1 (4-plane Optical Aperture Fly-Through — zero clip-path!)
    p1_track: Option<HtmlElement>,
    p1_river: Option<HtmlElement>,
    p1_canyon: Option<HtmlElement>,
    p1_gate: Option<HtmlElement>,
    p1_cue: Option<HtmlElement>,
    p1_text: Option<HtmlElement>,
    // Portal 2 (4-plane Woven Nanofiber Arch Fly-Through -> Aqueduct)
    p2_track: Option<HtmlElement>,
    p2_aq_img: Option<HtmlElement>,
    p2_cols: Option<HtmlElement>,
    p2_gate: Option<HtmlElement>,
    p2_intro_text: Option<HtmlElement>,
    p2_emerge_text: Option<HtmlElement>,
    p2_ctx: Option<CanvasRenderingContext2d>,
    // Portal 3 (4-plane 360 Cloud Ring + Wings Fly-Through)
    p3_track: Option<HtmlElement>,
    p3_bg: Option<HtmlElement>,
    p3_title: Option<HtmlElement>,
    p3_ring: Option<HtmlElement>,
    p3_left: Option<HtmlElement>,
    p3_right: Option<HtmlElement>,
    // Portal 4 (4-plane Vortex + Crystal Cavern Arch Fly-Through)
    p4_track: Option<HtmlElement>,
    p4_intro: Option<HtmlElement>,
    p4_cavern_img: Option<HtmlElement>,
    p4_gate: Option<HtmlElement>,
    p4_flash: Option<HtmlElement>,
    p4_title: Option<HtmlElement>,
    p4_ctx: Option<CanvasRenderingContext2d>,
    // Midground frames, Cash Flow ribbon, Cloud band, Closing prism gate & dividers
    cf_stage: Option<HtmlElement>,
    cf_ribbon: Option<HtmlElement>,
    closing_el: Option<HtmlElement>,
    closing_world: Option<HtmlElement>,
    closing_gate: Option<HtmlElement>,
    dividers: Vec<(HtmlElement, HtmlElement, bool)>,
    mid_frames: Vec<(HtmlElement, f64)>,
    cloud_band: Option<(HtmlElement, HtmlElement)>,
}

impl ScrollDom {
    fn collect(doc: &Document) -> Self {
        let mut dividers = Vec::new();
        if let Ok(list) = doc.query_selector_all("[data-cloud-divider]") {
            for i in 0..list.length() {
                if let Some(node) = list.item(i) {
                    if let Ok(wrap) = node.dyn_into::<HtmlElement>() {
                        let is_left = wrap.get_attribute("data-cloud-divider").as_deref() == Some("left");
                        if let Ok(Some(img_el)) = wrap.query_selector("img") {
                            if let Ok(img) = img_el.dyn_into::<HtmlElement>() {
                                dividers.push((wrap, img, is_left));
                            }
                        }
                    }
                }
            }
        }
        let mut mid_frames = Vec::new();
        if let Ok(list) = doc.query_selector_all("[data-mid-parallax]") {
            for i in 0..list.length() {
                if let Some(node) = list.item(i) {
                    if let Ok(el) = node.dyn_into::<HtmlElement>() {
                        let spd = el
                            .get_attribute("data-mid-parallax")
                            .and_then(|s| s.parse::<f64>().ok())
                            .unwrap_or(0.18);
                        mid_frames.push((el, spd));
                    }
                }
            }
        }
        let cloud_band = doc
            .query_selector("[data-cloud-band]")
            .ok()
            .flatten()
            .and_then(|w| w.dyn_into::<HtmlElement>().ok())
            .and_then(|wrap| {
                wrap.query_selector("img")
                    .ok()
                    .flatten()
                    .and_then(|i| i.dyn_into::<HtmlElement>().ok())
                    .map(|img| (wrap, img))
            });

        Self {
            p1_track: by_id(doc, "portal-1"),
            p1_river: by_id(doc, "p1-river"),
            p1_canyon: by_id(doc, "p1-canyon"),
            p1_gate: by_id(doc, "p1-gate"),
            p1_cue: by_id(doc, "p1-cue"),
            p1_text: by_id(doc, "p1-text"),
            p2_track: by_id(doc, "portal-2"),
            p2_aq_img: by_id(doc, "p2-aq-img"),
            p2_cols: by_id(doc, "p2-cols"),
            p2_gate: by_id(doc, "p2-gate"),
            p2_intro_text: by_id(doc, "p2-intro-text"),
            p2_emerge_text: by_id(doc, "p2-emerge-text"),
            p2_ctx: canvas_ctx(doc, "mph-tunnel-canvas"),
            p3_track: by_id(doc, "portal-3"),
            p3_bg: by_id(doc, "p3-bg"),
            p3_title: by_id(doc, "p3-title"),
            p3_ring: by_id(doc, "p3-ring"),
            p3_left: by_id(doc, "p3-left"),
            p3_right: by_id(doc, "p3-right"),
            p4_track: by_id(doc, "portal-4"),
            p4_intro: by_id(doc, "p4-intro"),
            p4_cavern_img: by_id(doc, "p4-cavern-img"),
            p4_gate: by_id(doc, "p4-gate"),
            p4_flash: by_id(doc, "p4-flash"),
            p4_title: by_id(doc, "p4-title"),
            p4_ctx: canvas_ctx(doc, "mph-vortex-canvas"),
            cf_stage: by_id(doc, "cf-stage"),
            cf_ribbon: by_id(doc, "cf-ribbon"),
            closing_el: by_id(doc, "ch-closing"),
            closing_world: by_id(doc, "closing-world"),
            closing_gate: by_id(doc, "closing-gate"),
            dividers,
            mid_frames,
            cloud_band,
        }
    }
}

struct AppState {
    doc: Document,
    win: Window,
    scroll_dom: ScrollDom,
    before_lvl: [[f64; 4]; 24],
    after_lvl: [[f64; 4]; 24],
    // Interactive state
    laser_mode: bool,
    spotlight: Option<usize>,
    cp_only: bool,
    cf_model: String,
    cf_scenario: String,
    lvl_mode: String,
    lvl_member: usize,
    active_chapter: String,
    // 120-144Hz-ready Delta-Time Exponential Scroll Damping State!
    // [p1, p2, p3, p4, cf, closing]
    smooth_p: [f64; 6],
    smooth_init: [bool; 6],
    last_frame_ms: f64,
    // Canvas visibility & last drawn progress
    hero_vis: bool,
    lab_vis: bool,
    closing_vis: bool,
    p2_last_p: f64,
    p4_last_p: f64,
    scroll_dirty: bool,
    // Sims
    lab_sim: FiltrationLabSim,
    hero_sim: AmbientFieldSim,
    closing_sim: AmbientFieldSim,
    hero_ctx: Option<CanvasRenderingContext2d>,
    lab_ctx: Option<CanvasRenderingContext2d>,
    closing_ctx: Option<CanvasRenderingContext2d>,
    // Pointer elements
    glow_el: Option<HtmlElement>,
    halo_el: Option<HtmlElement>,
    core_el: Option<HtmlElement>,
}

impl AppState {
    fn track_progress(el: &HtmlElement, vh: f64) -> (f64, bool) {
        let rect = el.get_bounding_client_rect();
        let in_range = rect.bottom() > -240.0 && rect.top() < vh + 240.0;
        let total = (el.offset_height() as f64 - vh).max(1.0);
        let p = clamp01(-rect.top() / total);
        (p, in_range)
    }

    fn viewport_progress(el: &HtmlElement, vh: f64) -> (f64, bool) {
        let rect = el.get_bounding_client_rect();
        let in_range = rect.bottom() > -140.0 && rect.top() < vh + 140.0;
        let total = (vh + rect.height()).max(1.0);
        let p = clamp01((vh - rect.top()) / total);
        (p, in_range)
    }

    fn damp(&mut self, idx: usize, target: f64, dt: f64) -> (f64, bool) {
        if !self.smooth_init[idx] {
            self.smooth_p[idx] = target;
            self.smooth_init[idx] = true;
            return (target, false);
        }
        let diff = target - self.smooth_p[idx];
        if diff.abs() < 0.00025 {
            self.smooth_p[idx] = target;
            return (target, false);
        }
        // Frame-rate independent exponential damping (silky at 60Hz, 120Hz, 144Hz, 240Hz!)
        let alpha = 1.0 - (-dt * 10.5).exp();
        self.smooth_p[idx] += diff * alpha;
        (self.smooth_p[idx], true)
    }

    fn update_scroll(&mut self, dt: f64) -> bool {
        let vh = self
            .win
            .inner_height()
            .ok()
            .and_then(|v| v.as_f64())
            .unwrap_or(900.0);
        let mut still_moving = false;

        // --- PORTAL 1: 4-Plane Pure-GPU Optical Aperture Fly-Through (Zero clip-path!) ---
        if let Some(track) = self.scroll_dom.p1_track.clone() {
            let (target, vis) = Self::track_progress(&track, vh);
            if vis {
                let (p, mv) = self.damp(0, target, dt);
                still_moving |= mv;

                let gate_scale = 0.92 + smoothstep(0.02, 0.72, p).powf(1.45) * 4.7;
                let gate_op = 1.0 - smoothstep(0.44, 0.72, p);
                let river_scale = 0.86 + smoothstep(0.0, 1.0, p) * 0.26;
                let river_op = 0.48 + smoothstep(0.05, 0.45, p) * 0.52;
                let canyon_scale = 0.96 + smoothstep(0.35, 1.0, p) * 0.42;
                let canyon_op = smoothstep(0.28, 0.58, p) * (1.0 - smoothstep(0.86, 1.0, p)) * 0.85;
                let text_in = smoothstep(0.24, 0.48, p);
                let text_out = 1.0 - smoothstep(0.84, 1.0, p);
                let text_a = text_in * text_out;
                let text_y = (1.0 - text_in) * 42.0 - smoothstep(0.84, 1.0, p) * 28.0;
                let text_s = 0.92 + text_in * 0.08 + smoothstep(0.84, 1.0, p) * 0.08;
                let cue_op = 1.0 - smoothstep(0.05, 0.22, p);

                set_style(&self.scroll_dom.p1_gate, "transform", &format!("scale3d({:.3},{:.3},1)", gate_scale, gate_scale));
                set_style(&self.scroll_dom.p1_gate, "opacity", &format!("{:.3}", gate_op));
                set_style(&self.scroll_dom.p1_river, "transform", &format!("scale3d({:.3},{:.3},1)", river_scale, river_scale));
                set_style(&self.scroll_dom.p1_river, "opacity", &format!("{:.3}", river_op));
                set_style(&self.scroll_dom.p1_canyon, "transform", &format!("scale3d({:.3},{:.3},1)", canyon_scale, canyon_scale));
                set_style(&self.scroll_dom.p1_canyon, "opacity", &format!("{:.3}", canyon_op));
                set_style(&self.scroll_dom.p1_cue, "opacity", &format!("{:.3}", cue_op));
                set_style(&self.scroll_dom.p1_text, "opacity", &format!("{:.3}", text_a));
                set_style(&self.scroll_dom.p1_text, "transform", &format!("translate3d(0,{:.1}px,0) scale3d({:.3},{:.3},1)", text_y, text_s, text_s));
            }
        }

        // --- PORTAL 2: 4-Plane Organic Nanofiber Arch Fly-Through -> Piranesi-Ando Aqueduct ---
        if let Some(track) = self.scroll_dom.p2_track.clone() {
            let (target, vis) = Self::track_progress(&track, vh);
            if vis {
                let (p, mv) = self.damp(1, target, dt);
                still_moving |= mv;

                let gate_scale = 0.85 + smoothstep(0.04, 0.64, p).powf(1.5) * 5.0;
                let gate_op = 1.0 - smoothstep(0.42, 0.66, p);
                let aq_op = smoothstep(0.44, 0.74, p);
                let aq_scale = 0.78 + smoothstep(0.44, 1.0, p) * 0.30;
                let col_op = smoothstep(0.56, 0.82, p) * 0.78;
                let col_scale = 0.92 + smoothstep(0.56, 1.0, p) * 0.34;
                let intro_a = 1.0 - smoothstep(0.28, 0.44, p);
                let intro_s = 1.0 + smoothstep(0.0, 0.44, p) * 0.16;
                let emerge_a = smoothstep(0.58, 0.78, p);
                let emerge_s = 0.92 + emerge_a * 0.08;

                set_style(&self.scroll_dom.p2_gate, "transform", &format!("scale3d({:.3},{:.3},1)", gate_scale, gate_scale));
                set_style(&self.scroll_dom.p2_gate, "opacity", &format!("{:.3}", gate_op));
                set_style(&self.scroll_dom.p2_aq_img, "transform", &format!("scale3d({:.3},{:.3},1)", aq_scale, aq_scale));
                set_style(&self.scroll_dom.p2_aq_img, "opacity", &format!("{:.3}", aq_op));
                set_style(&self.scroll_dom.p2_cols, "transform", &format!("scale3d({:.3},{:.3},1)", col_scale, col_scale));
                set_style(&self.scroll_dom.p2_cols, "opacity", &format!("{:.3}", col_op));
                set_style(&self.scroll_dom.p2_intro_text, "opacity", &format!("{:.3}", intro_a));
                set_style(&self.scroll_dom.p2_intro_text, "transform", &format!("scale3d({:.3},{:.3},1)", intro_s, intro_s));
                set_style(&self.scroll_dom.p2_emerge_text, "opacity", &format!("{:.3}", emerge_a));
                set_style(&self.scroll_dom.p2_emerge_text, "transform", &format!("translate3d(0,{:.1}px,0) scale3d({:.3},{:.3},1)", (1.0 - emerge_a) * 34.0, emerge_s, emerge_s));

                if aq_op < 0.98 && ((p - self.p2_last_p).abs() > 0.001 || self.p2_last_p < 0.0) {
                    self.p2_last_p = p;
                    if let Some(ref ctx) = self.scroll_dom.p2_ctx {
                        draw_nanofiber_tunnel(ctx, p);
                    }
                }
            }
        }

        // --- PORTAL 3: 4-Plane 360 Cloud Ring + Wings Fly-Through ---
        if let Some(track) = self.scroll_dom.p3_track.clone() {
            let (target, vis) = Self::track_progress(&track, vh);
            if vis {
                let (p, mv) = self.damp(2, target, dt);
                still_moving |= mv;

                let bg_scale = 1.0 + p * 0.24;
                let spread = smoothstep(0.04, 0.90, p);
                let ring_s = 0.96 + spread.powf(1.3) * 2.9;
                let ring_a = (1.0 - smoothstep(0.62, 0.92, p)) * 0.92;
                let left_x = -spread * 44.0;
                let right_x = spread * 44.0;
                let wing_s = 1.0 + spread * 1.15;
                let wing_a = 1.0 - smoothstep(0.72, 0.96, p);
                let title_a = (0.88 + 0.12 * smoothstep(0.0, 0.26, p)) * (1.0 - smoothstep(0.84, 1.0, p));
                let title_y = (1.0 - smoothstep(0.0, 0.45, p)) * 30.0 - smoothstep(0.76, 1.0, p) * 36.0;
                let title_s = 0.94 + smoothstep(0.0, 0.8, p) * 0.14;

                set_style(&self.scroll_dom.p3_bg, "transform", &format!("scale3d({:.3},{:.3},1)", bg_scale, bg_scale));
                set_style(&self.scroll_dom.p3_ring, "transform", &format!("scale3d({:.3},{:.3},1)", ring_s, ring_s));
                set_style(&self.scroll_dom.p3_ring, "opacity", &format!("{:.3}", ring_a));
                set_style(&self.scroll_dom.p3_title, "opacity", &format!("{:.3}", title_a));
                set_style(&self.scroll_dom.p3_title, "transform", &format!("translate3d(0,{:.1}px,0) scale3d({:.3},{:.3},1)", title_y, title_s, title_s));
                set_style(&self.scroll_dom.p3_left, "transform", &format!("translate3d({:.2}vw,{:.2}vh,0) scale3d({:.3},{:.3},1)", left_x, spread * 12.0, wing_s, wing_s));
                set_style(&self.scroll_dom.p3_left, "opacity", &format!("{:.3}", wing_a));
                set_style(&self.scroll_dom.p3_right, "transform", &format!("translate3d({:.2}vw,{:.2}vh,0) scale3d({:.3},{:.3},1)", right_x, spread * 12.0, wing_s, wing_s));
                set_style(&self.scroll_dom.p3_right, "opacity", &format!("{:.3}", wing_a));
            }
        }

        // --- PORTAL 4: 4-Plane Swirling Vortex + Crystal Cavern Gate Fly-Through ---
        if let Some(track) = self.scroll_dom.p4_track.clone() {
            let (target, vis) = Self::track_progress(&track, vh);
            if vis {
                let (p, mv) = self.damp(3, target, dt);
                still_moving |= mv;

                let gate_scale = 0.85 + smoothstep(0.05, 0.65, p).powf(1.48) * 4.8;
                let gate_op = 1.0 - smoothstep(0.45, 0.68, p);
                let cav_op = smoothstep(0.42, 0.74, p);
                let cav_scale = 0.78 + smoothstep(0.42, 1.0, p) * 0.28;
                let flash_a = (smoothstep(0.36, 0.66, p) * std::f64::consts::PI).sin() * 0.34;
                let intro_a = 1.0 - smoothstep(0.24, 0.40, p);
                let intro_s = 1.0 + smoothstep(0.0, 0.40, p) * 0.16;
                let title_a = smoothstep(0.56, 0.76, p);
                let title_s = 0.92 + title_a * 0.08;

                set_style(&self.scroll_dom.p4_gate, "transform", &format!("scale3d({:.3},{:.3},1)", gate_scale, gate_scale));
                set_style(&self.scroll_dom.p4_gate, "opacity", &format!("{:.3}", gate_op));
                set_style(&self.scroll_dom.p4_intro, "opacity", &format!("{:.3}", intro_a));
                set_style(&self.scroll_dom.p4_intro, "transform", &format!("scale3d({:.3},{:.3},1)", intro_s, intro_s));
                set_style(&self.scroll_dom.p4_cavern_img, "transform", &format!("scale3d({:.3},{:.3},1)", cav_scale, cav_scale));
                set_style(&self.scroll_dom.p4_cavern_img, "opacity", &format!("{:.3}", cav_op));
                set_style(&self.scroll_dom.p4_flash, "opacity", &format!("{:.3}", flash_a));
                set_style(&self.scroll_dom.p4_title, "opacity", &format!("{:.3}", title_a));
                set_style(&self.scroll_dom.p4_title, "transform", &format!("translate3d(0,{:.1}px,0) scale3d({:.3},{:.3},1)", (1.0 - title_a) * 32.0, title_s, title_s));

                if cav_op < 0.98 && ((p - self.p4_last_p).abs() > 0.001 || self.p4_last_p < 0.0) {
                    self.p4_last_p = p;
                    if let Some(ref ctx) = self.scroll_dom.p4_ctx {
                        draw_hydro_vortex(ctx, p);
                    }
                }
            }
        }

        // --- Cash Flow foreground ribbon ---
        if let Some(st) = self.scroll_dom.cf_stage.clone() {
            let (target, vis) = Self::viewport_progress(&st, vh);
            if vis {
                let (p, mv) = self.damp(4, target, dt);
                still_moving |= mv;
                set_style(&self.scroll_dom.cf_ribbon, "transform", &format!("translate3d(0,{:.1}px,0)", (0.5 - p) * 24.0));
            }
        }

        // --- Closing Sanctuary Prism Gate Fly-Through (Zero clip-path!) ---
        if let Some(cl) = self.scroll_dom.closing_el.clone() {
            let (target, vis) = Self::viewport_progress(&cl, vh);
            if vis {
                let (p, mv) = self.damp(5, target, dt);
                still_moving |= mv;
                let open_t = smoothstep(0.06, 0.56, p);
                let gate_s = 0.95 + open_t.powf(1.4) * 3.8;
                let gate_a = (1.0 - smoothstep(0.32, 0.58, p)) * 0.92;
                let world_s = 0.92 + open_t * 0.14;
                set_style(&self.scroll_dom.closing_gate, "transform", &format!("scale3d({:.3},{:.3},1)", gate_s, gate_s));
                set_style(&self.scroll_dom.closing_gate, "opacity", &format!("{:.3}", gate_a));
                set_style(&self.scroll_dom.closing_world, "transform", &format!("scale3d({:.3},{:.3},1)", world_s, world_s));
            }
        }

        // --- Volumetric Mid-Band Cloud Bridge (TCO -> Cash Flow) ---
        if let Some((ref wrap, ref img)) = self.scroll_dom.cloud_band {
            let (p, vis) = Self::viewport_progress(wrap, vh);
            if vis {
                let sc = 1.0 + p * 0.22;
                let _ = img.style().set_property("transform", &format!("translate3d(0,{:.1}px,0) scale3d({:.3},{:.3},1)", (0.5 - p) * 28.0, sc, sc));
            }
        }

        // --- Midground Depth Frames (Canyon Silhouettes & Aqueduct Columns) ---
        for (el, spd) in &self.scroll_dom.mid_frames {
            let (p, vis) = Self::viewport_progress(el, vh);
            if vis {
                let sc = 1.0 + p * (*spd);
                let ty = (0.5 - p) * 36.0;
                let _ = el.style().set_property("transform", &format!("translate3d(0,{:.1}px,0) scale3d({:.3},{:.3},1)", ty, sc, sc));
            }
        }

        // --- Cloud Dividers ---
        for (wrap, img, is_left) in &self.scroll_dom.dividers {
            let (p, vis) = Self::viewport_progress(wrap, vh);
            if vis {
                let shift_x = if *is_left { -10.0 + p * 18.0 } else { 10.0 - p * 18.0 };
                let flip = if *is_left { "" } else { " scaleX(-1)" };
                let _ = img.style().set_property("transform", &format!("translate3d({:.2}%,-50%,0){}", shift_x, flip));
            }
        }

        // --- Active Left Star Rail Chapter ---
        let mut best_id = CHAPTERS[0].id;
        for ch in CHAPTERS {
            if let Some(el) = self.doc.get_element_by_id(ch.id) {
                if el.get_bounding_client_rect().top() <= vh * 0.42 {
                    best_id = ch.id;
                }
            }
        }
        if best_id != self.active_chapter {
            self.active_chapter = best_id.to_string();
            for ch in CHAPTERS {
                if let Ok(Some(dot_wrap)) = self.doc.query_selector(&format!(r#"[data-rail-dot="{}"]"#, ch.id)) {
                    if ch.id == best_id {
                        dot_wrap.set_inner_html(r#"<span class="text-[#b4ff6a] text-lg leading-none drop-shadow-[0_0_10px_rgba(180,255,106,0.9)]">✦</span>"#);
                    } else {
                        dot_wrap.set_inner_html(r#"<span class="w-1.5 h-1.5 rounded-full bg-white/35 group-hover:bg-[#b4ff6a] group-hover:scale-150 transition-all duration-200"></span>"#);
                    }
                }
            }
        }
        still_moving
    }

    fn set_laser(&mut self, on: bool) {
        self.laser_mode = on;
        if let Some(shell) = by_id(&self.doc, "mph-shell") {
            let _ = if on {
                shell.class_list().add_1("laser-cursor-active")
            } else {
                shell.class_list().remove_1("laser-cursor-active")
            };
        }
        if let Some(btn) = by_id(&self.doc, "mph-laser-btn") {
            btn.set_class_name(if on {
                "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-[family-name:var(--font-mono)] uppercase tracking-wider border transition-all cursor-pointer bg-[#57ddff]/25 text-[#9eeeff] border-[#57ddff]/65 shadow-[0_0_18px_rgba(87,221,255,0.3)]"
            } else {
                "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-[family-name:var(--font-mono)] uppercase tracking-wider border transition-all cursor-pointer bg-[#041214]/90 hover:bg-[#082226] text-slate-200 border-white/14"
            });
        }
        if !on {
            set_style(&self.halo_el, "opacity", "0");
            set_style(&self.core_el, "opacity", "0");
        }
    }

    fn open_qa(&self, key: &str) {
        if let Some(aside) = by_id(&self.doc, "mph-qa-aside") {
            aside.set_inner_html(&render_qa_drawer_inner(key));
        }
        if let Some(modal) = by_id(&self.doc, "mph-qa-modal") {
            let _ = modal.class_list().remove_1("hidden");
        }
    }

    fn close_qa(&self) {
        if let Some(modal) = by_id(&self.doc, "mph-qa-modal") {
            let _ = modal.class_list().add_1("hidden");
        }
    }

    fn toggle_qa(&self) {
        if let Some(modal) = by_id(&self.doc, "mph-qa-modal") {
            if modal.class_list().contains("hidden") {
                self.open_qa("verdict");
            } else {
                self.close_qa();
            }
        }
    }

    fn set_gantt_zoom(&self, open: bool) {
        if let Some(modal) = by_id(&self.doc, "mph-gantt-modal") {
            let _ = if open {
                modal.class_list().remove_1("hidden")
            } else {
                modal.class_list().add_1("hidden")
            };
        }
    }

    fn refresh_cashflow(&self) {
        let (svg, kpis, meta) = render_cashflow_bundle(&self.cf_model, &self.cf_scenario);
        if let Some(el) = by_id(&self.doc, "mph-cf-svg") {
            el.set_inner_html(&svg);
        }
        if let Some(el) = by_id(&self.doc, "mph-cf-kpis") {
            el.set_inner_html(&kpis);
        }
        if let Some(el) = by_id(&self.doc, "mph-cf-meta") {
            el.set_text_content(Some(&meta));
        }
        // Update model buttons
        if let Some(b) = by_id(&self.doc, "cf-m-b") {
            b.set_class_name(if self.cf_model == "modelB" {
                "px-3 py-1 rounded-full cursor-pointer transition-colors bg-[#57ddff] text-[#02141a] font-bold"
            } else {
                "px-3 py-1 rounded-full cursor-pointer transition-colors text-slate-300"
            });
        }
        if let Some(a) = by_id(&self.doc, "cf-m-a") {
            a.set_class_name(if self.cf_model == "modelA" {
                "px-3 py-1 rounded-full cursor-pointer transition-colors bg-[#57ddff] text-[#02141a] font-bold"
            } else {
                "px-3 py-1 rounded-full cursor-pointer transition-colors text-slate-300"
            });
        }
        for (id, key) in [("cf-s-pesimis", "pesimis"), ("cf-s-moderat", "moderat"), ("cf-s-optimis", "optimis")] {
            if let Some(btn) = by_id(&self.doc, id) {
                btn.set_class_name(if self.cf_scenario == key {
                    "px-4 py-1.5 rounded-full font-[family-name:var(--font-mono)] text-xs border transition-all cursor-pointer bg-[#b4ff6a] text-[#03150e] border-[#b4ff6a] font-bold shadow-[0_0_20px_rgba(180,255,106,0.35)]"
                } else {
                    "px-4 py-1.5 rounded-full font-[family-name:var(--font-mono)] text-xs border transition-all cursor-pointer bg-[#031418]/85 text-slate-200 border-white/15 hover:border-[#b4ff6a]/50"
                });
            }
        }
    }

    fn refresh_lab_ui(&self) {
        let on = self.lab_sim.filter_active;
        let peak = self.lab_sim.high_flow;
        let eff = if !on { 0 } else if peak { 86 } else { 90 };

        if let Some(el) = by_id(&self.doc, "lab-eff-val") {
            el.set_text_content(Some(&format!("{}%", eff)));
            el.set_class_name(if on {
                "mt-1 font-[family-name:var(--font-display)] text-5xl font-bold text-[#b4ff6a]"
            } else {
                "mt-1 font-[family-name:var(--font-display)] text-5xl font-bold text-[#f43f5e]"
            });
        }
        if let Some(el) = by_id(&self.doc, "lab-iot-val") {
            el.set_text_content(Some(if on { "LASER ACTIVE" } else { "OFFLINE" }));
            el.set_class_name(if on {
                "mt-1 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#57ddff]"
            } else {
                "mt-1 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-slate-500"
            });
        }
        if let Some(el) = by_id(&self.doc, "lab-out-val") {
            el.set_text_content(Some(if on { "AMAN BAKU MUTU" } else { "TERCEMAR" }));
            el.set_class_name(if on {
                "mt-1 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#b4ff6a]"
            } else {
                "mt-1 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#fb7185]"
            });
        }
        if let Some(b) = by_id(&self.doc, "lab-btn-off") {
            b.set_class_name(if !on {
                "px-3.5 py-1.5 rounded-full cursor-pointer transition-colors bg-[#f43f5e] text-white font-bold"
            } else {
                "px-3.5 py-1.5 rounded-full cursor-pointer transition-colors text-slate-300"
            });
        }
        if let Some(b) = by_id(&self.doc, "lab-btn-on") {
            b.set_class_name(if on {
                "px-3.5 py-1.5 rounded-full cursor-pointer transition-colors bg-[#b4ff6a] text-[#03150e] font-bold"
            } else {
                "px-3.5 py-1.5 rounded-full cursor-pointer transition-colors text-slate-300"
            });
        }
        if let Some(b) = by_id(&self.doc, "lab-btn-flow") {
            b.set_text_content(Some(if peak { "▲ Debit Puncak" } else { "≈ Debit Normal" }));
            b.set_class_name(if peak {
                "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border font-[family-name:var(--font-mono)] text-[10.5px] cursor-pointer transition-colors bg-[#fff981]/20 border-[#fff981]/50 text-[#fff981]"
            } else {
                "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border font-[family-name:var(--font-mono)] text-[10.5px] cursor-pointer transition-colors bg-white/[0.05] border-white/12 text-slate-300 hover:text-white"
            });
        }
    }

    fn refresh_levelling(&self) {
        if let Some(el) = by_id(&self.doc, "mph-level-mount") {
            el.set_inner_html(&render_levelling_section(
                &self.lvl_mode,
                self.lvl_member,
                &self.before_lvl,
                &self.after_lvl,
            ));
        }
        if let Some(b) = by_id(&self.doc, "lvl-btn-before") {
            b.set_class_name(if self.lvl_mode == "before" {
                "px-3.5 py-1.5 rounded-full cursor-pointer transition-colors bg-[#f43f5e] text-white font-bold"
            } else {
                "px-3.5 py-1.5 rounded-full cursor-pointer transition-colors text-slate-300"
            });
        }
        if let Some(a) = by_id(&self.doc, "lvl-btn-after") {
            a.set_class_name(if self.lvl_mode == "after" {
                "px-3.5 py-1.5 rounded-full cursor-pointer transition-colors bg-[#b4ff6a] text-[#03150e] font-bold"
            } else {
                "px-3.5 py-1.5 rounded-full cursor-pointer transition-colors text-slate-300"
            });
        }
    }
}

#[wasm_bindgen(start)]
pub fn start() -> Result<(), JsValue> {
    let win = web_sys::window().ok_or("no window")?;
    let doc = win.document().ok_or("no document")?;
    let root = doc.get_element_by_id("root").ok_or("no #root")?;

    let (before_lvl, after_lvl) = compute_levelling();
    root.set_inner_html(&build_full_app_html(&before_lvl, &after_lvl));

    let scroll_dom = ScrollDom::collect(&doc);
    let hero_ctx = canvas_ctx(&doc, "mph-hero-canvas");
    let lab_ctx = canvas_ctx(&doc, "mph-lab-canvas");
    let closing_ctx = canvas_ctx(&doc, "mph-closing-canvas");
    let glow_el = by_id(&doc, "mph-cursor-glow");
    let halo_el = by_id(&doc, "mph-laser-halo");
    let core_el = by_id(&doc, "mph-laser-core");

    let state = Rc::new(RefCell::new(AppState {
        doc: doc.clone(),
        win: win.clone(),
        scroll_dom,
        before_lvl,
        after_lvl,
        laser_mode: false,
        spotlight: None,
        cp_only: false,
        cf_model: "modelB".to_string(),
        cf_scenario: "moderat".to_string(),
        lvl_mode: "before".to_string(),
        lvl_member: 2,
        active_chapter: "ch-intro".to_string(),
        smooth_p: [0.0; 6],
        smooth_init: [false; 6],
        last_frame_ms: win.performance().map(|p| p.now()).unwrap_or(0.0),
        hero_vis: true,
        lab_vis: false,
        closing_vis: false,
        p2_last_p: -1.0,
        p4_last_p: -1.0,
        scroll_dirty: true,
        lab_sim: FiltrationLabSim::new(),
        hero_sim: AmbientFieldSim::new(36, false, 960.0, 540.0),
        closing_sim: AmbientFieldSim::new(22, true, 960.0, 540.0),
        hero_ctx,
        lab_ctx,
        closing_ctx,
        glow_el,
        halo_el,
        core_el,
    }));

    // Initial portal draw
    state.borrow_mut().update_scroll(0.016);

    // 1. Optical Entrance Curtain auto-dismiss (820ms fade, 1300ms remove)
    {
        let doc_c = doc.clone();
        let cb1 = Closure::once(move || {
            if let Some(el) = by_id(&doc_c, "mph-curtain") {
                let _ = el.style().set_property("opacity", "0");
                let _ = el.style().set_property("pointer-events", "none");
            }
        });
        let _ = win.set_timeout_with_callback_and_timeout_and_arguments_0(cb1.as_ref().unchecked_ref(), 750);
        cb1.forget();

        let doc_c2 = doc.clone();
        let cb2 = Closure::once(move || {
            if let Some(el) = doc_c2.get_element_by_id("mph-curtain") {
                el.remove();
            }
        });
        let _ = win.set_timeout_with_callback_and_timeout_and_arguments_0(cb2.as_ref().unchecked_ref(), 1250);
        cb2.forget();
    }

    // 2. IntersectionObserver for ScrollReveal (.mph-reveal) & Auto-Pausing Canvases!
    {
        let reveal_cb = Closure::wrap(Box::new(move |entries: js_sys::Array, obs: IntersectionObserver| {
            for i in 0..entries.length() {
                if let Ok(entry) = entries.get(i).dyn_into::<IntersectionObserverEntry>() {
                    if entry.is_intersecting() {
                        let target = entry.target();
                        let _ = target.class_list().add_1("is-visible");
                        obs.unobserve(&target);
                    }
                }
            }
        }) as Box<dyn FnMut(js_sys::Array, IntersectionObserver)>);

        let opts = IntersectionObserverInit::new();
        opts.set_threshold(&JsValue::from_f64(0.08));
        if let Ok(obs) = IntersectionObserver::new_with_options(reveal_cb.as_ref().unchecked_ref(), &opts) {
            if let Ok(nodes) = doc.query_selector_all(".mph-reveal") {
                for i in 0..nodes.length() {
                    if let Some(n) = nodes.item(i) {
                        if let Ok(el) = n.dyn_into::<Element>() {
                            obs.observe(&el);
                        }
                    }
                }
            }
        }
        reveal_cb.forget();
    }

    {
        let st_vis = Rc::clone(&state);
        let vis_cb = Closure::wrap(Box::new(move |entries: js_sys::Array| {
            let mut st = st_vis.borrow_mut();
            for i in 0..entries.length() {
                if let Ok(entry) = entries.get(i).dyn_into::<IntersectionObserverEntry>() {
                    let id = entry.target().id();
                    let is_vis = entry.is_intersecting();
                    match id.as_str() {
                        "mph-hero-canvas" => st.hero_vis = is_vis,
                        "mph-lab-canvas" => st.lab_vis = is_vis,
                        "mph-closing-canvas" => st.closing_vis = is_vis,
                        _ => {}
                    }
                }
            }
        }) as Box<dyn FnMut(js_sys::Array)>);

        if let Ok(obs) = IntersectionObserver::new(vis_cb.as_ref().unchecked_ref()) {
            for id in ["mph-hero-canvas", "mph-lab-canvas", "mph-closing-canvas"] {
                if let Some(el) = doc.get_element_by_id(id) {
                    obs.observe(&el);
                }
            }
        }
        vis_cb.forget();
    }

    // 3. Scroll & Resize listeners -> only mark scroll_dirty (processed once per RAF!)
    {
        let st_s = Rc::clone(&state);
        let on_scroll = Closure::wrap(Box::new(move || {
            st_s.borrow_mut().scroll_dirty = true;
        }) as Box<dyn FnMut()>);
        let _ = win.add_event_listener_with_callback("scroll", on_scroll.as_ref().unchecked_ref());
        let _ = win.add_event_listener_with_callback("resize", on_scroll.as_ref().unchecked_ref());
        on_scroll.forget();
    }

    // 4. GPU-Only PointerMove Handler (transform: translate3d — 0 reflows, 0 re-renders!)
    {
        let st_p = Rc::clone(&state);
        let on_move = Closure::wrap(Box::new(move |e: PointerEvent| {
            let st = st_p.borrow();
            let x = e.client_x() as f64;
            let y = e.client_y() as f64;
            set_style(&st.glow_el, "transform", &format!("translate3d({:.1}px,{:.1}px,0)", x - 210.0, y - 210.0));
            set_style(&st.glow_el, "opacity", "1");
            if st.laser_mode {
                set_style(&st.halo_el, "transform", &format!("translate3d({:.1}px,{:.1}px,0)", x - 14.0, y - 14.0));
                set_style(&st.halo_el, "opacity", "1");
                set_style(&st.core_el, "transform", &format!("translate3d({:.1}px,{:.1}px,0)", x - 4.5, y - 4.5));
                set_style(&st.core_el, "opacity", "1");
            }
        }) as Box<dyn FnMut(PointerEvent)>);
        let _ = win.add_event_listener_with_callback("pointermove", on_move.as_ref().unchecked_ref());
        on_move.forget();
    }

    // 5. Delegated Click Handler for ALL Interactive Controls
    {
        let st_c = Rc::clone(&state);
        let on_click = Closure::wrap(Box::new(move |e: MouseEvent| {
            let target = match e.target().and_then(|t| t.dyn_into::<Element>().ok()) {
                Some(t) => t,
                None => return,
            };
            let action_el = match target.closest("[data-action]").ok().flatten() {
                Some(el) => el,
                None => return,
            };
            let action = action_el.get_attribute("data-action").unwrap_or_default();
            let val = action_el.get_attribute("data-val").unwrap_or_default();

            let mut st = st_c.borrow_mut();
            match action.as_str() {
                "skip-curtain" => {
                    if let Some(el) = st.doc.get_element_by_id("mph-curtain") {
                        el.remove();
                    }
                }
                "toggle-laser" => {
                    let next = !st.laser_mode;
                    st.set_laser(next);
                }
                "qa-open" => st.open_qa(&val),
                "qa-close" => st.close_qa(),
                "qa-backdrop" => {
                    if target.id() == "mph-qa-modal" {
                        st.close_qa();
                    }
                }
                "scroll-to" => {
                    if let Some(el) = st.doc.get_element_by_id(&val) {
                        let opts = ScrollIntoViewOptions::new();
                        opts.set_behavior(ScrollBehavior::Smooth);
                        opts.set_block(ScrollLogicalPosition::Start);
                        el.scroll_into_view_with_scroll_into_view_options(&opts);
                    }
                }
                "pillar" => {
                    if val == "reset" {
                        st.spotlight = None;
                    } else if let Ok(idx) = val.parse::<usize>() {
                        st.spotlight = if st.spotlight == Some(idx) { None } else { Some(idx) };
                    }
                    if let Some(reset_btn) = by_id(&st.doc, "mph-pillar-reset") {
                        let _ = if st.spotlight.is_some() {
                            reset_btn.class_list().remove_1("hidden")
                        } else {
                            reset_btn.class_list().add_1("hidden")
                        };
                    }
                    if let Ok(nodes) = st.doc.query_selector_all(".mph-pillar") {
                        for i in 0..nodes.length() {
                            if let Some(el) = nodes.item(i).and_then(|n| n.dyn_into::<Element>().ok()) {
                                let cl = el.class_list();
                                let _ = cl.remove_2("contra-spotlight-active", "contra-spotlight-dim");
                                if let Some(s) = st.spotlight {
                                    if s == i as usize {
                                        let _ = cl.add_1("contra-spotlight-active");
                                    } else {
                                        let _ = cl.add_1("contra-spotlight-dim");
                                    }
                                }
                            }
                        }
                    }
                }
                "lab-filter" => {
                    st.lab_sim.filter_active = val == "on";
                    st.refresh_lab_ui();
                }
                "lab-flow" => {
                    st.lab_sim.high_flow = !st.lab_sim.high_flow;
                    st.refresh_lab_ui();
                }
                "milestone" => {
                    if let Ok(idx) = val.parse::<usize>() {
                        if let Some(el) = by_id(&st.doc, "mph-milestones-mount") {
                            el.set_inner_html(&render_milestones(idx));
                        }
                    }
                }
                "wbs-phase" => {
                    if let Some(el) = by_id(&st.doc, "mph-wbs-mount") {
                        el.set_inner_html(&render_wbs(&val));
                    }
                }
                "gantt-cp" => {
                    st.cp_only = !st.cp_only;
                    if let Some(el) = by_id(&st.doc, "mph-gantt-rows") {
                        el.set_inner_html(&render_gantt_rows(st.cp_only));
                    }
                    if let Some(btn) = by_id(&st.doc, "mph-cp-btn") {
                        btn.set_text_content(Some(if st.cp_only { "◎ Jalur Kritis Aktif" } else { "◎ Sorot Jalur Kritis" }));
                        btn.set_class_name(if st.cp_only {
                            "inline-flex items-center gap-1.5 px-4 py-2 rounded-full border font-[family-name:var(--font-mono)] text-xs cursor-pointer transition-colors bg-[#f43f5e]/25 border-[#f43f5e]/60 text-[#fda4af] font-bold"
                        } else {
                            "inline-flex items-center gap-1.5 px-4 py-2 rounded-full border font-[family-name:var(--font-mono)] text-xs cursor-pointer transition-colors bg-white/[0.05] border-white/15 text-slate-200 hover:text-white"
                        });
                    }
                }
                "gantt-zoom-open" => st.set_gantt_zoom(true),
                "gantt-zoom-close" => st.set_gantt_zoom(false),
                "gantt-zoom-backdrop" => {
                    if target.id() == "mph-gantt-modal" {
                        st.set_gantt_zoom(false);
                    }
                }
                "tco-view" => {
                    if let Some(el) = by_id(&st.doc, "mph-tco-mount") {
                        el.set_inner_html(&render_tco_panel(&val));
                    }
                    if let Some(p) = by_id(&st.doc, "tco-btn-pilot") {
                        p.set_class_name(if val == "pilot" {
                            "px-3.5 py-1.5 rounded-full cursor-pointer transition-colors bg-[#b4ff6a] text-[#03150e] font-bold"
                        } else {
                            "px-3.5 py-1.5 rounded-full cursor-pointer transition-colors text-slate-300"
                        });
                    }
                    if let Some(s) = by_id(&st.doc, "tco-btn-study") {
                        s.set_class_name(if val == "study" {
                            "px-3.5 py-1.5 rounded-full cursor-pointer transition-colors bg-[#b4ff6a] text-[#03150e] font-bold"
                        } else {
                            "px-3.5 py-1.5 rounded-full cursor-pointer transition-colors text-slate-300"
                        });
                    }
                }
                "cf-model" => {
                    st.cf_model = val;
                    st.refresh_cashflow();
                }
                "cf-scenario" => {
                    st.cf_scenario = val;
                    st.refresh_cashflow();
                }
                "cf-replay" => {
                    st.refresh_cashflow();
                }
                "team-member" => {
                    if let Some(el) = by_id(&st.doc, "mph-team-mount") {
                        el.set_inner_html(&render_team_section(&val));
                    }
                }
                "level-mode" => {
                    st.lvl_mode = val;
                    st.refresh_levelling();
                }
                "level-member" => {
                    if let Ok(idx) = val.parse::<usize>() {
                        st.lvl_member = idx.min(3);
                        st.refresh_levelling();
                    }
                }
                "risk-select" => {
                    if let Some(el) = by_id(&st.doc, "mph-risk-mount") {
                        el.set_inner_html(&render_risk_section(&val));
                    }
                }
                "control-tab" => {
                    if let Some(el) = by_id(&st.doc, "mph-control-mount") {
                        el.set_inner_html(&render_control_body(&val));
                    }
                    if let Some(t) = by_id(&st.doc, "mph-control-title") {
                        t.set_text_content(Some(if val == "cr01" {
                            "Change Request CR-01 (CCB)"
                        } else {
                            "Earned Value Analysis (Minggu 15)"
                        }));
                    }
                    if let Some(b1) = by_id(&st.doc, "ctrl-btn-evm") {
                        b1.set_class_name(if val == "evm" {
                            "px-3.5 py-1.5 rounded-full cursor-pointer transition-colors bg-[#b4ff6a] text-[#03150e] font-bold"
                        } else {
                            "px-3.5 py-1.5 rounded-full cursor-pointer transition-colors text-slate-300"
                        });
                    }
                    if let Some(b2) = by_id(&st.doc, "ctrl-btn-cr01") {
                        b2.set_class_name(if val == "cr01" {
                            "px-3.5 py-1.5 rounded-full cursor-pointer transition-colors bg-[#b4ff6a] text-[#03150e] font-bold"
                        } else {
                            "px-3.5 py-1.5 rounded-full cursor-pointer transition-colors text-slate-300"
                        });
                    }
                }
                _ => {}
            }
        }) as Box<dyn FnMut(MouseEvent)>);
        let _ = root.add_event_listener_with_callback("click", on_click.as_ref().unchecked_ref());
        on_click.forget();
    }

    // 6. Keyboard Presenter Shortcuts (L = Laser, D = Q&A, Escape = Close all)
    {
        let st_k = Rc::clone(&state);
        let on_key = Closure::wrap(Box::new(move |e: KeyboardEvent| {
            let key = e.key();
            let mut st = st_k.borrow_mut();
            if key == "Escape" {
                st.set_gantt_zoom(false);
                st.close_qa();
                st.set_laser(false);
            } else if key.eq_ignore_ascii_case("l") {
                e.prevent_default();
                let next = !st.laser_mode;
                st.set_laser(next);
            } else if key.eq_ignore_ascii_case("d") {
                e.prevent_default();
                st.toggle_qa();
            }
        }) as Box<dyn FnMut(KeyboardEvent)>);
        let _ = win.add_event_listener_with_callback("keydown", on_key.as_ref().unchecked_ref());
        on_key.forget();
    }

    // 7. Single Unified 60/120/144Hz Delta-Time Animation & Inertial Scroll Loop
    {
        let f: Rc<RefCell<Option<Closure<dyn FnMut()>>>> = Rc::new(RefCell::new(None));
        let g = Rc::clone(&f);
        let st_loop = Rc::clone(&state);
        let win_loop = win.clone();

        *g.borrow_mut() = Some(Closure::wrap(Box::new(move || {
            {
                let mut st = st_loop.borrow_mut();
                let now = st.win.performance().map(|p| p.now()).unwrap_or(st.last_frame_ms + 16.6);
                let dt = ((now - st.last_frame_ms) / 1000.0).clamp(0.002, 0.05);
                st.last_frame_ms = now;

                if st.scroll_dirty {
                    let still_moving = st.update_scroll(dt);
                    st.scroll_dirty = still_moving;
                }
                if st.hero_vis {
                    if let Some(ctx) = st.hero_ctx.clone() {
                        st.hero_sim.step_and_draw(&ctx);
                    }
                }
                if st.lab_vis {
                    if let Some(ctx) = st.lab_ctx.clone() {
                        st.lab_sim.step_and_draw(&ctx);
                    }
                }
                if st.closing_vis {
                    if let Some(ctx) = st.closing_ctx.clone() {
                        st.closing_sim.step_and_draw(&ctx);
                    }
                }
            }
            if let Some(ref cb) = *f.borrow() {
                let _ = win_loop.request_animation_frame(cb.as_ref().unchecked_ref());
            }
        }) as Box<dyn FnMut()>));

        if let Some(ref cb) = *g.borrow() {
            let _ = win.request_animation_frame(cb.as_ref().unchecked_ref());
        };
    }

    Ok(())
}
