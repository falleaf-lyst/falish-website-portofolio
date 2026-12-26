/* =====================================================================
   ISI WEBSITE · BAHASA INDONESIA
   ---------------------------------------------------------------------
   Teks bahasa Indonesia ada di file ini, teks bahasa Inggris di content-en.js.
   - Setiap perubahan isi perlu dibuat di KEDUA file, dengan urutan item yang sama.
   - Kolom "id", "kompetensi", "level", "selesai", dan "link" harus sama di kedua file.
   - Ganti teks di dalam tanda kutip "...". Jangan hapus koma atau kurung { } [ ].
   - Penjelasan lengkap ada di CARA-EDIT.md
   - Disusun dari CV_Falish Nur Rizki_Indonesian.pdf (26 Des 2026).
   ===================================================================== */

const CONTENT = {

  /* ---------- PROFIL ---------- */
  profil: {
    nama: "Falish Nur Rizki",
    peran: "Mahasiswa S-1 Psikologi Universitas Brawijaya dan Associate Prompt Engineer",
    ringkasan: "Berminat pada psikologi industri dan organisasi (asesmen dan manajemen SDM), prompt engineering, serta pasar modal. Kompeten dalam rekrutmen dan seleksi end-to-end, asesmen berbasis kompetensi, talent mapping, dan analisis psikometri. Ingin berkarier di bidang human capital pada industri fast-moving consumer goods (FMCG), serta terbuka untuk kolaborasi dan magang jarak jauh.",
    status: "",
    bidang: "Psikologi Industri dan Organisasi",
    lokasi: "Lowokwaru, Malang",
    foto: "foto.jpg?v=2",
    // CV: nama tampil di menu unduh, file = nama file PDF di folder website
    cv: [
      { nama: "Bahasa Indonesia", file: "CV_Falish Nur Rizki_Indonesian.pdf" },
      { nama: "English", file: "CV_Falish Nur Rizki_English.pdf" },
    ],
    diperbarui: "Des 2026",
    indikator: [
      { label: "Fokus", nilai: "Asesmen PIO dan MSDM" },
      { label: "Angkatan", nilai: "2024" },
      { label: "IPK", nilai: "3,73" },
      { label: "Bahasa", nilai: "Indonesia (penutur asli), Jawa ngoko dan krama (mahir), Inggris (profesional)" },
    ],
  },

  /* ---------- KOMPETENSI ---------- */
  // level: 1–5 (1 Dasar, 2 Berkembang, 3 Cakap, 4 Mahir, 5 Ahli)
  kompetensi: {
    hard: [
      { id: "msdm", nama: "Manajemen sumber daya manusia", level: 3, deskripsi: "Rekrutmen dan seleksi end-to-end, pemetaan talenta, asesmen berbasis kompetensi, dan perancangan assessment center.", alat: ["End-to-end recruitment", "Talent mapping (9-box grid)", "Competency-based assessment", "Assessment center design"] },
      { id: "asesmen", nama: "Asesmen psikologi", level: 3, deskripsi: "Administrasi dan skoring alat tes kognitif dan nonkognitif, serta wawancara dengan teknik behavioral event interview (STAR).", alat: ["Tes kognitif", "Tes nonkognitif", "Behavioral event interview (STAR)", "Wawancara"] },
      { id: "data", nama: "Analisis data, AI, dan perangkat", level: 3, deskripsi: "Pengolahan data, perancangan eksperimen perilaku, analisis psikometri lewat uji validitas dan reliabilitas, serta prompt engineering.", alat: ["SPSS", "JASP", "PsychoPy", "Prompt engineering", "Uji validitas dan reliabilitas", "Google Workspace", "Microsoft Office"] },
      { id: "konseling", nama: "Konseling dan dukungan psikologis", level: 2, deskripsi: "Konseling dasar dari perkuliahan dan psychological first aid (PFA) yang telah bersertifikat.", alat: ["Konseling dasar", "Psychological first aid (PFA)"] },
    ],
    soft: [
      { id: "stres", nama: "Ketahanan di bawah tekanan", level: 4, deskripsi: "Tetap tangguh dan tenang di bawah tekanan saat melayani pelanggan dengan beragam karakter.", alat: [] },
      { id: "waktu", nama: "Manajemen waktu", level: 4, deskripsi: "Memenuhi target SLA dan tenggat operasional harian, serta menjadi time keeper untuk tiga program kerja KKN.", alat: [] },
      { id: "kolaborasi", nama: "Koordinasi lintas divisi", level: 4, deskripsi: "Berkoordinasi lintas divisi saat jam sibuk dan dalam kepanitiaan untuk menjaga kelancaran operasional.", alat: [] },
      { id: "komunikasi", nama: "Komunikasi efektif", level: 4, deskripsi: "Melayani pelanggan dengan beragam karakter secara komunikatif, dengan rating 4,90 sebagai ShopeeFood Driver.", alat: ["Komunikasi profesional", "Komunikasi dengan pelanggan"] },
      { id: "analitis", nama: "Berpikir analitis", level: 4, deskripsi: "Menganalisis data dan alat ukur, serta membukukan anggaran secara akurat.", alat: [] },
      { id: "adaptasi", nama: "Adaptabilitas", level: 4, deskripsi: "Menyesuaikan diri dengan lingkungan yang berbeda, dari operasional kafe dan layanan antar hingga program KKN yang diganti atas permintaan warga.", alat: [] },
      { id: "proyek", nama: "Manajemen proyek", level: 4, deskripsi: "Memimpin tim PKM-GFT hingga lolos seleksi internal universitas, serta menyelesaikan proyek kelompok dan pribadi dari perancangan hingga hasil akhir.", alat: [] },
      { id: "perencanaan", nama: "Perencanaan", level: 3, deskripsi: "Menyusun rundown dan pembagian penanggung jawab program KKN, serta rencana pelaksanaan assessment center dalam studi kasus.", alat: [] },
      { id: "laporan", nama: "Penulisan laporan", level: 3, deskripsi: "Menulis dua dari tiga bab proposal PKM-GFT, catatan proses expert judgment, dan dokumen rancangan assessment center.", alat: [] },
      { id: "anggaran", nama: "Penganggaran dan perkiraan", level: 2, deskripsi: "Mengelola dan membukukan anggaran program kerja Rp2,7 juta tanpa defisit.", alat: [] },
    ],
  },

  /* ---------- PENDIDIKAN ---------- */
  pendidikan: [
    { institusi: "Universitas Brawijaya", program: "S-1 Psikologi", waktu: "Agt 2024 – Agt 2028 (perkiraan lulus)", ipk: "3,73 / 4,00",
      mataKuliah: ["Asesmen Psikologi Industri dan Organisasi", "Teori Pengembangan Organisasi", "Psikologi Industri dan Organisasi",
        "Asesmen Psikologi: Kognitif", "Asesmen Psikologi: Nonkognitif", "Asesmen Psikologi: Observasi dan Wawancara", "Psikologi Konseling"],
      catatan: "Penerima Beasiswa Dana Abadi Universitas Brawijaya (2025 – 2028)." },
    { institusi: "Universitas Brawijaya", program: "S-1 Teknik Kimia", waktu: "Agt 2023 – Jan 2024", ipk: "", mataKuliah: [], catatan: "Penerima KIP Kuliah Skema 2. Juara II PKM-RE pada Program PKM Mahasiswa Baru tingkat Fakultas Teknik (2023)." },
    { institusi: "SMAN 1 Ngadirojo", program: "Matematika dan Ilmu Pengetahuan Alam", waktu: "Agt 2020 – Mei 2023", ipk: "", mataKuliah: [], catatan: "Penerima Kartu Indonesia Pintar (KIP)." },
  ],

  /* ---------- PENGALAMAN KERJA ---------- */
  // selesai: true = sudah selesai, false = sedang berjalan
  // label (opsional): teks status pengganti. pengantar (opsional): kalimat di atas daftar poin
  pengalaman: [
    { posisi: "Human Resources Generalist Intern", tempat: "Aston Batu Malang", waktu: "Mulai Jan 2027", selesai: false, label: "Akan datang", pengantar: "Rencana tugas:",
      poin: ["Mengelola rekrutmen dan seleksi end-to-end untuk on-job trainee, daily worker, serta karyawan tetap dan kontrak, mulai dari analisis kebutuhan SDM, job description, penjadwalan wawancara, dan reference check hingga induction (onboarding) on-job trainee dan exit interview",
        "Melakukan wawancara berbasis kompetensi dengan teknik behavioral event interview (BEI) dan STAR, menyusun laporan asesmen untuk HR Manager, serta mendukung performance appraisal dan training and development (penjadwalan, koordinasi trainer, dan notulensi)",
        "Mengelola administrasi HR (basis data karyawan, rekap absensi, dan memo) dengan Microsoft Excel, Word, dan Google Workspace (Docs dan Sheets), serta mengoordinasikan proses payroll dan service charge bersama General Manager dan Divisi Accounting"],
      kompetensi: ["msdm", "asesmen", "kolaborasi"] },
    { posisi: "Associate Prompt Engineer", tempat: "Pekerja mandiri (self-employed), Malang", waktu: "Des 2026 – Sekarang", selesai: false,
      poin: ["Merancang dan memublikasikan secara mandiri paket prompt dwibahasa (Indonesia dan Inggris) berlisensi MIT di GitHub, terdiri atas 1 prompt utama (13 bagian), 8 prompt pengembangan, 1 formulir data diri, dan 1 panduan penggunaan",
        "Menyusun aturan, instruksi, dan konteks agar AI mengerjakan proyek atau fungsi spesifik, hanya memakai data pengguna, dan tidak menambah fakta",
        "Menganalisis kelayakan konstruksi alat ukur psikologi melalui uji validitas dan reliabilitas (analisis psikometri)"],
      kompetensi: ["data", "asesmen", "analitis"] },
    { posisi: "ShopeeFood Driver", tempat: "Pekerja lepas (freelance), Malang", waktu: "Apr 2026 – Des 2026", selesai: true,
      poin: ["Meraih rating 4,90 dengan estimasi lebih dari 150 pesanan melalui layanan pelanggan yang komunikatif, tangguh, dan tenang di bawah tekanan kepada pelanggan dengan beragam karakter",
        "Memenuhi target service level agreement (SLA) dan tenggat operasional harian melalui manajemen waktu dan efisiensi rute"],
      kompetensi: ["waktu", "stres", "komunikasi", "adaptasi"] },
    { posisi: "Cleaning Service / Office Boy", tempat: "Koat Kopi Malang", waktu: "Agt 2025 – Sep 2025", selesai: true,
      poin: ["Menjaga kualitas layanan dan kebersihan area operasional dengan mematuhi SOP perusahaan secara ketat",
        "Berkoordinasi aktif dengan dua divisi (Server dan Bar) untuk mendukung kelancaran operasional pada jam sibuk"],
      kompetensi: ["kolaborasi", "adaptasi"] },
    { posisi: "Associate Meeting Minutes", tempat: "Pekerja lepas (freelance), Malang", waktu: "Nov 2024", selesai: true,
      poin: ["Mencatat proses penilaian ahli (expert judgment) dalam uji validitas dan reliabilitas adaptasi alat ukur psikologi untuk disertasi seorang dosen"],
      kompetensi: ["asesmen", "laporan"] },
  ],

  /* ---------- PORTOFOLIO ---------- */
  // kategori otomatis jadi tombol filter. link dan labelLink opsional ("" jika tidak ada)
  portofolio: [
    { judul: "Perancangan assessment center untuk seleksi management trainee", kategori: "Asesmen dan MSDM", tahun: "Des 2026",
      ringkasan: "Proyek kelompok (4 orang): rancangan assessment center untuk 225 kandidat management trainee Bank Indojaya, perusahaan fiktif dalam studi kasus rekrutmen dan seleksi.",
      poin: ["Berkontribusi merumuskan 6 kompetensi dan 30 indikator perilaku yang diadaptasi dari kamus Spencer & Spencer, dengan bobot menurut kekritisan, frekuensi, dan tingkat kesulitan pengembangan",
        "Memadukan lima metode asesmen (in-tray, leaderless group discussion/LGD, analisis kasus dan presentasi, role play, serta behavioral event interview/BEI) dengan 2–3 metode per kompetensi",
        "Melengkapi rancangan dengan materi kandidat, panduan asesor dan role-player, lembar penilaian, formulir etika, serta rekapitulasi hasil",
        "Merencanakan asesmen 5 hari untuk 45 kandidat per hari dengan 27 asesor aktif dan 26 ruang, termasuk kalibrasi asesor dan versi paralel materi untuk mencegah kebocoran soal",
        "Menetapkan skor akhir berbobot dan panel konsensus untuk 3 kategori rekomendasi"],
      metode: ["Assessment center design", "Competency-based assessment", "Matriks kompetensi dan metode", "BEI (STAR)"], kompetensi: ["msdm", "asesmen", "analitis", "proyek", "perencanaan", "laporan"], link: "" },
    { judul: "Asisten AI untuk analisis dan trading saham", kategori: "AI dan analisis data", tahun: "Des 2026",
      ringkasan: "Proyek pribadi: alur kerja AI dua belas tahap untuk saham BEI, dari screening hingga tiket order manual.",
      poin: ["Merancang secara mandiri tahapan screening serta analisis katalis, fundamental, bandarmologi, dan teknikal",
        "Menetapkan pembobotan 5 pilar analisis dan 9 syarat pemeriksaan risiko, termasuk rasio risk-reward bersih minimal 1:2, dengan keputusan dan eksekusi tetap di tangan pengguna (human-in-the-loop)",
        "Menyusun aturan kualitas data yang mewajibkan sumber untuk setiap angka, serta jurnal evaluasi harian dan mingguan dengan metrik win rate dan expectancy"],
      metode: ["Prompt engineering", "AI workflow 12 tahap", "Human-in-the-loop"], kompetensi: ["data", "analitis", "proyek"], link: "" },
    { judul: "Situs web portofolio pribadi", kategori: "AI dan web", tahun: "Des 2026",
      ringkasan: "Proyek pribadi: situs web psikologi industri dan organisasi yang memuat kompetensi, pendidikan, pengalaman kerja, proyek, organisasi, dan pencapaian.",
      poin: ["Mengarahkan AI untuk menyusun struktur, desain, kode, dan teks, lalu meninjau dan merevisi hasilnya",
        "Menyediakan situs dalam dua bahasa (Indonesia dan Inggris), skala penilaian diri 1–5, matriks pengalaman, filter proyek, mode terang dan gelap, tampilan ponsel, serta header keamanan",
        "Membagikan paket prompt pembuatannya secara gratis untuk semua bidang: spesifikasi desain, aksesibilitas, dan keamanan, formulir data diri, serta panduan publikasi"],
      metode: ["Prompt engineering", "HTML", "CSS", "JavaScript", "Vercel"], kompetensi: ["data", "proyek"], link: "https://github.com/falleaf-lyst/falish-website-portofolio", labelLink: "Repositori" },
  ],

  /* ---------- PENGALAMAN ORGANISASI ---------- */
  organisasi: [
    { posisi: "Staf Divisi Acara, Pengabdian kepada Masyarakat", tempat: "KKN FBD 17 Universitas Brawijaya (tim 19 orang), Desa Poncokusumo, Kabupaten Malang", waktu: "Jul 2026", selesai: true,
      poin: ["Menyusun rundown, mendelegasikan penanggung jawab (PIC), dan menjadi time keeper untuk tiga program kerja: pembukaan, lomba dolanan tradisional bagi anak sekolah dasar, dan sosialisasi budi daya maggot",
        "Memimpin persiapan satu program kerja gabungan hingga selesai, yaitu pengembangan bahasa Inggris desa wisata dan sosialisasi QRIS (rundown, delegasi PIC tiap divisi, dan undangan warga); program ini diganti dengan edukasi cyberbullying atas permintaan warga",
        "Menyusun modul bahasa Inggris (100 kosakata dasar, tata bahasa, dan studi kasus situasi), modul pembuatan QRIS, serta materi presentasi tentang kelebihan, kekurangan, dan solusi masalah QRIS, seperti pengecekan riwayat transaksi untuk mencegah penipuan dan pembayaran tunai saat jaringan bermasalah"],
      kompetensi: ["perencanaan", "waktu", "kolaborasi", "proyek", "adaptasi"] },
    { posisi: "Staf Tetap Departemen Penelitian", tempat: "Badan Riset Ilmu Sosial (BARIS) FISIP UB", waktu: "Mar 2025 – Des 2025", selesai: true,
      poin: [], kompetensi: [] },
    { posisi: "Bendahara Program Kerja Research Day Out", tempat: "Badan Riset Ilmu Sosial (BARIS) FISIP UB", waktu: "Mar 2025 – Mei 2025", selesai: true,
      poin: ["Mengelola dan membukukan anggaran operasional Rp2,7 juta secara akurat dan tanpa defisit dengan menjaga efisiensi finansial dan ketersediaan logistik",
        "Berkolaborasi dengan dua divisi (Perlengkapan dan Acara) untuk memastikan kelancaran program kerja"],
      kompetensi: ["anggaran", "analitis", "kolaborasi"] },
  ],

  /* ---------- PENCAPAIAN ---------- */
  // jenis otomatis jadi tombol filter. keterangan dan poin opsional
  pencapaian: [
    { jenis: "Prestasi", judul: "Lolos seleksi internal PKM-GFT tingkat universitas", penerbit: "Ketua Tim, Program PKM Dikti, Universitas Brawijaya", tahun: "2026",
      keterangan: "Judul proposal: Model Asesmen Psikologi Forensik untuk Reintegrasi Sosial dan Ketenagakerjaan Individu Pasca-Pemidanaan di Indonesia",
      poin: ["Memimpin tim lintas ilmu beranggotakan lima mahasiswa (2 Psikologi, 1 Hukum, 1 Ilmu Administrasi, dan 1 Ilmu Komputer), bertanggung jawab atas seluruh pelaksanaan program, serta menghubungi dosen pendamping dengan kompetensi psikologi klinis",
        "Menyusun ide awal dan mengembangkan gagasan BANGKIT, yaitu framework rekrutmen berbasis risiko dengan tiga asesmen (risiko residivisme, dukungan sosial, dan kepribadian Big Five)",
        "Menulis Bab 1 dan Bab 2 dari total tiga bab, serta memeriksa dan menyempurnakan proposal akhir"], link: "" },
    { jenis: "Prestasi", judul: "Juara II PKM-RE tingkat fakultas", penerbit: "Program PKM Mahasiswa Baru, Fakultas Teknik, Universitas Brawijaya", tahun: "2023", keterangan: "Judul proposal: Produksi Bioetanol Jerami Padi (Oryza sativa L.) melalui Proses Sakarifikasi dan Fermentasi Serentak sebagai Pengganti Isopropyl Alkohol dalam Hand Sanitizer", link: "" },
    { jenis: "Beasiswa", judul: "Beasiswa Dana Abadi", penerbit: "Universitas Brawijaya", tahun: "2025 – 2028", link: "" },
    { jenis: "Beasiswa", judul: "KIP Kuliah Skema 2", penerbit: "Universitas Brawijaya", tahun: "2023 – 2024", link: "" },
    { jenis: "Beasiswa", judul: "Kartu Indonesia Pintar (KIP)", penerbit: "SMAN 1 Ngadirojo", tahun: "2020 – 2023", link: "" },
    { jenis: "Sertifikasi", judul: "Psychological First Aid", penerbit: "Universitas Brawijaya", tahun: "Mar 2026", link: "" },
  ],

  /* ---------- KONTAK ---------- */
  kontak: {
    ajakan: "Terbuka untuk kolaborasi dan magang jarak jauh (remote internship) di bidang human capital, recruitment, talent acquisition, dan human resources (HR).",
    email: "falishesther@gmail.com",
    tautan: [
      { nama: "LinkedIn", handle: "falish-nur-rizki", url: "https://www.linkedin.com/in/falish-nur-rizki/", ikon: "linkedin" },
      { nama: "GitHub", handle: "falleaf-lyst", url: "https://github.com/falleaf-lyst", ikon: "github" },
    ],
  },
};
