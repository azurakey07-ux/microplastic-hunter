export const SLIDE_META = [
  {
    id: 1,
    code: "01",
    tag: "COVER",
    title: "Microplastic Hunter (MPH-2026-01)",
    subtitle: "Studi Kelayakan, Desain Konsep & Simulasi Digital Sistem Filtrasi Mikroplastik & IoT",
    bg: "/images/hero-filtration.jpg",
    speakerNote:
      "Selamat pagi/siang Pak Dr. I Ketut Agung Enriko. Kami Kelompok 5 mempresentasikan Microplastic Hunter (MPH-2026-01): studi kelayakan, desain konseptual, dan simulasi digital sistem filtrasi mikroplastik & IoT pada IPAL komunal. Baseline terkunci: 24 minggu, Rp180 juta, 5 personel, dan 100% digital non-fisik.",
    qaPoints: [
      {
        heading: "Identitas & Baseline Terkunci",
        items: [
          "Kode Proyek: MPH-2026-01 (Kelompok 5 Project, Telkom University 2026/2027).",
          "Sponsor: SPN-01 Dinas Lingkungan Hidup (DLH) / Pengelola Air Limbah Regional.",
          "Periode: 14 September 2026 – 28 Februari 2027 (24 minggu penuh).",
          "Anggaran: Rp180.000.000 (WBS Rp165 Jt + Contingency Reserve Rp15 Jt).",
        ],
      },
      {
        heading: "Tim Inti & Eksternal",
        items: [
          "P-01 Muh. Ichsan Salam (PM & System Integrator — 272 jam).",
          "P-02 Salwa Niko Agustine (Process & Filtration Lead — 300 jam).",
          "P-03 Balqis Safira Putri (IoT & Digital Sim Lead — 300 jam).",
          "P-04 Malika Putri Rizani (Cost, Feasibility & QA/Risk Lead — 300 jam).",
          "EXT-01 Konsultan Teknik Lingkungan (PT Tirta Enviro Konsultan — W17–W22).",
        ],
      },
    ],
  },
  {
    id: 2,
    code: "02",
    tag: "EXECUTIVE REVIEW",
    title: "Executive Decision: Conditional GO",
    subtitle: "Keputusan 1-Layar untuk Sponsor & Dosen Pengampu",
    bg: "/images/hero-filtration.jpg",
    speakerNote:
      "Slide Executive Review merangkum proyek dalam satu layar: durasi 24 minggu, 5-Year TCO pilot Rp805,56 juta (atau studi Rp210 juta), dan kelayakan finansial positif dengan NPV +Rp130,37 juta, IRR 20,27%, ROI 72,22%, dan Payback 3,09 tahun. Rekomendasi kami: Conditional GO.",
    qaPoints: [
      {
        heading: "Syarat Conditional GO (3 Gerbang Kunci)",
        items: [
          "Gate 1 (W8 / M2): Kunci parameter data mikroplastik & baku mutu IPAL dari >=3 jurnal Q1/Q2.",
          "Gate 2 (W12): Kirim TOR resmi ke EXT-01 dengan SLA 10 hari kerja agar review selesai di W18.",
          "Gate 3 (W1–W24): Disiplin 100% batas scope digital (tanpa belanja hardware/konstruksi fisik).",
        ],
      },
      {
        heading: "Ringkasan Perbandingan Model A vs Model B",
        items: [
          "Model B (Pilot IPAL, I0 Rp450 Jt): NPV +Rp130,37 Jt · IRR 20,27% · ROI 72,22% · PBP 3,09 thn.",
          "Model A (Cost-Avoidance Studi, I0 Rp180 Jt): NPV +Rp62,80 Jt · IRR 22,13% · ROI 80,56% · PBP 3,00 thn.",
        ],
      },
    ],
  },
  {
    id: 3,
    code: "03",
    tag: "INTERACTIVE FILTRATION LAB",
    title: "Masalah, Solusi & Batas Ruang Lingkup",
    subtitle: "Simulasi Live Filtrasi Optik + Membran UF vs Tanpa Filter",
    bg: "/images/architecture-grid.jpg",
    speakerNote:
      "IPAL komunal saat ini meloloskan mikroplastik (< 5 mm) ke sungai. Di layar ini kita bisa uji langsung: saat mode Tanpa Filter aktif, partikel PE/PP/PET lolos 100%. Begitu Microplastic Hunter diaktifkan, sensor laser optik mendeteksi konsentrasi dan membran Ultrafiltrasi menahan >= 85% partikel. Seluruh proyek ini murni studi & simulasi digital tanpa fabrikasi alat fisik.",
    qaPoints: [
      {
        heading: "Arsitektur 5-Layer yang Dirancang",
        items: [
          "Layer 1 — Inlet IPAL: Karakterisasi debit & sebaran polimer (PE, PP, PET, serat sintetis).",
          "Layer 2 — Filtrasi Bertingkat: Pre-filter kasar + Membran Ultrafiltrasi (target >= 85%).",
          "Layer 3 — Sensor IoT Virtual: Turbidity, Differential Pressure (ΔP), Debit, & Optik Laser.",
          "Layer 4 — Engine Simulasi: Persamaan efisiensi filtrasi & prediksi fouling membran.",
          "Layer 5 — Dashboard Monitoring: Visualisasi efisiensi, peringatan dini, & metrik energi.",
        ],
      },
      {
        heading: "4 Kriteria Keberhasilan (Success Criteria)",
        items: [
          "Tepat waktu 24 minggu (seluruh M1–M7 selesai 28 Feb 2027).",
          "Sesuai pagu Rp180 juta (Rp165 Jt WBS + Rp15 Jt Reserve).",
          "Validasi independen EXT-01 & efisiensi simulasi >= 85%.",
          "Paket 5 deliverable terintegrasi siap keputusan investasi DLH.",
        ],
      },
    ],
  },
  {
    id: 4,
    code: "04",
    tag: "DELIVERABLE 1 · PROJECT CHARTER",
    title: "Project Charter & 7 Milestones",
    subtitle: "Mandat Sponsor, Parameter Kunci & Timeline Gerbang M1–M7",
    bg: "/images/hero-filtration.jpg",
    speakerNote:
      "Deliverable 1 adalah Project Charter sebagai otorisasi resmi antara Sponsor DLH, Steering Committee (Pak Dr. Enriko), dan PM. Klik salah satu milestone M1 sampai M7 pada lintasan di bawah untuk melihat target penyelesaian dan tanggal kuncinya.",
    qaPoints: [
      {
        heading: "Mandat Lengkap Project Charter",
        items: [
          "Tujuan: Menghasilkan desain konsep filtrasi & IoT, simulasi digital terverifikasi, dan studi kelayakan tekno-ekonomi IPAL.",
          "Deliverables: 5 dokumen terhubung (Charter, WBS/Gantt, Cost/Finansial, Org/RACI/Levelling, Risk Register).",
          "Standar Kualitas: Komparasi >= 3 alternatif filtrasi, uji sensitivitas >= 3 skenario, & review EXT-01.",
          "Formal Sign-Off: SPN-01 (Sponsor DLH), STC-01 (Dr. I Ketut Agung Enriko), P-01 (Muh. Ichsan Salam).",
        ],
      },
    ],
  },
  {
    id: 5,
    code: "05",
    tag: "DELIVERABLE 2A · WBS",
    title: "Work Breakdown Structure (3 Level)",
    subtitle: "7 Fase · 21 Aktivitas Kerja · Subtotal WBS Rp165 Juta",
    bg: "/images/architecture-grid.jpg",
    speakerNote:
      "Deliverable 2A memecah proyek menjadi 3 level WBS: Level 1 proyek, Level 2 tujuh fase (1.0 hingga 7.0), dan Level 3 sebanyak 21 aktivitas kerja. Klik fase mana saja di layar untuk menyorot output kunci, penanggung jawab Accountable, dan alokasi biayanya.",
    qaPoints: [
      {
        heading: "Alokasi Anggaran 7 Fase (Subtotal WBS = Rp165 Juta)",
        items: [
          "1.0 Initiation (W1–W3): Rp12 Jt — 3 aktivitas (M1 Charter).",
          "2.0 Research & Requirements (W3–W8): Rp22 Jt — 3 aktivitas (M2 Baseline).",
          "3.0 Conceptual Design (W9–W15): Rp32 Jt — 3 aktivitas (M3 Design Freeze).",
          "4.0 Digital Modeling & Sim (W12–W22): Rp52 Jt — 4 aktivitas (M4 Engine & M5 QA).",
          "5.0 Feasibility Analysis (W16–W23): Rp23 Jt — 3 aktivitas (M6 Feasibility Freeze).",
          "6.0 Risk & External Review (W15–W22): Rp14 Jt — 3 aktivitas (EXT-01 Review).",
          "7.0 Documentation & Closing (W21–W24): Rp10 Jt — 2 aktivitas (M7 Handover).",
        ],
      },
    ],
  },
  {
    id: 6,
    code: "06",
    tag: "DELIVERABLE 2B · GANTT & CRITICAL PATH",
    title: "Jadwal 24 Minggu & Jalur Kritis",
    subtitle: "Sep 2026 – Feb 2027 · Sorot Jalur Kritis & Zoom Gantt HD",
    bg: "/images/iot-telemetry.jpg",
    speakerNote:
      "Deliverable 2B memetakan jadwal 24 minggu. Kita bisa mengaktifkan mode Sorot Jalur Kritis untuk melihat lintasan tanpa kelonggaran (zero slack) dari W1 hingga W24, serta membuka gambar Gantt Chart HD 21 aktivitas kapan saja bila ingin dicek detail dependensinya.",
    qaPoints: [
      {
        heading: "2 Jalur Kritis Utama (Zero Slack)",
        items: [
          "Critical Path A (Teknis & Kelayakan): 1.1 → 1.3 → 2.1 → 2.3 (M2) → 3.1 → 3.2 (M3) → 4.2 (M4) → 4.4 (M5) → 5.3 (M6) → 7.2 (M7).",
          "Critical Path B (Integrasi Dokumen): ... → 4.2 (W20) → 7.1 Integrasi (W21–W23) → 7.2 Handover (W24).",
          "Total durasi kalender: 24 minggu (14 September 2026 – 28 Februari 2027).",
        ],
      },
    ],
  },
  {
    id: 7,
    code: "07",
    tag: "DELIVERABLE 3A · COST & 5-YEAR TCO",
    title: "Anggaran Rp180 Juta & 5-Year TCO",
    subtitle: "Struktur Biaya Studi vs Simulasi TCO 5 Tahun Pilot IPAL",
    bg: "/images/nanofiber-mesh.jpg",
    speakerNote:
      "Deliverable 3A memisahkan dengan tegas anggaran proyek studi sebesar Rp180 juta (CAPEX digital Rp26 Jt, OPEX tim & review Rp139 Jt, Reserve Rp15 Jt) dari 5-Year TCO pilot fisik Model B sebesar Rp805,56 juta yang menjadi objek simulasi kelayakan.",
    qaPoints: [
      {
        heading: "Rincian 6 Pos Anggaran Studi (Rp180 Juta)",
        items: [
          "CAPEX Studi Digital (14,44%): Rp26 Jt — CAD/Proses Rp6 Jt, Engine Simulasi Rp14 Jt, Dashboard IoT Rp6 Jt.",
          "OPEX P-01 PM (18,89%): Rp34 Jt — 272 jam @ Rp125.000/jam.",
          "OPEX 3 Specialist P-02/03/04 (50,00%): Rp90 Jt — 3 × 300 jam @ Rp100.000/jam.",
          "OPEX Komputasi & Operasional (5,00%): Rp9 Jt — Baku mutu, jurnal, cloud, admin.",
          "OPEX EXT-01 Reviewer (3,33%): Rp6 Jt — 1 paket kontrak independen.",
          "Contingency Reserve (8,33%): Rp15 Jt — Cadangan risiko 9,09% dari subtotal WBS.",
        ],
      },
      {
        heading: "Rumus 5-Year TCO (Sesuai Slide 7 Dosen)",
        items: [
          "Pilot Model B: (CAPEX Rp450 Jt + OPEX 5 Thn Rp275 Jt) ÷ 0,90 = Rp805,56 Jt (Reserve 10% = Rp80,56 Jt).",
          "Studi Digital: CAPEX Rp26 Jt + OPEX Impl Rp139 Jt + Cloud 5 Thn Rp30 Jt + Reserve Rp15 Jt = Rp210,00 Jt.",
        ],
      },
    ],
  },
  {
    id: 8,
    code: "08",
    tag: "DELIVERABLE 3B · WHAT-IF FINANCIAL SIMULATOR",
    title: "Cash Flow & Simulasi Kelayakan",
    subtitle: "Kurva Kumulatif Interaktif — Uji Skenario Pesimis · Moderat · Optimis",
    bg: "/images/iot-telemetry.jpg",
    speakerNote:
      "Deliverable 3B ini sepenuhnya interaktif. Pada skenario baseline Model B Moderat (efisiensi 85%), NPV mencapai +Rp130,37 juta, IRR 20,27%, ROI 72,22%, dan Payback 3,09 tahun. Kita bisa klik langsung skenario Pesimis atau Optimis maupun Model A untuk melihat ketahanan kelayakan proyek secara live.",
    qaPoints: [
      {
        heading: "Rumus 7A Step-by-Step (r = 10%, 5 Tahun)",
        items: [
          "NPV = -I0 + Σ [CFt / (1 + 0,10)^t]. Model B Moderat: -450 + 580,37 = +Rp130,37 Jt (> 0, Layak).",
          "IRR dicari pada kondisi NPV = 0 -> Model B Moderat = 20,27% (> 10% discount rate).",
          "ROI 5 Tahun = ((Total Net CF - I0) / I0) × 100% = ((775 - 450) / 450) × 100% = 72,22%.",
          "Simple Payback = 3 + (15 / 165) = 3,09 tahun (≈ 3 tahun 1 bulan).",
        ],
      },
      {
        heading: "Arus Kas Tahunan Baseline Model B (Rp Juta)",
        items: [
          "Y0: -450 (Kumulatif -450 · PV -450,00)",
          "Y1: +135 (Kumulatif -315 · PV 122,73) · Y2: +145 (Kumulatif -170 · PV 119,83)",
          "Y3: +155 (Kumulatif -15 · PV 116,45) · Y4: +165 (Kumulatif +150 · PV 112,70)",
          "Y5: +175 (Kumulatif +325 · PV 108,66) · Total Net CF: +Rp775 Jt.",
        ],
      },
    ],
  },
  {
    id: 9,
    code: "09",
    tag: "DELIVERABLE 4A · ORGANISASI & RACI",
    title: "Tim 5 Personel & Distribusi RACI",
    subtitle: "Klik Anggota Tim untuk Melihat Tanggung Jawab & Porsi Accountable (A)",
    bg: "/images/architecture-grid.jpg",
    speakerNote:
      "Deliverable 4A menampilkan 5 personel proyek dengan prinsip HRM Slide 15: peran Accountable (A) tepat satu per aktivitas dan terdistribusi ke masing-masing lead, bukan menumpuk di PM. Klik salah satu anggota tim untuk menyorot WBS yang ia pegang.",
    qaPoints: [
      {
        heading: "Distribusi Peran Accountable (A) Sesuai Slide 15",
        items: [
          "SPN-01 (Sponsor DLH): A pada 1.1 Kickoff, 1.2 Charter, & 7.2 Handover (UAT).",
          "P-01 (Muh. Ichsan — PM): A pada 1.3 Stakeholder, 2.3 Baseline, 6.2–6.3 EXT-01 Review, 7.1 Integrasi.",
          "P-02 (Salwa — Process): A pada 2.1–2.2 Riset IPAL & 3.1–3.2 Desain Filtrasi.",
          "P-03 (Balqis — IoT/Sim): A pada 3.3 Spesifikasi IoT & 4.1–4.3 Rumus, Engine, Dashboard.",
          "P-04 (Malika — Cost/QA): A pada 4.4 Verifikasi/QA Testing, 5.1–5.3 Kelayakan Finansial, & 6.1 Risk Register.",
        ],
      },
    ],
  },
  {
    id: 10,
    code: "10",
    tag: "DELIVERABLE 4B · RESOURCE LEVELLING",
    title: "Resource Loading & Levelling",
    subtitle: "Histogram Beban W1–W24 (Kapasitas 20 Jam/Mgg) — Before vs After",
    bg: "/images/nanofiber-mesh.jpg",
    speakerNote:
      "Deliverable 4B menjawab materi HRM Slide 16–17. Sebelum levelling, P-03 mencapai puncak 30,8 jam/mgg (154%) di W12–W14 dan P-04 mencapai 34,2 jam (171%) di W21. Begitu kita aktifkan After Levelling, seluruh tim turun rata di <= 19,8 jam/mgg (<= 99%) tanpa memundurkan deadline W24.",
    qaPoints: [
      {
        heading: "Ringkasan Peak Before vs After Levelling (Kapasitas 20h/mgg)",
        items: [
          "P-01 Muh. Ichsan: 25,3 jam (127% @ W21) → 19,5 jam (98%).",
          "P-02 Salwa Niko: 25,8 jam (129% @ W12) → 19,4 jam (97%).",
          "P-03 Balqis Safira: 30,8 jam (154% @ W12–W14) → 19,8 jam (99%).",
          "P-04 Malika Putri: 34,2 jam (171% @ W21) → 19,6 jam (98%).",
          "Teknik: Menggeser sebagian pekerjaan non-kritis ke minggu longgar (seperti W15 & W19–W20) sehingga jalur kritis & W24 tidak bergeser.",
        ],
      },
    ],
  },
  {
    id: 11,
    code: "11",
    tag: "DELIVERABLE 5 · RISK MATRIX 5×5",
    title: "Risk Radar 5×5 & Mitigasi Kunci",
    subtitle: "6 Risiko Terpetakan (3 High · 3 Medium) — Klik Pin di Matriks",
    bg: "/images/nanofiber-mesh.jpg",
    speakerNote:
      "Deliverable 5 memetakan 6 risiko proyek pada matriks 5×5. Tiga risiko tertinggi berada di kuadran merah: RSK-01 Bias Data Polimer (16), RSK-02 Keterlambatan EXT-01 (16), dan RSK-03 Bug Konvergensi Simulasi (15). Klik pin di matriks untuk melihat strategi mitigasi & kontingensinya.",
    qaPoints: [
      {
        heading: "Daftar Lengkap 6 Risiko & Pemiliknya",
        items: [
          "RSK-01 (High 16 · P-02): Bias data polimer IPAL → Mitigasi >=3 jurnal Q1/Q2 + kunci di M2.",
          "RSK-02 (High 16 · P-01): Keterlambatan EXT-01 → Kirim TOR maks W12, SLA 10 HK, cadangan Rp6 Jt.",
          "RSK-03 (High 15 · P-03): Konvergensi simulasi/IoT → Validasi rumus WBS 4.1 sebelum coding & QA 4.4.",
          "RSK-04 (Med 12 · P-01): Scope creep permintaan fitur fisik → Kendali CCB & batas Non-Fisik.",
          "RSK-05 (Med 9 · P-04): Sensitivitas asumsi ekonomi → 3 skenario Pesimis/Moderat/Optimis.",
          "RSK-06 (Med 12 · P-01): Ketidaksinkronan 5 dokumen → Integrasi tunggal WBS 7.1.",
        ],
      },
    ],
  },
  {
    id: 12,
    code: "12",
    tag: "DELIVERABLE 6 (OPTIONAL) · CONTROL",
    title: "EVM Week 15 & Change Request CR-01",
    subtitle: "Simulasi Pengendalian Kinerja (Slide 12) & Tata Kelola Perubahan (Slide 5)",
    bg: "/images/iot-telemetry.jpg",
    speakerNote:
      "Sebagai nilai tambah Deliverable 6, kami simulasikan dua kontrol proyek. Di Tab EVM Minggu 15 terlihat SPI 0,82 dan CPI 0,88 beserta 3 langkah recovery. Di Tab CR-01, permintaan Sponsor untuk prediksi fouling diputuskan CCB Approve Parsial +Rp9 juta dari Reserve sehingga pagu Rp180 juta dan jadwal 24 minggu tetap utuh sementara NPV naik ke +Rp140,86 juta.",
    qaPoints: [
      {
        heading: "Angka EVM Minggu 15 (Slide 12)",
        items: [
          "BAC = Rp165,00 Jt · PV = Rp80,50 Jt (48,8%) · EV = Rp66,00 Jt (40,0%) · AC = Rp75,00 Jt.",
          "SV = EV - PV = -Rp14,50 Jt · SPI = EV / PV = 0,82 (Behind Schedule).",
          "CV = EV - AC = -Rp9,00 Jt · CPI = EV / AC = 0,88 (Over Budget).",
          "EAC = BAC / CPI = Rp187,50 Jt (proyeksi sebelum tindakan korektif).",
        ],
      },
      {
        heading: "Dampak Change Request CR-01 (Approve Parsial)",
        items: [
          "Lingkup disetujui: Parametric Early Warning Fouling berbasis ΔP (Deep Learning + simulasi FTIR penuh ditolak karena +2 mgg → 26 mgg).",
          "Biaya +Rp9 Jt diserap dari Contingency Reserve Rp15 Jt (sisa Reserve Rp6 Jt; total tetap Rp180 Jt).",
          "Jadwal tetap 24 minggu (masuk window W16–W20); NPV Model B meningkat +Rp130,37 Jt → +Rp140,86 Jt.",
          "Risiko baru dicatat: RSK-07 (Med 12) kalibrasi kurva ΔP di bawah P-03.",
        ],
      },
    ],
  },
  {
    id: 13,
    code: "13",
    tag: "CLOSING & Q&A",
    title: "One Project → Five Connected Deliverables",
    subtitle: "7/7 Compliance Passed · Kelompok 5 Telkom University · Sesi Tanya Jawab",
    bg: "/images/hydro-horizon.jpg",
    speakerNote:
      "Sebagai penutup, kelima deliverable plus simulasi EVM & CR-01 saling terhubung konsisten dan memenuhi 7/7 rubrik kepatuhan. Terima kasih banyak Pak Dr. I Ketut Agung Enriko atas perhatiannya, kami siap menerima pertanyaan dan masukan.",
    qaPoints: [
      {
        heading: "Checklist 7/7 Kepatuhan Rubrik",
        items: [
          "1. Durasi terkunci 24 minggu (14 Sep 2026 – 28 Feb 2027).",
          "2. Anggaran terkunci Rp180 juta (WBS Rp165 Jt + Reserve Rp15 Jt).",
          "3. Tim 5 personel (4 internal + 1 EXT-01 reviewer eksternal).",
          "4. Batas scope non-fisik terjaga (0% belanja alat fisik).",
          "5. RACI memenuhi prinsip 1 Accountable terdistribusi per baris.",
          "6. Resource Levelling menuntaskan puncak >150% menjadi <=99%.",
          "7. Kelayakan tekno-ekonomi auditable (TCO, NPV, IRR, ROI, PBP, EVM, CR-01).",
        ],
      },
    ],
  },
];
