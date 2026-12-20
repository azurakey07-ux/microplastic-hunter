# HANDOFF & SINKRONISASI KONTEKS ANTIGRAVITY — PROYEK MANPRO (`MPH-2026-01`)

> **Cara Pakai di Laptop Baru (1 Langkah):**
> 1. Pindahkan folder `manpro/` (atau minimal `mph-deck-rust/`, `mph-web/`, dan file ini) ke laptop baru.
> 2. Buka folder `manpro/` di **Antigravity** laptop baru, lalu salin-tempel prompt di bawah ini pada chat pertama:

```text
Baca file HANDOFF_ANTIGRAVITY_MANPRO.md secara menyeluruh untuk menyinkronkan seluruh konteks, angka baseline terkunci, arsitektur, dan status terakhir proyek MPH-2026-01 (Microplastic Hunter) dari device sebelumnya. Konfirmasi singkat jika sudah sinkron dan siap lanjut.
```

---

## 1. Identitas & Angka Baseline Terkunci (`MPH-2026-01`)
**ATURAN KERAS:** Seluruh angka dan ruang lingkup berikut **WAJIB KONSISTEN 100%** di semua dokumen, website utama, dan slide presentasi (tidak boleh diubah kecuali ada instruksi eksplisit dari user):

- **Kode & Nama Proyek**: `MPH-2026-01` — **MICROPLASTIC HUNTER**
- **Judul Lengkap**: Studi Kelayakan, Desain Konseptual, dan Simulasi Digital Sistem Filtrasi serta Pemantauan IoT Mikroplastik pada Air Limbah
- **Institusi & Kelompok**: Telkom University · Manajemen Proyek (Semester Ganjil 2026/2027) · **Kelompok 5 Project**
- **Dosen Pengampu / Steering Committee (`STC-01`)**: `Dr. I Ketut Agung Enriko, S.T., M.Sc.`
- **Sponsor (`SPN-01`)**: Dinas Lingkungan Hidup (DLH) / Pengelola Air Limbah Regional
- **Scope Terkunci**: **100% Konseptual & Simulasi Digital — TANPA fabrikasi alat fisik, TANPA pengadaan hardware, TANPA uji lab basah.**
- **Durasi & Jadwal**: **24 Minggu** (`14 September 2026 – 28 Februari 2027`), **7 Fase WBS**, **21 Aktivitas**, **7 Milestones (`M1–M7`)**.
- **Anggaran Studi Terkunci**: **Rp180.000.000** (`WBS Subtotal Rp165 Jt` + `Contingency Reserve Rp15 Jt`)
  - OPEX Studi (`77,2%` / `Rp139 Jt`): `P-01 Rp34 Jt`, 3 Specialist `Rp90 Jt`, Komputasi & Ops `Rp9 Jt`, `EXT-01 Rp6 Jt`.
  - CAPEX Digital (`14,4%` / `Rp26 Jt`): Software CAD `Rp6 Jt`, Engine Simulasi `Rp14 Jt`, Modul Dashboard `Rp6 Jt`.
  - Contingency Reserve (`8,3%` / `Rp15 Jt`): `9,09%` dari subtotal WBS.
- **Tim Proyek (5 Personel: 4 Internal + 1 Eksternal)**:
  - `P-01` **Muh. Ichsan Salam** — Project Manager & System Integrator (`272 Jam`, `Rp34 Jt`)
  - `P-02` **Salwa Niko Agustine** — Process & Filtration Conceptual Designer (`300 Jam`, `Rp30 Jt`)
  - `P-03` **Balqis Safira Putri** — Digital Simulation & IoT Architecture Modeler (`300 Jam`, `Rp30 Jt`)
  - `P-04` **Malika Putri Rizani** — Cost, Feasibility & Risk/QA Analyst (`300 Jam`, `Rp30 Jt`)
  - `EXT-01` **Konsultan Teknik Lingkungan / Reviewer IPAL** (Asumsi: *PT Tirta Enviro Konsultan*, WBS `6.2 & 6.3`, `Rp6 Jt`, SLA W17–W22)
- **Kelayakan Finansial (`r = 10%`, 5 Tahun) — Keputusan: `Conditional GO`**:
  - **5-Year TCO**: Pilot IPAL Model B **`Rp805,56 Jt`** (`CAPEX Rp450 Jt + OPEX 5 Thn Rp275 Jt + Reserve 10% Rp80,56 Jt`) | Proyek Studi Digital **`Rp210,00 Jt`**.
  - **Model B Moderat / Baseline (`I0 = Rp450 Jt`, Efisiensi 85%)**: **NPV `+Rp130,37 Jt`**, **IRR `20,27%`**, **ROI 5 Thn `72,22%`**, **Payback `3,09 Thn`**.
  - **Model A Cost-Avoidance (`I0 = Rp180 Jt`)**: NPV `+Rp62,80 Jt`, IRR `22,13%`, ROI `80,56%`, Payback `3,00 Thn`.
- **Resource Levelling (Kapasitas `20 jam/mgg`)**:
  - Sebelum levelling: puncak `127%–171%` (`P-04` `34,2 jam @ W21`, `P-03` `30,8 jam @ W12`).
  - Setelah levelling: **semua personel `<= 19,8 jam/mgg` (`<= 99%`)** tanpa menggeser deadline `W24`.
- **Risk Register (6 Risiko)**: `3 HIGH` (`RSK-01` skor 16, `RSK-02` skor 16, `RSK-03` skor 15) + `3 MEDIUM` (`RSK-04` skor 12, `RSK-05` skor 9, `RSK-06` skor 12).
- **EVM Minggu 15 & Change Request `CR-01`**:
  - EVM W15: `BAC Rp165 Jt`, `PV Rp80,50 Jt`, `AC Rp75,00 Jt`, `EV Rp66,00 Jt`, **`SPI 0,82`**, **`CPI 0,88`**, **`EAC Rp187,5 Jt`**.
  - `CR-01` (CCB): **Approve Parsial** (Parametric Early Warning Fouling berbasis ΔP), tambahan `+Rp9 Jt` diserap Reserve (sisa `Rp6 Jt`), total pagu tetap `Rp180 Jt`, durasi tetap `24 Mgg`, **NPV naik `+Rp130,37 Jt → +Rp140,86 Jt`**, tambah `RSK-07 (Med 12)`.

---

## 2. Peta Folder & Deliverable di Workspace `manpro/`

| Folder / File | Fungsi | Status & Cara Buka |
|---|---|---|
| `mph-deck-rust/` | **Website Slide Presentasi Utama (Full Rust + WebAssembly v4.5)** — 4-Plane Fly-Through, 120–144Hz-ready inertial damping, super ringan | **Siap Pakai (Aktif)**. Jalankan `BUKA_PRESENTASI_RUST.bat` atau `mph-presentasi.exe` (port default `5176`). Tidak butuh Node.js/PowerShell. |
| `MPH-2026-01_Slide_Presentasi_RUST_Portable.zip` | Arsip portable siap kirim/pindah laptop versi Rust + WASM (`3,39 MB`) | Ekstrak lalu klik 2× `BUKA_PRESENTASI_RUST.bat`. |
| `mph-web/` | **Website Utama Lengkap (Master Detailed Project Plan)** — bukan untuk slide | **Utuh / Jangan Disentuh saat revisi slide**. Jalankan `BUKA_WEBSITE.bat` (port default `5175`). |
| `MPH-2026-01_Website_Portable.zip` | Arsip portable website utama (`3,95 MB`) | Ekstrak lalu klik 2× `BUKA_WEBSITE.bat`. |
| `mph-deck/` | Backup slide presentasi versi React 19 + Vite 6 + Tailwind v4 | Arsip backup: `MPH-2026-01_Slide_Presentasi_Portable.zip` (`15,4 MB`). |
| `MPH-2026-01_Integrated_Project_Plan_v1.0.md` | Dokumen Master Plan 5 Connected Deliverables | Sumber data utama. |
| `MPH-2026-01_Gantt_Chart_24_Minggu.pdf` & `.png` | Gantt Chart 24 Minggu HD (21 aktivitas WBS) | Tersedia juga untuk download & lightbox zoom di dalam web. |

---

## 3. Arsitektur Teknis & Desain Slide Presentasi (`mph-deck-rust/`)

### Arah Visual & UX
- **Gaya**: *Dark Atmospheric Contra Labs* (terinspirasi `contralabs.com/creative-intelligence-report-2026`), palet deep forest/ocean emerald `#02090a` / `#031418`, aksen Acid Lime `#b4ff6a`, Electric Cyan `#57ddff`, Butter Yellow `#fff981`. **Tanpa section terang/putih, tanpa grain overlay, tanpa kesan AI-slop.**
- **Tipografi Offline (`@fontsource/*` woff2 lokal)**: `Instrument Serif` (headline editorial), `Barlow Condensed` (angka & hero display), `Barlow` (body), `JetBrains Mono` (badge/data).
- **7 Bab Interaktif (`#ch-intro` s.d. `#ch-closing`)**:
  1. `ch-intro`: Optical Entrance Curtain + Hero `MICROPLASTIC HUNTER` + Executive Verdict (`Conditional GO` + 3 pilar spotlight).
  2. `ch-lab`: Portal 1 (`gate-01-optical-aperture`) → Interactive Filtration Lab 60fps Canvas (`Tanpa Filter 0%` ↔ `UF + Laser 90%`, `Debit Normal/Puncak`).
  3. `ch-plan`: Portal 2 (`gate-02-nanofiber-arch` + 3D Nanofiber Tunnel → Piranesi-Ando Aqueduct) → Charter 7 Milestones `M1–M7` + WBS 7 Fase + 24-Week Gantt + Critical Path + Zoom HD Lightbox.
  4. `ch-finance`: Portal 3 (`gate-03-cloud-ring` + `fg-clouds-left/right`) → 5-Year TCO Art-Masked Packed Bubbles (`Pilot Model B` / `Studi Digital`) → `fg-clouds-mid-band` → Full-Bleed Cash Flow What-If Simulator (`Model B/A`, `Pesimis/Moderat/Optimis`, `Replay`) + `fg-clouds-ribbon`.
  5. `ch-team`: Portal 4 (`gate-04-crystal-cavern-arch` + Swirling Hydro Vortex → Crystal Cavern) → 5 Portrait-Topped Team RACI Bars (`Ichsan`–`EXT-01`) + Resource Loading & Levelling Histogram (`Before` / `After <= 100%`).
  6. `ch-risk`: Risk Radar 5×5 + Art-Masked Severity Bars (`RSK-01–RSK-06`) + EVM Minggu 15 & Change Request `CR-01`.
  7. `ch-closing`: Portal 5 (`gate-05-prism-facets` → Sanctuary Prism) + Q&A Links + Download PDF/MD.
- **Shortcut Presenter**: `L` = Virtual Laser Pointer, `D` = Q&A Methodology Drawer (dengan tab pindah topik di dalam drawer), `Esc` = Tutup modal/drawer/laser.

### Struktur Kode Rust + WASM (`mph-deck-rust/`)
- `crates/mph-server/src/main.rs` → `mph-presentasi.exe` (`363 KB`): HTTP/1.1 server multi-thread 0-dependency, preloading seluruh `web/` ke RAM (`0 disk I/O`), MIME `application/wasm` & `image/webp`, tahan client disconnect.
- `crates/mph-frontend/src/`:
  - `lib.rs`: Entrypoint `#[wasm_bindgen(start)]`, single unified `requestAnimationFrame` loop dengan **delta-time exponential scroll damping (`1 - e^(-dt * 10.5)`)** siap 60/120/144Hz, **0 `clip-path` animasi** (murni GPU `scale3d`/`translate3d` + `opacity`), `IntersectionObserver` auto-pause canvas saat off-screen, GPU-only cursor/laser `translate3d`.
  - `data.rs`: Data statis terkunci `MPH-2026-01`.
  - `engine.rs`: Financial solver (NPV/IRR bisection/ROI/Payback), Resource Levelling solver (`<= 19,8 jam/mgg`), SVG & HTML fragment renderer.
  - `canvas.rs`: 3D Nanofiber Tunnel (`800×450`), Hydro Vortex (`800×450`), Filtration Lab PE/PP/PET particle physics, Hero & Closing ambient specks.
  - `sections.rs`: Layout 4-plane penuh (Plane 0 Far World → Plane 1 Midground Frame → Plane 2 UI → Plane 3 Foreground Depth-Gate).
- `web/assets/perf.css`: Mematikan `backdrop-filter: blur` berat agar GPU laptop bebas lag + layer compositor `.mph-gate`.
- `web/images/v4/`: 25 aset WebP ringan (6 world `1920×1080`, 5 portrait tim, 2 tekstur chart, 4 awan foreground, 8 depth-gate & midground framing RGBA).

### Catatan Penting Jika Ingin Edit & Build Ulang di Laptop Baru
1. **CSS Sticky Rule**: Jangan pernah ganti `overflow-x: clip` kembali ke `overflow-x: hidden` di `html/body/#root` — `overflow-x: hidden` memutus `position: sticky` di Chromium.
2. **Height Portal**: Selalu pakai inline `style="height:220vh;"` / `245vh` / `240vh` di `sections.rs` karena `tailwind.css` sudah terkompilasi statis.
3. **Prasyarat Build Rust WASM** (hanya perlu jika mau mengubah kode Rust; kalau cuma mau presentasi langsung klik `mph-presentasi.exe` saja):
   - `rustup target add wasm32-unknown-unknown`
   - `wasm-bindgen-cli` versi **`0.2.100`** (harus cocok dengan `wasm-bindgen = "=0.2.100"` di `Cargo.toml`)
   - Build server: `cargo build --release -p mph-server` → copy `target\release\mph-presentasi.exe` ke root `mph-deck-rust\`.
   - Build WASM: `cargo build --release --target wasm32-unknown-unknown -p mph-frontend` → `wasm-bindgen --target web --out-dir web\pkg --no-typescript target\wasm32-unknown-unknown\release\mph_frontend.wasm`.
   - Jika Windows GNU terganggu `TDM-GCC`/`MinGW` lama (`cannot find -lgcc_eh`), gunakan `.cargo/config.toml` (`-C link-self-contained=yes`) dan saring `TDM-GCC|MinGW` dari `$env:PATH` pada sesi build.

---

## 4. Checklist Pindah ke Laptop Baru
- [ ] Copy folder `c:\Users\Ibnu\Videos\manpro` (atau minimal kedua file `.zip` portable + `HANDOFF_ANTIGRAVITY_MANPRO.md` + `MPH-2026-01_Integrated_Project_Plan_v1.0.md`).
- [ ] **Tes langsung tanpa install apa pun**:
  - Presentasi: ekstrak `MPH-2026-01_Slide_Presentasi_RUST_Portable.zip` → klik 2× `BUKA_PRESENTASI_RUST.bat`.
  - Website Utama: ekstrak `MPH-2026-01_Website_Portable.zip` → klik 2× `BUKA_WEBSITE.bat`.
- [ ] **Sinkronkan Antigravity di laptop baru**: buka folder `manpro` di Antigravity laptop baru → paste prompt sinkronisasi di bagian paling atas file ini.
