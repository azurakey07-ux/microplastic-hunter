use std::f64::consts::PI;
use wasm_bindgen::JsValue;
use web_sys::CanvasRenderingContext2d;

fn clamp01(v: f64) -> f64 {
    v.clamp(0.0, 1.0)
}

fn smoothstep(e0: f64, e1: f64, x: f64) -> f64 {
    let t = clamp01((x - e0) / (e1 - e0));
    t * t * (3.0 - 2.0 * t)
}

/* ============================================================================
   1. 3D SCROLL-SCRUBBED NANOFIBER TUNNEL (960x540 crisp & 2x faster on laptop GPU)
   ============================================================================ */
pub fn draw_nanofiber_tunnel(ctx: &CanvasRenderingContext2d, p: f64) {
    let w = 800.0;
    let h = 450.0;
    let cx = w * 0.5;
    let cy = h * 0.5;

    if let Ok(bg) = ctx.create_radial_gradient(cx, cy, 16.0, cx, cy, w * 0.6) {
        let _ = bg.add_color_stop(0.0, "#0b2e33");
        let _ = bg.add_color_stop(0.45, "#031518");
        let _ = bg.add_color_stop(1.0, "#010708");
        ctx.set_fill_style_canvas_gradient(&bg);
        ctx.fill_rect(0.0, 0.0, w, h);
    }

    let num_rings = 22;
    let travel = p * 5.2;

    for i in (1..=num_rings).rev() {
        let mut z = (i as f64 - (travel % 1.0)) / (num_rings as f64);
        if z <= 0.01 {
            z += 1.0;
        }
        let scale = (1.0 / z).powf(1.36) * 12.0;
        if scale > w * 1.35 {
            continue;
        }

        let alpha = ((1.0 - z) * 1.1).min(0.9) * (z * 4.5).min(1.0);
        let ring_idx = (i as f64 + travel.floor()) as i32;
        let rot = (ring_idx as f64) * 0.24 + p * 1.4;

        ctx.save();
        let _ = ctx.translate(cx, cy);
        let _ = ctx.rotate(rot);

        ctx.begin_path();
        let segs = 28;
        for s in 0..=segs {
            let ang = (s as f64 / segs as f64) * PI * 2.0;
            let wobble = 1.0
                + (ang * 5.0 + ring_idx as f64 * 1.3).sin() * 0.07
                + (ang * 9.0 - ring_idx as f64 * 0.7).cos() * 0.04;
            let rx = scale * 1.15 * wobble;
            let ry = scale * 0.92 * wobble;
            let x = ang.cos() * rx;
            let y = ang.sin() * ry;
            if s == 0 {
                ctx.move_to(x, y);
            } else {
                ctx.line_to(x, y);
            }
        }
        ctx.close_path();

        let stroke = if ring_idx % 4 == 0 {
            format!("rgba(180,255,106,{:.3})", alpha * 0.55)
        } else {
            format!("rgba(87,221,255,{:.3})", alpha * 0.38)
        };
        ctx.set_stroke_style_str(&stroke);
        ctx.set_line_width(((1.0 - z) * 3.6).max(1.0));
        ctx.stroke();

        if ring_idx % 2 == 0 && scale > 55.0 {
            ctx.set_stroke_style_str(&format!("rgba(210,232,220,{:.3})", alpha * 0.16));
            ctx.set_line_width(1.0);
            for k in 0..8 {
                let a = (k as f64 / 8.0) * PI * 2.0;
                ctx.begin_path();
                ctx.move_to(a.cos() * scale * 0.88, a.sin() * scale * 0.74);
                ctx.line_to((a + 0.35).cos() * scale * 1.28, (a + 0.35).sin() * scale * 1.02);
                ctx.stroke();
            }
        }
        ctx.restore();
    }

    for s in 0..32 {
        let ang = (s as f64 * 2.39996) % (PI * 2.0);
        let phase = (s as f64 * 0.17 + p * 3.8) % 1.0;
        let r1 = 18.0 + phase.powf(2.2) * w * 0.65;
        let r2 = r1 + 12.0 + phase * 34.0;
        let a = (phase * PI).sin() * 0.75;
        let col = if s % 3 == 0 {
            format!("rgba(180,255,106,{:.3})", a)
        } else {
            format!("rgba(87,221,255,{:.3})", a)
        };
        ctx.set_stroke_style_str(&col);
        ctx.set_line_width(1.1 + phase * 1.8);
        ctx.begin_path();
        ctx.move_to(cx + ang.cos() * r1, cy + ang.sin() * r1 * 0.8);
        ctx.line_to(cx + ang.cos() * r2, cy + ang.sin() * r2 * 0.8);
        ctx.stroke();
    }
}

/* ============================================================================
   2. 3D SWIRLING HYDRO VORTEX (960x540)
   ============================================================================ */
pub fn draw_hydro_vortex(ctx: &CanvasRenderingContext2d, p: f64) {
    let w = 800.0;
    let h = 450.0;
    let cx = w * 0.5;
    let cy = h * 0.5;

    ctx.set_fill_style_str("#02090b");
    ctx.fill_rect(0.0, 0.0, w, h);

    let rings = 24;
    let spin = p * PI * 3.5;
    let travel = p * 6.0;

    for i in (1..=rings).rev() {
        let mut z = (i as f64 - (travel % 1.0)) / (rings as f64);
        if z <= 0.01 {
            z += 1.0;
        }
        let rad = (1.0 / z).powf(1.42) * 9.5;
        if rad > w * 1.25 {
            continue;
        }
        let alpha = ((1.0 - z) * 1.15).min(0.85) * (z * 5.0).min(1.0);
        let id = i + travel.floor() as i32;

        ctx.save();
        let _ = ctx.translate(cx, cy);
        let _ = ctx.rotate(spin * (0.25 + (1.0 - z) * 0.45) + id as f64 * 0.3);

        ctx.begin_path();
        let steps = 32;
        for s in 0..=steps {
            let a = (s as f64 / steps as f64) * PI * 2.0;
            let r_mod = rad * (1.0 + (a * 6.0 + id as f64).sin() * 0.06);
            let x = a.cos() * r_mod * 1.12;
            let y = a.sin() * r_mod * 0.95;
            if s == 0 {
                ctx.move_to(x, y);
            } else {
                ctx.line_to(x, y);
            }
        }
        ctx.close_path();

        let col = if id % 5 == 0 {
            format!("rgba(255,249,129,{:.3})", alpha * 0.45)
        } else if id % 2 == 0 {
            format!("rgba(180,255,106,{:.3})", alpha * 0.42)
        } else {
            format!("rgba(87,221,255,{:.3})", alpha * 0.36)
        };
        ctx.set_stroke_style_str(&col);
        ctx.set_line_width(((1.0 - z) * 4.2).max(1.1));
        ctx.stroke();
        ctx.restore();
    }

    let core_rad = 14.0 + smoothstep(0.15, 0.72, p) * 200.0;
    if let Ok(core_grad) = ctx.create_radial_gradient(cx, cy, 4.0, cx, cy, core_rad) {
        let _ = core_grad.add_color_stop(0.0, "rgba(244,255,232,0.95)");
        let _ = core_grad.add_color_stop(0.35, "rgba(180,255,106,0.55)");
        let _ = core_grad.add_color_stop(0.70, "rgba(87,221,255,0.18)");
        let _ = core_grad.add_color_stop(1.0, "rgba(2,9,11,0)");
        ctx.set_fill_style_canvas_gradient(&core_grad);
        ctx.begin_path();
        let _ = ctx.arc(cx, cy, core_rad, 0.0, PI * 2.0);
        ctx.fill();
    }
}

/* ============================================================================
   3. INTERACTIVE FILTRATION LAB SIMULATION (Rust-powered 60fps Particle Physics)
   ============================================================================ */
struct LabParticle {
    x: f64,
    y: f64,
    vx: f64,
    vy: f64,
    r: f64,
    is_mp: bool,
    trapped: bool,
    trapped_timer: i32,
    scanned: bool,
}

struct ScanFlash {
    x: f64,
    y: f64,
    r: f64,
    a: f64,
}

pub struct FiltrationLabSim {
    particles: Vec<LabParticle>,
    flashes: Vec<ScanFlash>,
    tick: u32,
    seed: u32,
    pub filter_active: bool,
    pub high_flow: bool,
}

impl FiltrationLabSim {
    pub fn new() -> Self {
        let mut s = Self {
            particles: Vec::with_capacity(68),
            flashes: Vec::with_capacity(18),
            tick: 0,
            seed: 0x1337_cafe,
            filter_active: true,
            high_flow: false,
        };
        let w = 820.0;
        let h = 320.0;
        for i in 0..68 {
            let rx = s.rand();
            let ry = s.rand();
            let rvx = s.rand();
            let rvy = s.rand();
            s.particles.push(LabParticle {
                x: rx * w,
                y: 36.0 + ry * (h - 72.0),
                vx: 0.95 + rvx * 1.45,
                vy: (rvy - 0.5) * 0.35,
                r: if i % 3 == 0 { 4.3 } else if i % 2 == 0 { 3.2 } else { 2.1 },
                is_mp: i % 5 != 0,
                trapped: false,
                trapped_timer: 0,
                scanned: false,
            });
        }
        s
    }

    fn rand(&mut self) -> f64 {
        self.seed = self.seed.wrapping_mul(1664525).wrapping_add(1013904223);
        (self.seed >> 8) as f64 / 16777216.0
    }

    pub fn step_and_draw(&mut self, ctx: &CanvasRenderingContext2d) {
        self.tick = self.tick.wrapping_add(1);
        let w: f64 = 820.0;
        let h: f64 = 320.0;
        let laser_x = (w * 0.31_f64).round();
        let membrane_x = (w * 0.58_f64).round();
        let on = self.filter_active;
        let peak = self.high_flow;
        let speed_mul = if peak { 1.65 } else { 1.0 };

        ctx.set_fill_style_str("#031012");
        ctx.fill_rect(0.0, 0.0, w, h);

        let outlet_grad = ctx.create_linear_gradient(membrane_x, 0.0, w, 0.0);
        if on {
            let _ = outlet_grad.add_color_stop(0.0, "rgba(180,255,106,0.03)");
            let _ = outlet_grad.add_color_stop(1.0, "rgba(87,221,255,0.18)");
        } else {
            let _ = outlet_grad.add_color_stop(0.0, "rgba(244,63,94,0.04)");
            let _ = outlet_grad.add_color_stop(1.0, "rgba(244,63,94,0.20)");
        }
        ctx.set_fill_style_canvas_gradient(&outlet_grad);
        ctx.fill_rect(membrane_x, 24.0, w - membrane_x, h - 48.0);

        ctx.set_stroke_style_str("rgba(87,221,255,0.06)");
        ctx.set_line_width(1.0);
        let mut gx = 40.0;
        while gx < w {
            ctx.begin_path();
            ctx.move_to(gx, 24.0);
            ctx.line_to(gx, h - 24.0);
            ctx.stroke();
            gx += 55.0;
        }

        ctx.set_stroke_style_str("rgba(244,247,245,0.15)");
        ctx.set_line_width(1.5);
        ctx.begin_path();
        ctx.move_to(0.0, 24.0);
        ctx.line_to(w, 24.0);
        ctx.move_to(0.0, h - 24.0);
        ctx.line_to(w, h - 24.0);
        ctx.stroke();

        let dash_on = js_sys::Array::of2(&JsValue::from_f64(7.0), &JsValue::from_f64(4.0));
        let dash_off = js_sys::Array::of2(&JsValue::from_f64(5.0), &JsValue::from_f64(6.0));
        let dash_empty = js_sys::Array::new();

        if on {
            let beam_pulse = 0.25 + (self.tick as f64 * 0.08).sin() * 0.08;
            let beam_grad = ctx.create_linear_gradient(laser_x - 26.0, 0.0, laser_x + 26.0, 0.0);
            let _ = beam_grad.add_color_stop(0.0, "rgba(87,221,255,0)");
            let _ = beam_grad.add_color_stop(0.5, &format!("rgba(87,221,255,{:.3})", beam_pulse));
            let _ = beam_grad.add_color_stop(1.0, "rgba(87,221,255,0)");
            ctx.set_fill_style_canvas_gradient(&beam_grad);
            ctx.fill_rect(laser_x - 26.0, 24.0, 52.0, h - 48.0);

            ctx.set_stroke_style_str("#57ddff");
            ctx.set_line_width(1.8);
            ctx.begin_path();
            ctx.move_to(laser_x, 24.0);
            ctx.line_to(laser_x, h - 24.0);
            ctx.stroke();

            let mem_grad = ctx.create_linear_gradient(membrane_x - 16.0, 0.0, membrane_x + 16.0, 0.0);
            let _ = mem_grad.add_color_stop(0.0, "rgba(180,255,106,0)");
            let _ = mem_grad.add_color_stop(0.5, "rgba(180,255,106,0.28)");
            let _ = mem_grad.add_color_stop(1.0, "rgba(180,255,106,0)");
            ctx.set_fill_style_canvas_gradient(&mem_grad);
            ctx.fill_rect(membrane_x - 16.0, 24.0, 32.0, h - 48.0);

            ctx.set_stroke_style_str("#b4ff6a");
            ctx.set_line_width(4.0);
            let _ = ctx.set_line_dash(&dash_on);
            ctx.begin_path();
            ctx.move_to(membrane_x, 26.0);
            ctx.line_to(membrane_x, h - 26.0);
            ctx.stroke();
            let _ = ctx.set_line_dash(&dash_empty);
        } else {
            ctx.set_stroke_style_str("rgba(244,63,94,0.3)");
            ctx.set_line_width(1.5);
            let _ = ctx.set_line_dash(&dash_off);
            ctx.begin_path();
            ctx.move_to(membrane_x, 26.0);
            ctx.line_to(membrane_x, h - 26.0);
            ctx.stroke();
            let _ = ctx.set_line_dash(&dash_empty);
        }

        let tick_f = self.tick as f64;
        for idx in 0..self.particles.len() {
            let mut reset_y = None;
            {
                let p = &mut self.particles[idx];
                if p.trapped {
                    p.trapped_timer -= 1;
                    p.x = membrane_x - 6.0 + (tick_f * 0.25 + idx as f64).sin() * 1.4;
                    if p.trapped_timer <= 0 {
                        p.trapped = false;
                        p.x = 6.0;
                        p.scanned = false;
                        reset_y = Some(idx);
                    }
                } else {
                    p.x += p.vx * speed_mul;
                    p.y += p.vy;
                    if p.y < 34.0 || p.y > h - 34.0 {
                        p.vy *= -1.0;
                    }
                    if on && p.is_mp && !p.scanned && (p.x - laser_x).abs() < 4.0 {
                        p.scanned = true;
                        if self.flashes.len() < 16 {
                            self.flashes.push(ScanFlash { x: laser_x, y: p.y, r: 4.0, a: 0.9 });
                        }
                    }
                    if on && p.is_mp && p.x >= membrane_x - 7.0 && p.x <= membrane_x + 5.0 {
                        let pass_chance = if peak { 0.14 } else { 0.10 };
                        if ((idx % 10) as f64 / 10.0) >= pass_chance {
                            p.trapped = true;
                            p.trapped_timer = 42 + (idx % 30) as i32;
                        }
                    }
                    if p.x > w - 4.0 {
                        p.x = 6.0;
                        p.scanned = false;
                        reset_y = Some(idx);
                    }
                }
            }
            if let Some(i) = reset_y {
                let ry = self.rand();
                self.particles[i].y = 36.0 + ry * (h - 72.0);
            }

            let p = &self.particles[idx];
            ctx.begin_path();
            let _ = ctx.arc(p.x, p.y, p.r, 0.0, PI * 2.0);
            let fill = if p.is_mp {
                if p.trapped { "#f43f5e" } else if p.x > membrane_x { "#fb7185" } else { "#fff981" }
            } else if on && p.x > membrane_x {
                "#b4ff6a"
            } else {
                "#57ddff"
            };
            ctx.set_fill_style_str(fill);
            ctx.fill();
        }

        self.flashes.retain_mut(|f| {
            f.r += 0.95;
            f.a -= 0.045;
            if f.a <= 0.0 {
                return false;
            }
            ctx.begin_path();
            let _ = ctx.arc(f.x, f.y, f.r, 0.0, PI * 2.0);
            ctx.set_stroke_style_str(&format!("rgba(87,221,255,{:.3})", f.a));
            ctx.set_line_width(1.5);
            ctx.stroke();
            true
        });

        ctx.set_font("600 10.5px monospace");
        ctx.set_fill_style_str("rgba(244,247,245,0.72)");
        let _ = ctx.fill_text("INLET IPAL (PE · PP · PET < 5mm)", 14.0, 16.0);

        if on {
            ctx.set_fill_style_str("#57ddff");
            let _ = ctx.fill_text("SENSOR LASER OPTIK", laser_x - 58.0, h - 8.0);
            ctx.set_fill_style_str("#b4ff6a");
            let _ = ctx.fill_text("MEMBRAN UF NANOFIBER", membrane_x - 64.0, 16.0);
            let label = if peak { "OUTLET: 86% TERSARING ✓" } else { "OUTLET: 90% TERSARING ✓" };
            let _ = ctx.fill_text(label, w - 188.0, 16.0);
        } else {
            ctx.set_fill_style_str("#fda4af");
            let _ = ctx.fill_text("TANPA FILTRASI — 100% MIKROPLASTIK LOLOS KE SUNGAI", w - 368.0, 16.0);
        }
    }
}

/* ============================================================================
   4. HERO SPECKS & CLOSING AMBIENT HYDRO (Auto-paused when off-screen!)
   ============================================================================ */
struct Speck {
    x: f64,
    y: f64,
    vx: f64,
    vy: f64,
    r: f64,
    a: f64,
    lime: bool,
}

pub struct AmbientFieldSim {
    specks: Vec<Speck>,
    connect_lines: bool,
    w: f64,
    h: f64,
}

impl AmbientFieldSim {
    pub fn new(count: usize, connect_lines: bool, w: f64, h: f64) -> Self {
        let mut seed: u32 = if connect_lines { 0x9e37_79b9 } else { 0x517c_c1b7 };
        let mut next_f = || -> f64 {
            seed = seed.wrapping_mul(1664525).wrapping_add(1013904223);
            (seed >> 8) as f64 / 16777216.0
        };
        let mut specks = Vec::with_capacity(count);
        for _ in 0..count {
            let vx = if connect_lines { 0.18 + next_f() * 0.32 } else { -0.22 - next_f() * 0.36 };
            specks.push(Speck {
                x: next_f() * w,
                y: next_f() * h,
                vx,
                vy: (next_f() - 0.5) * 0.18,
                r: 0.7 + next_f() * 1.6,
                a: 0.18 + next_f() * 0.42,
                lime: next_f() > 0.65,
            });
        }
        Self { specks, connect_lines, w, h }
    }

    pub fn step_and_draw(&mut self, ctx: &CanvasRenderingContext2d) {
        ctx.clear_rect(0.0, 0.0, self.w, self.h);
        for s in &mut self.specks {
            s.x += s.vx;
            s.y += s.vy;
            if s.x < -8.0 { s.x = self.w + 8.0; }
            if s.x > self.w + 8.0 { s.x = -8.0; }
            if s.y < -8.0 { s.y = self.h + 8.0; }
            if s.y > self.h + 8.0 { s.y = -8.0; }
        }

        if self.connect_lines {
            ctx.set_line_width(0.8);
            for i in 0..self.specks.len() {
                for j in (i + 1)..self.specks.len() {
                    let dx = self.specks[i].x - self.specks[j].x;
                    let dy = self.specks[i].y - self.specks[j].y;
                    let d2 = dx * dx + dy * dy;
                    if d2 < 120.0 * 120.0 {
                        let d = d2.sqrt();
                        ctx.set_stroke_style_str(&format!("rgba(56,189,248,{:.3})", (1.0 - d / 120.0) * 0.12));
                        ctx.begin_path();
                        ctx.move_to(self.specks[i].x, self.specks[i].y);
                        ctx.line_to(self.specks[j].x, self.specks[j].y);
                        ctx.stroke();
                    }
                }
            }
        }

        for s in &self.specks {
            let col = if s.lime {
                format!("rgba(180,255,106,{:.2})", s.a)
            } else {
                format!("rgba(87,221,255,{:.2})", s.a)
            };
            ctx.set_fill_style_str(&col);
            ctx.begin_path();
            let _ = ctx.arc(s.x, s.y, s.r, 0.0, PI * 2.0);
            ctx.fill();
        }
    }
}
