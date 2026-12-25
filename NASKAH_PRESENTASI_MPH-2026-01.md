# Naskah Presentasi Lisan — Microplastic Hunter (`MPH-2026-01`)

- **Mata Kuliah:** Manajemen Proyek 2026/2027 (Telkom University Jakarta)
- **Kelompok:** Kelompok 5 Project (Muh. Ichsan Salam, Salwa Niko Agustine, Balqis Safira Putri, Malika Putri Rizani)
- **Dosen Pengampu (`STC-01`):** Dr. I Ketut Agung Enriko, S.T., M.Sc.
- **Sponsor (`SPN-01`):** Dinas Lingkungan Hidup (DLH) / Pengelola Air Limbah Regional
- **Link Slide Live (bisa dibuka dari HP untuk latihan):** https://azurakey07-ux.github.io/microplastic-hunter/presentasi/
- **Estimasi Durasi:** ± 8,5 menit (± 1.180 kata lisan, nyaman di rentang 7–10 menit)
- **Alur Operator Slide:** Gulir lurus ke bawah dari **Bab 01 sampai Bab 07** agar seluruh 5 portal *Infinite Zoom* berjalan maju tanpa perlu loncat mundur. Tekan `L` bila butuh laser pointer virtual, dan tekan `D` (atau klik ikon `?`) untuk membuka catatan rumus Q&A saat sesi tanya jawab.

---

## Panduan Pemahaman Cepat per Slide (Wajib Dipahami Sebelum Maju)

Bagian ini bukan untuk dibaca mentah-mentah di depan kelas, melainkan pegangan supaya kamu paham **inti logika tiap layar** saat menjelaskan atau menjawab pertanyaan dosen tanpa panik.

| Slide / Bab | Apa yang Tampil di Layar | Inti Utama yang Harus Kamu Paham | Kapan Klik Tab 1-Klik (*Golden Tab*)? |
| :--- | :--- | :--- | :--- |
| **Bab 01A — Hero** | Layar pembuka judul *Microplastic Hunter* + identitas Telkom University Jakarta. | Cukup untuk salam pembuka dan memperkenalkan topik proyek `MPH-2026-01`. | Tidak perlu klik; gulir turun ke 01B. |
| **Bab 01B — Executive Review** *(Golden Slide #1)* | Tabel 4 baris (`Problem → Solution → Targets → Verdict`), 4 angka KPI, 3 pilar kendali, dan strip foto 5 personel. | Langsung kunci kesan dosen di menit pertama: proyek ini **100% konseptual & simulasi digital (tanpa alat fisik)**, durasi **24 minggu**, pagu **Rp180 Jt**, dan berstatus **Conditional GO** (syarat 3 gerbang: data polimer W8, review `EXT-01` W12–W22, disiplin non-fisik). | Klik **`Gantt & Milestone`** di kanan atas untuk langsung menampilkan Gantt Chart 24 minggu + 7 Milestone (`M1–M7`) beserta jalur kritis & `Zoom HD Gantt (21 WBS)`. Klik salah satu dari 3 pilar kalau mau menyorot sambil bicara. |
| **Bab 02 — Filtration Lab & Scope** *(Golden Slide #2)* | Grid 4 baris `Problem → Solution`, simulasi filtrasi 60fps, kolom `In-Scope / Out-of-Scope`, dan tabel 3 alternatif `WBS 3.1`. | Pahami 2 hal: **(1)** Kenapa pilih `Pre-Filter + UF 0,1 µm`? Karena Sand/GAC cuma 60–72% (lolos partikel halus), sedangkan RO > 95% tapi energi & biayanya terlalu mahal. **(2)** Kenapa Lab 90%/86% tapi finansial 85%? Karena 90% itu membran bersih, 86% debit puncak, lalu dikunci konservatif **≥ 85%** sepanjang siklus operasi yang ada *fouling*. | Klik **`Tanpa Filter (0%)`** → **`UF + Laser`** → **`Debit Puncak`** saat demo. Klik **`Arsitektur 5-Layer (HLD)`** jika ingin menunjukkan alur 5 lapis + contoh JSON telemetri virtual (`WBS 3.3 & 4.2`). |
| **Bab 03 — Charter, WBS & Gantt** | `03A` 7 Milestone `M1–M7`, `03B` 7 Fase & 21 Aktivitas WBS (`Rp165 Jt`), `03C` Gantt Chart 24 minggu + jalur kritis. | Proyek berjalan **14 Sep 2026 – 28 Feb 2027**. Fase termahal adalah **Fase 4 Simulasi Digital (Rp52 Jt)**. Jalur kritis 10 aktivitas (`1.1 → 7.2`) tidak punya kelonggaran (*zero slack*). `WBS 6.2` (`Rp6 Jt`) adalah kontrak *fixed-fee* `EXT-01` (0 jam internal; supervisi PM dicatat di `6.1, 6.3, 7.1`). | Klik **`Sorot Jalur Kritis`** saat presentasi. Klik **`Ringkasan Charter`**, **`Peta 21 WBS (1 Layar)`**, atau **`Zoom HD Gantt`** bila dosen minta detail. |
| **Bab 04A — Cost & 5-Year TCO** | Kiri menampilkan rincian biaya + total pagu aktif, kanan menampilkan *packed bubbles* 5-Year TCO, dan bawahnya jembatan ke Cash Flow (ketiganya ikut berubah saat toggle diklik). | **Paling sering ditanyakan dosen:** bedakan 2 lensa! **Lensa 1 (Nyata, default)** = pagu proyek studi kita **Rp180 Jt** (`OPEX Rp139 Jt + CAPEX Digital Rp26 Jt + Reserve Rp15 Jt`); ditambah Cloud 5 thn `Rp30 Jt` menjadi **5-Year TCO Studi Rp210 Jt**. **Lensa 2 (Simulasi `WBS 5.2`)** = kajian pra-investasi pilot IPAL (`CAPEX Rp450 Jt + OPEX 5 thn Rp275 Jt + Reserve 10% Rp80,56 Jt` = **TCO Rp805,56 Jt**). Bukan belanja alat sekarang. | Layar default langsung di **`Studi Digital (Rp180 Jt · TCO Rp210 Jt)`** saat menjelaskan Lensa 1, lalu klik 1× **`Pilot Model B (TCO Rp805,56 Jt)`** saat masuk Lensa 2. |
| **Bab 04B — Cash Flow & 7A** *(Golden Slide #3)* | Kurva arus kas kumulatif `Y0–Y5`, tombol Model `B/A`, skenario `Pesimis/Moderat/Optimis`, dan 4 metrik (`NPV`, `IRR`, `ROI`, `Payback`). | Manfaat tahunan bukan dari jual air, melainkan **penghematan denda/remediasi & perawatan IoT (~Rp210 Jt/thn) dikurangi OPEX Rp55 Jt/thn** (`Net CF Rp135–175 Jt/thn`, `r = 10%`). Baseline Moderat 85%: **NPV +Rp130,37 Jt, IRR 20,27%, ROI 72,22%, PBP 3,09 thn**. Pesimis 72% rugi (`-Rp57,66 Jt`) karena di bawah *break-even* `~78–80%`, sehingga studi simulasi dan peringatan dini *fouling* perlu tuntas lebih dulu. | Klik **`Pesimis (72%)`** lalu kembali ke **`Moderat (85%)`**. Jika dosen tanya proses hitung (*Slide 7A*), klik 1× **`Rumus & Tabel PV (7A)`** — tabel Y0–Y5 dan substitusi rumus langsung tampil dinamis. |
| **Bab 05A — Organisasi & RACI** *(Golden Slide #4)* | 5 kolom foto studio (`Ichsan, Salwa, Balqis, Malika, EXT-01`), detail pemegang `A`, dan strip Non-SDM Digital `Rp41 Jt`. | Total tim **5 personel** (4 mahasiswa 1.172 jam + `EXT-01` *PT Tirta Enviro Konsultan*). Prinsip Slide 15 dosen: **tepat 1 huruf `A` per baris**, tersebar ke spesialis + Sponsor (`21/21 WBS`: Tim 18 + `SPN-01` 3 di `1.1, 1.2, 7.2`), dan pembuat dashboard (`P-03` di `4.3`) dipisah dari penguji (`P-04` di `4.4`). | Klik **`Struktur Org & Matriks RACI`** saat dosen ingin melihat bagan hierarki 3 tingkat atau seluruh tabel RACI 21 WBS. |
| **Bab 05B — Resource Loading & Smoothing** | Histogram mingguan 24 minggu, garis batas **20 jam/mgg**, rumus `Utilization`, dan toggle `Before / After`. | Sebelum penyeimbangan, beban memuncak di `127%–171%` (`P-03` 30,8 jam @ W12–14, `P-04` 34,2 jam @ W21). Dengan **Resource Levelling & Smoothing**, tugas non-kritis digeser dalam batas *free float* (`4.1` ke W15, `5.2` ke W19–20) sehingga beban rata **≤ 19,8 jam/mgg (≤ 99%)** tanpa menggeser tenggat W24. | Mulai di **`Before Levelling`** (tunjukkan batang merah), lalu klik **`After Levelling (<= 100%)`**. |
| **Bab 06A & 06B — Risk 5×5, EVM & CR-01** *(Golden Slide #5)* | Matriks risiko `5×5` + indeks 6 risiko terbaca sekaligus (`3 High, 3 Medium`); di bawahnya tab `EVM Week 15` dan `Change Request CR-01`. | 3 risiko *High*: `RSK-01` (bias polimer), `RSK-02` (telat review `EXT-01`), `RSK-03` (konvergensi simulasi). **EVM W15 & CR-01 adalah 2 skenario kendali independen:** di EVM W15 (`SPI 0,82`, `CPI 0,88`, `EAC Rp187,5 Jt`), pelepasan reserve menekan **`TCPI = 0,94`** (< 1, realistis pulih); di CR-01, opsi Full Deep Learning FTIR ditolak (`+2 mgg → 26 mgg`), sedangkan opsi parsial **ΔP** (`+Rp9 Jt` dari reserve, sisa `Rp6 Jt`) menjaga pagu Rp180 Jt & 24 mgg sekaligus menaikkan NPV ke **`+Rp140,86 Jt`**. | Klik 1 risiko di indeks bawah, lalu di `06B` jelaskan `EVM Week 15` dan klik **`Change Request CR-01`**. |
| **Bab 07 — Penutup, UAT & Rubrik 7/7** | `5 Poin Kesimpulan`, tombol `7 / 7 Rubric Compliance Passed`, 5 tautan deliverable, dan unduhan PDF/Master Plan. | Tekankan bahwa seluruh 5 deliverable saling mengunci (*One Project, Five Connected Deliverables*) dan 100% lolos rubrik tugas besar. | Biarkan di **`5 Poin Kesimpulan`** saat menutup. Klik **`Kriteria Sukses & UAT`** (`OBJ-01–06`) atau **`7 / 7 Rubric Compliance Passed`** jika diminta bukti kepatuhan saat Q&A. |

---

## Ringkasan Pembagian Waktu & Pembicara

| Waktu | Pembicara | Peran di Proyek | Bagian Slide |
| :--- | :--- | :--- | :--- |
| `00:00 – 01:30` | **Muh. Ichsan Salam** (`P-01`) | Project Manager | Bab 01 — Pembukaan, Batas Scope & Keputusan *Conditional GO* |
| `01:30 – 03:30` | **Salwa Niko Agustine** (`P-02`) | Process Lead | Bab 02 & 03 — Demo *Filtration Lab*, 3 Alternatif WBS 3.1, Charter & Gantt 24 Minggu |
| `03:30 – 05:30` | **Malika Putri Rizani** (`P-04`) | Cost, Risk & QA Lead | Bab 04 — 2 Lensa Evaluasi, Anggaran Rp180 Jt, 5-Year TCO & *What-If Cash Flow* |
| `05:30 – 07:45` | **Balqis Safira Putri** (`P-03`) | IoT & Simulation Lead | Bab 05 & 06 — Tim 5 Personel, RACI 21/21, *Resource Levelling*, Risk 5×5, EVM W15 & CR-01 |
| `07:45 – 08:30` | **Muh. Ichsan Salam** (`P-01`) | Project Manager | Bab 07 — Penutup 5 *Connected Deliverables* & Pengantar Sesi Q&A |

---

## Bagian 1 — Pembukaan & Keputusan *Conditional GO* (`00:00 – 01:30`)

**Pembicara:** Muh. Ichsan Salam (`P-01` · Project Manager)

> **[Cue Slide]** Layar dimulai di **Bab 01 Hero (`Microplastic Hunter`)**. Biarkan visual layar penuh tampil beberapa detik saat menyapa dosen dan audiens.

Selamat pagi Bapak Dr. I Ketut Agung Enriko dan teman-teman sekalian. Kami dari Kelompok 5 akan mempresentasikan rencana proyek **MPH-2026-01: Microplastic Hunter**.

Masalah yang kami angkat cukup konkret. Sebagian besar IPAL komunal masih dirancang untuk menyaring sedimen kasar, sehingga partikel mikroplastik di bawah 5 milimeter, seperti PE, PP, dan PET, lolos begitu saja ke badan sungai. Masalahnya, kalau Dinas Lingkungan Hidup langsung membeli dan memasang alat filtrasi fisik tanpa kajian matang, risiko salah dimensi dan pemborosan anggaran terlalu besar.

Karena itu, kami membatasi ruang lingkup proyek ini secara ketat. Seluruh pekerjaan kami 100 persen konseptual dan simulasi digital. Tidak ada fabrikasi alat fisik, tidak ada belanja hardware, dan tidak ada uji lab basah.

> **[Cue Slide]** Gulir perlahan ke **Bab 01B (`Ringkasan Eksekutif: Conditional GO`)**. Arahkan perhatian ke tabel 4 baris Executive Summary, 4 angka utama, dan strip 5 personel di bawahnya. *(Jika ingin langsung menunjukkan jadwal & milestone di bagian pertama sesuai arahan dosen, klik 1× tombol **`Gantt & Milestone`** di kanan atas — tersedia Gantt 24 minggu, sorot jalur kritis, klik gerbang `M1–M7`, dan `Zoom HD Gantt (21 WBS)`).*

Dari sisi hasil akhir, studi ini kami rekomendasikan dengan status **Conditional GO**. Proyek berjalan selama 24 minggu, mulai 14 September 2026 sampai 28 Februari 2027, dengan pagu terkunci Rp180 juta. Di dalamnya sudah termasuk Rp165 juta untuk 21 aktivitas WBS dan Rp15 juta *contingency reserve*.

Pada lensa kelayakan pilot IPAL lima tahun, proyeksi 5-Year TCO berada di Rp805,56 juta, dengan NPV positif Rp130,37 juta, IRR 20,27 persen, dan masa balik modal 3,09 tahun pada tingkat diskonto 10 persen. Kenapa statusnya *conditional*? Karena ada tiga gerbang yang harus dijaga: penguncian data polimer di Minggu 8, penyelesaian review eksternal oleh EXT-01, dan disiplin ruang lingkup non-fisik sampai Minggu 24.

Bagaimana mekanisme filtrasi yang kami simulasikan dan jadwal kerjanya, akan dilanjutkan oleh Salwa.

---

## Bagian 2 — *Live Filtration Lab*, 3 Alternatif & Jadwal 24 Minggu (`01:30 – 03:30`)

**Pembicara:** Salwa Niko Agustine (`P-02` · Process Lead)

> **[Cue Slide]** Gulir menembus **Portal 1 (Optical Aperture)** menuju **Bab 02 (`Uji Filtrasi Optik & Membran UF`)**. Posisi awal lab menyala di `UF + Laser` dan `Debit Normal`.

Oke, terima kasih Ichsan. Untuk menguji konsep teknisnya sebelum masuk ke tahap fisik, kami membangun simulasi filtrasi bertingkat di layar ini.

> **[Cue Slide]** Klik tombol **`Tanpa Filter (0%)`** selama 3 detik agar partikel lolos penuh, lalu klik kembali **`UF + Laser`**, dan klik **`Debit Puncak`** (90% → 86%). *(Opsional saat menjelaskan arsitektur sensor: klik tab **`Arsitektur 5-Layer (HLD)`** di kanan atas).*

Saat sistem dimatikan, seluruh partikel mikroplastik langsung lewat menuju outlet sungai. Begitu konfigurasi kami aktifkan, sensor laser optik di sisi kiri mendeteksi sebaran partikel secara virtual, lalu membran ultrafiltrasi 0,1 mikrometer menahan partikel di sisi kanan. Pada kondisi membran bersih dan debit normal, penyisihan mencapai 90 persen. Saat debit dinaikkan ke beban puncak, angkanya turun ke 86 persen.

Supaya hitungan finansial nanti tetap konservatif, angka simulasi membran bersih ini kami kunci di batas desain minimal 85 persen sebagai baseline siklus operasi yang sudah memperhitungkan *fouling* berkala.

Di bagian bawah lab ini juga terangkum perbandingan tiga alternatif teknologi dari WBS 3.1. Sand Filter dan GAC memang murah, tetapi penyisihannya untuk partikel di bawah 100 mikrometer baru di kisaran 60 sampai 72 persen. Reverse Osmosis bisa menembus di atas 95 persen, namun tekanan pompa, energi, dan CAPEX-nya terlalu berat untuk IPAL komunal. Pilihan kami jatuh pada alternatif kedua, yaitu *pre-filter* mekanis ditambah membran UF 0,1 mikrometer sebagai titik tengah yang paling masuk akal.

> **[Cue Slide]** Gulir menembus **Portal 2 (Nanofiber)** menuju **Bab 03 (`Charter, WBS & Gantt`)** berlatar hijau olive. *(Tab **`Ringkasan Charter`** & **`Peta 21 WBS (1 Layar)`** siap diklik kapan saja bila dosen ingin melihat detail)*. Klik singkat salah satu milestone (`M4`/`M5`), lalu tekan **`Sorot Jalur Kritis`** pada Gantt Chart.

Seluruh kajian itu terikat pada Project Charter yang disahkan 14 September 2026 dengan tujuh gerbang milestone M1 sampai M7. Strukturnya kami pecah menjadi 7 fase dan 21 aktivitas WBS senilai Rp165 juta, dengan alokasi terbesar Rp52 juta pada Fase 4 pemodelan dan simulasi digital.

Jika tombol jalur kritis kita nyalakan, terlihat lintasan tanpa kelonggaran dari WBS 1.1 sampai serah terima M7 di Minggu 24. Aktivitas paralel di Fase 6 untuk review konsultan eksternal EXT-01 berjalan dengan kontrak *fixed-fee* Rp6 juta dan tidak menahan jalur kritis utama. Untuk rincian anggaran dan perhitungan kelayakan finansialnya, saya serahkan ke Malika.

---

## Bagian 3 — 2 Lensa Biaya, 5-Year TCO & *What-If Cash Flow* (`03:30 – 05:30`)

**Pembicara:** Malika Putri Rizani (`P-04` · Cost, Risk & QA Lead)

> **[Cue Slide]** Gulir menembus **Portal 3 (Cloud Ring)** menuju **Bab 04A (`Anggaran Studi & 5-Year TCO`)**. Layar otomatis terbuka di **`Studi Digital (Rp180 Jt · TCO Rp210 Jt)`** (tampak jelas judul kiri **Pagu Proyek Studi: Rp180 Jt** = Rp139 Jt + Rp26 Jt + Rp15 Jt, ditambah Cloud Rp30 Jt = TCO Rp210 Jt). Saat masuk paragraf Lensa Kedua, klik 1× **`Pilot Model B (TCO Rp805,56 Jt)`** agar rincian kiri, gelembung kanan, dan baris bawah otomatis berubah ke `Rp450 Jt + Rp275 Jt + Rp80,56 Jt`.

Lanjut dari jadwal tadi, sebelum masuk ke grafik arus kas, satu hal perlu kami pisahkan tegas di awal supaya angkanya tidak tertukar. Ada dua lensa evaluasi di proyek ini.

Lensa pertama adalah anggaran proyek studi nyata kita selama 24 minggu, yaitu **Rp180 juta** seperti terlihat di sisi kiri layar. Rinciannya, 77,2 persen atau Rp139 juta merupakan OPEX tim 4 mahasiswa, riset, komputasi, dan jasa konsultan EXT-01. Kemudian 14,4 persen atau Rp26 juta adalah CAPEX aset digital untuk CAD, engine simulasi, dan dashboard. Sisanya 8,3 persen atau Rp15 juta disimpan sebagai *contingency reserve*. Bila ditambah estimasi biaya cloud lima tahun sebesar Rp30 juta, total 5-Year TCO studi digital ada di Rp210 juta.

*(Klik toggle **`Pilot Model B (TCO Rp805,56 Jt)`**)* Lensa kedua adalah objek simulasi pra-investasi pilot IPAL pada WBS 5.2, bukan belanja alat saat ini. Dengan estimasi CAPEX pilot Rp450 juta, OPEX operasional lima tahun Rp275 juta atau Rp55 juta per tahun, dan cadangan 10 persen sebesar Rp80,56 juta, total 5-Year TCO pilot berada di Rp805,56 juta.

> **[Cue Slide]** Gulir ke **Bab 04B (`Cumulative Cash Flow & Kelayakan`)**. Baseline aktif di **`Model B (Pilot 450Jt)`** dan **`Moderat (85%)`**. Klik **`Pesimis (72%)`** lalu kembali ke **`Moderat (85%)`**. *(Jika dosen meminta langkah hitung sesuai Slide 7A, klik 1× tab **`Rumus & Tabel PV (7A)`**).*

Sekarang kita lihat kurva arus kas kumulatif Tahun 0 sampai Tahun 5 pada *discount rate* 10 persen. Perlu dicatat, manfaat tahunan di Model B dihitung dari *cost-avoidance* remediasi, pencegahan denda baku mutu, dan efisiensi perawatan berbasis IoT (bukan dari penjualan air). Rata-rata manfaat kotornya Rp210 juta per tahun, lalu dikurangi OPEX operasional Rp55 juta per tahun, sehingga arus kas bersih tumbuh bertahap dari Rp135 juta di Tahun 1 sampai Rp175 juta di Tahun 5.

Pada skenario moderat 85 persen, proyek menghasilkan NPV positif Rp130,37 juta, IRR 20,27 persen atau dua kali *hurdle rate* 10 persen, ROI 72,22 persen, dan balik modal di 3,09 tahun.

Lalu bagaimana kalau kondisi memburuk? Saat saya klik skenario pesimis di efisiensi 72 persen, angkanya langsung jatuh ke NPV minus Rp57,66 juta dengan IRR 5,41 persen. Di situ terlihat titik *break-even* efisiensi berada di kisaran 78 sampai 80 persen. Justru karena di bawah 80 persen investasi fisik bisa rugi, studi simulasi dan peringatan dini *fouling* harus beres lebih dulu sebelum DLH mengeluarkan belanja alat. Sementara pada lensa Model A untuk penghematan biaya studi Rp180 juta sendiri, NPV tetap positif Rp62,80 juta dengan balik modal tepat 3 tahun.

Bagaimana tim ini dibagi agar beban kerjanya realistis dan risikonya terkendali, akan dijelaskan oleh Balqis.

---

## Bagian 4 — Organisasi, RACI, *Resource Levelling*, Risk, EVM & CR-01 (`05:30 – 07:45`)

**Pembicara:** Balqis Safira Putri (`P-03` · IoT & Simulation Lead)

> **[Cue Slide]** Gulir menembus **Portal 4 (Hydro Vortex)** menuju **Bab 05A (`Kontribusi Tim & Distribusi Accountable`)**. Klik potret **`P-03 Balqis`** dan **`EXT-01`**, atau klik tab **`Struktur Org & Matriks RACI`** jika dosen meminta melihat bagan organisasi & tabel penuh 21 WBS.

Kalau tadi Malika sudah bahas sisi biaya, sekarang saya masuk ke pembagian tim dan beban kerjanya. Proyek ini dijalankan oleh 5 personel: 4 anggota internal tim dengan total 1.172 jam kerja, ditambah 1 reviewer eksternal independen, yaitu PT Tirta Enviro Konsultan sebagai EXT-01 dengan SLA di Minggu 17 sampai 22.

Dalam matriks RACI, kami memastikan hanya ada tepat satu pemegang huruf **A** atau *Accountable* pada setiap baris aktivitas, dan kewenangannya tersebar ke spesialis, bukan menumpuk di Project Manager. Seluruh 21 aktivitas WBS terpetakan penuh: 18 aktivitas dipegang tim inti (P-01 lima aktivitas, P-02 empat, P-03 empat, dan P-04 lima), sedangkan 3 aktivitas gerbang strategis (1.1 Kickoff, 1.2 Charter, dan 7.2 Handover) dipegang langsung oleh Sponsor DLH. Kami juga memisahkan pembuat dan penguji: dashboard dibangun oleh saya di WBS 4.3, tetapi pengujiannya dipegang independen oleh Malika di WBS 4.4.

> **[Cue Slide]** Gulir ke **Bab 05B (`Resource Loading & Levelling`)**. Biarkan di **`Before Levelling`** (tunjukkan puncak merah di atas garis 20 jam/mgg pada `P-03` 30,8 jam dan `P-04` 34,2 jam), lalu klik **`After Levelling (<= 100%)`**.

Sebelum penyeimbangan beban, keempat anggota tim mengalami *overallocation* di atas batas kapasitas 20 jam per minggu, dengan puncak 154 persen pada saya di Minggu 12 sampai 14 dan 171 persen pada Malika di Minggu 21. Setelah kami terapkan *Resource Levelling* dan *Smoothing*, seluruh batang turun rapi di bawah atau sama dengan 19,8 jam per minggu atau maksimal 99 persen. Kuncinya ada pada pemanfaatan *free float* aktivitas non-kritis, misalnya meratakan porsi WBS 4.1 ke celah Minggu 15 dan WBS 5.2 ke Minggu 19 sampai 20, sehingga tenggat Minggu 24 tidak bergeser sama sekali.

> **[Cue Slide]** Gulir ke **Bab 06A (`Risk Radar 5×5 & Mitigasi`)**. Klik singkat pin **`RSK-01`** atau **`RSK-03`**, lalu gulir ke **Bab 06B** (`EVM Week 15` aktif, kemudian klik tab **`Change Request CR-01`**).

Masuk ke pengendalian risiko di Bab 6, kami memetakan 6 risiko utama: 3 berstatus *High* (RSK-01 bias data polimer, RSK-02 keterlambatan review EXT-01, dan RSK-03 konvergensi simulasi) serta 3 berstatus *Medium* (RSK-04 sampai RSK-06).

Sebagai bonus kendali proyek, kami menyiapkan dua skenario simulasi yang berdiri independen. Pertama, pada Earned Value Analysis Minggu 15, ketika EV berada di Rp66 juta dibanding PV Rp80,5 juta dan AC Rp75 juta, tercatat SPI 0,82 dan CPI 0,88 dengan proyeksi EAC Rp187,5 juta. Namun dengan pelepasan terukur *contingency reserve* menuju plafon Rp180 juta, nilai TCPI turun ke 0,94. Angka di bawah 1,0 menunjukkan pemulihan masih realistis lewat *fast-tracking* paralel WBS 4.3 dan 5.1 serta pembekuan fitur kosmetik.

Kedua, pada simulasi Change Request CR-01 di Minggu 13, Sponsor meminta tambahan fitur prediksi *fouling* berbasis ML dan simulasi sensor FTIR. Change Control Board menolak versi penuh *Deep Learning* dan FTIR karena memundurkan jadwal 2 minggu ke Minggu 26 dan menaikkan RSK-03 menjadi skor 20 *Critical*. Sebagai jalan tengah, CCB menyetujui secara parsial modul *Parametric Early Warning Fouling* berbasis beda tekanan atau delta P. Tambahan biayanya Rp9 juta diserap penuh dari *contingency reserve* sehingga sisa cadangan masih Rp6 juta, pagu tetap Rp180 juta, durasi tetap 24 minggu, risiko baru RSK-07 tercatat di level Medium skor 12, dan NPV Model B justru naik dari Rp130,37 juta menjadi Rp140,86 juta.

Saya kembalikan ke Ichsan untuk menutup presentasi.

---

## Bagian 5 — Penutup & Pengantar Q&A (`07:45 – 08:30`)

**Pembicara:** Muh. Ichsan Salam (`P-01` · Project Manager)

> **[Cue Slide]** Gulir menembus **Portal 5 (Opening Sanctuary Doors)** menuju **Bab 07 (`Siap Menjadi Dasar Keputusan Investasi DLH`)**. Tampilan default langsung menampilkan **`5 Poin Kesimpulan`**. *(Untuk Q&A, tersedia tab **`Kriteria Sukses & UAT`** serta tombol **`7 / 7 Rubric Compliance Passed`**).*

Kalau kita tarik garis lurus dari awal sampai akhir, seluruh angka dari Project Charter, WBS dan Gantt 24 minggu, 5-Year TCO dan Cash Flow, RACI dan *Resource Levelling*, sampai Risk Register, EVM, dan CR-01 saling terhubung dalam satu baseline yang konsisten.

Dengan ruang lingkup 100 persen konseptual non-fisik dan seluruh 7 kriteria rubrik terpenuhi, studi Microplastic Hunter siap menjadi dasar keputusan investasi tahap lanjutan bagi Dinas Lingkungan Hidup.

Sekian presentasi dari Kelompok 5. Kami persilakan Bapak dosen dan rekan-rekan apabila ada pertanyaan atau tanggapan. Terima kasih.

---

## Lampiran — *Cheat-Sheet* Jawaban Cepat 9 Pertanyaan Jebakan Dosen

> **Tips Operator saat Q&A:** Tekan tombol **`D`** di keyboard (atau klik tombol **`?`** di pojok kanan tiap grafik) lalu pilih tab **`CH 01` – `CH 07`** sesuai pertanyaan dosen agar rumus dan tabel pendukung langsung tampil di layar.

| # | Pertanyaan Jebakan Dosen | Jawaban Singkat & Tegas | Penjawab Utama & Tab Slide (`D`) |
| :---: | :--- | :--- | :--- |
| **1** | *"Katanya 100% non-fisik, kenapa di Bab 4 ada CAPEX Pilot Rp450 juta dan TCO Rp805,56 juta?"* | Ada 2 lensa terpisah. Dana nyata proyek studi kita tetap **Rp180 juta** (Model A, 100% digital). Angka Rp450 juta dan Rp805,56 juta murni **objek simulasi pra-investasi** di WBS 5.2 untuk menghitung apakah pilot IPAL layak dibangun DLH di masa depan, bukan belanja alat fisik sekarang. | Malika (`P-04`) · Tab `CH 01` & `CH 04A` |
| **2** | *"Di Charter disebut membandingkan minimal 3 alternatif filtrasi, mana buktinya?"* | Ada di WBS 3.1 dan tabel bawah Bab 02: (1) Sand/GAC (60–72%, lolos partikel < 100 µm), (2) **Pre-Filter + Membran UF 0,1 µm** (terpilih, ≥ 85%, energi & biaya seimbang), dan (3) Reverse Osmosis (> 95%, tetapi energi pompa, *brine reject*, & CAPEX terlalu tinggi untuk IPAL komunal). | Salwa (`P-02`) · Tab `CH 02` |
| **3** | *"Kenapa di Lab efisiensinya 90% dan 86%, sedangkan di grafik finansial pakai 85%?"* | **90%** adalah performa simulasi saat membran masih bersih di debit normal, dan **86%** saat lonjakan debit puncak. Untuk analisis finansial Model B, kami kunci lebih konservatif di **≥ 85%** sebagai rata-rata sepanjang siklus operasi yang memperhitungkan *fouling* berkala sebelum *backwash*. | Salwa (`P-02`) · Tab `CH 02` |
| **4** | *"Air limbah kan tidak dijual, dari mana asal arus kas Rp135–175 juta per tahun dan kenapa discount rate 10%?"* | Arus kas Model B adalah **Net Cash Flow** dari penghematan biaya remediasi, pencegahan denda baku mutu, dan efisiensi perawatan IoT (rata-rata Gross Benefit **Rp210 Jt/thn**) dikurangi OPEX operasional **Rp55 Jt/thn** (energi Rp20 Jt, membran Rp18 Jt, IoT/cloud Rp10 Jt, perawatan Rp7 Jt). Tingkat diskonto **10%** dipakai sebagai proksi *social discount rate* infrastruktur publik ditambah premi risiko teknologi baru. | Malika (`P-04`) · Tab **`Rumus & Tabel PV (7A)`** (04B) & `CH 04B` |
| **5** | *"Di skenario Pesimis 72% NPV-nya negatif (-Rp57,66 juta), kenapa masih berani bilang Conditional GO?"* | Titik *break-even* efisiensi memang berada di **~78–80%**. Justru karena di bawah 80% investasi fisik bisa rugi, proyek studi simulasi digital dan modul *early warning fouling* (CR-01) wajib dijalankan lebih dulu untuk memastikan desain terkunci di ≥ 85% sebelum DLH mengeluarkan CAPEX fisik. | Malika (`P-04`) · Tab **`Rumus & Tabel PV (7A)`** + Pesimis & `CH 04B` |
| **6** | *"Kenapa jumlah Accountable tim cuma 18 aktivitas padahal total WBS ada 21? Dan kenapa WBS 6.2 jam internalnya 0?"* | Total **21/21 WBS** penuh: **18 WBS** dipegang tim inti (`P-01: 5`, `P-02: 4`, `P-03: 4`, `P-04: 5`) dan **3 WBS** gerbang strategis (`1.1`, `1.2`, `7.2`) dipegang langsung oleh Sponsor **SPN-01 (DLH)**. Untuk **WBS 6.2**, anggarannya Rp6 juta murni *fixed-fee* konsultan EXT-01 (0 jam internal), sementara jam supervisi TOR oleh P-01 sudah dicatat di WBS 6.1, 6.3, dan 7.1 agar tidak terhitung ganda. | Balqis (`P-03`) & Ichsan (`P-01`) · Tab **`Struktur Org & Matriks RACI`** (05A) & `CH 05` |
| **7** | *"Puncak beban Malika 171% di Minggu 21, kok setelah levelling bisa ≤ 99% tanpa menggeser deadline Minggu 24?"* | Karena pergeseran dilakukan hanya pada aktivitas non-kritis yang punya *float* (**Resource Smoothing**), bukan jalur kritis. Contohnya porsi WBS 5.2 (punya *float* 1 minggu) diratakan lebih awal ke Minggu 19–20, dan porsi WBS 4.1 milik P-03 diratakan ke celah Minggu 15. Jalur kritis `M5 → M6 → M7` tetap utuh selesai di Minggu 24. | Balqis (`P-03`) · Bab 05B & `CH 05` |
| **8** | *"Di EVM W15 proyek sudah over-budget (EAC Rp187,5 Jt), lalu di CR-01 kalian pakai Reserve Rp9 Jt lagi. Bukannya uangnya kurang?"* | Pertama, EVM W15 dan CR-01 adalah **2 skenario simulasi kendali independen** terhadap baseline yang sama. Kedua, dengan pelepasan *reserve* Rp15 Jt menuju plafon Rp180 Jt, **TCPI = 0,94** (< 1,0, realistis dipulihkan). Ketiga, sesuai *CCB Priority Gate*, bila keduanya terjadi bersamaan di lapangan, CR-01 ditunda jika CPI masih di bawah 0,90 dan *reserve* diprioritaskan penuh untuk pemulihan baseline. | Balqis (`P-03`) & Malika (`P-04`) · Bab 06B & `CH 06` |
| **9** | *"Bisa tunjukkan bukti proyek ini memenuhi seluruh 7 syarat rubrik dan 5 deliverables saling terhubung?"* | Klik tombol **`7 / 7 Rubric Compliance Passed`** di Bab 07 (atau tab **`CH 07`** di menu `D`), serta tab **`Kriteria Sukses & UAT`** (`OBJ-01–06`). Di sana langsung tampil tabel ceklis 7/7 aturan rubrik (ukuran kelompok, non-fisik, Rp180 Jt ≥ Rp100 Jt, 24 mgg ≥ 12 mgg, 5 personel, EXT-01 konsisten, RACI tepat 1 `A`) beserta **Matriks Ketertelusuran** dari Charter sampai Risk Register. | Ichsan (`P-01`) · Tab **`Kriteria Sukses & UAT`** & `CH 07` |

---

### Catatan Personalisasi untuk Latihan Tim
Agar penyampaian terasa benar-benar milik Kelompok 5 saat di kelas, tim dapat menyelipkan sentuhan singkat pribadi di 3 titik ini:
1. **Di pembukaan Ichsan (`00:15`):** Sebutkan 1 contoh sungai atau kawasan IPAL nyata yang pernah dibahas di kelas atau berita lokal Jakarta/Jabodetabek sebagai pengait masalah mikroplastik.
2. **Di demo Salwa (`01:45`):** Beri jeda 2 detik saat memindahkan tombol `Tanpa Filter` ke `UF + Laser` sambil menunjuk langsung layar proyektor agar audiens sempat melihat partikel tertahan di garis membran.
3. **Di bagian Balqis (`06:15`):** Saat menunjukkan grafik *Resource Levelling* `Before` pada `P-04` (171%) dan `P-03` (154%), boleh lempar satu kalimat ringan yang natural (misalnya menyebut minggu tersebut sebagai "minggu paling padat menjelang integrasi") sebelum menekan tombol `After Levelling`.
