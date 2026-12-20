# Panduan Co-Creation Video Fly-Through (`MPH-2026-01` v5 — Infinite Zoom Cinema)

Dokumen ini berisi **seluruh 7 klip video** (5 Portal Scroll-Scrub + 2 Ambient Loop) lengkap dengan pasangan gambar **First Frame** & **Last Frame** di folder `keyframes/` dan prompt siap salin untuk **Google Flow (Veo) / Kling / Runway**.

> [!TIP]
> **Alur Kerja 3 Langkah:**
> 1. Buka tool Video AI pilihanmu (misal **Google Flow / Veo** atau **Kling** → pilih mode **Frames to Video** / **First & Last Frame**, aspek rasio **16:9**, durasi **5–8 detik**, tanpa audio).
> 2. Upload gambar dari `mph-deck/co-creation/keyframes/`, tempel prompt di bawah, lalu simpan hasil `.mp4`-nya ke **`mph-deck/co-creation/raw-videos/`** dengan **nama file persis seperti di tabel**.
> 3. Klik kanan atau jalankan di PowerShell:
>    ```powershell
>    cd c:\Users\azrky\manpro\mph-deck
>    .\encode-videos.ps1
>    ```
>    Skrip akan otomatis mengonversi seluruh video menjadi **all-keyframe scrub-ready MP4** (0ms lag saat scroll), menyalin ke `public/videos/`, lalu otomatis me-rebuild & menyinkronkan ke **`mph-presentasi.exe`** (shortcut Desktop langsung aktif!).

---

## Peta 7 Klip & Nama File Wajib (`raw-videos/`)

| # | Nama File di `raw-videos/` | Jenis | First Frame (`keyframes/`) | Last Frame (`keyframes/`) | Target Durasi |
|---|---|---|---|---|---|
| 0 | `00-hero-intro.mp4` | Autoplay Loop | `kf-00-hero-optical.webp` | `kf-00-hero-optical.webp` *(sama agar loop mulus)* | 6–8 dtk |
| 1 | `01-hero-to-lab.mp4` | **Scroll-Scrub** Portal 1 | `kf-01a-optical-aperture.jpg` | `kf-01b-biolum-river.webp` | 6–8 dtk |
| 2 | `02-lab-to-plan.mp4` | **Scroll-Scrub** Portal 2 | `kf-02a-nanofiber-portal.jpg` | `kf-02b-aqueduct-cathedral.webp` | 6–8 dtk |
| 3 | `03-plan-to-finance.mp4` | **Scroll-Scrub** Portal 3 | `kf-02b-aqueduct-cathedral.webp` | `kf-03b-indigo-amber-clouds.jpg` | 6–8 dtk |
| 4 | `04-finance-to-team.mp4` | **Scroll-Scrub** Portal 4 | `kf-03b-indigo-amber-clouds.jpg` | `kf-04b-moss-jade-cavern.jpg` | 6–8 dtk |
| 5 | `05-risk-ambient.mp4` | Autoplay Loop | `kf-05-crimson-risk-chamber.jpg` | `kf-05-crimson-risk-chamber.jpg` *(sama agar loop mulus)* | 6–8 dtk |
| 6 | `06-risk-to-closing.mp4` | **Scroll-Scrub** Portal 5 | `kf-06a-prism-doors-closed.jpg` | `kf-06b-aurora-sanctuary.jpg` | 6–8 dtk |

---

## Prompt Sinematik Siap Salin (Per Klip)

### Clip 00 — `00-hero-intro.mp4` (Autoplay Hero Loop · Abyssal Optical Teal)
- **First Frame**: `kf-00-hero-optical.webp`
- **Last Frame**: `kf-00-hero-optical.webp` *(seamless loop)*
- **Prompt**:
  ```text
  Slow hypnotic seamless loop, static locked camera with ultra-gentle breathing drift. Luminous microscopic cyan and acid-lime bokeh particles float lazily across dark abyssal teal water while delicate optical light reflections shimmer slowly along the glass lens curvature. Zero camera cuts, zero sudden motion, smooth dark atmospheric A24 cinema lighting, 16:9 widescreen.
  ```

---

### Clip 01 — `01-hero-to-lab.mp4` (Scroll-Scrub Portal 1 · Optical Aperture → Bioluminescent Canyon)
- **First Frame**: `kf-01a-optical-aperture.jpg`
- **Last Frame**: `kf-01b-biolum-river.webp`
- **Prompt**:
  ```text
  Single unbroken continuous forward dolly-zoom infinite-zoom shot along the dead-center 50% optical axis. Camera glides smoothly straight forward into and through the glowing circular glass 0.1-micron optical aperture ring; the dark obsidian glass rim rushes past the edges of the frame as glowing cyan and acid-lime microscopic bokeh trails streak outward, seamlessly emerging into the tranquil bioluminescent cyan-emerald canyon river valley. Zero cuts, zero camera shake, steady linear speed, dark atmospheric cinema realism, 16:9.
  ```

---

### Clip 02 — `02-lab-to-plan.mp4` (Scroll-Scrub Portal 2 · Nanofiber Membrane → Aqueduct Cathedral)
- **First Frame**: `kf-02a-nanofiber-portal.jpg`
- **Last Frame**: `kf-02b-aqueduct-cathedral.webp`
- **Prompt**:
  ```text
  Single unbroken continuous forward infinite-zoom fly-through centered on the vanishing point. Camera dives smoothly straight through the luminous woven nanofiber ultrafiltration membrane tunnel; delicate translucent cyan and acid-lime strands part and sweep past the lens in deep volumetric mist, seamlessly opening out into the monumental dark obsidian-teal architectural aqueduct cathedral with towering stone columns. Zero cuts, steady smooth camera speed, painterly photorealism, 16:9.
  ```

---

### Clip 03 — `03-plan-to-finance.mp4` (Scroll-Scrub Portal 3 · Aqueduct → Midnight Indigo-Amber Cloud Abyss)
- **First Frame**: `kf-02b-aqueduct-cathedral.webp`
- **Last Frame**: `kf-03b-indigo-amber-clouds.jpg`
- **Prompt**:
  ```text
  Single unbroken continuous forward ascending fly-through shot. Camera glides straight forward down the central corridor of the dark obsidian-teal stone aqueduct and ascends smoothly out through the far archway into a vast midnight-indigo nocturnal cloud abyss; towering backlit dark cumulus clouds part gracefully left and right revealing warm molten amber-gold and subtle acid-lime light shafts glowing through starry mist. Zero cuts, smooth linear dolly motion, dark atmospheric editorial aesthetic, 16:9.
  ```

---

### Clip 04 — `04-finance-to-team.mp4` (Scroll-Scrub Portal 4 · Cloud Abyss → Deep Moss-Jade Crystal Cavern)
- **First Frame**: `kf-03b-indigo-amber-clouds.jpg`
- **Last Frame**: `kf-04b-moss-jade-cavern.jpg`
- **Prompt**:
  ```text
  Single unbroken continuous forward infinite-zoom descent. Camera dives smoothly through the glowing center opening of the midnight-indigo amber clouds, transitioning through a luminous swirling bioluminescent mist vortex and emerging effortlessly inside a serene deep moss-jade subterranean crystal cavern with towering dark-emerald mineral columns, bioluminescent moss arches, and a mirror-still dark jade water pool. Zero cuts, steady smooth forward momentum, cinematic realism, 16:9.
  ```

---

### Clip 05 — `05-risk-ambient.mp4` (Autoplay Loop · Crimson-Obsidian Telemetry Chamber)
- **First Frame**: `kf-05-crimson-risk-chamber.jpg`
- **Last Frame**: `kf-05-crimson-risk-chamber.jpg` *(seamless loop)*
- **Prompt**:
  ```text
  Slow hypnotic seamless loop, locked tripod architectural shot. Inside the dark crimson-obsidian basalt chamber, ultra-thin ruby-crimson and warm amber-gold volumetric laser calibration planes pulse softly while delicate dark mist drifts horizontally across the shallow mirror-still water floor. Calm, brooding minimalism, zero camera cuts, zero flicker, 16:9.
  ```

---

### Clip 06 — `06-risk-to-closing.mp4` (Scroll-Scrub Portal 5 · Opening Prism Doors → Aurora Sanctuary)
- **First Frame**: `kf-06a-prism-doors-closed.jpg`
- **Last Frame**: `kf-06b-aurora-sanctuary.jpg`
- **Prompt**:
  ```text
  Single unbroken continuous forward cinema shot inspired by grand sanctuary doors swinging open. Monumental dark-obsidian and faceted smoked-crystal double doors swing smoothly and symmetrically wide open outward as the camera glides straight forward across the wet dark stone threshold; radiant acid-lime and electric-cyan aurora light floods in, revealing the vast mirror-calm nocturnal Aurora Clean-Water Sanctuary horizon and crystal prism arches. Zero cuts, majestic steady pace, dark twilight elegance, 16:9.
  ```

---

## Catatan Ukuran & Performa GitHub Pages
- Skrip `encode-videos.ps1` mengoptimalkan semua 5 klip *scroll-scrub* menjadi **720p 30fps All-Intra (`-g 1`, tanpa B-frames, tanpa audio, `+faststart`)** agar tiap gerak scroll melompat presisi ke frame mana pun dalam **< 4 ms** di Chrome, Edge, dan Safari, dengan target total seluruh 7 klip sekitar **18–28 MB**.
- Kamu tidak harus melengkapi 7 klip sekaligus—kalau baru selesai 1 atau 2 klip, langsung jalankan `.\encode-videos.ps1` dan klip yang sudah ada akan langsung aktif, sementara portal lain tetap otomatis menampilkan fallback *multi-plane GSAP Focal Zoom* yang mulus!
