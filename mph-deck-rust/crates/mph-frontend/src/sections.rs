use crate::data::CHAPTERS;
use crate::engine::*;

const ICON_Q: &str = r#"<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>"#;
const ICON_DL: &str = r#"<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>"#;

pub fn build_full_app_html(before: &[[f64; 4]; 24], after: &[[f64; 4]; 24]) -> String {
    let mut rail_items = String::new();
    for (i, ch) in CHAPTERS.iter().enumerate() {
        let dot = if i == 0 {
            r#"<span class="text-[#b4ff6a] text-lg leading-none drop-shadow-[0_0_10px_rgba(180,255,106,0.9)]">✦</span>"#
        } else {
            r#"<span class="w-1.5 h-1.5 rounded-full bg-white/35 group-hover:bg-[#b4ff6a] group-hover:scale-150 transition-all duration-200"></span>"#
        };
        rail_items.push_str(&format!(
            r#"<button type="button" data-action="scroll-to" data-val="{id}" data-rail-id="{id}" aria-label="Bab {num}: {label}" class="group flex items-center gap-3 cursor-pointer py-0.5">
                <span data-rail-dot="{id}" class="w-5 h-5 flex items-center justify-center shrink-0">{dot}</span>
                <span class="px-2.5 py-0.5 rounded-full font-[family-name:var(--font-sans)] text-[11px] font-medium tracking-wide whitespace-nowrap opacity-0 -translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 bg-[#051416]/95 border border-white/15 text-[#f4f7f5] shadow-lg">
                    <span class="font-[family-name:var(--font-mono)] text-[9.5px] text-[#b4ff6a] mr-1.5">{num}</span>{label}
                </span>
            </button>"#,
            id = ch.id,
            num = ch.num,
            label = ch.label,
            dot = dot
        ));
    }

    let milestones_html = render_milestones(0);
    let wbs_html = render_wbs("4.0");
    let gantt_rows_html = render_gantt_rows(false);
    let tco_html = render_tco_panel("pilot");
    let (cf_svg, cf_kpis, cf_meta) = render_cashflow_bundle("modelB", "moderat");
    let team_html = render_team_section("P-03");
    let level_html = render_levelling_section("before", 2, before, after);
    let risk_html = render_risk_section("RSK-01");
    let control_html = render_control_body("evm");

    format!(
        r##"<div id="mph-shell" class="min-h-screen w-full bg-[#02090a] text-[#f4f7f5] selection:bg-[#b4ff6a]/30 selection:text-white">
  <!-- OPTICAL ENTRANCE CURTAIN -->
  <div id="mph-curtain" data-action="skip-curtain" class="fixed inset-0 z-[9998] bg-[#000000] flex flex-col items-center justify-center transition-opacity duration-500 cursor-pointer opacity-100">
    <div class="relative w-full max-w-2xl px-8 flex items-center justify-center">
      <div class="w-full h-px bg-gradient-to-r from-transparent via-[#38bdf8]/65 to-transparent"></div>
      <div class="absolute w-24 h-24 rounded-full border border-[#fdfcfa]/35 flex items-center justify-center">
        <div class="w-16 h-16 rounded-full border border-[#38bdf8]/60 animate-ping opacity-40"></div>
        <div class="absolute w-3 h-3 rounded-full bg-[#fdfcfa] shadow-[0_0_22px_6px_rgba(56,189,248,0.95)]"></div>
      </div>
    </div>
    <div class="mt-16 text-center space-y-1.5">
      <div class="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold uppercase tracking-[0.22em] text-[#fdfcfa]">MICROPLASTIC HUNTER</div>
      <div class="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.26em] text-[#38bdf8] uppercase">0.1 µm OPTICAL FOCUS · MPH-2026-01 · RUST WASM</div>
    </div>
  </div>

  <!-- GPU-ONLY CURSOR GLOW & VIRTUAL LASER (translate3d, 0 reflow) -->
  <div class="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
    <div id="mph-cursor-glow" style="width:420px;height:420px;border-radius:999px;opacity:0;background:radial-gradient(circle,rgba(56,189,248,0.08) 0%,rgba(34,211,238,0.025) 38%,rgba(0,0,0,0) 70%);"></div>
    <div id="mph-laser-halo" style="width:28px;height:28px;border-radius:999px;opacity:0;background:radial-gradient(circle,rgba(56,189,248,0.55) 0%,rgba(56,189,248,0) 72%);"></div>
    <div id="mph-laser-core" style="width:9px;height:9px;border-radius:999px;opacity:0;background:#fff;box-shadow:0 0 16px 4px #38bdf8;"></div>
  </div>

  <!-- TOP EDITORIAL RIBBON -->
  <header class="fixed top-0 inset-x-0 z-40 pointer-events-none px-5 sm:px-8 py-4 flex items-center justify-between gap-4">
    <a href="#ch-intro" id="mph-brand-pill" class="pointer-events-auto inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border transition-colors duration-300 bg-[#041214]/88 border-white/15 shadow-lg">
      <span class="h-2 w-2 rounded-full bg-[#b4ff6a] shadow-[0_0_10px_#b4ff6a]"></span>
      <span class="font-[family-name:var(--font-display)] text-sm sm:text-base font-bold uppercase tracking-[0.14em] text-white">MICROPLASTIC HUNTER</span>
      <span class="hidden sm:inline font-[family-name:var(--font-mono)] text-[10px] tracking-[0.14em] text-[#b4ff6a]/90">MPH-2026-01</span>
    </a>
    <div class="pointer-events-auto flex items-center gap-2">
      <button type="button" id="mph-laser-btn" data-action="toggle-laser" title="Virtual Laser Pointer Proyektor (Tombol L)" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-[family-name:var(--font-mono)] uppercase tracking-wider border transition-all cursor-pointer bg-[#041214]/90 hover:bg-[#082226] text-slate-200 border-white/14">
        <span class="text-[#57ddff]">◎</span>
        <span class="hidden sm:inline">Laser</span>
        <kbd class="hidden md:inline text-[9px] px-1 rounded bg-white/10 text-slate-300">L</kbd>
      </button>
      <button type="button" data-action="qa-open" data-val="verdict" title="Detail Metodologi &amp; Rumus Q&amp;A (Tombol D)" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-[family-name:var(--font-mono)] uppercase tracking-wider bg-[#041214]/90 hover:bg-[#082226] text-slate-200 border border-white/14 transition-colors cursor-pointer">
        <span class="text-[#b4ff6a]">◈</span>
        <span class="hidden sm:inline">Q&amp;A Notes</span>
      </button>
      <a href="assets/MPH-2026-01_Gantt_Chart_24_Minggu.pdf" target="_blank" rel="noreferrer" class="contra-lime-pill inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-[family-name:var(--font-sans)] tracking-wide">
        {icon_dl}<span class="hidden sm:inline">Gantt PDF</span>
      </a>
    </div>
  </header>

  <!-- LEFT STAR NAVIGATOR -->
  <nav aria-label="Chapter Navigation" class="hidden md:flex fixed left-5 top-1/2 -translate-y-1/2 z-40 flex-col items-start gap-3.5">
    {rail_items}
  </nav>

  <main>
    <!-- ================= CHAPTER 01: INTRO + VERDICT ================= -->
    <section id="ch-intro" class="relative w-full">
      <div class="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#00120e]">
        <img src="images/v4/world-01-hero-optical.webp" alt="" decoding="async" fetchpriority="high" class="absolute inset-0 w-full h-full object-cover object-right lg:object-center"/>
        <div class="absolute inset-0 bg-gradient-to-r from-[#00120e] via-[#00120e]/75 to-transparent pointer-events-none"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-[#021210] via-transparent to-[#00120e]/60 pointer-events-none"></div>
        <canvas id="mph-hero-canvas" width="960" height="540" class="absolute inset-0 w-full h-full pointer-events-none z-[1] opacity-80"></canvas>

        <div aria-hidden="true" class="hidden lg:flex items-center justify-end absolute inset-x-0 top-[17%] z-[2] pointer-events-none px-14">
          <div class="w-full h-px bg-gradient-to-r from-transparent via-white/12 to-white/30"></div>
          <div class="relative shrink-0 w-24 h-24 rounded-full border border-white/35 flex items-center justify-center mr-8">
            <div class="w-2.5 h-2.5 rounded-full bg-[#b4ff6a] shadow-[0_0_20px_#b4ff6a] animate-pulse"></div>
            <span class="absolute -bottom-6 font-[family-name:var(--font-mono)] text-[9px] tracking-[0.22em] text-white/60 whitespace-nowrap">0.1 µm OPTICAL FOCUS</span>
          </div>
        </div>

        <div class="relative z-10 max-w-[1260px] w-full mx-auto px-6 sm:px-10 md:pl-20 lg:pl-24 pt-24 pb-10 flex flex-col justify-between flex-1">
          <div class="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/18 bg-[#021411]/90 self-start">
            <span class="w-2 h-2 rounded-full bg-[#b4ff6a]"></span>
            <span class="font-[family-name:var(--font-mono)] text-[10px] sm:text-[11px] tracking-[0.16em] text-slate-200 uppercase">TELKOM UNIVERSITY · MANAJEMEN PROYEK 2026/2027 · Kelompok 5 Project</span>
          </div>

          <div class="max-w-3xl my-auto py-8 space-y-5">
            <div class="font-[family-name:var(--font-mono)] text-[11px] text-[#b4ff6a] tracking-[0.22em] uppercase">WORLD-TRAVERSAL PRESENTATION · MPH-2026-01</div>
            <h1 class="font-[family-name:var(--font-display)] text-6xl sm:text-7xl lg:text-[90px] font-extrabold tracking-[0.03em] leading-[0.89] uppercase text-white">
              MICROPLASTIC<br/>HUNTER
            </h1>
            <p class="font-[family-name:var(--font-serif)] text-2xl sm:text-3xl lg:text-[34px] text-slate-200/90 leading-snug">
              Engineering feasibility through kinetic clarity — before physical fabrication.
            </p>
            <div class="inline-block border-l-2 border-[#b4ff6a] pl-4 py-1 bg-black/50">
              <p class="font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.12em] text-slate-300 uppercase">
                SCOPE: 100% KONSEPTUAL &amp; SIMULASI DIGITAL — TANPA FABRIKASI ALAT FISIK
              </p>
            </div>
            <div class="flex flex-wrap items-center gap-3.5 pt-2">
              <a href="#verdict-stage" class="contra-lime-pill inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-[family-name:var(--font-mono)] uppercase tracking-[0.14em]">
                <span>Jelajahi Dunia Proyek</span><span>↓</span>
              </a>
              <a href="#lab-stage" class="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#57ddff]/50 bg-[#57ddff]/10 text-[#57ddff] hover:bg-[#57ddff] hover:text-[#021214] transition-all font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.14em] uppercase">
                <span>▶</span><span>Interactive Filtration Lab</span>
              </a>
            </div>
          </div>

          <div class="pt-5 border-t border-white/14 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-6 flex-1">
              <div><div class="font-[family-name:var(--font-mono)] text-[9.5px] tracking-[0.18em] text-slate-400">DURATION</div><div class="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold mt-0.5 text-[#f4f7f5]">24 Mgg</div><div class="font-[family-name:var(--font-mono)] text-[10px] text-[#57ddff]/85">Sep 2026 – Feb 2027</div></div>
              <div><div class="font-[family-name:var(--font-mono)] text-[9.5px] tracking-[0.18em] text-slate-400">BUDGET</div><div class="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold mt-0.5 text-[#f4f7f5]">Rp180 Jt</div><div class="font-[family-name:var(--font-mono)] text-[10px] text-[#57ddff]/85">165 Jt WBS + 15 Jt Res</div></div>
              <div><div class="font-[family-name:var(--font-mono)] text-[9.5px] tracking-[0.18em] text-slate-400">TEAM</div><div class="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold mt-0.5 text-[#f4f7f5]">5 Orang</div><div class="font-[family-name:var(--font-mono)] text-[10px] text-[#57ddff]/85">4 Internal + 1 EXT-01</div></div>
              <div><div class="font-[family-name:var(--font-mono)] text-[9.5px] tracking-[0.18em] text-slate-400">BASELINE NPV</div><div class="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold mt-0.5 text-[#b4ff6a]">+Rp130,37 Jt</div><div class="font-[family-name:var(--font-mono)] text-[10px] text-[#57ddff]/85">IRR 20,27% · PBP 3,09 Thn</div></div>
            </div>
            <div class="lg:text-right text-xs text-slate-300 shrink-0">
              <div class="font-[family-name:var(--font-mono)] text-[9.5px] tracking-[0.16em] text-[#b4ff6a] uppercase">DOSEN PENGAMPU</div>
              <div class="font-semibold text-white mt-0.5">Dr. I Ketut Agung Enriko, S.T., M.Sc.</div>
              <div class="text-[11px] text-slate-400 mt-0.5">Ichsan · Salwah · Balqis · Malika</div>
            </div>
          </div>
        </div>
      </div>

      <!-- EXECUTIVE VERDICT STAGE (Continuous Optical -> Canyon Valley Mist) -->
      <div id="verdict-stage" class="relative overflow-hidden py-24 sm:py-32 px-6 sm:px-10 md:pl-20 lg:pl-24 bg-gradient-to-b from-[#021210] via-[#041a18] to-[#020d0c]">
        <img src="images/v4/world-02-biolum-river.webp" alt="" loading="lazy" decoding="async" class="absolute inset-0 w-full h-full object-cover pointer-events-none select-none" style="opacity:0.14;"/>
        <img data-mid-parallax="0.18" src="images/v4/fg-canyon-silhouettes.webp" alt="" loading="lazy" decoding="async" class="mph-mid-frame absolute inset-0 w-full h-full object-cover" style="opacity:0.55;z-index:1;"/>
        <div class="relative z-10 max-w-[1200px] mx-auto">
          <div class="mph-reveal flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
            <div class="max-w-2xl">
              <div class="font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.2em] uppercase text-[#b4ff6a] mb-2">CHAPTER 01 · EXECUTIVE DECISION</div>
              <h3 class="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl lg:text-[54px] font-normal tracking-tight leading-[1.03] text-[#f4f7f5]">Keputusan Eksekutif: Conditional GO</h3>
              <p class="mt-2.5 text-sm sm:text-base text-slate-300/90 leading-relaxed max-w-xl">Seluruh metrik kelayakan lolos ambang batas investasi, dengan syarat disiplin 3 gerbang kontrol utama.</p>
            </div>
            <div class="flex flex-wrap items-center gap-2.5 shrink-0 pt-1">
              <span class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#b4ff6a]/15 border border-[#b4ff6a]/50 text-[#b4ff6a] font-[family-name:var(--font-mono)] text-xs font-bold">✓ VERDICT: CONDITIONAL GO</span>
              <button type="button" data-action="qa-open" data-val="verdict" class="contra-q-btn cursor-pointer" title="Buka Metodologi &amp; Rumus Q&amp;A" aria-label="Buka Metodologi &amp; Rumus Q&amp;A">{icon_q}</button>
            </div>
          </div>

          <div class="mph-reveal grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10 border-y border-white/10 py-8">
            <div><div class="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.16em] text-slate-400 uppercase">5-YEAR TCO PILOT</div><div class="mt-2 font-[family-name:var(--font-display)] text-5xl sm:text-6xl font-bold text-[#57ddff]">Rp805,56 Jt</div><div class="mt-1.5 text-xs text-slate-300/80">Studi Digital: Rp210,00 Jt</div></div>
            <div><div class="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.16em] text-slate-400 uppercase">NET PRESENT VALUE</div><div class="mt-2 font-[family-name:var(--font-display)] text-5xl sm:text-6xl font-bold text-[#b4ff6a]">+Rp130,37 Jt</div><div class="mt-1.5 text-xs text-slate-300/80">Model B Moderat (r = 10%)</div></div>
            <div><div class="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.16em] text-slate-400 uppercase">INTERNAL RATE (IRR)</div><div class="mt-2 font-[family-name:var(--font-display)] text-5xl sm:text-6xl font-bold text-[#fff981]">20,27%</div><div class="mt-1.5 text-xs text-slate-300/80">2× di atas hurdle rate 10%</div></div>
            <div><div class="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.16em] text-slate-400 uppercase">PAYBACK PERIOD</div><div class="mt-2 font-[family-name:var(--font-display)] text-5xl sm:text-6xl font-bold text-[#8ff5d4]">3,09 Thn</div><div class="mt-1.5 text-xs text-slate-300/80">ROI 5 Tahun: 72,22%</div></div>
          </div>

          <div class="mph-reveal">
            <div class="flex items-center justify-between mb-3">
              <span class="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.18em] text-slate-400 uppercase">KLIK SALAH SATU PILAR UNTUK SPOTLIGHT</span>
              <button type="button" id="mph-pillar-reset" data-action="pillar" data-val="reset" class="hidden font-[family-name:var(--font-mono)] text-[10.5px] text-[#b4ff6a] hover:underline cursor-pointer">Reset Spotlight</button>
            </div>
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <button type="button" data-action="pillar" data-val="0" class="mph-pillar contra-card-interactive rounded-3xl p-6 text-left cursor-pointer min-h-[190px] flex flex-col justify-between">
                <div>
                  <div class="flex items-center justify-between gap-2 mb-4"><span class="text-[#57ddff] font-bold">◈</span><span class="font-[family-name:var(--font-mono)] text-[10.5px] font-bold px-3 py-1 rounded-full bg-white/[0.06] text-[#57ddff]">24 Mgg · ≤ 99%</span></div>
                  <h4 class="font-[family-name:var(--font-serif)] text-3xl text-white leading-tight">Jadwal &amp; Beban Terkendali</h4>
                  <p class="mt-2.5 text-sm text-slate-300 leading-relaxed">7 fase &amp; 21 WBS terkunci lewat M1–M7. Setelah Resource Levelling, seluruh tim di ≤ 19,8 jam/mgg.</p>
                </div>
              </button>
              <button type="button" data-action="pillar" data-val="1" class="mph-pillar contra-card-interactive rounded-3xl p-6 text-left cursor-pointer min-h-[190px] flex flex-col justify-between">
                <div>
                  <div class="flex items-center justify-between gap-2 mb-4"><span class="text-[#b4ff6a] font-bold">✦</span><span class="font-[family-name:var(--font-mono)] text-[10.5px] font-bold px-3 py-1 rounded-full bg-white/[0.06] text-[#b4ff6a]">IRR 20,27% · ROI 72,2%</span></div>
                  <h4 class="font-[family-name:var(--font-serif)] text-3xl text-white leading-tight">Kelayakan Finansial Solid</h4>
                  <p class="mt-2.5 text-sm text-slate-300 leading-relaxed">NPV Model B +Rp130,37 Jt (positif) dengan balik modal 3,09 tahun pada discount rate 10%.</p>
                </div>
              </button>
              <button type="button" data-action="pillar" data-val="2" class="mph-pillar contra-card-interactive rounded-3xl p-6 text-left cursor-pointer min-h-[190px] flex flex-col justify-between">
                <div>
                  <div class="flex items-center justify-between gap-2 mb-4"><span class="text-[#fff981] font-bold">▲</span><span class="font-[family-name:var(--font-mono)] text-[10.5px] font-bold px-3 py-1 rounded-full bg-white/[0.06] text-[#fff981]">Reserve Rp15 Jt · Non-Fisik</span></div>
                  <h4 class="font-[family-name:var(--font-serif)] text-3xl text-white leading-tight">Risiko &amp; Scope Terjaga</h4>
                  <p class="mt-2.5 text-sm text-slate-300 leading-relaxed">3 High Risk (data polimer, vendor EXT-01, konvergensi simulasi) memiliki mitigasi &amp; cadangan siap pakai.</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- CLOUD DIVIDER 1 -->
      <div data-cloud-divider="left" aria-hidden="true" class="relative h-20 sm:h-28 w-full overflow-visible pointer-events-none select-none z-20 -my-10">
        <img src="images/v4/fg-cloud-divider.webp" alt="" loading="lazy" decoding="async" class="absolute top-1/2 left-[-50px] w-[320px] sm:w-[500px] opacity-80 will-change-transform" style="transform:translate3d(-10%,-50%,0);-webkit-mask-image:radial-gradient(ellipse 74% 68% at 50% 48%,rgba(0,0,0,1) 38%,rgba(0,0,0,0) 94%);mask-image:radial-gradient(ellipse 74% 68% at 50% 48%,rgba(0,0,0,1) 38%,rgba(0,0,0,0) 94%);"/>
      </div>
    </section>

    <!-- ================= CHAPTER 02: OPTICAL LENS FLY-THROUGH PORTAL + CANYON FILTRATION LAB ================= -->
    <section id="ch-lab" class="relative w-full bg-[#021014]">
      <!-- PORTAL 1: 4-Plane Pure-GPU Scale3D Optical Aperture Fly-Through (Zero clip-path!) -->
      <div id="portal-1" class="relative w-full bg-[#020d0c]" style="height:220vh;">
        <div data-portal-stage class="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
          <!-- Plane 0 (Far World): Bioluminescent River rushing gently inward -->
          <img id="p1-river" src="images/v4/world-02-biolum-river.webp" alt="" loading="lazy" decoding="async" class="mph-gate absolute inset-0 w-full h-full object-cover object-center" style="transform:scale3d(0.86,0.86,1);opacity:0.45;z-index:1;"/>
          <div class="absolute inset-0 bg-gradient-to-b from-[#021014]/55 via-[#021014]/18 to-[#021014]/88 pointer-events-none" style="z-index:2;"></div>
          <!-- Plane 1 (Midground): Canyon Valley Silhouettes sliding outward as we enter -->
          <img id="p1-canyon" src="images/v4/fg-canyon-silhouettes.webp" alt="" loading="lazy" decoding="async" class="mph-gate absolute inset-0 w-full h-full object-cover" style="transform:scale3d(0.95,0.95,1);opacity:0.25;z-index:4;"/>
          <!-- Plane 2 (UI / Thesis inside the corridor!) -->
          <div id="p1-text" class="relative max-w-4xl px-6 sm:px-10 text-center" style="opacity:0;transform:translate3d(0,42px,0) scale3d(0.92,0.92,1);z-index:10;">
            <div class="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.28em] text-[#b4ff6a] uppercase mb-4">CHAPTER 02 · ENTERING THE HYDRO ECOSYSTEM</div>
            <h2 class="font-[family-name:var(--font-serif)] text-4xl sm:text-6xl lg:text-[74px] text-white leading-[1.02] drop-shadow-[0_6px_30px_rgba(0,0,0,0.92)]">Mikroplastik &lt; 5 mm lolos dari IPAL konvensional.</h2>
            <p class="mt-5 text-base sm:text-xl text-slate-100/90 max-w-2xl mx-auto leading-relaxed drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)]">Kita rancang &amp; simulasikan sistem filtrasi optik bertingkat secara digital terlebih dahulu—sebelum membangun alat fisik.</p>
          </div>
          <!-- Plane 3 (Foreground Gate): 0.1um Optical Aperture flying PAST camera (scale3d 0.92 -> 5.4!) -->
          <img id="p1-gate" src="images/v4/gate-01-optical-aperture.webp" alt="" loading="lazy" decoding="async" class="mph-gate absolute inset-0 w-full h-full object-cover" style="transform:scale3d(0.92,0.92,1);opacity:1;z-index:20;"/>
          <div id="p1-cue" aria-hidden="true" class="absolute bottom-12 font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.26em] text-[#b4ff6a]/95 uppercase pointer-events-none" style="z-index:30;">0.1 µm OPTICAL PORTAL · SCROLL TO FLY THROUGH ↓</div>
        </div>
      </div>

      <!-- INTERACTIVE FILTRATION LAB (Seated inside continuous Canyon River Valley!) -->
      <div id="lab-stage" class="relative overflow-hidden py-24">
        <img src="images/v4/world-02-biolum-river.webp" alt="" loading="lazy" decoding="async" class="absolute inset-0 w-full h-full object-cover pointer-events-none select-none" style="opacity:0.20;"/>
        <div class="absolute inset-0 bg-gradient-to-b from-[#021014]/70 via-[#021014]/82 to-[#021014] pointer-events-none"></div>
        <img data-mid-parallax="0.22" src="images/v4/fg-canyon-silhouettes.webp" alt="" loading="lazy" decoding="async" class="mph-mid-frame absolute inset-0 w-full h-full object-cover" style="opacity:0.65;z-index:1;"/>
        <div class="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-10 md:pl-20 lg:pl-24">
        <div class="mph-reveal flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
          <div class="max-w-2xl">
            <div class="font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.2em] uppercase text-[#b4ff6a] mb-2">CHAPTER 02 · LIVE INTERACTIVE LAB</div>
            <h3 class="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl lg:text-[54px] font-normal tracking-tight leading-[1.03] text-[#f4f7f5]">Uji Filtrasi Optik &amp; Membran UF</h3>
            <p class="mt-2.5 text-sm sm:text-base text-slate-300/90 leading-relaxed max-w-xl">Nyalakan atau matikan sistem filtrasi secara live untuk melihat perubahan partikel PE, PP, dan PET.</p>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0 pt-1">
            <div class="inline-flex rounded-full p-1 bg-white/[0.06] border border-white/12 font-[family-name:var(--font-mono)] text-[10.5px]">
              <button type="button" id="lab-btn-off" data-action="lab-filter" data-val="off" class="px-3.5 py-1.5 rounded-full cursor-pointer transition-colors text-slate-300">Tanpa Filter (0%)</button>
              <button type="button" id="lab-btn-on" data-action="lab-filter" data-val="on" class="px-3.5 py-1.5 rounded-full cursor-pointer transition-colors bg-[#b4ff6a] text-[#03150e] font-bold">Microplastic Hunter UF + Laser</button>
            </div>
            <button type="button" id="lab-btn-flow" data-action="lab-flow" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border font-[family-name:var(--font-mono)] text-[10.5px] cursor-pointer transition-colors bg-white/[0.05] border-white/12 text-slate-300 hover:text-white">≈ Debit Normal</button>
            <button type="button" data-action="qa-open" data-val="lab" class="contra-q-btn cursor-pointer" title="Buka Metodologi &amp; Rumus Q&amp;A" aria-label="Buka Metodologi &amp; Rumus Q&amp;A">{icon_q}</button>
          </div>
        </div>

        <div class="mph-reveal grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div class="lg:col-span-8 flex flex-col gap-4">
            <div class="rounded-3xl overflow-hidden border border-white/12 bg-[#031012] shadow-2xl">
              <canvas id="mph-lab-canvas" width="820" height="320" class="w-full h-[290px] sm:h-[330px] block"></canvas>
            </div>
            <div class="grid grid-cols-3 gap-6 pt-2 border-t border-white/10">
              <div><div class="font-[family-name:var(--font-mono)] text-[9.5px] text-slate-400 uppercase">EFISIENSI PENYISIHAN</div><div id="lab-eff-val" class="mt-1 font-[family-name:var(--font-display)] text-5xl font-bold text-[#b4ff6a]">90%</div></div>
              <div><div class="font-[family-name:var(--font-mono)] text-[9.5px] text-slate-400 uppercase">SENSOR IOT</div><div id="lab-iot-val" class="mt-1 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#57ddff]">LASER ACTIVE</div></div>
              <div><div class="font-[family-name:var(--font-mono)] text-[9.5px] text-slate-400 uppercase">STATUS OUTLET</div><div id="lab-out-val" class="mt-1 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#b4ff6a]">AMAN BAKU MUTU</div></div>
            </div>
          </div>
          <div class="lg:col-span-4 flex flex-col gap-4">
            <div class="contra-card rounded-3xl p-6 border-l-2 border-l-[#b4ff6a] flex-1 flex flex-col justify-center">
              <div class="font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.16em] text-[#b4ff6a] uppercase mb-3">✓ IN-SCOPE (DIKERJAKAN)</div>
              <ul class="space-y-2.5 text-sm text-slate-200">
                <li>• Desain konsep filtrasi (≥ 3 alternatif) &amp; IoT</li>
                <li>• Engine simulasi digital &amp; dashboard visual</li>
                <li>• Studi kelayakan NPV, IRR, ROI &amp; 5-Yr TCO</li>
                <li>• Independent Technical Review (EXT-01)</li>
              </ul>
            </div>
            <div class="contra-card rounded-3xl p-6 border-l-2 border-l-[#f43f5e] flex-1 flex flex-col justify-center">
              <div class="font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.16em] text-[#fda4af] uppercase mb-3">✕ OUT-OF-SCOPE (DILARANG)</div>
              <ul class="space-y-2.5 text-sm text-slate-300">
                <li>• <strong>TIDAK</strong> ada pengadaan hardware fisik</li>
                <li>• <strong>TIDAK</strong> ada konstruksi/instalasi IPAL</li>
                <li>• <strong>TIDAK</strong> ada sampling uji lab basah</li>
              </ul>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>

    <!-- ================= CHAPTER 03: NANOFIBER ARCH FLY-THROUGH + AQUEDUCT CHARTER, WBS & GANTT ================= -->
    <section id="ch-plan" class="relative w-full bg-[#031418]">
      <!-- PORTAL 2: Contra 00:32 Organic Nanofiber Archway Fly-Through into Piranesi-Ando Aqueduct (Zero clip-path!) -->
      <div id="portal-2" class="relative w-full bg-[#021014]" style="height:245vh;">
        <div data-portal-stage class="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
          <!-- Plane 0 (Tunnel Canvas + Emerging Aqueduct World) -->
          <canvas id="mph-tunnel-canvas" width="800" height="450" class="absolute inset-0 w-full h-full object-cover block" style="z-index:1;"></canvas>
          <img id="p2-aq-img" src="images/v4/world-03-nanofiber-cathedral.webp" alt="" loading="lazy" decoding="async" class="mph-gate absolute inset-0 w-full h-full object-cover object-center" style="transform:scale3d(0.76,0.76,1);opacity:0;z-index:3;"/>
          <div class="absolute inset-0 bg-gradient-to-b from-[#031215]/48 via-[#031215]/25 to-[#031418]/92 pointer-events-none" style="z-index:4;"></div>
          <!-- Plane 1 (Aqueduct Columns emerging at end of dive) -->
          <img id="p2-cols" src="images/v4/fg-aqueduct-columns.webp" alt="" loading="lazy" decoding="async" class="mph-gate absolute inset-0 w-full h-full object-cover" style="transform:scale3d(0.92,0.92,1);opacity:0;z-index:6;"/>
          <!-- Plane 2 (Dive Copy -> Emerged Chapter 03 Title) -->
          <div id="p2-intro-text" class="absolute max-w-2xl px-8 py-6 rounded-3xl text-center pointer-events-none" style="opacity:1;z-index:10;background:radial-gradient(ellipse at center,rgba(2,16,20,0.8) 0%,rgba(2,16,20,0) 75%);">
            <div class="font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.26em] text-[#b4ff6a] uppercase mb-3">PORTAL DIVE · MEMBRAN NANOFIBER 0.1 µm</div>
            <h3 class="font-[family-name:var(--font-serif)] text-4xl sm:text-6xl text-white leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">Menyelam ke arsitektur rencana kerja 24 minggu.</h3>
          </div>
          <div id="p2-emerge-text" class="relative max-w-4xl px-6 text-center pointer-events-none" style="opacity:0;z-index:10;transform:translate3d(0,36px,0) scale3d(0.92,0.92,1);">
            <div class="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.26em] text-[#b4ff6a] uppercase mb-3">CHAPTER 03 · CHARTER, WBS &amp; TIMELINE</div>
            <h2 class="font-[family-name:var(--font-serif)] text-5xl sm:text-6xl lg:text-[74px] text-white leading-[1.02] drop-shadow-[0_6px_32px_rgba(0,0,0,0.95)]">7 Fase, 21 Aktivitas, 1 Jalur Kritis Terukur.</h2>
          </div>
          <!-- Plane 3 (Foreground Gate): Woven Nanofiber Tunnel Archway flying PAST camera (scale3d 0.85 -> 5.8!) -->
          <img id="p2-gate" src="images/v4/gate-02-nanofiber-arch.webp" alt="" loading="lazy" decoding="async" class="mph-gate absolute inset-0 w-full h-full object-cover" style="transform:scale3d(0.85,0.85,1);opacity:1;z-index:20;"/>
        </div>
      </div>

      <!-- CHARTER, WBS & GANTT SEATED BETWEEN AQUEDUCT PILLARS -->
      <div class="relative overflow-hidden py-24">
        <img src="images/v4/world-03-nanofiber-cathedral.webp" alt="" loading="lazy" decoding="async" class="absolute inset-0 w-full h-full object-cover pointer-events-none select-none" style="opacity:0.14;"/>
        <div class="absolute inset-0 bg-gradient-to-b from-[#031418]/75 via-[#031418]/86 to-[#031418] pointer-events-none"></div>
        <img data-mid-parallax="0.16" src="images/v4/fg-aqueduct-columns.webp" alt="" loading="lazy" decoding="async" class="mph-mid-frame absolute inset-0 w-full h-full object-cover" style="opacity:0.55;z-index:1;"/>
        <div class="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-10 md:pl-20 lg:pl-24 space-y-24">
        <!-- 3A: CHARTER & 7 MILESTONES -->
        <div class="mph-reveal">
          <div class="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
            <div class="max-w-2xl">
              <div class="font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.2em] uppercase text-[#b4ff6a] mb-2">DELIVERABLE 1 · PROJECT CHARTER</div>
              <h3 class="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl lg:text-[54px] font-normal tracking-tight leading-[1.03] text-[#f4f7f5]">Mandat Sponsor &amp; 7 Milestones</h3>
              <p class="mt-2.5 text-sm sm:text-base text-slate-300/90 leading-relaxed max-w-xl">Otorisasi resmi antara DLH (SPN-01), Steering Committee, dan PM yang terkunci pada 7 gerbang M1–M7.</p>
            </div>
            <div class="flex flex-wrap items-center gap-2.5 shrink-0 pt-1">
              <span class="px-4 py-2 rounded-full bg-[#b4ff6a]/14 border border-[#b4ff6a]/40 font-[family-name:var(--font-mono)] text-[11px] text-[#b4ff6a]">✓ SIGNED · 14 SEP 2026</span>
              <button type="button" data-action="qa-open" data-val="plan" class="contra-q-btn cursor-pointer" title="Buka Metodologi &amp; Rumus Q&amp;A" aria-label="Buka Metodologi &amp; Rumus Q&amp;A">{icon_q}</button>
            </div>
          </div>
          <div id="mph-milestones-mount" class="space-y-8 pt-2">{milestones_html}</div>
        </div>

        <!-- 3B: WBS -->
        <div class="mph-reveal">
          <div class="mb-6">
            <div class="font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.2em] uppercase text-[#57ddff] mb-1.5">DELIVERABLE 2A · WBS 3 LEVEL (7 FASE · 21 AKTIVITAS · Rp165 JUTA)</div>
            <h3 class="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl text-white">Eksplorasi Struktur Kerja per Fase</h3>
          </div>
          <div id="mph-wbs-mount">{wbs_html}</div>
        </div>

        <!-- 3C: GANTT -->
        <div class="mph-reveal">
          <div class="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
            <div class="max-w-2xl">
              <div class="font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.2em] uppercase text-[#b4ff6a] mb-2">DELIVERABLE 2B · TIMELINE 24 MINGGU</div>
              <h3 class="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl lg:text-[54px] font-normal tracking-tight leading-[1.03] text-[#f4f7f5]">Gantt Chart &amp; Jalur Kritis</h3>
              <p class="mt-2.5 text-sm sm:text-base text-slate-300/90 leading-relaxed max-w-xl">Sep 2026 hingga Feb 2027. Klik tombol sorot untuk memisahkan jalur kritis tanpa kelonggaran (zero slack).</p>
            </div>
            <div class="flex flex-wrap items-center gap-2.5 shrink-0 pt-1">
              <button type="button" id="mph-cp-btn" data-action="gantt-cp" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border font-[family-name:var(--font-mono)] text-xs cursor-pointer transition-colors bg-white/[0.05] border-white/15 text-slate-200 hover:text-white">◎ Sorot Jalur Kritis</button>
              <button type="button" data-action="qa-open" data-val="plan" class="contra-q-btn cursor-pointer" title="Buka Metodologi &amp; Rumus Q&amp;A" aria-label="Buka Metodologi &amp; Rumus Q&amp;A">{icon_q}</button>
              <button type="button" data-action="gantt-zoom-open" class="contra-lime-pill inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs cursor-pointer">Zoom HD Gantt (21 WBS)</button>
            </div>
          </div>
          <div class="space-y-3.5 py-4 border-y border-white/10">
            <div class="grid grid-cols-12 gap-3 pb-3 border-b border-white/10">
              <div class="col-span-4 lg:col-span-3 font-[family-name:var(--font-mono)] text-[10px] text-slate-400 uppercase">FASE WBS</div>
              <div class="col-span-8 lg:col-span-9 grid grid-cols-6 gap-1.5 text-center font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#57ddff]">
                <div class="py-1 rounded-lg bg-white/[0.04]">SEP '26</div>
                <div class="py-1 rounded-lg bg-white/[0.04]">OKT '26</div>
                <div class="py-1 rounded-lg bg-white/[0.04]">NOV '26</div>
                <div class="py-1 rounded-lg bg-white/[0.04]">DES '26</div>
                <div class="py-1 rounded-lg bg-white/[0.04]">JAN '27</div>
                <div class="py-1 rounded-lg bg-white/[0.04]">FEB '27</div>
              </div>
            </div>
            <div id="mph-gantt-rows" class="space-y-3.5">{gantt_rows_html}</div>
            <div class="pt-4 font-[family-name:var(--font-mono)] text-xs text-slate-300">
              <strong class="text-[#fda4af]">Critical Path A:</strong> 1.1 → 1.3 → 2.1 → 2.3 (M2) → 3.1 → 3.2 (M3) → 4.2 (M4) → 4.4 (M5) → 5.3 (M6) → 7.2 (M7)
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>

    <!-- ================= CHAPTER 04: 360 CLOUD RING FLY-THROUGH + CLOUD-WOVEN TCO & CASH FLOW ================= -->
    <section id="ch-finance" class="relative w-full bg-[#031418]">
      <!-- PORTAL 3: 4-Plane Volumetric Cloud Ring & Wings Fly-Through (Contra 00:08-00:12!) -->
      <div id="portal-3" class="relative w-full bg-[#031418]" style="height:220vh;">
        <div data-portal-stage class="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
          <img id="p3-bg" src="images/v4/world-04-abyss-clouds.webp" alt="" loading="lazy" decoding="async" class="mph-gate absolute inset-0 w-full h-full object-cover object-bottom" style="z-index:1;"/>
          <div class="absolute inset-0 bg-gradient-to-b from-[#031418]/72 via-[#031418]/22 to-[#031418]/85 pointer-events-none" style="z-index:2;"></div>
          <div id="p3-title" class="relative max-w-4xl px-6 text-center" style="opacity:0.88;z-index:10;transform:translate3d(0,30px,0) scale3d(0.94,0.94,1);">
            <div class="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.28em] text-[#b4ff6a] uppercase mb-3">CHAPTER 04 · FINANCIAL FEASIBILITY &amp; 5-YEAR TCO</div>
            <h2 class="font-[family-name:var(--font-serif)] text-5xl sm:text-7xl lg:text-[86px] text-white leading-[0.98] drop-shadow-[0_10px_40px_rgba(0,0,0,0.85)]">Cost &amp; Cash Flow</h2>
            <p class="mt-4 text-base sm:text-xl text-slate-200 max-w-xl mx-auto">Dari pagu studi Rp180 Juta menuju kelayakan investasi IPAL bernilai NPV +Rp130,37 Juta.</p>
          </div>
          <!-- 360 Cloud Ring flying outward past all 4 edges! -->
          <img id="p3-ring" src="images/v4/gate-03-cloud-ring.webp" alt="" loading="lazy" decoding="async" class="mph-gate absolute inset-0 w-full h-full object-cover" style="transform:scale3d(0.96,0.96,1);opacity:0.92;z-index:15;"/>
          <img id="p3-left" src="images/v4/fg-clouds-left.webp" alt="" loading="lazy" decoding="async" class="mph-gate absolute bottom-[-6%] left-[-8%] w-[64vw] max-w-[960px]" style="z-index:20;"/>
          <img id="p3-right" src="images/v4/fg-clouds-right.webp" alt="" loading="lazy" decoding="async" class="mph-gate absolute bottom-[-6%] right-[-8%] w-[64vw] max-w-[960px]" style="z-index:20;"/>
        </div>
      </div>

      <!-- 4A: TCO FLOATING DIRECTLY IN THE CLOUD SKY (Zero Hard Seam!) -->
      <div class="relative overflow-hidden py-24">
        <img src="images/v4/world-04-abyss-clouds.webp" alt="" loading="lazy" decoding="async" class="absolute inset-0 w-full h-full object-cover object-top pointer-events-none select-none" style="opacity:0.32;"/>
        <div class="absolute inset-0 bg-gradient-to-b from-[#031418]/78 via-[#031418]/55 to-[#031418]/85 pointer-events-none"></div>
        <div class="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-10 md:pl-20 lg:pl-24">
        <div class="mph-reveal flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
          <div class="max-w-2xl">
            <div class="font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.2em] uppercase text-[#b4ff6a] mb-2">CHAPTER 04A · DELIVERABLE 3A (COST &amp; 5-YEAR TCO)</div>
            <h3 class="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl lg:text-[54px] font-normal tracking-tight leading-[1.03] text-[#f4f7f5]">Anggaran Studi &amp; 5-Year TCO</h3>
            <p class="mt-2.5 text-sm sm:text-base text-slate-300/90 leading-relaxed max-w-xl">Proporsi biaya studi terkunci Rp180 Juta dibanding komposisi TCO 5 Tahun Pilot IPAL. Klik toggle untuk beralih tampilan.</p>
          </div>
          <div class="flex flex-wrap items-center gap-2.5 shrink-0 pt-1">
            <div class="inline-flex rounded-full p-1 bg-white/[0.06] border border-white/12 font-[family-name:var(--font-mono)] text-[10.5px]">
              <button type="button" id="tco-btn-pilot" data-action="tco-view" data-val="pilot" class="px-3.5 py-1.5 rounded-full cursor-pointer transition-colors bg-[#b4ff6a] text-[#03150e] font-bold">Pilot Model B (Rp805,56 Jt)</button>
              <button type="button" id="tco-btn-study" data-action="tco-view" data-val="study" class="px-3.5 py-1.5 rounded-full cursor-pointer transition-colors text-slate-300">Studi Digital (Rp210 Jt)</button>
            </div>
            <button type="button" data-action="qa-open" data-val="tco" class="contra-q-btn cursor-pointer" title="Buka Metodologi &amp; Rumus Q&amp;A" aria-label="Buka Metodologi &amp; Rumus Q&amp;A">{icon_q}</button>
          </div>
        </div>

        <div class="mph-reveal grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-6 divide-y divide-white/10">
            <div class="py-6 flex items-center justify-between gap-4">
              <div><div class="font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase text-[#57ddff]">OPEX STUDI · 77,2%</div><div class="mt-1 font-[family-name:var(--font-serif)] text-3xl text-white leading-tight">Tim 4 Internal, Riset &amp; EXT-01</div><div class="mt-1.5 text-xs sm:text-sm text-slate-300/80">P-01 Rp34 Jt · 3 Specialist Rp90 Jt · Komputasi Rp9 Jt · EXT-01 Rp6 Jt</div></div>
              <div class="shrink-0 font-[family-name:var(--font-display)] text-5xl font-bold text-[#57ddff] mph-kpi-num">Rp139 Jt</div>
            </div>
            <div class="py-6 flex items-center justify-between gap-4">
              <div><div class="font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase text-[#b4ff6a]">CAPEX DIGITAL · 14,4%</div><div class="mt-1 font-[family-name:var(--font-serif)] text-3xl text-white leading-tight">Software CAD, Engine &amp; Dashboard</div><div class="mt-1.5 text-xs sm:text-sm text-slate-300/80">100% aset digital (CAPEX Fisik Rp450 Jt murni objek simulasi WBS 5.2)</div></div>
              <div class="shrink-0 font-[family-name:var(--font-display)] text-5xl font-bold text-[#b4ff6a] mph-kpi-num">Rp26 Jt</div>
            </div>
            <div class="py-6 flex items-center justify-between gap-4">
              <div><div class="font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase text-[#fff981]">CONTINGENCY RESERVE · 8,3%</div><div class="mt-1 font-[family-name:var(--font-serif)] text-3xl text-white leading-tight">Cadangan Risiko Terkendali</div><div class="mt-1.5 text-xs sm:text-sm text-slate-300/80">9,09% dari subtotal WBS Rp165 Jt untuk kontrol risiko &amp; CCB</div></div>
              <div class="shrink-0 font-[family-name:var(--font-display)] text-5xl font-bold text-[#fff981] mph-kpi-num">Rp15 Jt</div>
            </div>
          </div>
          <div id="mph-tco-mount" class="lg:col-span-6 flex flex-col items-center">{tco_html}</div>
        </div>
        </div>
      </div>

      <!-- VOLUMETRIC CLOUD MID-BAND BRIDGING TCO -> CASH FLOW -->
      <div data-cloud-band aria-hidden="true" class="relative w-full overflow-hidden pointer-events-none select-none" style="height:150px;margin-top:-64px;margin-bottom:-64px;z-index:20;">
        <img src="images/v4/fg-clouds-mid-band.webp" alt="" loading="lazy" decoding="async" class="mph-gate w-full h-full object-cover" style="opacity:0.82;"/>
      </div>

      <!-- 4B: FULL-BLEED CASH FLOW -->
      <div id="cf-stage" class="relative overflow-hidden pt-24 pb-28 px-6 sm:px-10 md:pl-20 lg:pl-24 bg-[#031418]">
        <img src="images/v4/world-04-abyss-clouds.webp" alt="" loading="lazy" decoding="async" class="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none select-none opacity-65"/>
        <div class="absolute inset-0 bg-gradient-to-b from-[#031418] via-[#031418]/45 to-[#02090b] pointer-events-none"></div>

        <div class="relative z-10 max-w-[1220px] mx-auto">
          <div class="mph-reveal flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
            <div class="max-w-2xl">
              <div class="font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.2em] uppercase text-[#b4ff6a] mb-2">CHAPTER 04B · DELIVERABLE 3B (LIVE WHAT-IF SIMULATOR)</div>
              <h3 class="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl lg:text-[54px] font-normal tracking-tight leading-[1.03] text-[#f4f7f5]">Cumulative Cash Flow &amp; Kelayakan</h3>
              <p class="mt-2.5 text-sm sm:text-base text-slate-300/90 leading-relaxed max-w-xl">Kurva arus kas Tahun 0–5 (r = 10%) tampil full-bleed di antara lapisan kabut belakang &amp; depan. Uji skenario secara live.</p>
            </div>
            <div class="flex flex-wrap items-center gap-2.5 shrink-0 pt-1">
              <div class="inline-flex rounded-full p-1 bg-[#031418]/90 border border-white/15 font-[family-name:var(--font-mono)] text-[10.5px]">
                <button type="button" id="cf-m-b" data-action="cf-model" data-val="modelB" class="px-3 py-1 rounded-full cursor-pointer transition-colors bg-[#57ddff] text-[#02141a] font-bold">Model B (Pilot 450Jt)</button>
                <button type="button" id="cf-m-a" data-action="cf-model" data-val="modelA" class="px-3 py-1 rounded-full cursor-pointer transition-colors text-slate-300">Model A (Studi 180Jt)</button>
              </div>
              <button type="button" data-action="qa-open" data-val="cashflow" class="contra-q-btn cursor-pointer" title="Buka Metodologi &amp; Rumus Q&amp;A" aria-label="Buka Metodologi &amp; Rumus Q&amp;A">{icon_q}</button>
              <button type="button" data-action="cf-replay" class="contra-lime-pill inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs cursor-pointer">Replay Animasi</button>
            </div>
          </div>

          <div class="mph-reveal mb-4 flex flex-wrap items-center justify-between gap-3">
            <div class="flex flex-wrap items-center gap-2">
              <span class="font-[family-name:var(--font-mono)] text-[10.5px] text-[#b4ff6a] uppercase mr-1">Skenario:</span>
              <button type="button" id="cf-s-pesimis" data-action="cf-scenario" data-val="pesimis" class="px-4 py-1.5 rounded-full font-[family-name:var(--font-mono)] text-xs border transition-all cursor-pointer bg-[#031418]/85 text-slate-200 border-white/15 hover:border-[#b4ff6a]/50">Pesimis (72%)</button>
              <button type="button" id="cf-s-moderat" data-action="cf-scenario" data-val="moderat" class="px-4 py-1.5 rounded-full font-[family-name:var(--font-mono)] text-xs border transition-all cursor-pointer bg-[#b4ff6a] text-[#03150e] border-[#b4ff6a] font-bold shadow-[0_0_20px_rgba(180,255,106,0.35)]">Moderat · Baseline (85%)</button>
              <button type="button" id="cf-s-optimis" data-action="cf-scenario" data-val="optimis" class="px-4 py-1.5 rounded-full font-[family-name:var(--font-mono)] text-xs border transition-all cursor-pointer bg-[#031418]/85 text-slate-200 border-white/15 hover:border-[#b4ff6a]/50">Optimis (92%)</button>
            </div>
            <div id="mph-cf-meta" class="font-[family-name:var(--font-mono)] text-xs text-slate-200 bg-[#031418]/85 px-3.5 py-1.5 rounded-full border border-white/12">{cf_meta}</div>
          </div>

          <div class="relative pt-2 pb-10">
            <div id="mph-cf-svg">{cf_svg}</div>
            <img id="cf-ribbon" src="images/v4/fg-clouds-ribbon.webp" alt="" loading="lazy" decoding="async" class="absolute -bottom-10 -left-16 -right-16 w-[calc(100%+8rem)] max-w-none h-[118px] sm:h-[148px] object-cover object-top pointer-events-none select-none z-20 opacity-78 will-change-transform" style="-webkit-mask-image:linear-gradient(180deg,rgba(0,0,0,0) 0%,rgba(0,0,0,0.88) 38%,rgba(0,0,0,1) 100%);mask-image:linear-gradient(180deg,rgba(0,0,0,0) 0%,rgba(0,0,0,0.88) 38%,rgba(0,0,0,1) 100%);"/>
          </div>

          <div id="mph-cf-kpis" class="relative z-30 mt-2 contra-card rounded-3xl px-6 sm:px-7 py-6 grid grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5 items-center">{cf_kpis}</div>
        </div>
      </div>
    </section>

    <!-- ================= CHAPTER 05: CRYSTAL CAVERN GATE + HYDRO VORTEX + TEAM & LEVELLING ================= -->
    <section id="ch-team" class="relative w-full bg-[#041013]">
      <!-- PORTAL 4: 4-Plane Vortex + Crystal Cavern Gate Fly-Through (Zero clip-path!) -->
      <div id="portal-4" class="relative w-full bg-[#02090b]" style="height:240vh;">
        <div data-portal-stage class="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
          <canvas id="mph-vortex-canvas" width="800" height="450" class="absolute inset-0 w-full h-full object-cover block" style="z-index:1;"></canvas>
          <!-- Plane 0 (Emerging Crystal Cavern World) -->
          <img id="p4-cavern-img" src="images/v4/world-05-crystal-cavern.webp" alt="" loading="lazy" decoding="async" class="mph-gate absolute inset-0 w-full h-full object-cover object-center" style="transform:scale3d(0.76,0.76,1);opacity:0;z-index:3;"/>
          <div class="absolute inset-0 bg-gradient-to-b from-[#041013]/52 via-[#041013]/25 to-[#041013]/92 pointer-events-none" style="z-index:4;"></div>
          <!-- Plane 2 (Entry Copy -> Emerged Chapter 05 Headline) -->
          <div id="p4-intro" class="absolute max-w-2xl px-6 text-center pointer-events-none" style="opacity:1;z-index:10;">
            <div class="font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.26em] text-[#57ddff] uppercase mb-2.5">HYDRO VORTEX · MENUJU EKOSISTEM TIM</div>
            <h3 class="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl text-white leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">Mengalir ke struktur organisasi &amp; beban kerja tim.</h3>
          </div>
          <div id="p4-flash" aria-hidden="true" class="absolute inset-0 bg-[#d9ffbe] pointer-events-none" style="opacity:0;z-index:12;"></div>
          <div id="p4-title" class="relative max-w-4xl px-6 text-center pointer-events-none" style="opacity:0;z-index:14;transform:translate3d(0,34px,0) scale3d(0.92,0.92,1);">
            <div class="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.28em] text-[#57ddff] uppercase mb-3">CHAPTER 05 · ORGANISASI, RACI &amp; RESOURCE LEVELLING</div>
            <h2 class="font-[family-name:var(--font-serif)] text-4xl sm:text-6xl lg:text-[72px] text-white leading-[1.02] drop-shadow-[0_6px_32px_rgba(0,0,0,0.95)]">Lima peran spesialis, satu Accountable, beban rata ≤ 99%.</h2>
          </div>
          <!-- Plane 3 (Foreground Gate): Crystal Cavern Arch flying PAST camera (scale3d 0.85 -> 5.6!) -->
          <img id="p4-gate" src="images/v4/gate-04-crystal-cavern-arch.webp" alt="" loading="lazy" decoding="async" class="mph-gate absolute inset-0 w-full h-full object-cover" style="transform:scale3d(0.85,0.85,1);opacity:1;z-index:20;"/>
        </div>
      </div>

      <!-- TEAM PORTRAITS & LEVELLING SEATED IN CRYSTAL CAVERN ATMOSPHERE -->
      <div class="relative overflow-hidden py-24">
        <img src="images/v4/world-05-crystal-cavern.webp" alt="" loading="lazy" decoding="async" class="absolute inset-0 w-full h-full object-cover pointer-events-none select-none" style="opacity:0.18;"/>
        <div class="absolute inset-0 bg-gradient-to-b from-[#041013]/72 via-[#041013]/85 to-[#041013] pointer-events-none"></div>
        <div class="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-10 md:pl-20 lg:pl-24 space-y-24">
        <!-- 5A: TEAM PORTRAIT BARS -->
        <div class="mph-reveal">
          <div class="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
            <div class="max-w-2xl">
              <div class="font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.2em] uppercase text-[#b4ff6a] mb-2">DELIVERABLE 4A · ORGANISASI &amp; RACI</div>
              <h3 class="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl lg:text-[54px] font-normal tracking-tight leading-[1.03] text-[#f4f7f5]">Kontribusi Tim &amp; Distribusi Accountable</h3>
              <p class="mt-2.5 text-sm sm:text-base text-slate-300/90 leading-relaxed max-w-xl">Alokasi jam kerja 5 personel proyek (4 internal + 1 konsultan eksternal). Klik potret untuk menyorot peran Accountable (A).</p>
            </div>
            <div class="flex items-center gap-2.5 shrink-0 pt-1">
              <button type="button" data-action="qa-open" data-val="team" class="contra-q-btn cursor-pointer" title="Buka Metodologi &amp; Rumus Q&amp;A" aria-label="Buka Metodologi &amp; Rumus Q&amp;A">{icon_q}</button>
            </div>
          </div>
          <div id="mph-team-mount" class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">{team_html}</div>
        </div>

        <!-- 5B: RESOURCE LEVELLING -->
        <div class="mph-reveal">
          <div class="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
            <div class="max-w-2xl">
              <div class="font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.2em] uppercase text-[#b4ff6a] mb-2">DELIVERABLE 4B · RESOURCE LEVELLING</div>
              <h3 class="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl lg:text-[54px] font-normal tracking-tight leading-[1.03] text-[#f4f7f5]">Resource Loading &amp; Levelling</h3>
              <p class="mt-2.5 text-sm sm:text-base text-slate-300/90 leading-relaxed max-w-xl">Bandingkan puncak overallocation (154%–171%) sebelum levelling dengan kondisi rata ≤ 99% tanpa menggeser deadline W24.</p>
            </div>
            <div class="flex flex-wrap items-center gap-2.5 shrink-0 pt-1">
              <div class="inline-flex rounded-full p-1 bg-white/[0.06] border border-white/12 font-[family-name:var(--font-mono)] text-[10.5px]">
                <button type="button" id="lvl-btn-before" data-action="level-mode" data-val="before" class="px-3.5 py-1.5 rounded-full cursor-pointer transition-colors bg-[#f43f5e] text-white font-bold">Before Levelling</button>
                <button type="button" id="lvl-btn-after" data-action="level-mode" data-val="after" class="px-3.5 py-1.5 rounded-full cursor-pointer transition-colors text-slate-300">After Levelling (≤ 100%)</button>
              </div>
              <button type="button" data-action="qa-open" data-val="team" class="contra-q-btn cursor-pointer" title="Buka Metodologi &amp; Rumus Q&amp;A" aria-label="Buka Metodologi &amp; Rumus Q&amp;A">{icon_q}</button>
            </div>
          </div>
          <div id="mph-level-mount" class="space-y-6 py-4 border-y border-white/10">{level_html}</div>
        </div>
        </div>
      </div>
    </section>

    <!-- ================= CHAPTER 06: RISK 5x5 + EVM & CR-01 ================= -->
    <section id="ch-risk" class="relative py-24 sm:py-32 px-6 sm:px-10 md:pl-20 lg:pl-24 bg-gradient-to-b from-[#041013] via-[#091315] to-[#020c0c]">
      <div data-cloud-divider="left" aria-hidden="true" class="relative h-20 sm:h-28 w-full overflow-visible pointer-events-none select-none z-20 -my-10">
        <img src="images/v4/fg-cloud-divider.webp" alt="" loading="lazy" decoding="async" class="absolute top-1/2 left-[-50px] w-[320px] sm:w-[500px] opacity-80 will-change-transform" style="transform:translate3d(-10%,-50%,0);-webkit-mask-image:radial-gradient(ellipse 74% 68% at 50% 48%,rgba(0,0,0,1) 38%,rgba(0,0,0,0) 94%);mask-image:radial-gradient(ellipse 74% 68% at 50% 48%,rgba(0,0,0,1) 38%,rgba(0,0,0,0) 94%);"/>
      </div>

      <div class="max-w-[1200px] mx-auto space-y-24 pt-12">
        <div class="mph-reveal">
          <div class="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
            <div class="max-w-2xl">
              <div class="font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.2em] uppercase text-[#b4ff6a] mb-2">CHAPTER 06A · DELIVERABLE 5 (RISK REGISTER)</div>
              <h3 class="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl lg:text-[54px] font-normal tracking-tight leading-[1.03] text-[#f4f7f5]">Risk Radar 5×5 &amp; Mitigasi</h3>
              <p class="mt-2.5 text-sm sm:text-base text-slate-300/90 leading-relaxed max-w-xl">3 risiko High &amp; 3 risiko Medium terpetakan dengan pemilik &amp; kontingensi jelas. Klik pin di matriks untuk detail.</p>
            </div>
            <div class="flex flex-wrap items-center gap-2 shrink-0 pt-1">
              <span class="px-3 py-1.5 rounded-full bg-[#f43f5e]/20 border border-[#f43f5e]/45 text-[#fda4af] font-[family-name:var(--font-mono)] text-[10.5px]">3 HIGH</span>
              <span class="px-3 py-1.5 rounded-full bg-[#fff981]/15 border border-[#fff981]/40 text-[#fff981] font-[family-name:var(--font-mono)] text-[10.5px]">3 MEDIUM</span>
              <button type="button" data-action="qa-open" data-val="risk" class="contra-q-btn cursor-pointer" title="Buka Metodologi &amp; Rumus Q&amp;A" aria-label="Buka Metodologi &amp; Rumus Q&amp;A">{icon_q}</button>
            </div>
          </div>
          <div id="mph-risk-mount">{risk_html}</div>
        </div>

        <div class="mph-reveal">
          <div class="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
            <div class="max-w-2xl">
              <div class="font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.2em] uppercase text-[#b4ff6a] mb-2">CHAPTER 06B · DELIVERABLE 6 (OPTIONAL BONUS)</div>
              <h3 id="mph-control-title" class="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl lg:text-[54px] font-normal tracking-tight leading-[1.03] text-[#f4f7f5]">Earned Value Analysis (Minggu 15)</h3>
              <p class="mt-2.5 text-sm sm:text-base text-slate-300/90 leading-relaxed max-w-xl">Simulasi pengendalian jadwal &amp; biaya (EVM Minggu 15) serta tata kelola perubahan ruang lingkup (CCB).</p>
            </div>
            <div class="flex flex-wrap items-center gap-2.5 shrink-0 pt-1">
              <div class="inline-flex rounded-full p-1 bg-white/[0.06] border border-white/12 font-[family-name:var(--font-mono)] text-[10.5px]">
                <button type="button" id="ctrl-btn-evm" data-action="control-tab" data-val="evm" class="px-3.5 py-1.5 rounded-full cursor-pointer transition-colors bg-[#b4ff6a] text-[#03150e] font-bold">EVM Week 15</button>
                <button type="button" id="ctrl-btn-cr01" data-action="control-tab" data-val="cr01" class="px-3.5 py-1.5 rounded-full cursor-pointer transition-colors text-slate-300">Change Request CR-01</button>
              </div>
              <button type="button" data-action="qa-open" data-val="risk" class="contra-q-btn cursor-pointer" title="Buka Metodologi &amp; Rumus Q&amp;A" aria-label="Buka Metodologi &amp; Rumus Q&amp;A">{icon_q}</button>
            </div>
          </div>
          <div id="mph-control-mount">{control_html}</div>
        </div>
      </div>
    </section>

    <!-- ================= CHAPTER 07: PRISM FACETS FLY-THROUGH + SANCTUARY CLOSING ================= -->
    <footer id="ch-closing" class="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#020c0c]">
      <img id="closing-world" src="images/v4/world-06-sanctuary-prism.webp" alt="" loading="lazy" decoding="async" class="mph-gate absolute inset-0 w-full h-full object-cover object-center" style="opacity:0.75;transform:scale3d(0.92,0.92,1);z-index:1;"/>
      <div class="absolute inset-0 bg-gradient-to-b from-[#020c0c]/90 via-[#020c0c]/55 to-[#020809]/95 pointer-events-none" style="z-index:2;"></div>
      <img id="closing-gate" src="images/v4/gate-05-prism-facets.webp" alt="" loading="lazy" decoding="async" class="mph-gate absolute inset-0 w-full h-full object-cover" style="transform:scale3d(0.95,0.95,1);opacity:0.92;z-index:4;"/>
      <canvas id="mph-closing-canvas" width="960" height="540" class="absolute inset-0 w-full h-full pointer-events-none select-none" style="opacity:0.80;z-index:3;"></canvas>

      <div class="relative z-10 max-w-[1200px] w-full mx-auto px-6 sm:px-10 md:pl-20 lg:pl-24 py-24 flex-1 flex flex-col justify-between gap-12">
        <div class="mph-reveal text-center max-w-4xl mx-auto">
          <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#b4ff6a]/18 border border-[#b4ff6a]/55 text-[#b4ff6a] font-[family-name:var(--font-mono)] text-xs font-bold mb-6">✦ 7 / 7 RUBRIC COMPLIANCE PASSED</div>
          <h2 class="font-[family-name:var(--font-serif)] text-5xl sm:text-6xl lg:text-[76px] text-white leading-[1.02] drop-shadow-[0_6px_30px_rgba(0,0,0,0.85)]">One Project, Five Connected Deliverables.</h2>
          <p class="mt-4 text-base sm:text-lg text-slate-100/90 max-w-2xl mx-auto">Konsisten 100% dari Charter hingga Risk Register, bebas scope creep fisik, dan siap menjadi dasar keputusan investasi DLH.</p>
        </div>

        <div class="mph-reveal space-y-6">
          <div class="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <a href="#ch-plan" class="contra-card-interactive rounded-2xl p-4 text-center"><div class="font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#b4ff6a]">D1</div><div class="mt-1 text-sm font-semibold text-white">Project Charter</div></a>
            <a href="#ch-plan" class="contra-card-interactive rounded-2xl p-4 text-center"><div class="font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#b4ff6a]">D2</div><div class="mt-1 text-sm font-semibold text-white">WBS &amp; Gantt 24 Mgg</div></a>
            <a href="#ch-finance" class="contra-card-interactive rounded-2xl p-4 text-center"><div class="font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#b4ff6a]">D3</div><div class="mt-1 text-sm font-semibold text-white">TCO &amp; Cash Flow</div></a>
            <a href="#ch-team" class="contra-card-interactive rounded-2xl p-4 text-center"><div class="font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#b4ff6a]">D4</div><div class="mt-1 text-sm font-semibold text-white">Tim, RACI &amp; Levelling</div></a>
            <a href="#ch-risk" class="contra-card-interactive rounded-2xl p-4 text-center"><div class="font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#b4ff6a]">D5+6</div><div class="mt-1 text-sm font-semibold text-white">Risk, EVM &amp; CR-01</div></a>
          </div>

          <div class="contra-card rounded-3xl px-7 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5 border border-[#b4ff6a]/30">
            <div>
              <div class="font-[family-name:var(--font-mono)] text-xs text-[#b4ff6a] uppercase">✓ SESI TANYA JAWAB (Q&amp;A)</div>
              <div class="mt-1 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl text-white">Terima Kasih — Kelompok 5 Project</div>
              <div class="mt-1 text-xs text-slate-300">Muh. Ichsan Salam · Salwah Niko Agustine · Balqis Safira Putri · Malika Putri Rizani · Telkom University</div>
            </div>
            <div class="flex flex-wrap items-center gap-2.5 shrink-0">
              <a href="assets/MPH-2026-01_Gantt_Chart_24_Minggu.pdf" target="_blank" rel="noreferrer" class="contra-lime-pill inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs">{icon_dl} Gantt Chart PDF</a>
              <a href="assets/MPH-2026-01_Integrated_Project_Plan_v1.0.md" download class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/[0.08] hover:bg-white/18 border border-white/15 text-xs font-[family-name:var(--font-mono)] text-white transition-colors">{icon_dl} Master Plan (.md)</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  </main>

  <!-- HD GANTT ZOOM LIGHTBOX -->
  <div id="mph-gantt-modal" data-action="gantt-zoom-backdrop" class="hidden fixed inset-0 z-[999] bg-black/94 p-4 sm:p-8 flex flex-col" role="dialog" aria-modal="true" aria-label="Zoom HD Gantt Chart 24 Minggu">
    <div class="max-w-7xl w-full mx-auto flex items-center justify-between pb-3 mb-3 border-b border-white/15">
      <div class="font-[family-name:var(--font-serif)] text-2xl text-white">Gantt Chart HD 24 Minggu — Detail 21 Aktivitas WBS</div>
      <button type="button" data-action="gantt-zoom-close" class="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-xs font-[family-name:var(--font-mono)] text-white cursor-pointer">✕ TUTUP (ESC)</button>
    </div>
    <div class="max-w-7xl w-full mx-auto flex-1 min-h-0 overflow-auto rounded-2xl border border-white/15 bg-[#031012] p-2 flex items-center justify-center">
      <img src="assets/MPH-2026-01_Gantt_Chart_24_Minggu.png" alt="Gantt Chart 24 Minggu MPH-2026-01" loading="lazy" class="max-w-full max-h-full object-contain rounded"/>
    </div>
  </div>

  <!-- Q&A METHODOLOGY DRAWER -->
  <div id="mph-qa-modal" data-action="qa-backdrop" class="hidden fixed inset-0 z-[990] bg-black/75 flex justify-end" role="dialog" aria-modal="true" aria-label="Metodologi &amp; Detail Q&amp;A">
    <aside id="mph-qa-aside" class="w-full max-w-[520px] h-full bg-[#041012] border-l border-[#b4ff6a]/30 shadow-2xl flex flex-col animate-drawer-in"></aside>
  </div>
</div>"##,
        icon_dl = ICON_DL,
        icon_q = ICON_Q,
        rail_items = rail_items,
        milestones_html = milestones_html,
        wbs_html = wbs_html,
        gantt_rows_html = gantt_rows_html,
        tco_html = tco_html,
        cf_meta = cf_meta,
        cf_svg = cf_svg,
        cf_kpis = cf_kpis,
        team_html = team_html,
        level_html = level_html,
        risk_html = risk_html,
        control_html = control_html
    )
}
