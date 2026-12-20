export const CHAPTERS = [
  { id: "ch-intro", num: "01", label: "Intro", title: "Executive Verdict" },
  { id: "ch-lab", num: "02", label: "Scope & Lab", title: "Filtration Lab" },
  { id: "ch-plan", num: "03", label: "Charter & Plan", title: "Charter, WBS & Gantt" },
  { id: "ch-finance", num: "04", label: "Cost & Cash Flow", title: "TCO & What-If Cash Flow" },
  { id: "ch-team", num: "05", label: "Team & Levelling", title: "Org, RACI & Levelling" },
  { id: "ch-risk", num: "06", label: "Risk & Control", title: "Risk 5×5, EVM & CR-01" },
  { id: "ch-closing", num: "07", label: "Conclusion", title: "Sanctuary & Q&A" },
];

export const QA_TOPICS = {
  verdict: {
    code: "CH 01 · EXECUTIVE VERDICT",
    title: "Syarat Keputusan Conditional GO",
    sections: [
      {
        heading: "3 Gerbang Wajib Keputusan GO",
        items: [
          "Gate 1 (W8 / M2): Kunci data sebaran mikroplastik (PE, PP, PET) & baku mutu DLH dari >= 3 jurnal Q1/Q2.",
          "Gate 2 (W12): Kirim TOR final ke EXT-01 (PT Tirta Enviro Konsultan) dengan SLA 10 hari kerja.",
          "Gate 3 (W1–W24): Disiplin penuh batas scope 100% digital non-fisik tanpa pengadaan hardware.",
        ],
      },
      {
        heading: "2 Lensa Evaluasi (Studi Nyata Rp180 Jt vs Simulasi Pilot Rp450 Jt)",
        items: [
          "Model A Cost-Avoidance Studi (I0 = Rp180 Jt — dana nyata proyek studi): NPV +Rp62,80 Jt · IRR 22,13% · ROI 80,56% · PBP 3,00 thn.",
          "Model B Simulasi Pilot IPAL WBS 5.2 (I0 = Rp450 Jt — objek kajian pra-investasi, bukan belanja fisik sekarang): NPV +Rp130,37 Jt · IRR 20,27% · ROI 72,22% · PBP 3,09 thn.",
        ],
      },
    ],
  },
  lab: {
    code: "CH 02 · ARSITEKTUR, 3 ALTERNATIF & SCOPE",
    title: "Komparasi >= 3 Alternatif (WBS 3.1) & Efisiensi 90% vs 85%",
    sections: [
      {
        heading: "Komparasi 3 Alternatif Teknologi Filtrasi (WBS 3.1)",
        items: [
          "Alt 1 — Sand / Multimedia + GAC: CAPEX & energi rendah, namun efisiensi partikel halus < 100 µm & serat sintetis rendah (60–72%).",
          "Alt 2 — Pre-Filter Mekanis + Membran Ultrafiltrasi (UF 0,1 µm) [TERPILIH]: Efisiensi desain >= 85% (90% membran bersih), tekanan rendah–menengah, CAPEX Rp450 Jt & OPEX Rp55 Jt/thn seimbang untuk IPAL komunal.",
          "Alt 3 — Reverse Osmosis (RO) Tekanan Tinggi: Efisiensi > 95%, namun konsumsi energi pompa, brine reject, & CAPEX/OPEX terlalu tinggi untuk skala IPAL komunal DLH.",
        ],
      },
      {
        heading: "Sinkronisasi Angka Lab (90% / 86%) vs Baseline Finansial (85%)",
        items: [
          "Lab 90% (Debit Normal) = performa simulasi kondisi membran bersih (clean-membrane peak) tanpa akumulasi fouling.",
          "Lab 86% (Debit Puncak) = respons transien saat lonjakan beban hidrolik IPAL.",
          "Baseline Model B 85% = target efisiensi rata-rata konservatif sepanjang siklus operasi (memperhitungkan degradasi fouling periodik sebelum backwash).",
        ],
      },
      {
        heading: "Arsitektur Sistem Konseptual (5 Layer)",
        items: [
          "Layer 1 — Inlet IPAL: Karakterisasi debit & partikel PE, PP, PET, dan serat sintetis < 5 mm.",
          "Layer 2 — Filtrasi Bertingkat: Pre-filter mekanis + Membran Ultrafiltrasi 0,1 µm (target >= 85%).",
          "Layer 3 — Sensor IoT Virtual: Turbidity, Differential Pressure (ΔP), Debit, & Deteksi Laser Optik.",
          "Layer 4 — Engine Simulasi Digital: Persamaan penyisihan multi-polimer & kurva fouling membran.",
          "Layer 5 — Dashboard Monitoring: Telemetri efisiensi, early warning fouling, & kajian energi.",
        ],
      },
    ],
  },
  plan: {
    code: "CH 03 · CHARTER, WBS & CRITICAL PATH",
    title: "Detail Alokasi 7 Fase, WBS 6.2 & Jalur Kritis",
    sections: [
      {
        heading: "Alokasi 7 Fase (Subtotal WBS = Rp165 Juta)",
        items: [
          "1.0 Initiation (W1–W3 · Rp12 Jt): Kickoff, Charter (M1), & Stakeholder.",
          "2.0 Research (W3–W8 · Rp22 Jt): Baku mutu IPAL, literatur polimer, Baseline (M2).",
          "3.0 Conceptual Design (W9–W15 · Rp32 Jt): Komparasi >= 3 filtrasi, desain proses (M3), IoT.",
          "4.0 Digital Modeling & Sim (W12–W22 · Rp52 Jt): Rumus, Engine (M4), Dashboard, QA Testing (M5).",
          "5.0 Feasibility Analysis (W16–W23 · Rp23 Jt): Kapasitas/energi, Model NPV/IRR, Kelayakan (M6).",
          "6.0 Risk & External Review (W15–W22 · Rp14 Jt): Risk Register, Review EXT-01 (6.2 fixed-fee Rp6 Jt; supervisi P-01 dicatat di 6.1/6.3/7.1), Revisi.",
          "7.0 Documentation & Closing (W21–W24 · Rp10 Jt): Integrasi 5 dokumen & Handover (M7).",
        ],
      },
      {
        heading: "Critical Path (Zero Slack — 24 Minggu)",
        items: [
          "Path A (Teknis): 1.1 → 1.3 → 2.1 → 2.3 (M2) → 3.1 → 3.2 (M3) → 4.2 (M4) → 4.4 (M5) → 5.3 (M6) → 7.2 (M7).",
          "Path B (Integrasi): ... → 4.2 (W20) → 7.1 Integrasi (W21–W23, FF dengan 5.3) → 7.2 Handover (W24).",
        ],
      },
    ],
  },
  tco: {
    code: "CH 04A · COST & 5-YEAR TCO",
    title: "Rincian 6 Pos Anggaran & Rumus TCO Slide 7",
    sections: [
      {
        heading: "6 Pos Anggaran Proyek Studi (Total Rp180 Juta)",
        items: [
          "CAPEX Studi Digital (14,44%): Rp26 Jt — CAD/Proses Rp6 Jt, Engine Simulasi Rp14 Jt, Dashboard Rp6 Jt.",
          "OPEX PM P-01 (18,89%): Rp34 Jt — 272 jam @ Rp125.000/jam (~11,33 jam/mgg).",
          "OPEX 3 Specialist (50,00%): Rp90 Jt — P-02, P-03, P-04 (3 × 300 jam @ Rp100.000/jam).",
          "OPEX Komputasi & Ops (5,00%): Rp9 Jt — Data baku mutu Rp2 Jt, jurnal Q1/Q2 Rp2 Jt, cloud Rp3 Jt, admin Rp2 Jt.",
          "OPEX EXT-01 (3,33%): Rp6 Jt — Kontrak jasa Konsultan Teknik Lingkungan (WBS 6.2).",
          "Contingency Reserve (8,33%): Rp15 Jt — Cadangan risiko 9,09% dari subtotal WBS Rp165 Jt.",
        ],
      },
      {
        heading: "Rumus 5-Year TCO (Pemisahan Lensa Studi vs Simulasi Pilot)",
        items: [
          "Proyek Studi Digital (Nyata): CAPEX Rp26 Jt + OPEX Rp139 Jt + Cloud 5 Thn Rp30 Jt (5×Rp6 Jt) + Reserve Rp15 Jt = Rp210,00 Jt.",
          "Pilot IPAL Model B (Simulasi WBS 5.2): (CAPEX Rp450 Jt + OPEX 5 Thn Rp275 Jt) ÷ 0,90 = Rp805,56 Jt (Reserve 10% = Rp80,56 Jt).",
        ],
      },
    ],
  },
  cashflow: {
    code: "CH 04B · METODOLOGI FINANSIAL (7A & 7B)",
    title: "Asal Arus Kas, Discount Rate 10%, & Break-Even Pesimis",
    sections: [
      {
        heading: "Asal Net Cash Flow Model B (Bukan Jual Air Komersial!)",
        items: [
          "Annual Gross Benefit (rata-rata Rp210 Jt/thn, rentang Rp190–230 Jt/thn): Penghematan biaya remediasi/denda baku mutu, pencegahan rework/wrong-sizing IPAL, dan nilai efisiensi pemeliharaan berbasis IoT.",
          "Dikurangi Annual OPEX Operasional Rp55 Jt/thn: Energi pompa/UF Rp20 Jt + Regenerasi membran Rp18 Jt + Cloud/IoT & kalibrasi Rp10 Jt + Maintenance Rp7 Jt.",
          "Menghasilkan Annual Net Cash Flow CFt = [135, 145, 155, 165, 175] Jt (tumbuh bertahap seiring optimasi operasi & cakupan debit).",
          "Alasan Discount Rate r = 10%: Proxy biaya modal / social discount rate infrastruktur publik + premi risiko adopsi teknologi baru di Indonesia.",
        ],
      },
      {
        heading: "Rumus Step-by-Step (Baseline Model B, I0 = Rp450 Jt, r = 10%)",
        items: [
          "NPV = -450 + (122,73 + 119,83 + 116,45 + 112,70 + 108,66) = -450 + 580,37 = +Rp130,37 Jt (> 0 Layak).",
          "IRR (NPV = 0) = 20,27% (> 10% hurdle rate) · ROI 5 Thn = ((775 - 450) / 450) × 100% = 72,22%.",
          "Simple Payback = 3 + (15 / 165) = 3,09 tahun (≈ 3 tahun 1 bulan).",
          "Kenapa tetap Conditional GO meski Pesimis 72% negatif (-Rp57,66 Jt, IRR 5,41%)? Break-even efisiensi ada di ~78–80%. Justru itulah alasan studi simulasi digital & modul anti-fouling (CR-01) wajib dijalankan dulu agar operasi terkunci >= 85% sebelum pilot fisik.",
        ],
      },
    ],
  },
  team: {
    code: "CH 05 · HRM SLIDE 15–17 (RACI & LEVELLING)",
    title: "21/21 Accountable (18 Tim + 3 Sponsor) & Mekanisme Float",
    sections: [
      {
        heading: "Distribusi Tepat 1 'A' per Aktivitas (Total 21/21 WBS — Slide 15)",
        items: [
          "SPN-01 (Sponsor DLH — 3 WBS): A pada 1.1 Kickoff, 1.2 Charter, & 7.2 Handover (UAT).",
          "P-01 Muh. Ichsan (PM — 5 WBS): A pada 1.3 Stakeholder, 2.3 Baseline, 6.2–6.3 EXT-01, 7.1 Integrasi.",
          "P-02 Salwa Niko (Process — 4 WBS): A pada 2.1–2.2 Riset IPAL & 3.1–3.2 Desain Filtrasi.",
          "P-03 Balqis Safira (IoT/Sim — 4 WBS): A pada 3.3 IoT & 4.1–4.3 Rumus, Engine, Dashboard.",
          "P-04 Malika Putri (Cost/QA — 5 WBS): A pada 4.4 QA Testing, 5.1–5.3 Kelayakan Finansial, 6.1 Risk.",
          "Anti-Kasus Slide 15 (4.3 → 4.4) & WBS 6.2: Dashboard dibangun P-03 (A di 4.3), diuji/diverifikasi independen oleh P-04 (A di 4.4). Pada WBS 6.2 (0 jam internal, Rp6 Jt murni fixed-fee EXT-01), jam supervisi TOR P-01 dicatat di WBS 6.1, 6.3, dan 7.1.",
        ],
      },
      {
        heading: "Mekanisme Resource Levelling Tanpa Geser Deadline W24 (Kapasitas 20 jam/mgg)",
        items: [
          "P-01: 25,3 jam (127% @ W21) → 19,5 jam (98%) — distribusi porsi integrasi WBS 7.1 merata di W21–W23.",
          "P-02: 25,8 jam (129% @ W12) → 19,4 jam (97%) — pemerataan dokumentasi 3.2/3.3 ke celah W15.",
          "P-03: 30,8 jam (154% @ W12–14) → 19,8 jam (99%) — geser porsi non-kritis WBS 4.1 ke celah W15 (5j → 19,8j) tanpa ubah M4 (W20).",
          "P-04: 34,2 jam (171% @ W21) → 19,6 jam (98%) — memanfaatkan float non-kritis WBS 5.2 (diratakan lebih awal ke W19–W20) tanpa menyentuh jalur kritis M5→M6→M7.",
        ],
      },
    ],
  },
  risk: {
    code: "CH 06 · RISK, EVM (TCPI) & CHANGE CONTROL",
    title: "6 Risiko, EVM W15 vs CR-01 (Independen) & TCPI 0,94",
    sections: [
      {
        heading: "Relasi EVM Minggu 15 & CR-01 + Rumus TCPI (Pertanyaan Jebakan!)",
        items: [
          "Status Skenario: EVM W15 (Deliverable 6) dan CR-01 (Bonus CCB) adalah 2 simulasi kendali independen terhadap Baseline Rp165 Jt + Reserve Rp15 Jt.",
          "TCPI ke BAC Rp165 Jt = (165 - 66) ÷ (165 - 75) = 99 ÷ 90 = 1,10 (perlu efisiensi +10%).",
          "TCPI ke Plafon Rp180 Jt (dengan pelepasan Reserve Rp15 Jt) = (165 - 66) ÷ (180 - 75) = 99 ÷ 105 = 0,94 (< 1,0 → sangat realistis dicapai!).",
          "Aturan CCB Priority Gate: Jika keduanya terjadi bersamaan di proyek nyata, CR-01 (+Rp9 Jt) hanya dieksekusi bila CPI recovery >= 0,95; jika CPI < 0,90, Reserve diprioritaskan penuh untuk recovery baseline.",
        ],
      },
      {
        heading: "Ringkasan 6 Risiko & Keputusan CR-01 (Sinkron Master Plan Bab 8)",
        items: [
          "3 HIGH: RSK-01 (16 · P-02 bias polimer), RSK-02 (16 · P-01 vendor EXT-01), RSK-03 (15 · P-03 konvergensi simulasi).",
          "3 MEDIUM: RSK-04 (12 · P-01/P-02 scope creep), RSK-05 (9 · P-04 deviasi harga/energi), RSK-06 (12 · P-01/P-04 sinkronisasi dokumen).",
          "CR-01 Approve Parsial (Parametric Fouling Alert berbasis ΔP): +Rp9 Jt dari Reserve (sisa Rp6 Jt, pagu tetap Rp180 Jt, durasi tetap 24 mgg via crashing W16–W19, NPV naik +Rp130,37 → +Rp140,86 Jt, +RSK-07 Med 12). Opsi Full Deep Learning FTIR ditolak (+2 mgg → 26 mgg, RSK-03 naik ke 20 Critical).",
        ],
      },
    ],
  },
  compliance: {
    code: "CH 07 · RUBRIK 7/7 & TRACEABILITY",
    title: "Bukti Kepatuhan Rubrik & 5 Connected Deliverables",
    showStructuredTables: true,
    sections: [
      {
        heading: "Ringkasan Audit Kepatuhan Tugas Besar",
        items: [
          "Seluruh 7 aturan rubrik dosen (ukuran kelompok 4 mahasiswa, non-fisik, anggaran Rp180 Jt >= Rp100 Jt, durasi 24 mgg >= 12 mgg, tim 5 personel >= 5, EXT-01 konsisten, & 5 Connected Deliverables + Slide 15 RACI) terverifikasi 100%.",
        ],
      },
    ],
  },
};
