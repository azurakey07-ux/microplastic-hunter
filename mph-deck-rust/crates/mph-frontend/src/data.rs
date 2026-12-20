pub struct ChapterMeta {
    pub id: &'static str,
    pub num: &'static str,
    pub label: &'static str,
}

pub const CHAPTERS: &[ChapterMeta] = &[
    ChapterMeta { id: "ch-intro", num: "01", label: "Intro" },
    ChapterMeta { id: "ch-lab", num: "02", label: "Scope & Lab" },
    ChapterMeta { id: "ch-plan", num: "03", label: "Charter & Plan" },
    ChapterMeta { id: "ch-finance", num: "04", label: "Cost & Cash Flow" },
    ChapterMeta { id: "ch-team", num: "05", label: "Team & Levelling" },
    ChapterMeta { id: "ch-risk", num: "06", label: "Risk & Control" },
    ChapterMeta { id: "ch-closing", num: "07", label: "Conclusion" },
];

pub struct Milestone {
    pub code: &'static str,
    pub week: u8,
    pub date: &'static str,
    pub name: &'static str,
    pub desc: &'static str,
}

pub const MILESTONES: &[Milestone] = &[
    Milestone { code: "M1", week: 2, date: "27 Sep 2026", name: "Project Charter Draft", desc: "Ruang lingkup, tujuan, & anggaran Rp180 juta disetujui Sponsor (SPN-01)." },
    Milestone { code: "M2", week: 8, date: "08 Nov 2026", name: "Requirement Baseline", desc: "Parameter air limbah IPAL komunal dan distribusi ukuran mikroplastik dikunci." },
    Milestone { code: "M3", week: 15, date: "27 Des 2026", name: "Conceptual Design Freeze", desc: "Diagram alir proses filtrasi & arsitektur IoT selesai tanpa scope creep." },
    Milestone { code: "M4", week: 20, date: "31 Jan 2027", name: "Simulation Model Complete", desc: "Engine simulasi digital berjalan konvergen dan terhubung ke dashboard." },
    Milestone { code: "M5", week: 22, date: "14 Feb 2027", name: "Verification & External Review", desc: "Uji sensitivitas 3 skenario & disposisi review EXT-01 tuntas diverifikasi." },
    Milestone { code: "M6", week: 23, date: "21 Feb 2027", name: "Feasibility Report Freeze", desc: "Evaluasi kelayakan finansial (NPV, IRR, Payback) & laporan terpadu selesai." },
    Milestone { code: "M7", week: 24, date: "28 Feb 2027", name: "Project Closing & Handover", desc: "Presentasi akhir & serah terima 5 Connected Deliverables kepada Sponsor/Dosen." },
];

pub struct WbsPhase {
    pub id: &'static str,
    pub name: &'static str,
    pub weeks: &'static str,
    pub budget_jt: u32,
    pub start: u8,
    pub end: u8,
    pub cp: bool,
    pub milestone: &'static str,
    pub color: &'static str,
}

pub const WBS_PHASES: &[WbsPhase] = &[
    WbsPhase { id: "1.0", name: "Initiation", weeks: "W1–W3", budget_jt: 12, start: 1, end: 3, cp: true, milestone: "M1", color: "#57ddff" },
    WbsPhase { id: "2.0", name: "Research & Requirements", weeks: "W3–W8", budget_jt: 22, start: 3, end: 8, cp: true, milestone: "M2", color: "#38bdf8" },
    WbsPhase { id: "3.0", name: "Conceptual Design", weeks: "W9–W15", budget_jt: 32, start: 9, end: 15, cp: true, milestone: "M3", color: "#8ff5d4" },
    WbsPhase { id: "4.0", name: "Digital Modeling & Simulation", weeks: "W12–W22", budget_jt: 52, start: 12, end: 22, cp: true, milestone: "M4–M5", color: "#b4ff6a" },
    WbsPhase { id: "5.0", name: "Feasibility Analysis", weeks: "W16–W23", budget_jt: 23, start: 16, end: 23, cp: true, milestone: "M6", color: "#fff981" },
    WbsPhase { id: "6.0", name: "Risk & External Review", weeks: "W15–W22", budget_jt: 14, start: 15, end: 22, cp: false, milestone: "EXT-01", color: "#f59e0b" },
    WbsPhase { id: "7.0", name: "Documentation & Closing", weeks: "W21–W24", budget_jt: 10, start: 21, end: 24, cp: true, milestone: "M7", color: "#34d399" },
];

pub struct WbsActivity {
    pub code: &'static str,
    pub phase: &'static str,
    pub name: &'static str,
    pub start_w: usize,
    pub end_w: usize,
    pub output: &'static str,
    pub budget_jt: u32,
    pub critical: bool,
    pub hours: [f64; 4], // p1, p2, p3, p4
    pub accountable: &'static str,
}

pub const WBS_ACTIVITIES: &[WbsActivity] = &[
    WbsActivity { code: "1.1", phase: "1.0", name: "Kickoff & kebutuhan awal", start_w: 1, end_w: 1, output: "Notulen kebutuhan awal DLH/IPAL", budget_jt: 4, critical: true, hours: [12.0, 10.0, 5.0, 10.0], accountable: "SPN-01" },
    WbsActivity { code: "1.2", phase: "1.0", name: "Project Charter", start_w: 2, end_w: 2, output: "Project Charter draft (Milestone M1)", budget_jt: 4, critical: false, hours: [16.0, 5.0, 5.0, 10.0], accountable: "SPN-01" },
    WbsActivity { code: "1.3", phase: "1.0", name: "Stakeholder & kriteria terima", start_w: 2, end_w: 3, output: "Daftar stakeholder & acceptance criteria", budget_jt: 4, critical: true, hours: [12.0, 10.0, 5.0, 10.0], accountable: "P-01" },
    WbsActivity { code: "2.1", phase: "2.0", name: "Analisis kebutuhan air limbah", start_w: 4, end_w: 6, output: "Dokumen kebutuhan parameter sistem IPAL", budget_jt: 8, critical: true, hours: [12.0, 25.0, 10.0, 10.0], accountable: "P-02" },
    WbsActivity { code: "2.2", phase: "2.0", name: "Studi literatur mikroplastik", start_w: 3, end_w: 5, output: "Kajian literatur polimer & ukuran partikel", budget_jt: 8, critical: false, hours: [12.0, 25.0, 10.0, 10.0], accountable: "P-02" },
    WbsActivity { code: "2.3", phase: "2.0", name: "Parameter & metodologi model", start_w: 7, end_w: 8, output: "Requirement baseline & asumsi (M2)", budget_jt: 6, critical: true, hours: [12.0, 20.0, 15.0, 10.0], accountable: "P-01" },
    WbsActivity { code: "3.1", phase: "3.0", name: "Evaluasi alternatif filtrasi", start_w: 9, end_w: 11, output: "Matriks perbandingan ≥ 3 alternatif", budget_jt: 10, critical: true, hours: [16.0, 40.0, 20.0, 20.0], accountable: "P-02" },
    WbsActivity { code: "3.2", phase: "3.0", name: "Desain proses & model konsep", start_w: 12, end_w: 15, output: "Diagram alir proses & konsep (M3)", budget_jt: 12, critical: true, hours: [12.0, 30.0, 10.0, 5.0], accountable: "P-02" },
    WbsActivity { code: "3.3", phase: "3.0", name: "Spesifikasi & quality criteria", start_w: 12, end_w: 14, output: "Spesifikasi konsep & arsitektur IoT", budget_jt: 10, critical: false, hours: [20.0, 30.0, 35.0, 10.0], accountable: "P-03" },
    WbsActivity { code: "4.1", phase: "4.0", name: "Rumus & logika simulasi", start_w: 12, end_w: 14, output: "Dokumentasi model perhitungan matematis", budget_jt: 12, critical: false, hours: [20.0, 25.0, 50.0, 20.0], accountable: "P-03" },
    WbsActivity { code: "4.2", phase: "4.0", name: "Pembuatan simulasi digital", start_w: 16, end_w: 20, output: "Model simulasi digital selesai (M4)", budget_jt: 20, critical: true, hours: [12.0, 5.0, 35.0, 5.0], accountable: "P-03" },
    WbsActivity { code: "4.3", phase: "4.0", name: "Dashboard dan visualisasi", start_w: 16, end_w: 18, output: "Desain antarmuka dashboard simulasi", budget_jt: 12, critical: false, hours: [12.0, 5.0, 35.0, 5.0], accountable: "P-03" },
    WbsActivity { code: "4.4", phase: "4.0", name: "Verifikasi & sensitivitas (Testing)", start_w: 21, end_w: 22, output: "Laporan verifikasi & ≥ 3 skenario (M5)", budget_jt: 8, critical: true, hours: [12.0, 10.0, 15.0, 10.0], accountable: "P-04" },
    WbsActivity { code: "5.1", phase: "5.0", name: "Analisis kapasitas & energi", start_w: 16, end_w: 18, output: "Kajian teknis kapasitas & kebutuhan daya", budget_jt: 8, critical: false, hours: [12.0, 25.0, 15.0, 25.0], accountable: "P-04" },
    WbsActivity { code: "5.2", phase: "5.0", name: "Analisis biaya & skenario", start_w: 19, end_w: 21, output: "Model ekonomi (CAPEX/OPEX/NPV/IRR)", budget_jt: 10, critical: false, hours: [12.0, 10.0, 10.0, 65.0], accountable: "P-04" },
    WbsActivity { code: "5.3", phase: "5.0", name: "Evaluasi kelayakan final", start_w: 23, end_w: 23, output: "Kesimpulan kelayakan terpadu (M6)", budget_jt: 5, critical: true, hours: [12.0, 5.0, 5.0, 25.0], accountable: "P-04" },
    WbsActivity { code: "6.1", phase: "6.0", name: "Identifikasi & mitigasi risiko", start_w: 15, end_w: 16, output: "Risk register & matriks risiko proyek", budget_jt: 5, critical: false, hours: [12.0, 5.0, 5.0, 25.0], accountable: "P-04" },
    WbsActivity { code: "6.2", phase: "6.0", name: "Rencana external technical review", start_w: 17, end_w: 18, output: "TOR & pelaksanaan review vendor (EXT-01)", budget_jt: 6, critical: false, hours: [0.0, 0.0, 0.0, 0.0], accountable: "P-01" },
    WbsActivity { code: "6.3", phase: "6.0", name: "Evaluasi hasil review simulatif", start_w: 21, end_w: 22, output: "Catatan revisi & disposisi teknis", budget_jt: 3, critical: false, hours: [12.0, 5.0, 5.0, 5.0], accountable: "P-01" },
    WbsActivity { code: "7.1", phase: "7.0", name: "Integrasi dokumen & laporan", start_w: 21, end_w: 23, output: "Paket 5 deliverable terintegrasi", budget_jt: 6, critical: true, hours: [28.0, 5.0, 5.0, 15.0], accountable: "P-01" },
    WbsActivity { code: "7.2", phase: "7.0", name: "Presentasi & handover (UAT)", start_w: 24, end_w: 24, output: "Berita acara serah terima draft (M7)", budget_jt: 4, critical: true, hours: [4.0, 5.0, 5.0, 5.0], accountable: "SPN-01" },
];

pub struct ScenarioPreset {
    pub c0: f64,
    pub cfs: [f64; 5],
    pub efficiency: &'static str,
}

pub fn get_scenario(model: &str, scenario: &str) -> ScenarioPreset {
    match (model, scenario) {
        ("modelA", "optimis") => ScenarioPreset { c0: 180.0, cfs: [75.0, 80.0, 85.0, 90.0, 95.0], efficiency: "Adopsi Cepat 3 IPAL" },
        ("modelA", "pesimis") => ScenarioPreset { c0: 180.0, cfs: [40.0, 42.0, 45.0, 48.0, 50.0], efficiency: "Adopsi Terbatas" },
        ("modelA", _) => ScenarioPreset { c0: 180.0, cfs: [55.0, 60.0, 65.0, 70.0, 75.0], efficiency: "Standar DLH 2 IPAL" },
        (_, "optimis") => ScenarioPreset { c0: 420.0, cfs: [160.0, 175.0, 185.0, 195.0, 205.0], efficiency: "92% Penyisihan MP" },
        (_, "pesimis") => ScenarioPreset { c0: 490.0, cfs: [105.0, 110.0, 115.0, 120.0, 125.0], efficiency: "72% Penyisihan MP" },
        _ => ScenarioPreset { c0: 450.0, cfs: [135.0, 145.0, 155.0, 165.0, 175.0], efficiency: "85% Penyisihan MP" },
    }
}

pub struct TeamMember {
    pub id: &'static str,
    pub short_name: &'static str,
    pub name: &'static str,
    pub role: &'static str,
    pub hours: &'static str,
    pub hours_label: &'static str,
    pub total_cost: &'static str,
    pub focus: &'static str,
    pub avatar: &'static str,
    pub bar_pct: f64,
    pub bar_color: &'static str,
}

pub const TEAM_MEMBERS: &[TeamMember] = &[
    TeamMember {
        id: "P-01",
        short_name: "Ichsan",
        name: "Muh. Ichsan Salam",
        role: "Project Manager (PM) & System Integrator Lead",
        hours: "272 Jam",
        hours_label: "272 Jam",
        total_cost: "Rp34 Jt",
        focus: "Perencanaan, tata kelola stakeholder (1.1–1.3), manajemen vendor review (6.2–6.3), & integrasi 5 dokumen (7.1–7.2).",
        avatar: "images/v4/avatar-p01-ichsan.webp",
        bar_pct: 86.0,
        bar_color: "#8ff5d4",
    },
    TeamMember {
        id: "P-02",
        short_name: "Salwah",
        name: "Salwah Niko Agustine",
        role: "Process & Filtration Conceptual Designer",
        hours: "300 Jam",
        hours_label: "300 Jam",
        total_cost: "Rp30 Jt",
        focus: "Riset karakterisasi air limbah & mikroplastik (2.1–2.3), komparasi ≥ 3 metode filtrasi (3.1), & desain proses (3.2).",
        avatar: "images/v4/avatar-p02-salwah.webp",
        bar_pct: 96.0,
        bar_color: "#57ddff",
    },
    TeamMember {
        id: "P-03",
        short_name: "Balqis",
        name: "Balqis Safira Putri",
        role: "Digital Simulation & IoT Architecture Modeler",
        hours: "300 Jam",
        hours_label: "300 Jam",
        total_cost: "Rp30 Jt",
        focus: "Spesifikasi arsitektur IoT (3.3), rumus matematis (4.1), engine simulasi digital (4.2), & antarmuka dashboard (4.3).",
        avatar: "images/v4/avatar-p03-balqis.webp",
        bar_pct: 96.0,
        bar_color: "#b4ff6a",
    },
    TeamMember {
        id: "P-04",
        short_name: "Malika",
        name: "Malika Putri Rizani",
        role: "Cost, Feasibility & Risk/QA Analyst",
        hours: "300 Jam",
        hours_label: "300 Jam",
        total_cost: "Rp30 Jt",
        focus: "QA verifikasi & sensitivitas (4.4), kapasitas/energi (5.1), model NPV/IRR/Payback (5.2–5.3), & Risk Register (6.1).",
        avatar: "images/v4/avatar-p04-malika.webp",
        bar_pct: 96.0,
        bar_color: "#8ff5d4",
    },
    TeamMember {
        id: "EXT-01",
        short_name: "EXT-01",
        name: "Konsultan Teknik Lingkungan / Reviewer IPAL",
        role: "External Technical Reviewer / Konsultan",
        hours: "1 Paket Kontrak",
        hours_label: "SLA W17–22",
        total_cost: "Rp6 Jt",
        focus: "Independent technical review pada WBS 6.2 terhadap desain konsep filtrasi & asumsi simulasi serta masukan revisi (6.3).",
        avatar: "images/v4/avatar-ext01-reviewer.webp",
        bar_pct: 54.0,
        bar_color: "#fff981",
    },
];

pub struct RiskItem {
    pub id: &'static str,
    pub wbs: &'static str,
    pub cause: &'static str,
    pub event: &'static str,
    pub impact_desc: &'static str,
    pub p: u8,
    pub i: u8,
    pub score: u8,
    pub level: &'static str,
    pub mitigation: &'static str,
    pub contingency: &'static str,
    pub owner: &'static str,
}

pub const RISK_REGISTER: &[RiskItem] = &[
    RiskItem {
        id: "RSK-01",
        wbs: "WBS 2.1–2.3",
        cause: "Variasi ukuran/polimer mikroplastik pada data sekunder IPAL komunal.",
        event: "Bias penetapan asumsi parameter awal.",
        impact_desc: "Akurasi baseline model simulasi menurun.",
        p: 4,
        i: 4,
        score: 16,
        level: "HIGH",
        mitigation: "Gunakan ≥ 3 jurnal Q1/Q2 terindeks & baku mutu resmi DLH; kunci batas asumsi pada Milestone M2 (W8).",
        contingency: "Perluas rentang parameter uji sensitivitas pada WBS 4.4.",
        owner: "P-02 (Salwah) — Process Lead",
    },
    RiskItem {
        id: "RSK-02",
        wbs: "WBS 6.2, 6.3",
        cause: "Keterlambatan penunjukan final atau respons EXT-01 (reviewer teknis).",
        event: "Review teknis mundur melewati W17–W18.",
        impact_desc: "Menghambat revisi model (6.3) dan integrasi laporan final (7.1).",
        p: 4,
        i: 4,
        score: 16,
        level: "HIGH",
        mitigation: "Konfirmasi entitas final EXT-01 & kirim TOR maksimal W12 (30 Nov 2026) dengan SLA 10 hari kerja.",
        contingency: "Gunakan Contingency Reserve (Rp3–6 Jt) untuk mengaktifkan reviewer ahli cadangan.",
        owner: "P-01 (Ichsan) — Project Manager",
    },
    RiskItem {
        id: "RSK-03",
        wbs: "WBS 4.1, 4.2",
        cause: "Kompleksitas persamaan efisiensi filtrasi multi-polimer & logika sensor IoT.",
        event: "Kegagalan konvergensi numerik atau bug pada engine simulasi di W16–W20.",
        impact_desc: "Milestone M4 (W20) terlambat pada jalur kritis.",
        p: 3,
        i: 5,
        score: 15,
        level: "HIGH",
        mitigation: "Lakukan verifikasi rumus secara modular pada WBS 4.1 (W12–W14) sebelum penulisan kode penuh.",
        contingency: "Gunakan model parametrik deterministik bertahap & alokasi jam lembur teknis dari cadangan.",
        owner: "P-03 (Balqis) — IoT & Sim Lead",
    },
    RiskItem {
        id: "RSK-04",
        wbs: "WBS 3.2, 4.3",
        cause: "Ekspektasi berlebih untuk merinci gambar konstruksi/fabrikasi alat fisik.",
        event: "Scope creep keluar dari batas studi konseptual.",
        impact_desc: "Melewati batas waktu Conceptual Design Freeze M3 (W15).",
        p: 3,
        i: 4,
        score: 12,
        level: "MEDIUM",
        mitigation: "Perketat kontrol gate review pada W11 & W15 sesuai batas In-Scope/Out-of-Scope Project Charter.",
        contingency: "Pangkas fitur animasi/visualisasi sekunder pada dashboard WBS 4.3.",
        owner: "P-01 (Ichsan) & P-02 (Salwah)",
    },
    RiskItem {
        id: "RSK-05",
        wbs: "WBS 5.1–5.3",
        cause: "Fluktuasi harga membran industri dan tarif energi listrik IPAL.",
        event: "Deviasi tinggi pada estimasi CAPEX/OPEX implementasi.",
        impact_desc: "Simulasi NPV, IRR, dan Payback Period menjadi kurang representatif.",
        p: 3,
        i: 3,
        score: 9,
        level: "MEDIUM",
        mitigation: "Susun evaluasi finansial dalam 3 skenario (Optimis, Moderat, Pesimis) & 2 perspektif model.",
        contingency: "Cantumkan margin of error (± 15%) dan batas break-even secara eksplisit pada laporan W23.",
        owner: "P-04 (Malika) — Cost & QA Lead",
    },
    RiskItem {
        id: "RSK-06",
        wbs: "WBS 1.2, 7.1",
        cause: "Ketidaksinkronan angka biaya, jadwal, atau peran EXT-01 antar-deliverable.",
        event: "Inkonsistensi dokumen saat evaluasi tugas besar.",
        impact_desc: "Mengurangi nilai kriteria 5 Connected Deliverables.",
        p: 3,
        i: 4,
        score: 12,
        level: "MEDIUM",
        mitigation: "Integrasikan EXT-01 konsisten di Charter, WBS, Cost, RACI, & Risk menggunakan matriks ketertelusuran.",
        contingency: "Audit silang seluruh tabel pada WBS 7.1 (W21–W23) sebelum presentasi W24.",
        owner: "P-01 (Ichsan) & P-04 (Malika)",
    },
];

pub struct QaSection {
    pub heading: &'static str,
    pub items: &'static [&'static str],
}

pub struct QaTopic {
    pub key: &'static str,
    pub short_code: &'static str,
    pub code: &'static str,
    pub title: &'static str,
    pub sections: &'static [QaSection],
}

pub const QA_TOPICS: &[QaTopic] = &[
    QaTopic {
        key: "verdict",
        short_code: "CH 01",
        code: "CH 01 · EXECUTIVE VERDICT",
        title: "Syarat Keputusan Conditional GO",
        sections: &[
            QaSection {
                heading: "3 Gerbang Wajib Keputusan GO",
                items: &[
                    "Gate 1 (W8 / M2): Kunci data sebaran mikroplastik (PE, PP, PET) & baku mutu DLH dari ≥ 3 jurnal Q1/Q2.",
                    "Gate 2 (W12): Kirim TOR final ke EXT-01 (PT Tirta Enviro Konsultan) dengan SLA 10 hari kerja.",
                    "Gate 3 (W1–W24): Disiplin penuh batas scope 100% digital non-fisik tanpa pengadaan hardware.",
                ],
            },
            QaSection {
                heading: "Ringkasan Model B vs Model A (r = 10%, 5 Thn)",
                items: &[
                    "Model B Pilot IPAL (I0 Rp450 Jt): NPV +Rp130,37 Jt · IRR 20,27% · ROI 72,22% · PBP 3,09 thn.",
                    "Model A Cost-Avoidance Studi (I0 Rp180 Jt): NPV +Rp62,80 Jt · IRR 22,13% · ROI 80,56% · PBP 3,00 thn.",
                ],
            },
        ],
    },
    QaTopic {
        key: "lab",
        short_code: "CH 02",
        code: "CH 02 · ARSITEKTUR & SCOPE",
        title: "Arsitektur 5-Layer & Kriteria Sukses",
        sections: &[
            QaSection {
                heading: "Arsitektur Sistem Konseptual (5 Layer)",
                items: &[
                    "Layer 1 — Inlet IPAL: Karakterisasi debit & partikel PE, PP, PET, dan serat sintetis < 5 mm.",
                    "Layer 2 — Filtrasi Bertingkat: Pre-filter mekanis + Membran Ultrafiltrasi (target penyisihan ≥ 85%).",
                    "Layer 3 — Sensor IoT Virtual: Turbidity, Differential Pressure (ΔP), Debit, & Deteksi Laser Optik.",
                    "Layer 4 — Engine Simulasi Digital: Persamaan penyisihan multi-polimer & kurva fouling membran.",
                    "Layer 5 — Dashboard Monitoring: Telemetri efisiensi, early warning fouling, & kajian energi.",
                ],
            },
            QaSection {
                heading: "4 Success Criteria Proyek",
                items: &[
                    "Selesai tepat 24 minggu (14 Sep 2026 – 28 Feb 2027) melalui 7 Milestones (M1–M7).",
                    "Total biaya tidak melebihi pagu Rp180 Jt (WBS Rp165 Jt + Reserve Rp15 Jt).",
                    "Lolos verifikasi sensitivitas ≥ 3 skenario & disposisi review independen EXT-01.",
                    "Paket 5 deliverable terintegrasi siap dijadikan dasar keputusan investasi DLH.",
                ],
            },
        ],
    },
    QaTopic {
        key: "plan",
        short_code: "CH 03",
        code: "CH 03 · CHARTER, WBS & CRITICAL PATH",
        title: "Detail Alokasi 7 Fase & Jalur Kritis",
        sections: &[
            QaSection {
                heading: "Alokasi 7 Fase (Subtotal WBS = Rp165 Juta)",
                items: &[
                    "1.0 Initiation (W1–W3 · Rp12 Jt): Kickoff, Charter (M1), & Stakeholder.",
                    "2.0 Research (W3–W8 · Rp22 Jt): Baku mutu IPAL, literatur polimer, Baseline (M2).",
                    "3.0 Conceptual Design (W9–W15 · Rp32 Jt): Komparasi ≥ 3 filtrasi, desain proses (M3), IoT.",
                    "4.0 Digital Modeling & Sim (W12–W22 · Rp52 Jt): Rumus, Engine (M4), Dashboard, QA Testing (M5).",
                    "5.0 Feasibility Analysis (W16–W23 · Rp23 Jt): Kapasitas/energi, Model NPV/IRR, Kelayakan (M6).",
                    "6.0 Risk & External Review (W15–W22 · Rp14 Jt): Risk Register, Review EXT-01, Revisi.",
                    "7.0 Documentation & Closing (W21–W24 · Rp10 Jt): Integrasi 5 dokumen & Handover (M7).",
                ],
            },
            QaSection {
                heading: "Critical Path (Zero Slack — 24 Minggu)",
                items: &[
                    "Path A (Teknis): 1.1 → 1.3 → 2.1 → 2.3 (M2) → 3.1 → 3.2 (M3) → 4.2 (M4) → 4.4 (M5) → 5.3 (M6) → 7.2 (M7).",
                    "Path B (Integrasi): ... → 4.2 (W20) → 7.1 Integrasi (W21–W23) → 7.2 Handover (W24).",
                ],
            },
        ],
    },
    QaTopic {
        key: "tco",
        short_code: "CH 04A",
        code: "CH 04A · COST & 5-YEAR TCO",
        title: "Rincian 6 Pos Anggaran & Rumus TCO",
        sections: &[
            QaSection {
                heading: "6 Pos Anggaran Proyek Studi (Total Rp180 Juta)",
                items: &[
                    "CAPEX Studi Digital (14,44%): Rp26 Jt — CAD/Proses Rp6 Jt, Engine Simulasi Rp14 Jt, Dashboard Rp6 Jt.",
                    "OPEX PM P-01 (18,89%): Rp34 Jt — 272 jam @ Rp125.000/jam.",
                    "OPEX 3 Specialist (50,00%): Rp90 Jt — P-02, P-03, P-04 (3 × 300 jam @ Rp100.000/jam).",
                    "OPEX Komputasi & Ops (5,00%): Rp9 Jt — Data baku mutu, jurnal Q1/Q2, cloud, admin.",
                    "OPEX EXT-01 (3,33%): Rp6 Jt — Kontrak jasa Konsultan Teknik Lingkungan.",
                    "Contingency Reserve (8,33%): Rp15 Jt — Cadangan risiko 9,09% dari subtotal WBS.",
                ],
            },
            QaSection {
                heading: "Rumus 5-Year TCO",
                items: &[
                    "Model B Pilot IPAL: (CAPEX Rp450 Jt + OPEX 5 Thn Rp275 Jt) ÷ 0,90 = Rp805,56 Jt (Reserve 10% = Rp80,56 Jt).",
                    "Proyek Studi Digital: CAPEX Rp26 Jt + OPEX Rp139 Jt + Cloud 5 Thn Rp30 Jt + Reserve Rp15 Jt = Rp210,00 Jt.",
                ],
            },
        ],
    },
    QaTopic {
        key: "cashflow",
        short_code: "CH 04B",
        code: "CH 04B · METODOLOGI FINANSIAL",
        title: "Rumus NPV, IRR, ROI, Payback & Tabel PV",
        sections: &[
            QaSection {
                heading: "Rumus Step-by-Step (Discount Rate r = 10%, 5 Tahun)",
                items: &[
                    "NPV = -I0 + Σ [CFt / (1 + 0,10)^t] → Model B Moderat: -450 + 580,37 = +Rp130,37 Jt.",
                    "IRR (pada NPV = 0) → Model B Moderat = 20,27% (> 10% hurdle rate).",
                    "ROI 5 Thn = ((ΣCF - I0) / I0) × 100% = ((775 - 450) / 450) × 100% = 72,22%.",
                    "Simple Payback = 3 + (15 / 165) = 3,09 tahun (≈ 3 tahun 1 bulan).",
                ],
            },
            QaSection {
                heading: "Tabel Arus Kas Baseline Model B (Rp Juta)",
                items: &[
                    "Y0: Net -450 · Kumulatif -450 · PV -450,00",
                    "Y1: Net +135 · Kumulatif -315 · PV +122,73",
                    "Y2: Net +145 · Kumulatif -170 · PV +119,83",
                    "Y3: Net +155 · Kumulatif -15 · PV +116,45",
                    "Y4: Net +165 · Kumulatif +150 · PV +112,70",
                    "Y5: Net +175 · Kumulatif +325 · PV +108,66 (Total Net CF: +Rp775 Jt)",
                ],
            },
        ],
    },
    QaTopic {
        key: "team",
        short_code: "CH 05",
        code: "CH 05 · RACI & RESOURCE LEVELLING",
        title: "Distribusi Accountable (A) & Hasil Levelling",
        sections: &[
            QaSection {
                heading: "Distribusi Peran Accountable (Tepat 1 'A' per WBS)",
                items: &[
                    "SPN-01 (Sponsor DLH): A pada 1.1 Kickoff, 1.2 Charter, & 7.2 Handover (UAT).",
                    "P-01 Muh. Ichsan (PM): A pada 1.3 Stakeholder, 2.3 Baseline, 6.2–6.3 EXT-01, 7.1 Integrasi.",
                    "P-02 Salwah Niko (Process): A pada 2.1–2.2 Riset IPAL & 3.1–3.2 Desain Filtrasi.",
                    "P-03 Balqis Safira (IoT/Sim): A pada 3.3 IoT & 4.1–4.3 Rumus, Engine, Dashboard.",
                    "P-04 Malika Putri (Cost/QA): A pada 4.4 QA Testing, 5.1–5.3 Kelayakan Finansial, 6.1 Risk.",
                ],
            },
            QaSection {
                heading: "Ringkasan Resource Levelling (Kapasitas 20 jam/mgg)",
                items: &[
                    "P-01: 25,3 jam (127% @ W21) → 19,5 jam (98%).",
                    "P-02: 25,8 jam (129% @ W12) → 19,4 jam (97%).",
                    "P-03: 30,8 jam (154% @ W12–14) → 19,8 jam (99%).",
                    "P-04: 34,2 jam (171% @ W21) → 19,6 jam (98%).",
                ],
            },
        ],
    },
    QaTopic {
        key: "risk",
        short_code: "CH 06",
        code: "CH 06 · RISK, EVM & CHANGE CONTROL",
        title: "Detail 6 Risiko, EVM W15 & CR-01",
        sections: &[
            QaSection {
                heading: "6 Risiko Terpetakan (3 High, 3 Medium)",
                items: &[
                    "RSK-01 (High 16 · P-02): Bias data polimer → Mitigasi ≥ 3 jurnal Q1/Q2 & kunci di M2.",
                    "RSK-02 (High 16 · P-01): Keterlambatan EXT-01 → TOR maks W12, SLA 10 HK, cadangan Rp6 Jt.",
                    "RSK-03 (High 15 · P-03): Konvergensi simulasi → Validasi rumus 4.1 & QA sensitivitas 4.4.",
                    "RSK-04 (Med 12 · P-01): Scope creep fisik · RSK-05 (Med 9 · P-04): Asumsi ekonomi · RSK-06 (Med 12 · P-01): Sinkronisasi dokumen.",
                ],
            },
            QaSection {
                heading: "EVM Minggu 15 & Dampak CR-01",
                items: &[
                    "EVM W15: BAC Rp165 Jt · PV Rp80,50 Jt · EV Rp66,00 Jt · AC Rp75,00 Jt · SPI 0,82 · CPI 0,88 · EAC Rp187,50 Jt.",
                    "CR-01 Approve Parsial: Parametric Fouling Alert +Rp9 Jt dari Reserve (sisa Rp6 Jt, total tetap Rp180 Jt, jadwal tetap 24 mgg, NPV naik +Rp130,37 → +Rp140,86 Jt, tambah RSK-07 Med 12).",
                ],
            },
        ],
    },
];
