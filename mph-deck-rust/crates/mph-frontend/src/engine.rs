use crate::data::*;

pub fn fmt_id(val: f64, decimals: usize) -> String {
    format!("{:.*}", decimals, val).replace('.', ",")
}

pub struct FinancialResult {
    pub cum: [f64; 6],
    pub npv: f64,
    pub irr: f64,
    pub roi: f64,
    pub pbp: f64,
    pub recovered: bool,
}

pub fn compute_financials(c0: f64, cfs: [f64; 5], r: f64) -> FinancialResult {
    let mut cum = [0.0; 6];
    cum[0] = -c0;
    let mut sum_pv = 0.0;
    let mut total_cf = 0.0;
    for i in 0..5 {
        cum[i + 1] = cum[i] + cfs[i];
        sum_pv += cfs[i] / (1.0 + r).powi((i + 1) as i32);
        total_cf += cfs[i];
    }
    let npv = sum_pv - c0;
    let roi = ((total_cf - c0) / c0) * 100.0;

    let mut lo = -0.5_f64;
    let mut hi = 2.0_f64;
    for _ in 0..50 {
        let mid = (lo + hi) * 0.5;
        let mut npv_mid = -c0;
        for i in 0..5 {
            npv_mid += cfs[i] / (1.0 + mid).powi((i + 1) as i32);
        }
        if npv_mid > 0.0 {
            lo = mid;
        } else {
            hi = mid;
        }
    }
    let irr = ((lo + hi) * 0.5) * 100.0;

    let mut pbp = 5.0;
    let mut recovered = false;
    for yr in 1..=5 {
        if cum[yr] >= 0.0 {
            pbp = (yr - 1) as f64 + cum[yr - 1].abs() / cfs[yr - 1];
            recovered = true;
            break;
        }
    }

    FinancialResult { cum, npv, irr, roi, pbp, recovered }
}

pub fn compute_levelling() -> ([[f64; 4]; 24], [[f64; 4]; 24]) {
    let mut raw = [[0.0_f64; 4]; 24];
    for act in WBS_ACTIVITIES {
        let dur = (act.end_w - act.start_w + 1) as f64;
        for w in act.start_w..=act.end_w {
            for k in 0..4 {
                raw[w - 1][k] += act.hours[k] / dur;
            }
        }
    }
    let mut levelled = raw;
    let offsets: [isize; 8] = [-1, 1, -2, 2, -3, 3, -4, 4];
    for k in 0..4 {
        for _ in 0..24 {
            for i in 0..24 {
                if levelled[i][k] > 19.8 {
                    let mut remaining = levelled[i][k] - 19.8;
                    for &off in &offsets {
                        if remaining <= 0.001 {
                            break;
                        }
                        let j = i as isize + off;
                        if (0..24).contains(&j) {
                            let ju = j as usize;
                            if levelled[ju][k] < 19.8 {
                                let room = 19.8 - levelled[ju][k];
                                let mv = remaining.min(room);
                                levelled[i][k] -= mv;
                                levelled[ju][k] += mv;
                                remaining -= mv;
                            }
                        }
                    }
                }
            }
        }
    }
    (raw, levelled)
}

/* ============================================================================
   DYNAMIC HTML GENERATORS (Targeted surgical swaps — zero full-page re-renders!)
   ============================================================================ */

pub fn render_milestones(active_m: usize) -> String {
    let m = &MILESTONES[active_m.min(MILESTONES.len() - 1)];
    let pct = (active_m as f64 / (MILESTONES.len() - 1) as f64) * 100.0;
    let mut btns = String::new();
    for (idx, item) in MILESTONES.iter().enumerate() {
        let cls = if idx == active_m {
            "bg-[#b4ff6a] text-[#03150e] border-[#b4ff6a] scale-115 shadow-[0_0_24px_rgba(180,255,106,0.75)]"
        } else if idx < active_m {
            "bg-[#09272b] text-[#b4ff6a] border-[#b4ff6a]/55"
        } else {
            "bg-[#051418] text-slate-300 border-white/20 group-hover:border-[#b4ff6a]/60"
        };
        btns.push_str(&format!(
            r#"<button type="button" data-action="milestone" data-val="{idx}" class="flex flex-col items-center group cursor-pointer">
                <span class="w-11 h-11 rounded-full flex items-center justify-center font-[family-name:var(--font-mono)] text-xs font-bold border transition-all duration-300 {cls}">{code}</span>
                <span class="mt-2 font-[family-name:var(--font-mono)] text-[10px] text-slate-400">W{week}</span>
            </button>"#,
            idx = idx,
            cls = cls,
            code = item.code,
            week = item.week
        ));
    }

    format!(
        r#"<div class="relative px-2 pt-2">
            <div class="absolute left-6 right-6 top-7 h-0.5 bg-white/14"></div>
            <div class="absolute left-6 top-7 h-0.5 bg-gradient-to-r from-[#57ddff] to-[#b4ff6a] transition-all duration-500" style="width: calc({pct:.2}% - 12px)"></div>
            <div class="relative z-10 grid grid-cols-7 gap-2">{btns}</div>
        </div>
        <div class="contra-card rounded-3xl px-7 py-6 border-l-2 border-l-[#b4ff6a] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
                <div class="font-[family-name:var(--font-mono)] text-[10.5px] text-[#b4ff6a] uppercase">GERBANG {code} · MINGGU {week} ({date})</div>
                <div class="mt-1 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl text-white">{name}</div>
                <p class="mt-1 text-sm text-slate-300">{desc}</p>
            </div>
            <div class="shrink-0 font-[family-name:var(--font-mono)] text-xs px-4 py-2 rounded-full bg-white/[0.06] text-[#57ddff]">SPN-01 · STC-01 · P-01</div>
        </div>"#,
        pct = pct,
        btns = btns,
        code = m.code,
        week = m.week,
        date = m.date,
        name = m.name,
        desc = m.desc
    )
}

pub fn render_wbs(selected_phase: &str) -> String {
    let mut phases_html = String::new();
    for p in WBS_PHASES {
        let active_cls = if p.id == selected_phase {
            "contra-spotlight-active"
        } else {
            "opacity-65 hover:opacity-100"
        };
        phases_html.push_str(&format!(
            r#"<button type="button" data-action="wbs-phase" data-val="{id}" class="contra-card-interactive rounded-2xl p-4 text-left cursor-pointer flex flex-col justify-between min-h-[115px] {active_cls}">
                <div class="flex items-center justify-between font-[family-name:var(--font-mono)] text-xs">
                    <span class="font-bold text-[#b4ff6a]">{id}</span>
                    <span class="text-[10px] text-slate-400">{weeks}</span>
                </div>
                <div class="my-2 font-[family-name:var(--font-display)] text-base font-bold uppercase text-white leading-tight">{name}</div>
                <div class="font-[family-name:var(--font-mono)] text-xs font-bold text-[#57ddff]">Rp{budget} Jt</div>
            </button>"#,
            id = p.id,
            active_cls = active_cls,
            weeks = p.weeks,
            name = p.name,
            budget = p.budget_jt
        ));
    }

    let mut acts_html = String::new();
    for act in WBS_ACTIVITIES.iter().filter(|a| a.phase == selected_phase) {
        let badge = if act.critical {
            r#"<span class="font-[family-name:var(--font-mono)] text-[9.5px] px-2 py-0.5 rounded-full bg-[#f43f5e]/20 text-[#fda4af] font-bold">CRITICAL</span>"#
        } else {
            ""
        };
        acts_html.push_str(&format!(
            r#"<div class="contra-card rounded-2xl p-5 flex flex-col justify-between gap-2">
                <div class="flex items-center justify-between gap-2">
                    <span class="font-semibold text-white"><strong class="font-[family-name:var(--font-mono)] text-[#b4ff6a] mr-2">{code}</strong>{name}</span>
                    {badge}
                </div>
                <div class="text-sm text-slate-300">{output}</div>
                <div class="flex items-center justify-between font-[family-name:var(--font-mono)] text-[11px] text-slate-400 pt-2 border-t border-white/8">
                    <span>W{sw}–W{ew}</span>
                    <span>Lead (A): <strong class="text-[#fff981]">{acc}</strong></span>
                    <span class="text-[#57ddff] font-bold">Rp{budget} Jt</span>
                </div>
            </div>"#,
            code = act.code,
            name = act.name,
            badge = badge,
            output = act.output,
            sw = act.start_w,
            ew = act.end_w,
            acc = act.accountable,
            budget = act.budget_jt
        ));
    }

    format!(
        r#"<div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 mb-6">{phases}</div>
           <div class="grid grid-cols-1 md:grid-cols-2 gap-4">{acts}</div>"#,
        phases = phases_html,
        acts = acts_html
    )
}

pub fn render_gantt_rows(cp_only: bool) -> String {
    let mut rows = String::new();
    for p in WBS_PHASES {
        let left_pct = ((p.start - 1) as f64 / 24.0) * 100.0;
        let width_pct = ((p.end - p.start + 1) as f64 / 24.0) * 100.0;
        let dimmed = if cp_only && !p.cp { "opacity-25" } else { "opacity-100" };
        let bg = if p.cp && cp_only {
            "linear-gradient(90deg, #f43f5e 0%, #fb7185 100%)".to_string()
        } else {
            format!("linear-gradient(90deg, {}dd 0%, {}99 100%)", p.color, p.color)
        };
        let fg = if p.cp && cp_only { "#ffffff" } else { "#03150e" };

        rows.push_str(&format!(
            r#"<div class="grid grid-cols-12 gap-3 items-center transition-opacity duration-300 {dimmed}">
                <div class="col-span-4 lg:col-span-3 pr-2 truncate text-sm font-medium text-white">
                    <span class="font-[family-name:var(--font-mono)] text-xs font-bold mr-2 text-[#b4ff6a]">{id}</span>{name}
                </div>
                <div class="col-span-8 lg:col-span-9 relative h-9 rounded-full bg-white/[0.04] overflow-hidden">
                    <div class="absolute top-1 bottom-1 rounded-full flex items-center justify-between px-3.5 font-[family-name:var(--font-mono)] text-[11px] font-bold transition-all duration-300" style="left:{left:.2}%;width:{width:.2}%;background:{bg};color:{fg};">
                        <span>W{start}–W{end}</span>
                        <span class="hidden sm:inline text-[10px]">{ms}</span>
                    </div>
                </div>
            </div>"#,
            dimmed = dimmed,
            id = p.id,
            name = p.name,
            left = left_pct,
            width = width_pct,
            bg = bg,
            fg = fg,
            start = p.start,
            end = p.end,
            ms = p.milestone
        ));
    }
    rows
}

pub fn render_tco_panel(view: &str) -> String {
    if view == "study" {
        r##"<div class="w-full flex items-baseline justify-between mb-2">
            <div class="font-[family-name:var(--font-serif)] text-2xl text-slate-200">5-Year TCO Proyek Studi Digital</div>
            <div class="font-[family-name:var(--font-display)] text-4xl font-bold text-[#b4ff6a] mph-kpi-num">Rp210,00 Jt</div>
        </div>
        <svg viewBox="0 0 430 310" class="w-full max-w-[460px] h-[310px]">
            <defs>
                <clipPath id="clip-s1"><circle cx="155" cy="152" r="96"/></clipPath>
                <clipPath id="clip-s3"><circle cx="302" cy="74" r="52"/></clipPath>
            </defs>
            <g>
                <image href="images/v4/tex-bar-botanical-hydro.webp" x="59" y="56" width="192" height="192" preserveAspectRatio="xMidYMid slice" clip-path="url(#clip-s1)"/>
                <circle cx="155" cy="152" r="96" fill="#021416" opacity="0.34"/>
                <circle cx="155" cy="152" r="96" fill="none" stroke="#57ddff" stroke-width="2.2"/>
                <text x="155" y="142" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="700" font-family="sans-serif">OPEX Tim &amp; EXT</text>
                <text x="155" y="163" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="800" font-family="monospace">Rp139 Jt</text>
                <text x="155" y="179" text-anchor="middle" fill="#ffffff" font-size="10.5" opacity="0.86" font-family="monospace">66,2%</text>
            </g>
            <g>
                <circle cx="320" cy="185" r="56" fill="#b4ff6a" opacity="0.96"/>
                <text x="320" y="175" text-anchor="middle" fill="#03150e" font-size="11" font-weight="700" font-family="sans-serif">Cloud 5 Thn</text>
                <text x="320" y="196" text-anchor="middle" fill="#03150e" font-size="13" font-weight="800" font-family="monospace">Rp30 Jt</text>
                <text x="320" y="212" text-anchor="middle" fill="#03150e" font-size="10.5" opacity="0.86" font-family="monospace">14,3%</text>
            </g>
            <g>
                <image href="images/v4/tex-bubble-crystal.webp" x="250" y="22" width="104" height="104" preserveAspectRatio="xMidYMid slice" clip-path="url(#clip-s3)"/>
                <circle cx="302" cy="74" r="52" fill="#021416" opacity="0.34"/>
                <circle cx="302" cy="74" r="52" fill="none" stroke="#8ff5d4" stroke-width="2.2"/>
                <text x="302" y="64" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700" font-family="sans-serif">CAPEX Digital</text>
                <text x="302" y="85" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800" font-family="monospace">Rp26 Jt</text>
                <text x="302" y="101" text-anchor="middle" fill="#ffffff" font-size="10.5" opacity="0.86" font-family="monospace">12,4%</text>
            </g>
            <g>
                <circle cx="230" cy="256" r="38" fill="#fff981" opacity="0.96"/>
                <text x="230" y="246" text-anchor="middle" fill="#07140d" font-size="11" font-weight="700" font-family="sans-serif">Reserve</text>
                <text x="230" y="267" text-anchor="middle" fill="#07140d" font-size="13" font-weight="800" font-family="monospace">Rp15 Jt</text>
                <text x="230" y="283" text-anchor="middle" fill="#07140d" font-size="10.5" opacity="0.86" font-family="monospace">7,1%</text>
            </g>
        </svg>"##.to_string()
    } else {
        r##"<div class="w-full flex items-baseline justify-between mb-2">
            <div class="font-[family-name:var(--font-serif)] text-2xl text-slate-200">5-Year TCO Pilot IPAL (Model B)</div>
            <div class="font-[family-name:var(--font-display)] text-4xl font-bold text-[#b4ff6a] mph-kpi-num">Rp805,56 Jt</div>
        </div>
        <svg viewBox="0 0 430 310" class="w-full max-w-[460px] h-[310px]">
            <defs>
                <clipPath id="clip-b1"><circle cx="155" cy="152" r="96"/></clipPath>
                <clipPath id="clip-b2"><circle cx="325" cy="185" r="74"/></clipPath>
            </defs>
            <g>
                <image href="images/v4/tex-bubble-crystal.webp" x="59" y="56" width="192" height="192" preserveAspectRatio="xMidYMid slice" clip-path="url(#clip-b1)"/>
                <circle cx="155" cy="152" r="96" fill="#021416" opacity="0.34"/>
                <circle cx="155" cy="152" r="96" fill="none" stroke="#b4ff6a" stroke-width="2.2"/>
                <text x="155" y="142" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="700" font-family="sans-serif">CAPEX Pilot</text>
                <text x="155" y="163" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="800" font-family="monospace">Rp450 Jt</text>
                <text x="155" y="179" text-anchor="middle" fill="#ffffff" font-size="10.5" opacity="0.86" font-family="monospace">55,9%</text>
            </g>
            <g>
                <image href="images/v4/tex-bar-botanical-hydro.webp" x="251" y="111" width="148" height="148" preserveAspectRatio="xMidYMid slice" clip-path="url(#clip-b2)"/>
                <circle cx="325" cy="185" r="74" fill="#021416" opacity="0.34"/>
                <circle cx="325" cy="185" r="74" fill="none" stroke="#57ddff" stroke-width="2.2"/>
                <text x="325" y="175" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="700" font-family="sans-serif">OPEX 5 Thn</text>
                <text x="325" y="196" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="800" font-family="monospace">Rp275 Jt</text>
                <text x="325" y="212" text-anchor="middle" fill="#ffffff" font-size="10.5" opacity="0.86" font-family="monospace">34,1%</text>
            </g>
            <g>
                <circle cx="292" cy="68" r="48" fill="#fff981" opacity="0.96"/>
                <text x="292" y="58" text-anchor="middle" fill="#07140d" font-size="11" font-weight="700" font-family="sans-serif">Reserve 10%</text>
                <text x="292" y="79" text-anchor="middle" fill="#07140d" font-size="13" font-weight="800" font-family="monospace">Rp80,6 Jt</text>
                <text x="292" y="95" text-anchor="middle" fill="#07140d" font-size="10.5" opacity="0.86" font-family="monospace">10,0%</text>
            </g>
        </svg>"##.to_string()
    }
}

pub fn render_cashflow_bundle(model: &str, scenario: &str) -> (String, String, String) {
    let preset = get_scenario(model, scenario);
    let calc = compute_financials(preset.c0, preset.cfs, 0.10);

    let min_val = calc.cum.iter().cloned().fold(f64::INFINITY, f64::min);
    let max_val = calc.cum.iter().cloned().fold(f64::NEG_INFINITY, f64::max);
    let y_min = ((min_val - 45.0) / 50.0).floor() * 50.0;
    let y_max = ((max_val + 55.0) / 50.0).ceil() * 50.0;

    let w = 1120.0;
    let h = 430.0;
    let pad_l = 66.0;
    let pad_r = 52.0;
    let pad_t = 36.0;
    let pad_b = 74.0;
    let plot_w = w - pad_l - pad_r;
    let plot_h = h - pad_t - pad_b;

    let x_of = |i: usize| pad_l + (i as f64 / 5.0) * plot_w;
    let y_of = |val: f64| pad_t + ((y_max - val) / (y_max - y_min)) * plot_h;
    let zero_y = y_of(0.0);
    let pbp_x = pad_l + (calc.pbp.min(5.0) / 5.0) * plot_w;

    let mut line_path = String::new();
    let mut deficit_path = format!("M {:.1} {:.1}", x_of(0), zero_y);
    let mut profit_path = format!("M {:.1} {:.1}", pbp_x, zero_y);

    for i in 0..6 {
        let px = x_of(i);
        let py = y_of(calc.cum[i]);
        if i == 0 {
            line_path.push_str(&format!("M {:.1} {:.1}", px, py));
        } else {
            line_path.push_str(&format!(" L {:.1} {:.1}", px, py));
        }
        if calc.cum[i] <= 0.0 {
            deficit_path.push_str(&format!(" L {:.1} {:.1}", px, py));
        }
        if calc.cum[i] >= 0.0 {
            profit_path.push_str(&format!(" L {:.1} {:.1}", px, py));
        }
    }
    deficit_path.push_str(&format!(" L {:.1} {:.1} Z", pbp_x, zero_y));
    profit_path.push_str(&format!(" L {:.1} {:.1} Z", x_of(5), zero_y));

    let mut grid = String::new();
    for v in [y_min, (y_min / 2.0).round(), 0.0, (y_max / 2.0).round(), y_max] {
        let y = y_of(v);
        let stroke = if v == 0.0 { "rgba(255,249,129,0.7)" } else { "rgba(255,255,255,0.10)" };
        let sw = if v == 0.0 { "1.8" } else { "1" };
        let dash = if v == 0.0 { "6 5" } else { "none" };
        grid.push_str(&format!(
            r#"<line x1="{pad_l}" y1="{y:.1}" x2="{x2}" y2="{y:.1}" stroke="{stroke}" stroke-width="{sw}" stroke-dasharray="{dash}"/>
               <text x="{tx}" y="{ty:.1}" text-anchor="end" fill="rgba(244,247,245,0.72)" font-size="12" font-family="monospace">{v:.0}</text>"#,
            pad_l = pad_l,
            x2 = w - pad_r,
            y = y,
            stroke = stroke,
            sw = sw,
            dash = dash,
            tx = pad_l - 12.0,
            ty = y + 4.0,
            v = v
        ));
    }

    let pbp_marker = if calc.recovered {
        let rx = (pbp_x - 88.0).max(pad_l).min(w - 190.0);
        let tx = pbp_x.max(pad_l + 88.0).min(w - 102.0);
        format!(
            r##"<g>
                <circle cx="{pbp_x:.1}" cy="{zero_y:.1}" r="14" fill="#fff981" opacity="0.28"/>
                <circle cx="{pbp_x:.1}" cy="{zero_y:.1}" r="6.5" fill="#031418" stroke="#fff981" stroke-width="3"/>
                <rect x="{rx:.1}" y="{ry:.1}" width="176" height="30" rx="15" fill="#fff981"/>
                <text x="{tx:.1}" y="{ty:.1}" text-anchor="middle" fill="#03150e" font-size="12.5" font-weight="800" font-family="monospace">Payback ≈ {pbp} thn</text>
            </g>"##,
            pbp_x = pbp_x,
            zero_y = zero_y,
            rx = rx,
            ry = zero_y - 52.0,
            tx = tx,
            ty = zero_y - 33.0,
            pbp = fmt_id(calc.pbp, 2)
        )
    } else {
        String::new()
    };

    let mut nodes = String::new();
    for i in 0..6 {
        let px = x_of(i);
        let py = y_of(calc.cum[i]);
        let val = calc.cum[i];
        let is_pos = val >= 0.0;
        let stroke = if is_pos { "#b4ff6a" } else { "#f43f5e" };
        let pill_fill = if is_pos { "#b4ff6a" } else { "#f43f5e" };
        let text_fill = if is_pos { "#03150e" } else { "#ffffff" };
        // Avoid overlapping payback badge when val == 0 at Y3
        let pill_y = if val == 0.0 { py + 15.0 } else if is_pos { py - 36.0 } else { py + 13.0 };
        let val_str = if val > 0.0 { format!("+{:.0}", val) } else { format!("{:.0}", val) };
        nodes.push_str(&format!(
            r##"<g>
                <circle cx="{px:.1}" cy="{py:.1}" r="6.5" fill="#031418" stroke="{stroke}" stroke-width="3"/>
                <text x="{px:.1}" y="{ly:.1}" text-anchor="middle" fill="rgba(244,247,245,0.92)" font-size="12.5" font-weight="700" font-family="monospace">Y{i}</text>
                <rect x="{rx:.1}" y="{pill_y:.1}" width="68" height="21" rx="10.5" fill="{pill_fill}"/>
                <text x="{px:.1}" y="{ty:.1}" text-anchor="middle" fill="{text_fill}" font-size="11.5" font-weight="800" font-family="monospace">{val_str}</text>
            </g>"##,
            px = px,
            py = py,
            stroke = stroke,
            ly = h - 12.0,
            i = i,
            rx = px - 34.0,
            pill_y = pill_y,
            pill_fill = pill_fill,
            ty = pill_y + 14.5,
            text_fill = text_fill,
            val_str = val_str
        ));
    }

    let profit_el = if calc.recovered {
        format!(r#"<path d="{}" fill="url(#v4Profit)"/>"#, profit_path)
    } else {
        String::new()
    };

    let svg = format!(
        r##"<svg viewBox="0 0 {w} {h}" class="relative z-10 w-full h-[320px] sm:h-[400px] block">
            <defs>
                <linearGradient id="v4Deficit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#f43f5e" stop-opacity="0.14"/>
                    <stop offset="100%" stop-color="#f43f5e" stop-opacity="0.48"/>
                </linearGradient>
                <linearGradient id="v4Profit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#b4ff6a" stop-opacity="0.72"/>
                    <stop offset="100%" stop-color="#57ddff" stop-opacity="0.18"/>
                </linearGradient>
            </defs>
            {grid}
            <path d="{deficit_path}" fill="url(#v4Deficit)"/>
            {profit_el}
            <path d="{line_path}" fill="none" stroke="#b4ff6a" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round" class="mph-draw-curve"/>
            {pbp_marker}
            {nodes}
        </svg>"##,
        w = w,
        h = h,
        grid = grid,
        deficit_path = deficit_path,
        profit_el = profit_el,
        line_path = line_path,
        pbp_marker = pbp_marker,
        nodes = nodes
    );

    let feasible = calc.npv > 0.0 && calc.irr > 10.0;
    let npv_color = if calc.npv >= 0.0 { "text-[#b4ff6a]" } else { "text-[#fb7185]" };
    let npv_sign = if calc.npv >= 0.0 { "+Rp" } else { "-Rp" };
    let status_cls = if feasible {
        "bg-[#b4ff6a]/20 border-[#b4ff6a]/60 text-[#b4ff6a]"
    } else {
        "bg-[#fff981]/15 border-[#fff981]/50 text-[#fff981]"
    };
    let status_txt = if feasible { "FEASIBLE ✓" } else { "MITIGASI FOULING" };

    let kpis = format!(
        r#"<div>
            <div class="font-[family-name:var(--font-mono)] text-[10px] text-slate-300 uppercase">NPV (r = 10%)</div>
            <div class="font-[family-name:var(--font-display)] text-3xl sm:text-4xl xl:text-[42px] leading-tight mph-kpi-num font-bold {npv_color}">{npv_sign}{npv} Jt</div>
        </div>
        <div>
            <div class="font-[family-name:var(--font-mono)] text-[10px] text-slate-300 uppercase">IRR</div>
            <div class="font-[family-name:var(--font-display)] text-3xl sm:text-4xl xl:text-[42px] leading-tight mph-kpi-num font-bold text-[#57ddff]">{irr}%</div>
        </div>
        <div>
            <div class="font-[family-name:var(--font-mono)] text-[10px] text-slate-300 uppercase">ROI (5 THN)</div>
            <div class="font-[family-name:var(--font-display)] text-3xl sm:text-4xl xl:text-[42px] leading-tight mph-kpi-num font-bold text-[#fff981]">{roi}%</div>
        </div>
        <div>
            <div class="font-[family-name:var(--font-mono)] text-[10px] text-slate-300 uppercase">PAYBACK</div>
            <div class="font-[family-name:var(--font-display)] text-3xl sm:text-4xl xl:text-[42px] leading-tight mph-kpi-num font-bold text-[#8ff5d4]">{pbp} Thn</div>
        </div>
        <div class="col-span-2 lg:col-span-1">
            <div class="rounded-2xl px-4 py-3 text-center font-[family-name:var(--font-mono)] text-xs font-bold border {status_cls}">
                {status_txt}
            </div>
        </div>"#,
        npv_color = npv_color,
        npv_sign = npv_sign,
        npv = fmt_id(calc.npv.abs(), 2),
        irr = fmt_id(calc.irr, 2),
        roi = fmt_id(calc.roi, 2),
        pbp = fmt_id(calc.pbp, 2),
        status_cls = status_cls,
        status_txt = status_txt
    );

    let meta_pill = format!("I₀ = Rp{:.0} Jt · {}", preset.c0, preset.efficiency);
    (svg, kpis, meta_pill)
}

pub fn render_team_section(selected_id: &str) -> String {
    let active_m = TEAM_MEMBERS.iter().find(|m| m.id == selected_id).unwrap_or(&TEAM_MEMBERS[2]);

    let mut cols = String::new();
    for m in TEAM_MEMBERS {
        let active = m.id == active_m.id;
        let frame_cls = if active {
            "border-[#b4ff6a] scale-108 shadow-[0_0_24px_rgba(180,255,106,0.45)]"
        } else {
            "border-white/18 opacity-85 group-hover:opacity-100 group-hover:scale-105"
        };
        let bg = if active {
            "linear-gradient(180deg, #b4ff6a 0%, #57ddff 100%)".to_string()
        } else {
            format!("linear-gradient(180deg, {}cc 0%, {}44 100%)", m.bar_color, m.bar_color)
        };
        cols.push_str(&format!(
            r#"<button type="button" data-action="team-member" data-val="{id}" class="h-full flex flex-col justify-end items-center group cursor-pointer">
                <div class="w-13 h-13 sm:w-22 sm:h-22 rounded-xl overflow-hidden border-2 mb-2.5 transition-all duration-300 shadow-xl {frame_cls}">
                    <img src="{avatar}" alt="{name}" loading="lazy" decoding="async" class="w-full h-full object-cover"/>
                </div>
                <div class="w-full rounded-t-xl flex flex-col items-center justify-between py-3 px-1 transition-all duration-500" style="height:{h:.1}%;background:{bg};color:#03150e;">
                    <span class="font-[family-name:var(--font-mono)] text-[9.5px] sm:text-xs font-extrabold">{hl}</span>
                    <span class="font-[family-name:var(--font-mono)] text-[9.5px] sm:text-[10px] font-bold opacity-85">{id}</span>
                </div>
                <div class="mt-2 text-center text-[11px] sm:text-xs font-semibold text-white truncate w-full">{sn}</div>
            </button>"#,
            id = m.id,
            frame_cls = frame_cls,
            avatar = m.avatar,
            name = m.name,
            h = m.bar_pct * 0.62,
            bg = bg,
            hl = m.hours_label,
            sn = m.short_name
        ));
    }

    let acc_wbs: Vec<&WbsActivity> = WBS_ACTIVITIES
        .iter()
        .filter(|a| a.accountable == active_m.id)
        .collect();

    let acc_html = if acc_wbs.is_empty() {
        r#"<span class="text-xs text-slate-300">Reviewer Eksternal Independen — memegang <strong>R</strong> pada WBS 6.2 &amp; <strong>C</strong> validasi desain.</span>"#.to_string()
    } else {
        acc_wbs
            .iter()
            .map(|w| {
                format!(
                    r#"<span class="px-3 py-1 rounded-full bg-[#fff981]/14 border border-[#fff981]/40 text-xs text-white"><strong class="font-[family-name:var(--font-mono)] text-[#fff981] mr-1">{}</strong>{}</span>"#,
                    w.code, w.name
                )
            })
            .collect::<Vec<_>>()
            .join("")
    };

    format!(
        r#"<div class="lg:col-span-7 pt-4">
            <div class="grid grid-cols-5 gap-2 sm:gap-5 items-end h-[340px] sm:h-[400px] border-b border-white/15 pb-3">{cols}</div>
        </div>
        <div class="lg:col-span-5 contra-card rounded-3xl p-6 sm:p-7 border-t-2 border-t-[#b4ff6a] flex flex-col justify-between min-h-[360px]">
            <div>
                <div class="flex items-center justify-between gap-2">
                    <span class="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-xs text-[#b4ff6a]">{id} · {hours}</span>
                    <span class="font-[family-name:var(--font-mono)] text-xs text-[#57ddff] font-bold">{cost}</span>
                </div>
                <h4 class="mt-3 font-[family-name:var(--font-serif)] text-4xl text-white leading-tight">{name}</h4>
                <div class="text-[#57ddff] text-sm font-medium mt-0.5">{role}</div>
                <p class="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">{focus}</p>
                <div class="mt-5">
                    <div class="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.16em] text-[#fff981] uppercase mb-2">PEMEGANG ACCOUNTABLE (A) — {cnt} AKTIVITAS</div>
                    <div class="flex flex-wrap gap-1.5">{acc_html}</div>
                </div>
            </div>
            <div class="mt-5 pt-3 border-t border-white/10 text-xs text-slate-300">
                <strong class="text-[#b4ff6a]">Prinsip RACI:</strong> Tepat 1 huruf <strong>A</strong> per baris aktivitas (terdistribusi ke spesialis; tidak menumpuk di PM).
            </div>
        </div>"#,
        cols = cols,
        id = active_m.id,
        hours = active_m.hours,
        cost = active_m.total_cost,
        name = active_m.name,
        role = active_m.role,
        focus = active_m.focus,
        cnt = acc_wbs.len(),
        acc_html = acc_html
    )
}

pub fn render_levelling_section(mode: &str, member_idx: usize, before: &[[f64; 4]; 24], after: &[[f64; 4]; 24]) -> String {
    let series = if mode == "after" { after } else { before };
    let cap = 20.0_f64;
    let max_axis = 38.0_f64;

    let mut peak_val = 0.0_f64;
    let mut peak_week = 1usize;
    for (i, w) in series.iter().enumerate() {
        if w[member_idx] > peak_val {
            peak_val = w[member_idx];
            peak_week = i + 1;
        }
    }
    let peak_pct = ((peak_val / cap) * 100.0).round() as i32;
    let is_over = peak_val > cap + 0.1;

    let member_labels = ["P-01 Ichsan", "P-02 Salwah", "P-03 Balqis", "P-04 Malika"];
    let mut m_btns = String::new();
    for (i, lbl) in member_labels.iter().enumerate() {
        let cls = if i == member_idx {
            "bg-[#57ddff] text-[#02141a] border-[#57ddff] font-bold"
        } else {
            "bg-white/[0.04] text-slate-300 border-white/12 hover:border-white/35"
        };
        m_btns.push_str(&format!(
            r#"<button type="button" data-action="level-member" data-val="{i}" class="px-3.5 py-1.5 rounded-full font-[family-name:var(--font-mono)] text-xs border transition-colors cursor-pointer {cls}">{lbl}</button>"#,
            i = i,
            cls = cls,
            lbl = lbl
        ));
    }

    let badge_cls = if is_over {
        "bg-[#f43f5e]/20 border-[#f43f5e]/50 text-[#fda4af]"
    } else {
        "bg-[#b4ff6a]/20 border-[#b4ff6a]/55 text-[#b4ff6a]"
    };

    let mut bars = String::new();
    for (i, w) in series.iter().enumerate() {
        let val = w[member_idx];
        let h_pct = ((val / max_axis) * 100.0).min(100.0);
        let over = val > cap + 0.1;
        let bg = if over {
            "background-image:linear-gradient(180deg,rgba(244,63,94,0.48),rgba(159,18,57,0.72)),url('images/v4/tex-bar-botanical-hydro.webp');background-size:cover;background-position:center;border:1px solid rgba(253,164,175,0.65);"
        } else if mode == "after" {
            "background:linear-gradient(180deg,#b4ff6a 0%,#4ade80 100%);"
        } else {
            "background:linear-gradient(180deg,#57ddff 0%,#0284c7 100%);"
        };
        let num_lbl = if val >= 1.0 { format!("{:.0}", val.round()) } else { String::new() };
        bars.push_str(&format!(
            r#"<div class="flex-1 h-full flex flex-col justify-end items-center">
                <div class="font-[family-name:var(--font-mono)] text-[9.5px] text-slate-300 mb-1">{num_lbl}</div>
                <div class="w-full flex-1 flex items-end">
                    <div class="w-full rounded-t-md transition-all duration-500 overflow-hidden relative" style="height:{h_pct:.1}%;{bg}"></div>
                </div>
                <div class="mt-1.5 font-[family-name:var(--font-mono)] text-[9.5px] text-slate-500">{wk}</div>
            </div>"#,
            num_lbl = num_lbl,
            h_pct = h_pct,
            bg = bg,
            wk = i + 1
        ));
    }

    format!(
        r#"<div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex flex-wrap gap-2">{m_btns}</div>
            <div class="font-[family-name:var(--font-mono)] text-xs font-bold px-4 py-1.5 rounded-full border {badge_cls}">
                Peak: {pv} jam/mgg ({peak_pct}%) @ W{peak_week}
            </div>
        </div>
        <div class="relative h-[265px] flex items-end gap-1.5 pt-8 pb-6">
            <div class="absolute left-0 right-0 border-t-2 border-dashed border-[#fff981]/85 pointer-events-none z-10 flex justify-end" style="bottom: calc({cap_pct:.2}% + 24px)">
                <span class="font-[family-name:var(--font-mono)] text-[10px] font-bold bg-[#041013] text-[#fff981] px-2 -mt-3 rounded border border-[#fff981]/40">KAPASITAS 20 JAM/MGG (100%)</span>
            </div>
            {bars}
        </div>"#,
        m_btns = m_btns,
        badge_cls = badge_cls,
        pv = fmt_id(peak_val, 1),
        peak_pct = peak_pct,
        peak_week = peak_week,
        cap_pct = (cap / max_axis) * 100.0,
        bars = bars
    )
}

pub fn render_risk_section(selected_id: &str) -> String {
    let active = RISK_REGISTER.iter().find(|r| r.id == selected_id).unwrap_or(&RISK_REGISTER[0]);

    let mut grid = String::new();
    for p in (1u8..=5).rev() {
        grid.push_str(&format!(
            r#"<div class="flex items-center justify-center font-[family-name:var(--font-mono)] text-xs text-slate-400">P{p}</div>"#
        ));
        for i in 1u8..=5 {
            let score = p * i;
            let cell_cls = if score >= 15 {
                "bg-[#f43f5e]/26 border-[#f43f5e]/45"
            } else if score >= 8 {
                "bg-[#fff981]/16 border-[#fff981]/35"
            } else {
                "bg-[#b4ff6a]/10 border-[#b4ff6a]/22"
            };
            let pins: Vec<&RiskItem> = RISK_REGISTER.iter().filter(|r| r.p == p && r.i == i).collect();
            let inner = if pins.is_empty() {
                format!(r#"<span class="font-[family-name:var(--font-mono)] text-[10px] text-white/20">{score}</span>"#)
            } else {
                pins.iter()
                    .map(|r| {
                        let bcls = if r.id == active.id {
                            "bg-[#b4ff6a] text-[#03150e] scale-110 shadow-[0_0_18px_rgba(180,255,106,0.65)]"
                        } else {
                            "bg-black/75 text-white hover:bg-[#57ddff] hover:text-black"
                        };
                        format!(
                            r#"<button type="button" data-action="risk-select" data-val="{id}" class="px-2 py-0.5 rounded-md font-[family-name:var(--font-mono)] text-[10.5px] font-bold cursor-pointer transition-all {bcls}">{id}</button>"#,
                            id = r.id,
                            bcls = bcls
                        )
                    })
                    .collect::<Vec<_>>()
                    .join("")
            };
            grid.push_str(&format!(
                r#"<div class="min-h-[54px] rounded-xl border p-1 flex flex-col items-center justify-center gap-1 {cell_cls}">{inner}</div>"#
            ));
        }
    }
    grid.push_str("<div></div>");
    for i in 1..=5 {
        grid.push_str(&format!(
            r#"<div class="font-[family-name:var(--font-mono)] text-xs text-slate-400 pt-1">I{i}</div>"#
        ));
    }

    let mut strip = String::new();
    for r in RISK_REGISTER {
        let is_act = r.id == active.id;
        let is_high = r.level == "HIGH";
        let ring = if is_act {
            "ring-2 ring-[#b4ff6a] border-[#b4ff6a]/80"
        } else {
            "border-white/15 opacity-85 group-hover:opacity-100"
        };
        let bg = if is_high {
            "background-image:linear-gradient(180deg,rgba(244,63,94,0.52),rgba(14,38,42,0.52)),url('images/v4/tex-bar-botanical-hydro.webp');background-size:cover;background-position:center;"
        } else {
            "background-image:linear-gradient(180deg,rgba(143,245,212,0.55),rgba(87,221,255,0.28));"
        };
        let h_pct = (r.score as f64 / 18.0) * 100.0;
        strip.push_str(&format!(
            r#"<button type="button" data-action="risk-select" data-val="{id}" class="h-full flex flex-col justify-end items-center cursor-pointer group">
                <div class="w-full rounded-t-xl flex flex-col items-center justify-center transition-all duration-300 border {ring}" style="height:{h_pct:.1}%;{bg}">
                    <span class="font-[family-name:var(--font-display)] text-2xl font-bold text-white drop-shadow">{score}</span>
                </div>
                <span class="mt-1.5 font-[family-name:var(--font-mono)] text-[10px] text-slate-300">{id}</span>
            </button>"#,
            id = r.id,
            ring = ring,
            h_pct = h_pct,
            bg = bg,
            score = r.score
        ));
    }

    format!(
        r#"<div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div class="lg:col-span-6 contra-card rounded-3xl p-6 flex flex-col justify-between">
                <div class="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.16em] text-[#b4ff6a] uppercase mb-3">KLIK PIN RISIKO (RSK-01 – RSK-06)</div>
                <div class="grid grid-cols-6 gap-2 text-center my-auto">{grid}</div>
            </div>
            <div class="lg:col-span-6 contra-card rounded-3xl p-7 flex flex-col justify-between border-l-2 border-l-[#f43f5e] min-h-[435px]">
                <div>
                    <div class="flex items-center justify-between gap-2">
                        <span class="font-[family-name:var(--font-mono)] text-xs font-bold text-[#57ddff]">{id} · {wbs}</span>
                        <span class="font-[family-name:var(--font-mono)] text-xs font-bold px-3 py-1 rounded-full bg-[#f43f5e]/20 text-[#fda4af] border border-[#f43f5e]/45">{level} · SKOR {score}</span>
                    </div>
                    <h4 class="mt-3 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl text-white leading-tight min-h-[2.4em]">{event}</h4>
                    <div class="mt-4 space-y-3">
                        <div class="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                            <div class="font-[family-name:var(--font-mono)] text-[10px] text-slate-400 uppercase">PENYEBAB &amp; DAMPAK</div>
                            <p class="mt-1 text-sm text-slate-200">{cause} → {imp}</p>
                        </div>
                        <div class="p-4 rounded-2xl bg-[#b4ff6a]/10 border border-[#b4ff6a]/30">
                            <div class="font-[family-name:var(--font-mono)] text-[10px] text-[#b4ff6a] uppercase">MITIGASI PREVENTIF</div>
                            <p class="mt-1 text-sm text-white">{mit}</p>
                        </div>
                        <div class="p-3.5 rounded-2xl bg-[#fff981]/10 border border-[#fff981]/30">
                            <div class="font-[family-name:var(--font-mono)] text-[10px] text-[#fff981] uppercase">KONTINGENSI</div>
                            <p class="mt-1 text-sm text-slate-200">{cont}</p>
                        </div>
                    </div>
                </div>
                <div class="mt-5 pt-3 border-t border-white/10 font-[family-name:var(--font-mono)] text-xs text-[#57ddff]">Owner: {owner}</div>
            </div>
        </div>
        <div class="mt-8 grid grid-cols-3 sm:grid-cols-6 gap-3 items-end h-32">{strip}</div>"#,
        grid = grid,
        id = active.id,
        wbs = active.wbs,
        level = active.level,
        score = active.score,
        event = active.event,
        cause = active.cause,
        imp = active.impact_desc,
        mit = active.mitigation,
        cont = active.contingency,
        owner = active.owner,
        strip = strip
    )
}

pub fn render_control_body(tab: &str) -> String {
    if tab == "cr01" {
        r##"<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div class="contra-card rounded-3xl p-7 space-y-4">
                <div class="font-[family-name:var(--font-mono)] text-[10.5px] text-[#fff981] uppercase">PERMINTAAN SPONSOR (MINGGU 13)</div>
                <h4 class="font-[family-name:var(--font-serif)] text-3xl text-white leading-snug">Tambahan Prediksi Fouling Berbasis ML &amp; Sensor Optik UV-Vis</h4>
                <p class="text-sm text-slate-300 leading-relaxed">CCB menolak komponen hardware UV-Vis fisik &amp; ML berat (+4 mgg), dan menyetujui versi <strong>Parametric Early Warning Fouling</strong> berbasis ΔP secara parsial.</p>
                <div class="pt-3 border-t border-white/10 font-[family-name:var(--font-mono)] text-xs text-slate-400">Baseline Awal: WBS Rp165 Jt · Reserve Rp15 Jt · NPV +Rp130,37 Jt</div>
            </div>
            <div class="contra-card rounded-3xl p-7 border border-[#b4ff6a]/55 bg-[#b4ff6a]/[0.06] flex flex-col justify-between space-y-4">
                <div class="font-[family-name:var(--font-mono)] text-[10.5px] font-bold text-[#b4ff6a] uppercase">KEPUTUSAN CCB: APPROVE PARSIAL ✓</div>
                <div class="space-y-3">
                    <div class="flex justify-between items-baseline border-b border-white/10 pb-2.5">
                        <span class="text-slate-200 text-sm">Tambahan Biaya (+Rp9 Jt)</span>
                        <span class="font-[family-name:var(--font-display)] text-3xl font-bold text-[#fff981]">Diserap Reserve (Sisa Rp6 Jt)</span>
                    </div>
                    <div class="flex justify-between items-baseline border-b border-white/10 pb-2.5">
                        <span class="text-slate-200 text-sm">Total Pagu &amp; Durasi</span>
                        <span class="font-[family-name:var(--font-display)] text-3xl font-bold text-[#b4ff6a]">TETAP Rp180 Jt · 24 Mgg</span>
                    </div>
                    <div class="flex justify-between items-baseline">
                        <span class="text-slate-200 text-sm">NPV Model B Baru</span>
                        <span class="font-[family-name:var(--font-display)] text-4xl font-bold text-[#b4ff6a]">+Rp140,86 Jt ↑</span>
                    </div>
                </div>
                <div class="text-xs text-slate-300">Update Plan Step 4: Tambah <strong>RSK-07 (Med 12)</strong> kalibrasi ΔP di bawah P-03.</div>
            </div>
        </div>"##.to_string()
    } else {
        r##"<div class="space-y-6">
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-y border-white/10">
                <div>
                    <div class="font-[family-name:var(--font-mono)] text-[10px] text-slate-400">SPI (EV ÷ PV)</div>
                    <div class="mt-1 font-[family-name:var(--font-display)] text-6xl font-bold text-[#f43f5e]">0,82</div>
                    <div class="text-xs text-slate-300 mt-1">SV = -Rp14,50 Jt · Behind Schedule</div>
                </div>
                <div>
                    <div class="font-[family-name:var(--font-mono)] text-[10px] text-slate-400">CPI (EV ÷ AC)</div>
                    <div class="mt-1 font-[family-name:var(--font-display)] text-6xl font-bold text-[#fff981]">0,88</div>
                    <div class="text-xs text-slate-300 mt-1">CV = -Rp9,00 Jt · Over Budget</div>
                </div>
                <div>
                    <div class="font-[family-name:var(--font-mono)] text-[10px] text-slate-400">EAC (BAC ÷ CPI)</div>
                    <div class="mt-1 font-[family-name:var(--font-display)] text-6xl font-bold text-[#57ddff]">Rp187,5 Jt</div>
                    <div class="text-xs text-slate-300 mt-1">BAC Rp165 Jt · Butuh recovery plan</div>
                </div>
            </div>
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div class="contra-card rounded-3xl p-6 space-y-4">
                    <div class="font-[family-name:var(--font-mono)] text-[10.5px] text-[#57ddff] uppercase">PV vs AC vs EV (MINGGU 15)</div>
                    <div>
                        <div class="flex justify-between text-xs mb-1.5"><span class="text-slate-200">PV — Planned Value (48,8%)</span><span class="font-[family-name:var(--font-mono)] font-bold text-white">Rp80,50 Jt</span></div>
                        <div class="h-3 rounded-full bg-white/10 overflow-hidden"><div class="h-full rounded-full" style="width:84%;background-color:#57ddff;"></div></div>
                    </div>
                    <div>
                        <div class="flex justify-between text-xs mb-1.5"><span class="text-slate-200">AC — Actual Cost (45,5%)</span><span class="font-[family-name:var(--font-mono)] font-bold text-white">Rp75,00 Jt</span></div>
                        <div class="h-3 rounded-full bg-white/10 overflow-hidden"><div class="h-full rounded-full" style="width:78%;background-color:#fff981;"></div></div>
                    </div>
                    <div>
                        <div class="flex justify-between text-xs mb-1.5"><span class="text-slate-200">EV — Earned Value (40,0%)</span><span class="font-[family-name:var(--font-mono)] font-bold text-white">Rp66,00 Jt</span></div>
                        <div class="h-3 rounded-full bg-white/10 overflow-hidden"><div class="h-full rounded-full" style="width:68%;background-color:#b4ff6a;"></div></div>
                    </div>
                </div>
                <div class="contra-card rounded-3xl p-6 space-y-3">
                    <div class="font-[family-name:var(--font-mono)] text-[10.5px] text-[#b4ff6a] uppercase">3 TINDAKAN KOREKTIF TERUKUR</div>
                    <div class="p-3 rounded-xl bg-white/[0.03] border border-white/10 text-sm text-slate-200">01. Fast-tracking paralel Dashboard (4.3) &amp; Energi (5.1) di W16–W18 → SPI ≥ 0,98.</div>
                    <div class="p-3 rounded-xl bg-white/[0.03] border border-white/10 text-sm text-slate-200">02. Bekukan fitur kosmetik &amp; jaga Resource Levelling ≤ 19,8 jam/mgg agar lembur nol.</div>
                    <div class="p-3 rounded-xl bg-white/[0.03] border border-white/10 text-sm text-slate-200">03. Pelepasan terukur Contingency Reserve Rp15 Jt via CCB menahan EAC ≤ Rp180 Jt.</div>
                </div>
            </div>
        </div>"##.to_string()
    }
}

pub fn render_qa_drawer_inner(topic_key: &str) -> String {
    let topic = QA_TOPICS.iter().find(|t| t.key == topic_key).unwrap_or(&QA_TOPICS[0]);

    let pills: String = QA_TOPICS
        .iter()
        .map(|t| {
            let cls = if t.key == topic.key {
                "bg-[#b4ff6a] text-[#03150e] font-bold"
            } else {
                "bg-white/[0.06] text-slate-300 hover:bg-white/15 hover:text-white"
            };
            format!(
                r#"<button type="button" data-action="qa-open" data-val="{k}" class="px-2.5 py-1 rounded-full font-[family-name:var(--font-mono)] text-[9.5px] uppercase cursor-pointer transition-colors {cls}">{sc}</button>"#,
                k = t.key,
                cls = cls,
                sc = t.short_code
            )
        })
        .collect();

    let secs: String = topic
        .sections
        .iter()
        .map(|sec| {
            let items: String = sec
                .items
                .iter()
                .map(|it| format!(r#"<li class="flex items-start gap-2"><span class="text-[#b4ff6a] mt-0.5">✦</span><span>{}</span></li>"#, it))
                .collect();
            format!(
                r#"<div class="rounded-2xl p-4 bg-white/[0.03] border border-white/10 space-y-2.5">
                    <div class="font-[family-name:var(--font-mono)] text-[10.5px] font-bold tracking-[0.14em] uppercase text-[#57ddff]">{h}</div>
                    <ul class="space-y-2 text-xs sm:text-[13.5px] text-slate-200 leading-relaxed">{items}</ul>
                </div>"#,
                h = sec.heading,
                items = items
            )
        })
        .collect();

    format!(
        r#"<div class="px-6 py-5 border-b border-white/10 flex items-center justify-between gap-3">
            <div>
                <div class="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.2em] text-[#b4ff6a] uppercase">{code}</div>
                <h3 class="mt-1 font-[family-name:var(--font-serif)] text-3xl text-white leading-tight">{title}</h3>
            </div>
            <button type="button" data-action="qa-close" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-[family-name:var(--font-mono)] text-white cursor-pointer">✕ ESC</button>
        </div>
        <div class="px-6 py-3 border-b border-white/8 flex flex-wrap gap-1.5">{pills}</div>
        <div class="flex-1 overflow-y-auto px-6 py-5 space-y-5">{secs}</div>"#,
        code = topic.code,
        title = topic.title,
        pills = pills,
        secs = secs
    )
}
