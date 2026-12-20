# MICROPLASTIC HUNTER (`MPH-2026-01`)
## Integrated Project Plan & Baseline v1.0 (Audited)
**Studi Kelayakan, Desain Konseptual, dan Simulasi Digital Sistem Filtrasi serta Pemantauan IoT Mikroplastik pada Air Limbah**

- **Institusi & Mata Kuliah:** Telkom University — Manajemen Proyek (Semester Ganjil 2026/2027)
- **Dosen Pengampu:** Dr. I Ketut Agung Enriko, S.T., M.Sc.
- **Tim Penyusun:** Kelompok 5 Project (4 Mahasiswa Internal + 1 Konsultan/Reviewer Teknis Eksternal)
- **Status Dokumen:** **Baseline v1.0 (Terintegrasi 5 Deliverable Utama + Bonus Analisis Change Request)** — Seluruh 21 aktivitas WBS, ketergantungan jadwal, dan plafon anggaran **Rp180.000.000** dijaga konsisten 100% dengan baseline v0.3/v0.4 dan diselaraskan dengan panduan Tugas Besar serta Slide 15 perkuliahan.

---

## 01. Ringkasan Identitas Proyek & Status Kepatuhan Aturan Dosen

Tabel berikut merangkum parameter proyek Kelompok 5 Project beserta hasil audit kepatuhan terhadap **Panduan Tugas Besar (`4B. Tubes Manpro.pptx.pdf`)** dan **Slide Kuliah 15 (*Project Organization & RACI Matrix*)**.

| Parameter Proyek | Data Terkonfirmasi / Asumsi Studi (Baseline v1.0) | Status Terhadap Aturan Dosen |
| :--- | :--- | :--- |
| **Project ID & Nama** | `MPH-2026-01` — *Microplastic Hunter* (Topik usulan sendiri / *Your Own Idea*) | **SESUAI** (Topik teknologi relevan; menunggu/mengasumsikan persetujuan dosen pengampu) |
| **Ruang Lingkup Utama** | Studi kelayakan, desain konseptual, & simulasi digital filtrasi serta pemantauan IoT air limbah (tanpa fabrikasi fisik) | **SESUAI** (Fokus pada *Project Plan*, bukan membangun produk fisik) |
| **Durasi & Kalender Proyek** | **24 Minggu** (`W1–W24`: **14 September 2026 s.d. 28 Februari 2027**) | **SESUAI** (Syarat minimal $\ge 3\text{ bulan}$ / $\pm 12\text{ minggu}$) |
| **Anggaran Proyek** | **Rp180.000.000** (CAPEX Rp26 jt + OPEX Rp139 jt + *Contingency Reserve* Rp15 jt) | **SESUAI** (Syarat minimal CAPEX + OPEX $\ge \text{Rp100.000.000}$) |
| **Ukuran Kelompok Mahasiswa** | **Tepat 4 Mahasiswa:** Muh. Ichsan Salam (`P-01`), Salwah Niko Agustine (`P-02`), Balqis Safira Putri (`P-03`), Malika Putri Rizani (`P-04`) | **SESUAI** (Aturan kelompok 3–4 mahasiswa; tidak menambah anggota mahasiswa fiktif) |
| **Ukuran Tim Proyek (Total)** | **5 Personel Proyek:** 4 Peneliti Internal (`P-01` s.d. `P-04`) + 1 Pihak Eksternal (`EXT-01` — Konsultan/Reviewer Teknis IPAL pada WBS 6.2 & 6.3) | **SESUAI** (Syarat $\ge 5$ personel proyek dengan peran jelas di struktur & RACI) |
| **Pihak Eksternal / Vendor** | `EXT-01`: Konsultan Teknik Lingkungan / Reviewer Ahli IPAL Eksternal *(Asumsi Entitas Studi: **PT Tirta Enviro Konsultan** — Nama Final: Konfirmasi Tim; Kontrak WBS 6.2 senilai Rp6.000.000)* | **SESUAI** (Tercermin konsisten di Charter, WBS 6.2/6.3, Cost, Struktur, RACI, & Risk; nama PT bersifat asumsi simulasi yang dapat diganti tim) |
| **Sponsor, Steering Committee & Lokasi Studi** | **Sponsor (`SPN-01`):** Dinas Lingkungan Hidup (DLH) / Pengelola Air Limbah Regional<br>**Steering Committee (`STC-01`):** Dr. I Ketut Agung Enriko, S.T., M.Sc.<br>**Lokasi / Sumber Data:** Data Sekunder IPAL Komunal Regional & Literatur Baku Mutu | **SESUAI** (Mengikuti struktur tata kelola pada slide kuliah dosen) |

---

## 02. Deliverable 1: Project Charter

### 2.1 Identitas Dokumen Charter

| Atribut Charter | Rincian |
| :--- | :--- |
| **Project Title** | Studi Kelayakan, Desain Konseptual, dan Simulasi Digital Sistem Filtrasi serta Pemantauan Mikroplastik pada Air Limbah (*Microplastic Hunter*) |
| **Project ID** | `MPH-2026-01` |
| **Project Sponsor (`SPN-01`)** | Dinas Lingkungan Hidup (DLH) / Pengelola Air Limbah Regional *(Pemilik & Pengguna Hasil Studi)* |
| **Steering Committee (`STC-01`)** | Dr. I Ketut Agung Enriko, S.T., M.Sc. *(Dosen Pengampu — Arahan & Keputusan Strategis)* |
| **Project Manager (`P-01`)** | Muh. Ichsan Salam *(Project Manager & System Integrator Lead)* |
| **High-Level Timeline** | 24 Minggu (`W1` mulai **14 September 2026** — `W24` selesai **28 Februari 2027**) |
| **High-Level Budget** | **Rp180.000.000** (CAPEX Studi Rp26.000.000 + OPEX Studi Rp139.000.000 + *Contingency Reserve* Rp15.000.000) |
| **High-Level Approach (Pendekatan)** | Studi berbasis literatur & data sekunder IPAL komunal $\rightarrow$ Komparasi multi-kriteria $\ge 3$ teknologi filtrasi $\rightarrow$ Desain proses & arsitektur IoT konseptual $\rightarrow$ Simulasi digital & uji sensitivitas 3 skenario $\rightarrow$ Audit eksternal independen (`EXT-01`) |
| **Pihak Eksternal (Overview)** | `EXT-01` — Konsultan Teknik Lingkungan / Reviewer IPAL Eksternal *(Asumsi: PT Tirta Enviro Konsultan)* untuk review teknis independen pada WBS `6.2–6.3` |

### 2.2 Latar Belakang, Business Justification, & Manfaat Proyek
- **Latar Belakang & Masalah:** Pencemaran mikroplastik pada efluen instalasi pengolahan air limbah (IPAL) komunal memiliki variasi ukuran partikel, bentuk (serat, fragmen, film), dan jenis polimer yang kompleks. Bagi **Dinas Lingkungan Hidup (DLH) / Pengelola Air Limbah Regional**, pengadaan unit filtrasi fisik maupun pemasangan sensor IoT secara spekulatif tanpa pemodelan tervalidasi berisiko menyebabkan *wrong-sizing*, penyumbatan membran (*fouling*) dini, dan pemborosan anggaran publik.
- **Business Justification:** Proyek studi ini membandingkan alternatif teknologi filtrasi secara objektif, merancang alur proses dan arsitektur pemantauan IoT secara konseptual, serta menguji sensitivitas parameter teknis-ekonomi melalui simulasi digital sebagai gerbang keputusan (*Pre-Investment Gate*) sebelum pengadaan fisik dilakukan.
- **Manfaat Utama Proyek (Project Benefits):**
  1. Menghindari biaya desain ulang (*rework*) dan kesalahan spesifikasi pengadaan unit filtrasi IPAL komunal (*cost-avoidance*).
  2. Menyediakan dasar analisis kelayakan tekno-ekonomi (kapasitas, energi, CAPEX/OPEX, NPV, IRR, *Payback*) dalam 3 skenario risiko yang terukur.
  3. Memberikan cetak biru arsitektur pemantauan kualitas air berbasis IoT yang siap ditindaklanjuti ke tahap *prototyping* atau tender pada fase berikutnya.

### 2.3 Tujuan Terukur (Objectives) & Kriteria Keberhasilan (Success Criteria)
- **OBJ-01 (Kebutuhan & Batas Sistem):** Mendokumentasikan parameter efluen IPAL komunal dan batasan sistem filtrasi mikroplastik secara lengkap pada akhir **W8 (08 November 2026)**. *Kriteria Sukses:* Dokumen *Requirement Baseline* disetujui (`M2`).
- **OBJ-02 (Komparasi Teknologi):** Membandingkan minimal **3 alternatif metode filtrasi mikroplastik** menggunakan matriks evaluasi multi-kriteria (tekno-ekonomi) pada akhir **W11 (29 November 2026)**. *Kriteria Sukses:* Matriks perbandingan $\ge 3$ metode lengkap dengan pembobotan.
- **OBJ-03 (Desain Konseptual & Arsitektur IoT):** Menyusun diagram alir proses (*Process Flow Diagram*), spesifikasi teknis konseptual, dan rancangan arsitektur sensor/pemantauan IoT pada akhir **W15 (27 Desember 2026)**. *Kriteria Sukses:* *Conceptual Design Freeze* tercapai (`M3`) tanpa *scope creep*.
- **OBJ-04 (Simulasi Digital & Uji Sensitivitas):** Membangun model perhitungan matematis, antarmuka *dashboard* simulasi digital, serta memverifikasi minimal **3 skenario sensitivitas** (Optimis, Moderat, Pesimis) pada akhir **W22 (14 Februari 2027)**. *Kriteria Sukses:* Simulasi konvergen (`M4`) dan laporan verifikasi disetujui QA (`M5`).
- **OBJ-05 (Kelayakan Tekno-Ekonomi):** Menghasilkan laporan studi kelayakan komprehensif (kapasitas, neraca energi, CAPEX/OPEX, Cash Flow, NPV, IRR, dan *Payback Period*) beserta batasan studi pada akhir **W23 (21 Februari 2027)**. *Kriteria Sukses:* Laporan kelayakan final dikunci (`M6`).
- **OBJ-06 (Integrasi Manajemen Proyek):** Menyelesaikan 5 dokumen utama manajemen proyek yang konsisten dan terintegrasi penuh dalam durasi **24 minggu** dengan batas anggaran **Rp180.000.000** pada **W24 (28 Februari 2027)**. *Kriteria Sukses:* Berita acara serah terima disahkan Sponsor (`M7`).

### 2.4 Batasan Ruang Lingkup (In-Scope vs Out-of-Scope) & Deliverables Utama

| In-Scope (Termasuk dalam Proyek) | Out-of-Scope (Di Luar Proyek) | Deliverables Proyek (`D-01` s.d. `D-06`) |
| :--- | :--- | :--- |
| • Kajian literatur mikroplastik & data sekunder IPAL komunal DLH<br>• Komparasi $\ge 3$ metode filtrasi mikroplastik<br>• Desain konseptual proses filtrasi & neraca massa/energi<br>• Rancangan arsitektur sistem pemantauan IoT<br>• Model matematis & *dashboard* simulasi digital<br>• Analisis sensitivitas (3 skenario) & kelayakan finansial<br>• *External technical review* oleh konsultan/reviewer ahli (`EXT-01`)<br>• Penyusunan 5 *connected deliverables* manajemen proyek | • Pembelian atau fabrikasi unit filter fisik<br>• Instalasi sensor IoT fisik di lapangan<br>• Pengambilan sampel air & uji laboratorium basah/fisik<br>• Operasional IPAL komunal atau *pilot plant* nyata<br>• Sertifikasi produk komersial atau perizinan konstruksi<br>• Klaim efektivitas alat berbasis uji empiris lapangan<br>• Kontrak pengadaan fisik komersial yang mengikat | • **D-01:** *Feasibility Study Report* (Laporan Studi Kelayakan)<br>• **D-02:** *Conceptual Engineering Design & IoT Architecture*<br>• **D-03:** *Digital Simulation Model & Interactive Dashboard*<br>• **D-04:** *Techno-Economic & Financial Assessment*<br>• **D-05:** *5 Connected Project Management Deliverables*<br>• **D-06:** *Final Presentation & Handover Package* |

### 2.5 Daftar Pemangku Kepentingan Utama (Key Stakeholders)

| ID Stakeholder | Entitas / Nama | Peran pada Proyek | Kepentingan & Ekspektasi Utama |
| :--- | :--- | :--- | :--- |
| **SPN-01** | Dinas Lingkungan Hidup (DLH) / Pengelola Air Limbah Regional | *Project Sponsor* (Pemilik / Pengguna) | Persetujuan *scope* Charter, otorisasi pendanaan Rp180 juta, serta penerimaan hasil akhir (*UAT & Handover*). |
| **STC-01** | Dr. I Ketut Agung Enriko, S.T., M.Sc. | *Steering Committee* (Dosen, Pembimbing, Evaluator) | Memberikan arahan & keputusan strategis akademik serta menilai konsistensi *5 Connected Deliverables*. |
| **P-01 s.d. P-04** | Kelompok 5 Project (4 Mahasiswa Internal) | Tim Pelaksana Inti Proyek (*PM, Process Lead, IoT/Sim Lead, Cost/QA Lead*) | Menyelesaikan seluruh fase studi dan simulasi tepat waktu (24 minggu) sesuai anggaran (Rp180 juta) dan standar kualitas. |
| **EXT-01** | Konsultan Teknik Lingkungan / Reviewer IPAL Eksternal *(Asumsi: PT Tirta Enviro Konsultan)* | *External Technical Reviewer* (WBS 6.2 & 6.3) | Mengaudit validitas parameter desain proses, asumsi pemodelan filtrasi, dan kewajaran estimasi tekno-ekonomi pada W17–W22. |

---

## 03. Deliverable 2: Work Breakdown Structure (WBS), Jadwal Kalender, & Milestone

### 3.1 Struktur Hierarki WBS Level 1 & Level 2 (7 Fase, 21 Aktivitas)
Proyek dibagi menjadi **7 Fase WBS Level 1** dan **21 Aktivitas WBS Level 2** selama **24 minggu** (`14 September 2026 – 28 Februari 2027`) dengan asumsi ketergantungan utama *Finish-to-Start (FS)*:
- **1.0 Initiation** (`W1–W3` | 14 Sep – 04 Okt 2026) — **Rp12.000.000** *(1.1, 1.2, 1.3)*
- **2.0 Research & Requirements** (`W3–W8` | 28 Sep – 08 Nov 2026) — **Rp22.000.000** *(2.1, 2.2, 2.3)*
- **3.0 Conceptual Design** (`W9–W15` | 09 Nov – 27 Des 2026) — **Rp32.000.000** *(3.1, 3.2, 3.3)*
- **4.0 Digital Modeling & Simulation** (`W12–W22` | 30 Nov 2026 – 14 Feb 2027) — **Rp52.000.000** *(4.1, 4.2, 4.3, 4.4)*
- **5.0 Feasibility Analysis** (`W16–W23` | 28 Des 2026 – 21 Feb 2027) — **Rp23.000.000** *(5.1, 5.2, 5.3)*
- **6.0 Risk & External Review** (`W15–W22` | 21 Des 2026 – 14 Feb 2027) — **Rp14.000.000** *(6.1, 6.2, 6.3)*
- **7.0 Documentation & Closing** (`W21–W24` | 01 Feb – 28 Feb 2027) — **Rp10.000.000** *(7.1, 7.2)*
- **Subtotal Aktivitas WBS (1.0 s.d. 7.0):** **Rp165.000.000** | **Contingency Reserve (9,09%):** **Rp15.000.000** | **Total:** **Rp180.000.000**

```mermaid
flowchart TD
    ROOT["MPH-2026-01: Microplastic Hunter<br/>Total Rp180.000.000 (WBS Rp165 Jt + Reserve Rp15 Jt)"]
    W1["1.0 Initiation (Rp12 Jt)"]
    W2["2.0 Research & Req (Rp22 Jt)"]
    W3["3.0 Conceptual Design (Rp32 Jt)"]
    W4["4.0 Digital Simulation (Rp52 Jt)"]
    W5["5.0 Feasibility Analysis (Rp23 Jt)"]
    W6["6.0 Risk & Ext Review (Rp14 Jt)"]
    W7["7.0 Closing (Rp10 Jt)"]

    ROOT --> W1 & W2 & W3 & W4 & W5 & W6 & W7
    W1 --> W1D["1.1 Kickoff (4 Jt)<br/>1.2 Charter (4 Jt)<br/>1.3 Stakeholder (4 Jt)"]
    W2 --> W2D["2.1 Air Limbah (8 Jt)<br/>2.2 Literatur MP (8 Jt)<br/>2.3 Parameter Model (6 Jt)"]
    W3 --> W3D["3.1 Evaluasi Filtrasi (10 Jt)<br/>3.2 Desain Proses (12 Jt)<br/>3.3 Spesifikasi & IoT (10 Jt)"]
    W4 --> W4D["4.1 Rumus Simulasi (12 Jt)<br/>4.2 Simulasi Digital (20 Jt)<br/>4.3 Dashboard UI (12 Jt)<br/>4.4 Verifikasi & Sensitivitas (8 Jt)"]
    W5 --> W5D["5.1 Kapasitas & Energi (8 Jt)<br/>5.2 Biaya & Skenario (10 Jt)<br/>5.3 Kelayakan Final (5 Jt)"]
    W6 --> W6D["6.1 Mitigasi Risiko (5 Jt)<br/>6.2 External Review EXT-01 (6 Jt)<br/>6.3 Evaluasi Review (3 Jt)"]
    W7 --> W7D["7.1 Integrasi Laporan (6 Jt)<br/>7.2 Presentasi & Handover (4 Jt)"]
```

### 3.2 Tabel Baseline 21 Aktivitas WBS, Jadwal Kalender, Predecessor, & PIC RACI
*(Kolom `Accountable (A) & Pelaksana (R)` di bawah ini tersinkronisasi 100% dengan Matriks RACI pada Bab 5.3 dan Visual Gantt Chart).*

| WBS | Nama Aktivitas | Minggu | Tanggal Kalender (2026–2027) | Predecessor | Deliverable / Output Aktivitas | Accountable (A) & Pelaksana (R) | Anggaran (Rp) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | ---: |
| **1.1** | Kickoff & kebutuhan awal | W1 (1 mgg) | 14 Sep – 20 Sep 2026 | — | Notulen kebutuhan awal DLH/IPAL | `A`: `SPN-01` \| `R`: `P-01, P-02` | 4.000.000 |
| **1.2** | Project Charter | W2 (1 mgg) | 21 Sep – 27 Sep 2026 | 1.1 | Project Charter draft (**Milestone M1**) | `A`: `SPN-01` \| `R`: `P-01, P-04` | 4.000.000 |
| **1.3** | Stakeholder & kriteria terima | W2–W3 (2 mgg) | 21 Sep – 04 Okt 2026 | 1.1 | Daftar stakeholder & *acceptance criteria* | `A`: `P-01` \| `R`: `P-02, P-04` | 4.000.000 |
| **2.1** | Analisis kebutuhan air limbah | W4–W6 (3 mgg) | 05 Okt – 25 Okt 2026 | 1.3 | Dokumen kebutuhan parameter sistem IPAL | `A`: `P-02` \| `R`: `P-03, P-04` | 8.000.000 |
| **2.2** | Studi literatur mikroplastik | W3–W5 (3 mgg) | 28 Sep – 18 Okt 2026 | 1.2 | Kajian literatur polimer & ukuran partikel | `A`: `P-02` \| `R`: `P-03, P-04` | 8.000.000 |
| **2.3** | Parameter & metodologi model | W7–W8 (2 mgg) | 26 Okt – 08 Nov 2026 | 2.1, 2.2 | *Requirement baseline* & asumsi (**M2**) | `A`: `P-01` \| `R`: `P-02, P-03` | 6.000.000 |
| **3.1** | Evaluasi alternatif filtrasi | W9–W11 (3 mgg) | 09 Nov – 29 Nov 2026 | 2.3 | Matriks perbandingan $\ge 3$ alternatif | `A`: `P-02` \| `R`: `P-03, P-04` | 10.000.000 |
| **3.2** | Desain proses & model konsep | W12–W15 (4 mgg) | 30 Nov – 27 Des 2026 | 3.1 | Diagram alir proses & konsep (**M3**) | `A`: `P-02` \| `R`: `P-01, P-03` | 12.000.000 |
| **3.3** | Spesifikasi & quality criteria | W12–W14 (3 mgg) | 30 Nov – 20 Des 2026 | 3.1 | Spesifikasi konsep & arsitektur IoT | `A`: `P-03` \| `R`: `P-01, P-02` | 10.000.000 |
| **4.1** | Rumus & logika simulasi | W12–W14 (3 mgg) | 30 Nov – 20 Des 2026 | 3.1 | Dokumentasi model perhitungan matematis | `A`: `P-03` \| `R`: `P-01, P-02, P-04` | 12.000.000 |
| **4.2** | Pembuatan simulasi digital | W16–W20 (5 mgg) | 28 Des 2026 – 31 Jan 2027 | 3.2, 4.1 | Model simulasi digital selesai (**M4**) | `A`: `P-03` \| `R`: `P-01, P-02` | 20.000.000 |
| **4.3** | Dashboard dan visualisasi | W16–W18 (3 mgg) | 28 Des 2026 – 17 Jan 2027 | 3.2 | Desain antarmuka *dashboard* simulasi | `A`: `P-03` \| `R`: `P-01, P-04` | 12.000.000 |
| **4.4** | Verifikasi & sensitivitas | W21–W22 (2 mgg) | 01 Feb – 14 Feb 2027 | 4.2, 4.3 | Laporan verifikasi & $\ge 3$ skenario (**M5**) | `A`: `P-04` \| `R`: `P-02, P-03` | 8.000.000 |
| **5.1** | Analisis kapasitas & energi | W16–W18 (3 mgg) | 28 Des 2026 – 17 Jan 2027 | 3.2, 3.3 | Kajian teknis kapasitas & kebutuhan daya | `A`: `P-04` \| `R`: `P-02, P-03` | 8.000.000 |
| **5.2** | Analisis biaya & skenario | W19–W21 (3 mgg) | 18 Jan – 07 Feb 2027 | 5.1 | Model ekonomi (CAPEX/OPEX/NPV/IRR) | `A`: `P-04` \| `R`: `P-01, P-02, P-03` | 10.000.000 |
| **5.3** | Evaluasi kelayakan final | W23 (1 mgg) | 15 Feb – 21 Feb 2027 | 5.2, 4.4 | Kesimpulan kelayakan terpadu (**M6**) | `A`: `P-04` \| `R`: `P-01, P-02` | 5.000.000 |
| **6.1** | Identifikasi dan mitigasi risiko | W15–W16 (2 mgg) | 21 Des 2026 – 03 Jan 2027 | 3.3 | *Risk register* & matriks risiko proyek | `A`: `P-04` \| `R`: `P-01, P-02` | 5.000.000 |
| **6.2** | Rencana external technical review | W17–W18 (2 mgg) | 04 Jan – 17 Jan 2027 | 6.1, 3.2 | TOR & pelaksanaan review vendor (`EXT-01`) | `A`: `P-01` \| `R`: **`EXT-01`** | 6.000.000 |
| **6.3** | Evaluasi hasil review simulatif | W21–W22 (2 mgg) | 01 Feb – 14 Feb 2027 | 6.2, 4.2 | Catatan revisi & disposisi teknis | `A`: `P-01` \| `R`: `P-02, P-03, P-04` | 3.000.000 |
| **7.1** | Integrasi dokumen & laporan | W21–W23 (3 mgg) | 01 Feb – 21 Feb 2027 | 4.2, 6.2, 5.1* | Paket 5 *deliverable* terintegrasi | `A`: `P-01` \| `R`: `P-02, P-03, P-04` | 6.000.000 |
| **7.2** | Presentasi & handover | W24 (1 mgg) | 22 Feb – 28 Feb 2027 | 7.1, 5.3, 6.3, 4.4 | Berita acara serah terima draft (**M7**) | `A`: `SPN-01` \| `R`: `P-01 s.d. P-04` | 4.000.000 |
| — | **Subtotal Biaya Aktivitas WBS** | **W1–W24** | **14 Sep 2026 – 28 Feb 2027** | — | **21 Output Aktivitas Terverifikasi** | **Tim & EXT-01** | **165.000.000** |
| — | **Contingency Reserve (9,09%)** | Cadangan | Selama Proyek Berjalan | — | Cadangan risiko manajemen & teknis | `A`: `P-01` (PM) | **15.000.000** |
| — | **TOTAL ANGGARAN PROYEK** | **24 Minggu** | **14 Sep 2026 – 28 Feb 2027** | — | **Baseline Anggaran Terkunci** | — | **180.000.000** |

### 3.3 Daftar Milestone Utama (M1 s.d. M7) & Jalur Kritis (Critical Path)

| Kode | Nama Milestone | Minggu Target | Tanggal Target | Kriteria Keberhasilan Milestone (Gate Review) |
| :--- | :--- | :--- | :--- | :--- |
| **M1** | *Project Charter Draft* | Akhir W2 | 27 Sep 2026 | Ruang lingkup, tujuan, dan anggaran Rp180 juta disetujui Sponsor (`SPN-01`). |
| **M2** | *Requirement Baseline* | Akhir W8 | 08 Nov 2026 | Parameter air limbah IPAL komunal dan distribusi ukuran mikroplastik dikunci. |
| **M3** | *Conceptual Design Freeze* | Akhir W15 | 27 Des 2026 | Diagram alir proses filtrasi dan arsitektur sensor IoT selesai tanpa *scope creep*. |
| **M4** | *Simulation Model Complete* | Akhir W20 | 31 Jan 2027 | *Engine* simulasi digital berjalan konvergen dan terhubung ke *dashboard*. |
| **M5** | *Verification & External Review* | Akhir W22 | 14 Feb 2027 | Uji sensitivitas 3 skenario dan disposisi review `EXT-01` tuntas diverifikasi. |
| **M6** | *Feasibility Report Freeze* | Akhir W23 | 21 Feb 2027 | Evaluasi kelayakan finansial (NPV, IRR, *Payback*) dan laporan terpadu selesai. |
| **M7** | *Project Closing & Handover* | Akhir W24 | 28 Feb 2027 | Presentasi akhir dan serah terima 5 *Connected Deliverables* kepada Sponsor/Dosen. |

- **Jalur Kritis A (24 Minggu):** `1.1 (W1) → 1.3 (W2–W3) → 2.1 (W4–W6) → 2.3 (W7–W8) → 3.1 (W9–W11) → 3.2 (W12–W15) → 4.2 (W16–W20) → 4.4 (W21–W22) → 5.3 (W23) → 7.2 (W24)`
- **Jalur Kritis B (24 Minggu):** `1.1 (W1) → 1.3 (W2–W3) → 2.1 (W4–W6) → 2.3 (W7–W8) → 3.1 (W9–W11) → 3.2 (W12–W15) → 4.2 (W16–W20) → 7.1 (W21–W23) → 7.2 (W24)`
  *(Catatan: Aktivitas `7.1` berjalan progresif pada `W21–W23` dan melakukan sinkronisasi *Finish-to-Finish* dengan hasil akhir `5.3` pada akhir `W23` sebelum serah terima `7.2` di `W24`).*

### 3.4 Visualisasi Gantt Chart 24 Minggu (`14 Sep 2026 – 28 Feb 2027`)
Gantt Chart di bawah ini menampilkan seluruh elemen wajib Slide 4: **Durasi**, **Dependency (Predecessor)**, **Milestone (M1–M7)**, **Jalur Kritis**, serta **RACI & Biaya WBS**.

![Gantt Chart 24 Minggu Microplastic Hunter](./MPH-2026-01_Gantt_Chart_24_Minggu.png)

### 3.5 Tabel Matriks Gantt Chart Per Minggu (`W01` s.d. `W24`)
*Keterangan Simbol: `██` = Aktivitas Jalur Kritis (24 Minggu) | `▒▒` = Aktivitas Non-Kritis (Memiliki Float) | `◆M1–M7` = Milestone Utama.*

| WBS | Aktivitas | A | R | 01 | 02 | 03 | 04 | 05 | 06 | 07 | 08 | 09 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 |
| :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| **1.1** | Kickoff & kebutuhan awal | SPN | P1,P2 | ██ | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · |
| **1.2** | Project Charter | SPN | P1,P4 | · | ◆M1 | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · |
| **1.3** | Stakeholder & kriteria | P1 | P2,P4 | · | ██ | ██ | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · |
| **2.1** | Analisis air limbah | P2 | P3,P4 | · | · | · | ██ | ██ | ██ | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · |
| **2.2** | Literatur mikroplastik | P2 | P3,P4 | · | · | ▒▒ | ▒▒ | ▒▒ | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · |
| **2.3** | Parameter & metodologi | P1 | P2,P3 | · | · | · | · | · | · | ██ | ◆M2 | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · |
| **3.1** | Evaluasi alternatif filtrasi | P2 | P3,P4 | · | · | · | · | · | · | · | · | ██ | ██ | ██ | · | · | · | · | · | · | · | · | · | · | · | · | · |
| **3.2** | Desain proses & konsep | P2 | P1,P3 | · | · | · | · | · | · | · | · | · | · | · | ██ | ██ | ██ | ◆M3 | · | · | · | · | · | · | · | · | · |
| **3.3** | Spesifikasi & arsitektur IoT | P3 | P1,P2 | · | · | · | · | · | · | · | · | · | · | · | ▒▒ | ▒▒ | ▒▒ | · | · | · | · | · | · | · | · | · | · |
| **4.1** | Rumus & logika simulasi | P3 | P1,2,4 | · | · | · | · | · | · | · | · | · | · | · | ▒▒ | ▒▒ | ▒▒ | · | · | · | · | · | · | · | · | · | · |
| **4.2** | Pembuatan simulasi digital | P3 | P1,P2 | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | ██ | ██ | ██ | ██ | ◆M4 | · | · | · | · |
| **4.3** | Dashboard & visualisasi | P3 | P1,P4 | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | ▒▒ | ▒▒ | ▒▒ | · | · | · | · | · | · |
| **4.4** | Verifikasi & sensitivitas | P4 | P2,P3 | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | ██ | ◆M5 | · | · |
| **5.1** | Analisis kapasitas & energi | P4 | P2,P3 | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | ▒▒ | ▒▒ | ▒▒ | · | · | · | · | · | · |
| **5.2** | Analisis biaya & skenario | P4 | P1,2,3 | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | ▒▒ | ▒▒ | ▒▒ | · | · | · |
| **5.3** | Evaluasi kelayakan final | P4 | P1,P2 | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | ◆M6 | · |
| **6.1** | Identifikasi & mitigasi risiko | P4 | P1,P2 | · | · | · | · | · | · | · | · | · | · | · | · | · | · | ▒▒ | ▒▒ | · | · | · | · | · | · | · | · |
| **6.2** | External tech review | P1 | EXT-01 | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | ▒▒ | ▒▒ | · | · | · | · | · | · |
| **6.3** | Evaluasi hasil review | P1 | P2,3,4 | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | ▒▒ | ▒▒ | · | · |
| **7.1** | Integrasi dokumen & laporan | P1 | P2,3,4 | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | ██ | ██ | ██ | · |
| **7.2** | Presentasi & handover (UAT) | SPN | P1..P4 | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | ◆M7 |

### 3.6 Diagram Jaringan Ketergantungan (Dependency Network & Critical Path)

```mermaid
flowchart LR
    subgraph F1["1.0 Initiation (W1-W3)"]
        A11["1.1 Kickoff (W1)"] --> A12["1.2 Charter (W2) [M1]"]
        A11 --> A13["1.3 Stakeholder (W2-W3)"]
    end
    subgraph F2["2.0 Research & Req (W3-W8)"]
        A13 --> A21["2.1 Air Limbah (W4-W6)"]
        A12 --> A22["2.2 Literatur MP (W3-W5)"]
        A21 --> A23["2.3 Parameter Model (W7-W8) [M2]"]
        A22 --> A23
    end
    subgraph F3["3.0 Conceptual Design (W9-W15)"]
        A23 --> A31["3.1 Evaluasi Filtrasi (W9-W11)"]
        A31 --> A32["3.2 Desain Proses (W12-W15) [M3]"]
        A31 --> A33["3.3 Spesifikasi & IoT (W12-W14)"]
    end
    subgraph F4["4.0 Digital Simulation (W12-W22)"]
        A31 --> A41["4.1 Rumus Simulasi (W12-W14)"]
        A32 --> A42["4.2 Simulasi Digital (W16-W20) [M4]"]
        A41 --> A42
        A32 --> A43["4.3 Dashboard (W16-W18)"]
        A42 --> A44["4.4 Verifikasi & Sensitivitas (W21-W22) [M5]"]
        A43 --> A44
    end
    subgraph F5["5.0 Feasibility Analysis (W16-W23)"]
        A32 --> A51["5.1 Kapasitas & Energi (W16-W18)"]
        A33 --> A51
        A51 --> A52["5.2 Analisis Biaya & Skenario (W19-W21)"]
        A52 --> A53["5.3 Kelayakan Final (W23) [M6]"]
        A44 --> A53
    end
    subgraph F6["6.0 Risk & External Review (W15-W22)"]
        A33 --> A61["6.1 Mitigasi Risiko (W15-W16)"]
        A61 --> A62["6.2 External Review EXT-01 (W17-W18)"]
        A32 --> A62
        A62 --> A63["6.3 Evaluasi Review (W21-W22)"]
        A42 --> A63
    end
    subgraph F7["7.0 Closing (W21-W24)"]
        A42 --> A71["7.1 Integrasi Dokumen (W21-W23)"]
        A62 --> A71
        A51 --> A71
        A71 --> A72["7.2 Presentasi & Handover (W24) [M7]"]
        A53 --> A72
        A63 --> A72
        A44 --> A72
    end
```

---

## 04. Deliverable 3: Cost & Financial Analysis

### 4.1 Klasifikasi Struktur CAPEX vs OPEX Proyek Studi (Rp180.000.000)
Biaya SDM internal (**Rp124.000.000**) menggunakan **skema tarif berjenjang (*differentiated unit rate*)** antara *Project Manager / System Integrator Lead* (**Rp125.000/jam**) dan *Specialist / Designer / Modeler / Analyst* (**Rp100.000/jam**).

| Kategori Biaya | WBS Terkait | Deskripsi Komponen Biaya & Asumsi Unit Cost | Alokasi (Rp) | Proporsi (%) |
| :--- | :--- | :--- | ---: | ---: |
| **CAPEX Studi (Aset Digital & Lisensi)** | `3.2, 4.2, 4.3` | Akuisisi lisensi *software* pemodelan proses/CAD (Rp6 jt), *engine* simulasi digital & repositori dataset baku mutu (Rp14 jt), serta modul *dashboard* visualisasi IoT (Rp6 jt) | **26.000.000** | 14,44% |
| **OPEX Internal — PM & System Integrator (`P-01`)** | `1.1–7.2` (kecuali `6.2`) | Alokasi **272 jam kerja** (*man-hours*) @ **Rp125.000/jam** selama 24 minggu ($\approx 11,33\text{ jam/minggu}$) untuk manajemen proyek, integrasi sistem, & kontrol kualitas | **34.000.000** | 18,89% |
| **OPEX Internal — 3 Specialist (`P-02, P-03, P-04`)** | `1.1–7.2` (kecuali `6.2`) | Alokasi **900 jam kerja** (**300 jam/orang** $\times 3$ personel) @ **Rp100.000/jam** selama 24 minggu ($12,50\text{ jam/minggu/orang}$) untuk desain proses, simulasi IoT, & analisis finansial-risiko | **90.000.000** | 50,00% |
| **OPEX Komputasi & Operasional Studi** | `2.1, 2.2, 4.4, 7.2` | Akuisisi data sekunder baku mutu (Rp2 jt), langganan jurnal ilmiah terindeks (Rp2 jt), sewa *cloud server* eksekusi simulasi (Rp3 jt), & administrasi laporan akhir (Rp2 jt) | **9.000.000** | 5,00% |
| **OPEX Pihak Eksternal (`EXT-01` Vendor/Reviewer)** | `6.2` | Kontrak jasa profesional *External Technical Reviewer* / Konsultan Lingkungan Independen (1 paket audit desain konsep & validasi asumsi simulasi) | **6.000.000** | 3,33% |
| **Subtotal Anggaran Aktivitas WBS** | **Seluruh WBS (`1.1–7.2`)** | **Total Biaya Langsung Proyek Studi (CAPEX + OPEX Aktivitas)** | **165.000.000** | **91,67%** |
| **Contingency Reserve (Cadangan Risiko)** | Cadangan Proyek | Dana cadangan mitigasi risiko jadwal, iterasi ulang simulasi, atau penggantian reviewer eksternal ($9,09\%$ dari subtotal WBS) | **15.000.000** | 8,33% |
| **TOTAL ANGGARAN PROYEK** | **Baseline Terkunci** | **Total Anggaran Simulasi Proyek Selama 24 Minggu** | **180.000.000** | **100,00%** |

### 4.2 Rincian Dekomposisi Biaya & Jam Kerja (Man-Hours) per Aktivitas WBS

| WBS | Nama Aktivitas | Jam `P-01` (Rp125rb) | Jam `P-02` (Rp100rb) | Jam `P-03` (Rp100rb) | Jam `P-04` (Rp100rb) | Biaya SDM Internal (Rp) | Biaya Non-SDM (Rp) & Kategori | Total WBS (Rp) |
| :--- | :--- | :---: | :---: | :---: | :---: | ---: | :--- | ---: |
| **1.1** | Kickoff & kebutuhan awal | 12 jam (1,5 jt) | 10 jam (1,0 jt) | 5 jam (0,5 jt) | 10 jam (1,0 jt) | 4.000.000 | 0 | **4.000.000** |
| **1.2** | Project Charter | 16 jam (2,0 jt) | 5 jam (0,5 jt) | 5 jam (0,5 jt) | 10 jam (1,0 jt) | 4.000.000 | 0 | **4.000.000** |
| **1.3** | Stakeholder & kriteria terima | 12 jam (1,5 jt) | 10 jam (1,0 jt) | 5 jam (0,5 jt) | 10 jam (1,0 jt) | 4.000.000 | 0 | **4.000.000** |
| **2.1** | Analisis kebutuhan air limbah | 12 jam (1,5 jt) | 25 jam (2,5 jt) | 10 jam (1,0 jt) | 10 jam (1,0 jt) | 6.000.000 | 2.000.000 *(OPEX Data)* | **8.000.000** |
| **2.2** | Studi literatur mikroplastik | 12 jam (1,5 jt) | 25 jam (2,5 jt) | 10 jam (1,0 jt) | 10 jam (1,0 jt) | 6.000.000 | 2.000.000 *(OPEX Jurnal)* | **8.000.000** |
| **2.3** | Parameter & metodologi model | 12 jam (1,5 jt) | 20 jam (2,0 jt) | 15 jam (1,5 jt) | 10 jam (1,0 jt) | 6.000.000 | 0 | **6.000.000** |
| **3.1** | Evaluasi alternatif filtrasi | 16 jam (2,0 jt) | 40 jam (4,0 jt) | 20 jam (2,0 jt) | 20 jam (2,0 jt) | 10.000.000 | 0 | **10.000.000** |
| **3.2** | Desain proses & model konsep | 12 jam (1,5 jt) | 30 jam (3,0 jt) | 10 jam (1,0 jt) | 5 jam (0,5 jt) | 6.000.000 | 6.000.000 *(CAPEX CAD)* | **12.000.000** |
| **3.3** | Spesifikasi & quality criteria | 20 jam (2,5 jt) | 30 jam (3,0 jt) | 35 jam (3,5 jt) | 10 jam (1,0 jt) | 10.000.000 | 0 | **10.000.000** |
| **4.1** | Rumus & logika simulasi | 20 jam (2,5 jt) | 25 jam (2,5 jt) | 50 jam (5,0 jt) | 20 jam (2,0 jt) | 12.000.000 | 0 | **12.000.000** |
| **4.2** | Pembuatan simulasi digital | 12 jam (1,5 jt) | 5 jam (0,5 jt) | 35 jam (3,5 jt) | 5 jam (0,5 jt) | 6.000.000 | 14.000.000 *(CAPEX Engine)* | **20.000.000** |
| **4.3** | Dashboard dan visualisasi | 12 jam (1,5 jt) | 5 jam (0,5 jt) | 35 jam (3,5 jt) | 5 jam (0,5 jt) | 6.000.000 | 6.000.000 *(CAPEX UI/IoT)* | **12.000.000** |
| **4.4** | Verifikasi & sensitivitas | 12 jam (1,5 jt) | 10 jam (1,0 jt) | 15 jam (1,5 jt) | 10 jam (1,0 jt) | 5.000.000 | 3.000.000 *(OPEX Cloud)* | **8.000.000** |
| **5.1** | Analisis kapasitas & energi | 12 jam (1,5 jt) | 25 jam (2,5 jt) | 15 jam (1,5 jt) | 25 jam (2,5 jt) | 8.000.000 | 0 | **8.000.000** |
| **5.2** | Analisis biaya & skenario | 12 jam (1,5 jt) | 10 jam (1,0 jt) | 10 jam (1,0 jt) | 65 jam (6,5 jt) | 10.000.000 | 0 | **10.000.000** |
| **5.3** | Evaluasi kelayakan final | 12 jam (1,5 jt) | 5 jam (0,5 jt) | 5 jam (0,5 jt) | 25 jam (2,5 jt) | 5.000.000 | 0 | **5.000.000** |
| **6.1** | Identifikasi & mitigasi risiko | 12 jam (1,5 jt) | 5 jam (0,5 jt) | 5 jam (0,5 jt) | 25 jam (2,5 jt) | 5.000.000 | 0 | **5.000.000** |
| **6.2** | Rencana external tech review* | 0 jam | 0 jam | 0 jam | 0 jam | 0 | 6.000.000 *(OPEX EXT-01)* | **6.000.000** |
| **6.3** | Evaluasi hasil review simulatif | 12 jam (1,5 jt) | 5 jam (0,5 jt) | 5 jam (0,5 jt) | 5 jam (0,5 jt) | 3.000.000 | 0 | **3.000.000** |
| **7.1** | Integrasi dokumen & laporan | 28 jam (3,5 jt) | 5 jam (0,5 jt) | 5 jam (0,5 jt) | 15 jam (1,5 jt) | 6.000.000 | 0 | **6.000.000** |
| **7.2** | Presentasi & handover | 4 jam (0,5 jt) | 5 jam (0,5 jt) | 5 jam (0,5 jt) | 5 jam (0,5 jt) | 2.000.000 | 2.000.000 *(OPEX Admin)* | **4.000.000** |
| **TOTAL** | **21 Aktivitas (W1–W24)** | **272 Jam (Rp34 Jt)** | **300 Jam (Rp30 Jt)** | **300 Jam (Rp30 Jt)** | **300 Jam (Rp30 Jt)** | **124.000.000** | **41.000.000** *(CAPEX 26 Jt + OPEX Non-SDM 15 Jt)* | **165.000.000** |

*\*Catatan WBS 6.2: Seluruh anggaran Rp6.000.000 pada `WBS 6.2` dialokasikan penuh untuk kontrak profesional pihak eksternal (`EXT-01`). Jam kerja koordinasi & supervisi kontrak oleh `P-01` (sebagai `Accountable`) dicatat pada `WBS 6.1`, `6.3`, dan `7.1`.*

### 4.3 Analisis Total Cost of Ownership (5-Year TCO — Slide 7) & Kelayakan Finansial: Cash Flow, NPV, IRR, ROI, & Payback Period (Dual-Model Analysis)
Seluruh angka finansial pada bagian ini adalah **asumsi simulasi tekno-ekonomi (bukan pendapatan komersial aktual)** dengan tingkat diskonto acuan $r = 10\%$ per tahun dan horizon evaluasi $n = 5\text{ tahun}$:
- **Asumsi Utama Model A (Evaluasi *Cost-Benefit / Cost-Avoidance* Anggaran Studi Rp180 Juta):** Manfaat dihitung dari penghematan biaya rekayasa ulang (*rework avoidance*), pencegahan *wrong-sizing* membran, dan efisiensi energi pada 1–3 titik IPAL komunal binaan DLH.
- **Asumsi Utama Model B (Keluaran Simulasi WBS 5.2 — Implementasi Fisik pada 1 Unit IPAL Komunal):** CAPEX implementasi fisik $I_0 = \text{Rp420–490 Juta}$ (Baseline Rp450 Jt: unit filtrasi membran bertingkat + gateway & sensor IoT); *Annual Gross Benefit* rata-rata Rp210 Jt/thn (`Rp190–230 Jt/thn`) dikurangi *Annual OPEX Operasional* **Rp55 Jt/thn** (`Energi pompa/UF Rp20 Jt + Regenerasi membran Rp18 Jt + Cloud/IoT & kalibrasi Rp10 Jt + Maintenance Rp7 Jt`) menghasilkan *Annual Net Cash Flow* $CF_t = [135, 145, 155, 165, 175]$ Jt.

#### Ringkasan 5-Year Total Cost of Ownership (TCO) — Sesuai Rumus Slide 7 Dosen
| Lingkup TCO (5 Tahun) | CAPEX Awal | OPEX Implementasi | OPEX Operasional (5 Thn) | Contingency Reserve | **Total 5-Year TCO** |
| :--- | ---: | ---: | ---: | ---: | ---: |
| **Proyek Studi Digital (`MPH-2026-01`)** | Rp26.000.000 | Rp139.000.000 | Rp30.000.000 *(5×Rp6 Jt)* | Rp15.000.000 *(Kontrak)* | **Rp210.000.000** |
| **Implementasi Pilot IPAL (Model B WBS 5.2)** | Rp450.000.000 | — *(Incl. CAPEX)* | Rp275.000.000 *(5×Rp55 Jt)* | Rp80.560.000 *(10% TCO)* | **Rp805.560.000** |

*(Rumus TCO Pilot Model B dengan cadangan 10% dari TCO: $\text{TCO} = (\text{Rp450 Jt} + \text{Rp275 Jt}) \div (1 - 10\%) = \text{Rp725 Jt} \div 0{,}90 = \mathbf{\text{Rp805,56 Juta}}$).*

$$\text{NPV} = -I_0 + \sum_{t=1}^{5} \frac{CF_t}{(1 + r)^t} \quad;\quad \sum_{t=1}^{5} \frac{CF_t}{(1 + \text{IRR})^t} - I_0 = 0 \quad;\quad \text{ROI} = \frac{\sum CF_t - I_0}{I_0} \times 100\% \quad;\quad \text{PBP} = t_{\text{sebelum}} + \frac{|Cum_{\text{sebelum}}|}{CF_{\text{impas}}}$$

**Proses Perhitungan Langkah-demi-Langkah (Baseline Model B, $I_0 = \text{Rp450 Jt}$, $r = 10\%$ — Sesuai Slide 7A Dosen):**
- **A. NPV:** $\text{NPV} = -450 + (122{,}73 + 119{,}83 + 116{,}45 + 112{,}70 + 108{,}66) = -450 + 580{,}37 = \mathbf{+\text{Rp130,37 Juta}}$ ($> 0 \rightarrow$ Layak).
- **B. IRR:** $0 = -450 + \sum_{t=1}^{5} CF_t / (1+\text{IRR})^t \Rightarrow \mathbf{\text{IRR} \approx 20{,}27\%}$ ($> 10\%$ *hurdle rate*).
- **C. ROI (5 Tahun):** $\text{ROI} = \frac{775 - 450}{450} \times 100\% = \frac{325}{450} \times 100\% = \mathbf{72{,}22\%}$ (Model A Baseline: $\frac{325 - 180}{180} \times 100\% = \mathbf{80{,}56\%}$).
- **D. Simple Payback Period (PBP):** Kumulatif akhir Tahun 3 = $-\text{Rp15 Jt}$, arus kas Tahun 4 = $+\text{Rp165 Jt} \Rightarrow \text{PBP} = 3 + \frac{15}{165} = \mathbf{3{,}09\text{ tahun}}$ ($\approx 3\text{ tahun } 1\text{ bulan}$).

#### A. Ringkasan 3 Skenario Model A (*Cost-Avoidance* Studi, $C_0 = \text{Rp180.000.000}$) & Model B (Implementasi IPAL, WBS 5.2)

| Model & Skenario Evaluasi | Investasi Awal ($C_0$) | Arus Kas Tahunan ($CF_1 \dots CF_5$) | NPV ($r = 10\%$) | IRR | ROI (5 Thn) | Payback Period | Status Kelayakan |
| :--- | :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| **Model A — Optimis** *(3 IPAL)* | Rp180.000.000 | 75 \| 80 \| 85 \| 90 \| 95 Jt | **+Rp138.620.000** | **35,67%** | **136,11%** | **2,29 Tahun** | **SANGAT LAYAK** |
| **Model A — Moderat (Baseline)** *(2 IPAL)* | Rp180.000.000 | 55 \| 60 \| 65 \| 70 \| 75 Jt | **+Rp62.800.000** | **22,13%** | **80,56%** | **3,00 Tahun** | **LAYAK / FEASIBLE** |
| **Model A — Pesimis** *(1 IPAL Parsial)* | Rp180.000.000 | 40 \| 42 \| 45 \| 48 \| 50 Jt | **-Rp11.290.000** | **7,61%** | **25,00%** | **4,10 Tahun** | **TIDAK LAYAK** |
| **Model B — Optimis** *(Efisiensi $\ge 92\%$)* | Rp420.000.000 | 160 \| 175 \| 185 \| 195 \| 205 Jt | **+Rp269.550.000** | **31,69%** | **119,05%** | **2,46 Tahun** | **DIREKOMENDASIKAN** |
| **Model B — Moderat (Baseline)** *(Efisiensi $85\%$)* | Rp450.000.000 | 135 \| 145 \| 155 \| 165 \| 175 Jt | **+Rp130.370.000** | **20,27%** | **72,22%** | **3,09 Tahun** | **LAYAK DIIMPLEMENTASIKAN** |
| **Model B — Pesimis** *(Fouling Cepat $72\%$)* | Rp490.000.000 | 105 \| 110 \| 115 \| 120 \| 125 Jt | **-Rp57.660.000** | **5,41%** | **17,35%** | **4,32 Tahun** | **PERLU RE-ENGINEERING** |

#### B. Rincian Arus Kas Tahunan (Year-by-Year Cash Flow) — Skenario Moderat / Baseline ($r = 10\%$)

| Tahun ($t$) | Model A: $CF_t$ Bersih | Model A: $PV(CF_t)$ @ 10% | Model A: Kumulatif | Model B: $CF_t$ Bersih | Model B: $PV(CF_t)$ @ 10% | Model B: Kumulatif |
| :---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **Tahun 0 ($-C_0$)** | -Rp180.000.000 | -Rp180.000.000 | -Rp180.000.000 | -Rp450.000.000 | -Rp450.000.000 | -Rp450.000.000 |
| **Tahun 1** | +Rp55.000.000 | +Rp50.000.000 | -Rp125.000.000 | +Rp135.000.000 | +Rp122.730.000 | -Rp315.000.000 |
| **Tahun 2** | +Rp60.000.000 | +Rp49.590.000 | -Rp65.000.000 | +Rp145.000.000 | +Rp119.830.000 | -Rp170.000.000 |
| **Tahun 3** | +Rp65.000.000 | +Rp48.840.000 | **Rp0** *(Payback 3,00 thn)* | +Rp155.000.000 | +Rp116.450.000 | -Rp15.000.000 |
| **Tahun 4** | +Rp70.000.000 | +Rp47.810.000 | +Rp70.000.000 | +Rp165.000.000 | +Rp112.700.000 | +Rp150.000.000 *(Payback 3,09 thn)* |
| **Tahun 5** | +Rp75.000.000 | +Rp46.570.000 | +Rp145.000.000 | +Rp175.000.000 | +Rp108.660.000 | +Rp325.000.000 |
| **TOTAL / NPV** | **+Rp145.000.000** *(Undisc.)* | **NPV = +Rp62.800.000** | **IRR = 22,13%** | **+Rp325.000.000** *(Undisc.)* | **NPV = +Rp130.370.000** | **IRR = 20,27%** |

*(Catatan Pembulatan: Selisih Rp10.000 pada penjumlahan kolom PV terjadi akibat pembulatan tampilan ke puluhan ribu terdekat; nilai NPV eksak dihitung langsung dari arus kas diskonto penuh).*

---

## 05. Deliverable 4: Resource Plan & RACI Matrix

### 5.1 Struktur Organisasi Proyek (Sesuai Format Slide 15 Kuliah Dosen)

```mermaid
flowchart TD
    SPN["SPN-01: Project Sponsor (Pemilik / Pengguna)<br/>Dinas Lingkungan Hidup (DLH) / Pengelola Air Limbah Regional<br/>• Persetujuan Scope, Charter & UAT/Handover"]
    STC["STC-01: Steering Committee (Dosen / Pembimbing / Stakeholder)<br/>Dr. I Ketut Agung Enriko, S.T., M.Sc.<br/>• Arahan & Keputusan Strategis"]
    PM["P-01: Project Manager (PM) & System Integrator<br/>Muh. Ichsan Salam<br/>• Planning, Coordination, Monitoring (272 Jam | Rp34.000.000)"]
    P2["P-02: Process & Filtration Lead<br/>Salwah Niko Agustine<br/>• Requirements & Process Design (300 Jam | Rp30.000.000)"]
    P3["P-03: Simulation & IoT Engineer<br/>Balqis Safira Putri<br/>• IoT Architecture, Model & Dashboard (300 Jam | Rp30.000.000)"]
    P4["P-04: Cost, Feasibility & QA/Risk Lead<br/>Malika Putri Rizani<br/>• Techno-Economic, Risk & Verification QA (300 Jam | Rp30.000.000)"]
    EXT["EXT-01: External Technical Reviewer (Vendor/Konsultan)<br/>Konsultan Teknik Lingkungan (Asumsi: PT Tirta Enviro Konsultan)<br/>• Independent Design & Simulation Audit WBS 6.2 (Rp6.000.000)"]

    SPN -->|"Persetujuan Scope & Handover"| PM
    STC -->|"Arahan & Evaluasi Strategis"| PM
    PM --> P2
    PM --> P3
    PM --> P4
    PM -.->|"Kontrak Review Teknis (WBS 6.2)"| EXT
```

### 5.2 Daftar Personel Proyek, Tanggung Jawab, & Alokasi Biaya Resource

| ID Personel | Nama Personel / Entitas | Peran yang Disahkan dalam Proyek | Tanggung Jawab Utama (WBS Terkait) | Alokasi Waktu & Tarif Unit Cost | Total Biaya Resource (Rp) |
| :--- | :--- | :--- | :--- | :--- | ---: |
| **P-01** | **Muh. Ichsan Salam** *(Internal — Mahasiswa 1)* | **Project Manager (PM) & System Integrator Lead** | Perencanaan, koordinasi lintas-fase, tata kelola stakeholder (`1.1–1.3`), manajemen vendor review (`6.2–6.3`), serta integrasi 5 dokumen & serah terima (`7.1–7.2`). | **272 Jam** ($\approx 11,33\text{ jam/mgg}$) @ **Rp125.000/jam** | **34.000.000** |
| **P-02** | **Salwah Niko Agustine** *(Internal — Mahasiswa 2)* | **Process & Filtration Conceptual Designer (Lead Teknis Proses)** | Pemilik teknis analisis kebutuhan air limbah & kajian literatur (`2.1–2.3`), komparasi $\ge 3$ metode filtrasi (`3.1`), serta desain proses konseptual (`3.2–3.3`). | **300 Jam** ($12,50\text{ jam/mgg}$) @ **Rp100.000/jam** | **30.000.000** |
| **P-03** | **Balqis Safira Putri** *(Internal — Mahasiswa 3)* | **Digital Simulation & IoT Architecture Modeler (Lead Teknis IoT & Simulasi)** | Pemilik teknis spesifikasi arsitektur IoT (`3.3`), perumusan rumus simulasi (`4.1`), pembuatan *engine* simulasi digital (`4.2`), dan pengembangan *dashboard* (`4.3`). | **300 Jam** ($12,50\text{ jam/mgg}$) @ **Rp100.000/jam** | **30.000.000** |
| **P-04** | **Malika Putri Rizani** *(Internal — Mahasiswa 4)* | **Cost, Feasibility & Risk/QA Analyst (Lead Ekonomi, Risiko & Verifikasi/QA)** | Pemilik teknis pengujian verifikasi & sensitivitas (`4.4`), analisis kapasitas/energi (`5.1`), model finansial NPV/IRR/Payback (`5.2–5.3`), serta *Risk Register* (`6.1`). | **300 Jam** ($12,50\text{ jam/mgg}$) @ **Rp100.000/jam** | **30.000.000** |
| **EXT-01** | **Konsultan Teknik Lingkungan / Reviewer IPAL Eksternal** *(Asumsi: PT Tirta Enviro Konsultan)* | **External Technical Reviewer / Konsultan Lingkungan** | Melaksanakan *independent technical review* pada `WBS 6.2` terhadap desain konseptual filtrasi (`3.2`) dan asumsi simulasi, serta memberikan catatan revisi (`6.3`). | **1 Paket Kontrak Review Profesional** (`W17–W18` & konsultasi `W21–W22`) | **6.000.000** |
| **TOTAL** | **5 Personel Proyek (4 Internal + 1 Eksternal)** | **Memenuhi Syarat Dosen ($\ge 5$ Personel & $\ge 1$ Eksternal)** | **Mencakup seluruh 21 Aktivitas WBS (`1.1–7.2`)** | **1.172 Jam Internal + 1 Kontrak Eksternal** | **130.000.000** *(SDM Rp124 Jt + EXT Rp6 Jt)* |

### 5.3 Matriks RACI (Dengan Prinsip "Accountable `A` Tidak Selalu di PM" Sesuai Slide Kuliah 15)
1. **Accountable (`A`) tidak selalu berada di PM:** `A` didistribusikan ke **Sponsor (`SPN-01`)** untuk persetujuan awal & serah terima (`1.1, 1.2, 7.2`), **Process Lead (`P-02`)** untuk riset & desain proses (`2.1, 2.2, 3.1, 3.2`), **IoT & Simulation Lead (`P-03`)** untuk arsitektur IoT, rumus, simulasi, & *dashboard* (`3.3, 4.1, 4.2, 4.3`), serta **Cost, Risk & QA Lead (`P-04`)** untuk pengujian/verifikasi (`4.4`), kelayakan (`5.1–5.3`), & risiko (`6.1`).
2. **Tepat satu `A` per baris & satu huruf murni (`R`, `A`, `C`, atau `I`) per sel.**
3. **Pencegahan Kasus Slide Kuliah (*WBS 4.3 $\rightarrow$ WBS 4.4*):** Agar tidak terjadi *"dashboard sudah selesai dibuat, tetapi belum ada yang melakukan pengujian"*, peran **`A`** pada **WBS 4.4 (Verifikasi & Sensitivitas)** dipegang oleh **`P-04` (QA Lead)** yang memastikan pengujian oleh **`P-02` (`R`)** dan **`P-03` (`R`)** benar-benar tuntas.

| Kode WBS | Activity (Pekerjaan) | `SPN-01` (Sponsor — Pengguna) | `P-01` (PM — Ichsan) | `P-02` (Process Lead — Salwah) | `P-03` (IoT & Sim Lead — Balqis) | `P-04` (Cost, Risk & QA — Malika) | `EXT-01` (Vendor Reviewer) |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **1.1** | Kickoff & kebutuhan awal | **A** | **R** | **R** | C | C | I |
| **1.2** | Project Charter | **A** | **R** | C | C | **R** | I |
| **1.3** | Stakeholder & kriteria terima | C | **A** | **R** | I | **R** | I |
| **2.1** | Analisis kebutuhan air limbah | C | C | **A** | **R** | **R** | C |
| **2.2** | Studi literatur mikroplastik | I | C | **A** | **R** | **R** | C |
| **2.3** | Parameter & metodologi model | C | **A** | **R** | **R** | C | C |
| **3.1** | Evaluasi alternatif filtrasi | I | C | **A** | **R** | **R** | C |
| **3.2** | Desain proses & model konsep | I | **R** | **A** | **R** | I | C |
| **3.3** | Spesifikasi & quality criteria (IoT) | I | **R** | **R** | **A** | C | C |
| **4.1** | Rumus & logika simulasi | I | **R** | **R** | **A** | **R** | C |
| **4.2** | Pembuatan simulasi digital | I | **R** | **R** | **A** | I | C |
| **4.3** | Dashboard dan visualisasi | I | **R** | C | **A** | **R** | I |
| **4.4** | Verifikasi & sensitivitas *(Testing)* | I | C | **R** | **R** | **A** | C |
| **5.1** | Analisis kapasitas & energi | I | C | **R** | **R** | **A** | I |
| **5.2** | Analisis biaya & skenario | I | **R** | **R** | **R** | **A** | I |
| **5.3** | Evaluasi kelayakan final | C | **R** | **R** | C | **A** | I |
| **6.1** | Identifikasi & mitigasi risiko | I | **R** | **R** | C | **A** | I |
| **6.2** | Rencana external technical review | I | **A** | C | C | I | **R** |
| **6.3** | Evaluasi hasil review simulatif | I | **A** | **R** | **R** | **R** | C |
| **7.1** | Integrasi dokumen & laporan | I | **A** | **R** | **R** | **R** | I |
| **7.2** | Presentasi & handover *(UAT)* | **A** | **R** | **R** | **R** | **R** | I |

---

## 06. Deliverable 5: Risk Management Register & Matrix

### 6.1 Matriks Risiko (5×5 Probability vs Impact Matrix)
*Skala Skor $P \times I$: **Low (1–5)** | **Medium (6–12)** | **High (15–25)**.*

| Probabilitas ($P$) \ Dampak ($I$) | 1 (Very Low) | 2 (Low) | 3 (Moderate) | 4 (High) | 5 (Critical) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **5 (Almost Certain)** | 5 (Low) | 10 (Med) | 15 (High) | 20 (High) | 25 (High) |
| **4 (Likely)** | 4 (Low) | 8 (Med) | 12 (Med) | **16 (High): `RSK-01`, `RSK-02`** | 20 (High) |
| **3 (Possible)** | 3 (Low) | 6 (Med) | **9 (Med): `RSK-05`** | **12 (Med): `RSK-04`, `RSK-06`** | **15 (High): `RSK-03`** |
| **2 (Unlikely)** | 2 (Low) | 4 (Low) | 6 (Med) | 8 (Med) | 10 (Med) |
| **1 (Rare)** | 1 (Low) | 2 (Low) | 3 (Low) | 4 (Low) | 5 (Low) |

### 6.2 Tabel Risk Register Lengkap (Dengan Penetapan Risk Owner)

| ID Risiko | Kategori & WBS Terkait | Pernyataan Risiko (*Sebab $\rightarrow$ Kejadian Risiko $\rightarrow$ Dampak*) | $P$ (1–5) | $I$ (1–5) | Skor & Level | Rencana Mitigasi (Preventif) & Kontingensi (Reaktif) | Risk Owner (PIC) |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- | :--- |
| **RSK-01** | **Teknis / Data**<br>(`WBS 2.1–2.3`) | **Sebab:** Variasi ukuran/polimer mikroplastik pada data sekunder IPAL komunal.<br>**Risiko:** Bias penetapan asumsi parameter awal.<br>**Dampak:** Akurasi *baseline* model simulasi menurun. | 4 | 4 | **16 (High)** | **Mitigasi:** Gunakan $\ge 3$ jurnal Q1/Q2 terindeks & baku mutu resmi DLH; kunci batas asumsi pada Milestone M2 (`W8`).<br>**Kontingensi:** Perluas rentang parameter uji sensitivitas pada `WBS 4.4`. | **`P-02` (Salwah)**<br>*Process Lead* |
| **RSK-02** | **Eksternal / Vendor**<br>(`WBS 6.2, 6.3`) | **Sebab:** Keterlambatan penunjukan final atau respons `EXT-01` (*reviewer* teknis).<br>**Risiko:** Review teknis mundur melewati `W17–W18`.<br>**Dampak:** Menghambat revisi model (`6.3`) dan integrasi laporan final (`7.1`). | 4 | 4 | **16 (High)** | **Mitigasi:** Konfirmasi entitas final `EXT-01` dan kirim *Terms of Reference* (TOR) maksimal pada `W12` (30 Nov 2026) dengan SLA kontrak 10 hari kerja.<br>**Kontingensi:** Gunakan *Contingency Reserve* (Rp3–6 juta) untuk mengaktifkan *reviewer* ahli cadangan dari praktisi/akademisi teknik lingkungan. | **`P-01` (Ichsan)**<br>*Project Manager* |
| **RSK-03** | **Teknis / Simulasi**<br>(`WBS 4.1, 4.2`) | **Sebab:** Kompleksitas persamaan efisiensi filtrasi multi-polimer dan logika sensor IoT.<br>**Risiko:** Kegagalan konvergensi numerik atau *bug* pada *engine* simulasi di `W16–W20`.<br>**Dampak:** Milestone M4 (`W20`) terlambat pada jalur kritis. | 3 | 5 | **15 (High)** | **Mitigasi:** Lakukan verifikasi rumus secara modular pada `WBS 4.1` (`W12–W14`) sebelum penulisan kode penuh.<br>**Kontingensi:** Gunakan model parametrik deterministik bertahap yang telah teruji di literatur dan alokasikan jam lembur teknis dari cadangan. | **`P-03` (Balqis)**<br>*IoT & Sim Lead* |
| **RSK-04** | **Scope / Desain**<br>(`WBS 3.2, 4.3`) | **Sebab:** Ekspektasi berlebih untuk merinci gambar konstruksi/fabrikasi alat fisik.<br>**Risiko:** *Scope creep* keluar dari batas studi konseptual.<br>**Dampak:** Melewati batas waktu *Conceptual Design Freeze* M3 (`W15`). | 3 | 4 | **12 (Med)** | **Mitigasi:** Perketat kontrol *gate review* pada `W11` dan `W15` sesuai batas *In-Scope/Out-of-Scope* Project Charter.<br>**Kontingensi:** Pangkas fitur animasi/visualisasi sekunder pada *dashboard* `WBS 4.3` agar fokus pada grafik performa utama. | **`P-01` (Ichsan)** & **`P-02` (Salwah)** |
| **RSK-05** | **Finansial / Ekonomi**<br>(`WBS 5.1–5.3`) | **Sebab:** Fluktuasi harga membran industri dan tarif energi listrik IPAL.<br>**Risiko:** Deviasi tinggi pada estimasi CAPEX/OPEX implementasi.<br>**Dampak:** Simulasi NPV, IRR, dan *Payback Period* menjadi kurang representatif. | 3 | 3 | **9 (Med)** | **Mitigasi:** Susun evaluasi finansial dalam 3 skenario (Optimis, Moderat, Pesimis) dan 2 perspektif model (Studi vs Implementasi IPAL).<br>**Kontingensi:** Cantumkan *margin of error* ($\pm 15\%$) dan batas ambang kelayakan (*break-even*) secara eksplisit pada laporan `W23`. | **`P-04` (Malika)**<br>*Cost & QA Lead* |
| **RSK-06** | **Manajemen / Akademik**<br>(`WBS 1.2, 7.1`) | **Sebab:** Ketidaksinkronan angka biaya, jadwal, atau peran `EXT-01` antar-deliverable.<br>**Risiko:** Inkonsistensi dokumen saat evaluasi tugas besar.<br>**Dampak:** Mengurangi nilai kriteria *5 Connected Deliverables*. | 3 | 4 | **12 (Med)** | **Mitigasi:** Integrasikan `EXT-01` secara konsisten di Charter, WBS, Cost, RACI, & Risk, serta gunakan matriks ketertelusuran silang (*Cross-Document Traceability*).<br>**Kontingensi:** Audit silang seluruh tabel pada `WBS 7.1` (`W21–W23`) sebelum jadwal presentasi `W24`. | **`P-01` (Ichsan)** & **`P-04` (Malika)** |

---

## 07. Ketertelusuran Silang (One Project $\rightarrow$ Five Connected Deliverables)

| Tujuan Charter | Aktivitas WBS & Milestone | Alokasi Biaya (Deliverable 3) | PIC & RACI Tersinkronisasi (Deliverable 4) | Risiko Terkait & Mitigasi (Deliverable 5) |
| :--- | :--- | :--- | :--- | :--- |
| **OBJ-01** (Kebutuhan & Parameter W8) | `WBS 1.1–2.3` (`M1` di W2, `M2` di W8) | **Rp34.000.000** (SDM Rp30 jt + OPEX Data/Jurnal Rp4 jt) | `SPN-01` (`A`: 1.1–1.2), `P-01` (`A`: 1.3, 2.3; `R`: 1.1–1.2), `P-02` (`A`: 2.1–2.2; `R`: 1.1, 1.3, 2.3), `P-03`/`P-04` (`R` Riset), `EXT-01` (`C`) | **RSK-01 (High - 16):** Validasi $\ge 3$ jurnal & baku mutu DLH; Owner: `P-02`. |
| **OBJ-02 & OBJ-03** (Komparasi W11 & Desain Konsep W15) | `WBS 3.1–3.3` (`M3` di W15) | **Rp32.000.000** (SDM Rp26 jt + CAPEX Software CAD Rp6 jt) | `P-02` (`A`: 3.1–3.2; `R`: 3.3), `P-03` (`A`: 3.3; `R`: 3.1–3.2), `P-01` (`R`: 3.2–3.3), `EXT-01` (`C`) | **RSK-04 (Med - 12):** Gate review ketat di W11 & W15 cegah *scope creep*; Owner: `P-01` & `P-02`. |
| **OBJ-04** (Simulasi Digital & 3 Skenario W22) | `WBS 4.1–4.4` (`M4` di W20, `M5` di W22) | **Rp52.000.000** (SDM Rp29 jt + CAPEX Engine/UI Rp20 jt + OPEX Cloud Rp3 jt) | `P-03` (`A`: 4.1–4.3; `R`: 4.4), `P-04` (`A`: 4.4 QA/Testing; `R`: 4.1, 4.3), `P-01`/`P-02` (`R`), `EXT-01` (`C`) | **RSK-03 (High - 15):** Verifikasi rumus modular di WBS 4.1; Owner: `P-03`. |
| **OBJ-05** (Studi Kelayakan Tekno-Ekonomi W23) | `WBS 5.1–5.3` (`M6` di W23) | **Rp23.000.000** (SDM Internal Rp23 jt) | `P-04` (`A`: 5.1–5.3 Analisis Kelayakan), `P-02` (`R`: 5.1–5.3), `P-03` (`R`: 5.1–5.2), `P-01` (`R`: 5.2–5.3) | **RSK-05 (Med - 9):** Analisis 3 skenario & *break-even*; Owner: `P-04`. |
| **Validasi Eksternal & Mitigasi Risiko** | `WBS 6.1–6.3` (Review di W17–W22) | **Rp14.000.000** (SDM Rp8 jt + Kontrak `EXT-01` Rp6 jt) | `P-04` (`A`: 6.1; `R`: 6.3), `P-01` (`A`: 6.2–6.3; `R`: 6.1), **`EXT-01` (`R`: 6.2; `C`: 6.3)** | **RSK-02 (High - 16):** Kunci entitas `EXT-01` & TOR di W12; Owner: `P-01`. |
| **OBJ-06** (Integrasi 5 Dokumen & Handover W24) | `WBS 7.1–7.2` (`M7` di W24) + *Contingency Reserve* | **Rp10.000.000** (SDM Rp8 jt + OPEX Admin Rp2 jt) + **Rp15.000.000** (*Reserve*) | `P-01` (`A`: 7.1; `R`: 7.2), `SPN-01` (`A`: 7.2 UAT/Handover), `P-02, P-03, P-04` (`R`: 7.1–7.2) | **RSK-06 (Med - 12):** Audit ketertelusuran silang di WBS 7.1; Owner: `P-01` & `P-04`. |

---

## 08. Bonus / Optional Challenge: Simulasi Analisis Change Request (`CR-01`)
*(Disusun sesuai seluruh tahapan pada Slide 5 Panduan Dosen: Submit CR $\rightarrow$ Analyze Impact $\rightarrow$ Review & Approve $\rightarrow$ Update Project Plan).*

### 8.1 Skenario & Pengajuan Change Request (`CR-01`)
Pada **Minggu ke-13 (`W13` — Desember 2026)** saat fase *Conceptual Design* berlangsung, **Sponsor (`SPN-01` — DLH Regional)** mengajukan permintaan perubahan resmi (**CR-01**):
> *"Dapatkah tim menambahkan modul **Prediksi Kekeruhan & Fouling Membran Berbasis Machine Learning (AI Predictive Maintenance)** beserta simulasi integrasi **Sensor Spektroskopi Optik (UV-Vis/FTIR Online)** ke dalam dashboard simulasi Microplastic Hunter?"*

### 8.2 Analisis Dampak Multi-Dimensi (Kuantitatif & Kualitatif) oleh Project Manager (`P-01`)

| Dimensi Analisis | Dampak Kuantitatif & Kualitatif terhadap Baseline Proyek |
| :--- | :--- |
| **1. Scope (Ruang Lingkup)** | • **Pekerjaan Baru:** Penambahan sub-aktivitas pemodelan *dataset training* fouling membran pada `WBS 4.1`, algoritma prediksi pada `WBS 4.2`, dan panel *Early Warning Alert* pada `WBS 4.3` (tetap berupa simulasi digital, tidak melanggar batas *Out-of-Scope* fisik). |
| **2. Schedule (Jadwal & Jalur Kritis)** | • **Aktivitas Terdampak:** `WBS 4.1`, `WBS 4.2` (pada Jalur Kritis), `WBS 4.4`, dan `WBS 6.2`.<br>• **Dampak Durasi:** Jika dikerjakan penuh (ML kompleks), `WBS 4.2` mundur **+2 minggu** (`W20` $\rightarrow$ `W22`), sehingga proyek menjadi **26 minggu**. Dengan opsi *Crashing* (lembur terukur pada `W14–W19`), durasi dapat dipertahankan tetap **24 minggu**. |
| **3. Cost & Financial** | • **Tambahan Biaya Penuh (Full ML):** +Rp11.000.000 (CAPEX modul Rp3 jt + SDM 58 jam Rp6 jt + Cloud/Review Rp2 jt).<br>• **Tambahan Biaya Parsial (Parametric Early Warning):** **+Rp9.000.000** (CAPEX modul Rp2 jt + SDM 51 jam Rp5,2 jt + Cloud/Review Rp1,8 jt), diserap penuh dari *Contingency Reserve* Rp15 juta (sisa *reserve* Rp6 juta; total anggaran tetap **Rp180.000.000**).<br>• **Dampak ke NPV/IRR Model B (`WBS 5.2`):** CAPEX fisik $C_0$ naik +Rp35 juta menjadi Rp485 juta, namun efisiensi umur membran menaikkan $CF_t$ +Rp12 juta/tahun sehingga NPV Baseline naik dari **+Rp130,37 jt** menjadi **+Rp140,86 jt** (IRR **20,33%**, Payback **3,08 tahun**). |
| **4. Resource (SDM & RACI)** | • **Beban Personel (Opsi Parsial):** Jam kerja `P-03` naik +35 jam (335 jam; Rp3,5 jt), `P-02` +10 jam (310 jam; Rp1,0 jt), `P-01` +4 jam (276 jam; Rp0,5 jt), `P-04` +2 jam (302 jam; Rp0,2 jt) = 51 jam (Rp5,2 jt).<br>• **Peran Vendor (`EXT-01`):** Lingkup review `EXT-01` pada `WBS 6.2` diperluas mencakup validasi parameter optik UV-Vis. |
| **5. Risk (Manajemen Risiko)** | • **Risiko Baru (`RSK-07`):** Keterbatasan dataset historis *fouling* mikroplastik menyebabkan *overfitting* model ML ($P=4, I=4 \rightarrow \text{16 High}$).<br>• **Perubahan Risiko Eksisting:** Skor `RSK-03` (bug/konvergensi simulasi) naik dari $15$ (*High*) menjadi $20$ (*Critical*) jika menggunakan *Deep Learning* penuh. |

### 8.3 Keputusan CCB & Pembaruan Project Plan (`Update Project Plan` Pasca-Persetujuan Parsial CR-01)
Rekomendasi PM kepada *Change Control Board (CCB)* bersama `SPN-01` dan `STC-01`: **APPROVE WITH CONDITION (Disetujui Bersyarat)** — menyetujui modul **Parametric Fouling Early Warning** (tanpa *Deep Learning FTIR*) agar biaya tetap dalam batas *Contingency Reserve* dan jadwal tidak bergeser dari **24 minggu**.

| Elemen Project Plan | Baseline Awal (Sebelum CR-01) | Pembaruan Terkendali (Jika CR-01 Parsial Dieksekusi) |
| :--- | :--- | :--- |
| **WBS & Deliverables** | 21 Aktivitas (`WBS 4.1–4.3` fokus filtrasi & IoT standar) | Penambahan sub-tugas *4.2.a Modul Indeks Fouling Parametrik* & *4.3.a Panel Alert Dashboard* |
| **Gantt Chart & Durasi** | 24 Minggu (`14 Sep 2026 – 28 Feb 2027`) | Tetap **24 Minggu** (via *Crashing* paralel pada `W16–W19`; `M4` tetap selesai `W20`) |
| **Cost & Reserve** | Aktivitas WBS Rp165 Jt + *Contingency Reserve* Rp15 Jt = Rp180 Jt | Aktivitas WBS **Rp174 Jt** (+Rp9 Jt) + Sisa *Reserve* **Rp6 Jt** = Tetap **Rp180 Jt** |
| **Resource & RACI** | `P-01` 272j, `P-02` 300j, `P-03` 300j, `P-04` 300j | `P-01` 276j, `P-02` 310j, `P-03` 335j, `P-04` 302j; `EXT-01` tetap `R` di `6.2` (+audit parameter optik) |
| **Risk Register** | 6 Risiko (`RSK-01` s.d. `RSK-06`) | Ditambah **`RSK-07`** (*Validitas data empiris sensor optik*, Skor $3 \times 4 = 12$ Med, Owner: `P-03`) |

---

## 09. Deliverable 6 (Optional — Slide 12): Project Monitoring & Control (EVM) & Resource Levelling (HRM Slide 16–17)

### 9.1 Resource Loading & Resource Levelling (Kapasitas Normal 20 Jam/Minggu)
| Personel | Keterlibatan (W1–W24) | Beban Puncak Sebelum Levelling | Beban Pasca-Levelling | Strategi Penyeimbangan |
| :--- | :--- | :---: | :---: | :--- |
| **`P-01` (PM)** | W1–W24 | 25,3 jam/mgg (`W21` — 127%) | **19,5 jam/mgg (98%)** | Distribusi integrasi `WBS 7.1` merata di W21–W23 |
| **`P-02` (Process)** | W1–W24 *(Inti W3–W15)* | 25,8 jam/mgg (`W12` — 129%) | **19,4 jam/mgg (97%)** | Pemerataan dokumentasi `3.2/3.3` ke W15 |
| **`P-03` (IoT/Sim)** | W1–W24 *(Inti W12–W20)* | **30,8 jam/mgg (`W12–W14` — 154%)** | **19,8 jam/mgg (99%)** | Geser porsi non-kritis `WBS 4.1` ke celah `W15` (5j $\rightarrow$ 19,8j) tanpa ubah M4 |
| **`P-04` (Cost/QA)** | W1–W24 *(Inti W16–W23)* | **34,2 jam/mgg (`W21` — 171%)** | **19,6 jam/mgg (98%)** | Ratakan pemodelan `WBS 5.2` lebih awal di W19–W20 |

### 9.2 Simulasi Earned Value Management (EVM) — Checkpoint Akhir Week 15 (`BAC = Rp165,00 Jt`)
*(Skenario simulasi pembelajaran tengah proyek saat Milestone `M3`, berbasis bobot biaya WBS / Weighted by Cost):*

| Parameter EVM | Rumus / Perhitungan (Akhir Week 15) | Hasil | Interpretasi |
| :--- | :--- | :---: | :--- |
| **Budget at Completion (BAC)** | Baseline 21 Aktivitas WBS (excl. Reserve Rp15 Jt) | **Rp165,00 Jt** | Basis kendali biaya langsung |
| **Planned Value (PV)** | $48{,}8\% \times \text{Rp165,00 Jt}$ | **Rp80,50 Jt** | Target akumulasi rencana s.d. W15 |
| **Earned Value (EV)** | $40{,}0\% \times \text{Rp165,00 Jt}$ | **Rp66,00 Jt** | Nilai pekerjaan selesai aktual |
| **Actual Cost (AC)** | Pengeluaran aktual s.d. W15 | **Rp75,00 Jt** | Biaya aktual terpakai |
| **Schedule Performance Index (SPI)** | $\text{EV} / \text{PV} = 66{,}00 / 80{,}50$ | **0,82** | $< 1 \rightarrow$ progres tertinggal 18% dari rencana |
| **Cost Performance Index (CPI)** | $\text{EV} / \text{AC} = 66{,}00 / 75{,}00$ | **0,88** | $< 1 \rightarrow$ biaya 12% lebih tinggi dari nilai kerja |
| **Schedule Variance (SV)** | $\text{EV} - \text{PV} = 66{,}00 - 80{,}50$ | **-Rp14,50 Jt** | *Behind Schedule* |
| **Cost Variance (CV)** | $\text{EV} - \text{AC} = 66{,}00 - 75{,}00$ | **-Rp9,00 Jt** | *Over Budget (Relative to EV)* |
| **Estimate at Completion (EAC)** | $\text{BAC} / \text{CPI} = 165{,}00 / 0{,}88$ | **Rp187,50 Jt** | Perlu tindakan korektif agar tetap $\le \text{Rp180 Jt}$ |

**Executive Recommendation:** **Conditional GO** — Lanjutkan rencana 24 minggu dengan persetujuan anggaran Rp180 Jt, penguncian parameter baku mutu DLH di W8 (`M2`), kepastian SLA reviewer eksternal `EXT-01` di W12, serta aktivasi *Resource Levelling* & pemantauan EVM berkala.
