/* =====================================================================
   FILE KONTEN WEBSITE  (edit di sini saja)
   ---------------------------------------------------------------------
   Semua teks yang tampil di website ada di file ini.
   - Ganti teks di dalam tanda kutip "..." dengan isimu sendiri.
   - Teks dalam [kurung siku] adalah INSTRUKSI: hapus dan ganti dengan isimu.
     Selama masih diawali "[", website menampilkannya sebagai kotak placeholder.
   - Jangan hapus tanda koma , di akhir baris atau tanda kurung { } [ ].
   - Untuk menambah item, salin satu blok { ... }, tempel di bawahnya, lalu ubah isinya.
   - Simpan file, lalu refresh browser untuk melihat hasilnya.
   - Penjelasan lengkap ada di CARA-EDIT.md
   - Isi di bawah ini disusun dari cv.pdf (versi 24 Des 2026).
   ===================================================================== */

const CONTENT = {

  /* ---------- PROFIL (bagian paling atas) ---------- */
  profil: {
    nama: "Falish Nur Rizki",
    // Satu baris peran, mis. jurusan dan kampus
    peran: "Mahasiswa S-1 Psikologi Universitas Brawijaya dan Associate Prompt Engineer",
    // Deskripsi diri singkat, 2–3 kalimat
    ringkasan: "Berminat pada psikologi industri dan organisasi (asesmen dan manajemen SDM), prompt engineering, serta pasar modal. Ingin berkarier di bidang Human Capital pada industri Fast-Moving Consumer Goods (FMCG), serta terbuka untuk kolaborasi dan posisi intern remote di bidang Human Capital, Recruitment, Talent Acquisition, dan Human Resources (HR).",
    // Status yang langsung terlihat perekrut. Kosongkan "" untuk menyembunyikan.
    status: "",
    lokasi: "Lowokwaru, Malang",
    // Foto: taruh file di folder website, lalu tulis namanya, mis. "foto.jpg". Kosong "" = placeholder.
    foto: "foto.jpg?v=2",
    // CV: taruh file PDF di folder website, lalu tulis namanya, mis. "cv.pdf". Kosong "" = tombol nonaktif.
    cv: "cv.pdf",
    // Tanggal pembaruan yang tampil di lembar profil
    diperbarui: "Des 2026",
    // Angka/ringkasan singkat di lembar profil (3–4 baris)
    indikator: [
      { label: "Fokus", nilai: "Asesmen PIO dan MSDM" },
      { label: "Angkatan", nilai: "2024" },
      { label: "IPK", nilai: "3.73" },
      { label: "Bahasa", nilai: "Indonesia (native), Jawa ngoko dan krama (mahir), Inggris (profesional)" },
    ],
  },

  /* ---------- KOMPETENSI ---------- */
  // level: 1–5 (1 Dasar, 2 Berkembang, 3 Cakap, 4 Mahir, 5 Ahli)
  // id: kode pendek tanpa spasi. Pakai id yang sama di kolom "kompetensi" pada
  //     pengalaman, portofolio, dan organisasi supaya buktinya muncul otomatis.
  kompetensi: {
    hard: [
      { id: "msdm", nama: "Manajemen sumber daya manusia", level: 3, deskripsi: "Rekrutmen dan seleksi end-to-end, pemetaan talenta, asesmen berbasis kompetensi, dan perancangan assessment center.", alat: ["End-to-end recruitment", "9-Box Grid", "Competency-based assessment", "Assessment center design"] },
      { id: "asesmen", nama: "Asesmen psikologi", level: 4, deskripsi: "Administrasi dan skoring alat tes kognitif dan non-kognitif, serta wawancara dengan teknik Behavioral Event Interview (STAR).", alat: ["Tes kognitif", "Tes non-kognitif", "Behavioral Event Interview (STAR)", "Interviewing"] },
      { id: "data", nama: "Analisis data, AI, dan perangkat", level: 3, deskripsi: "Pengolahan data, perancangan eksperimen perilaku, analisis psikometri lewat uji validitas dan reliabilitas, serta prompt engineering.", alat: ["SPSS", "JASP", "PsychoPy", "Prompt engineering", "Uji validitas dan reliabilitas", "Google Workspace", "Microsoft Office"] },
      { id: "konseling", nama: "Konseling dan dukungan psikologis", level: 4, deskripsi: "Konseling dasar dan Psychological First Aid (PFA).", alat: ["Konseling dasar", "Psychological First Aid (PFA)"] },
    ],
    soft: [
      { id: "stres", nama: "Ketahanan di bawah tekanan", level: 4, deskripsi: "Tetap tenang di bawah tekanan saat melayani pelanggan dengan beragam karakter.", alat: [] },
      { id: "waktu", nama: "Manajemen waktu", level: 4, deskripsi: "Memenuhi 100% target SLA dan tenggat operasional harian lewat manajemen waktu dan efisiensi rute.", alat: [] },
      { id: "kolaborasi", nama: "Koordinasi lintas divisi", level: 4, deskripsi: "Berkoordinasi lintas divisi saat jam sibuk dan dalam kepanitiaan untuk menjaga kelancaran operasional.", alat: [] },
      { id: "komunikasi", nama: "Komunikasi efektif", level: 4, deskripsi: "Melayani pelanggan dengan beragam karakter melalui komunikasi yang efektif.", alat: ["Komunikasi profesional", "Komunikasi dengan pelanggan"] },
      { id: "analitis", nama: "Berpikir analitis", level: 4, deskripsi: "Menganalisis data dan alat ukur, serta membukukan anggaran secara akurat.", alat: [] },
      { id: "adaptasi", nama: "Adaptabilitas", level: 3, deskripsi: "Menyesuaikan diri dengan peran dan lingkungan kerja yang berbeda, dari operasional kafe hingga layanan antar.", alat: [] },
      { id: "proyek", nama: "Manajemen proyek", level: 3, deskripsi: "Menyelesaikan proyek kelompok dan proyek pribadi, dari perancangan hingga hasil akhir.", alat: [] },
      { id: "perencanaan", nama: "Perencanaan", level: 3, deskripsi: "Menyusun rencana pelaksanaan assessment center dalam studi kasus: jadwal, assessor, ruang, dan pencegahan kebocoran soal.", alat: [] },
      { id: "laporan", nama: "Penulisan laporan", level: 3, deskripsi: "Menulis catatan proses expert judgement dan dokumen rancangan assessment center.", alat: [] },
      { id: "anggaran", nama: "Penganggaran dan forecasting", level: 2, deskripsi: "Mengelola dan membukukan anggaran program kerja Rp2,7 juta tanpa defisit.", alat: [] },
    ],
  },

  /* ---------- PENDIDIKAN ---------- */
  pendidikan: [
    { institusi: "Universitas Brawijaya", program: "S-1 Psikologi", waktu: "Agt 2024 – Agt 2028", ipk: "3.73 / 4.00",
      mataKuliah: ["Asesmen Psikologi Industri dan Organisasi", "Teori Pengembangan Organisasi", "Psikologi Industri dan Organisasi",
        "Asesmen Psikologi: Tes Kognitif", "Asesmen Psikologi: Tes Non-Kognitif", "Asesmen Psikologi: Observasi dan Wawancara", "Psikologi Konseling"],
      catatan: "Penerima Beasiswa Dana Abadi Universitas Brawijaya (2025 – 2028)." },
    { institusi: "Universitas Brawijaya", program: "S-1 Teknik Kimia", waktu: "Agt 2023 – Jan 2024", ipk: "", mataKuliah: [], catatan: "Penerima KIP Kuliah Skema 2. Juara 2 PKM-RE pada program PKM Maba tingkat Fakultas Teknik Universitas Brawijaya (2023)." },
    { institusi: "SMAN 1 Ngadirojo", program: "Matematika dan Ilmu Pengetahuan Alam (MIPA)", waktu: "Agt 2020 – Mei 2023", ipk: "", mataKuliah: [], catatan: "Penerima Kartu Indonesia Pintar (KIP)." },
  ],

  /* ---------- PENGALAMAN KERJA / MAGANG ---------- */
  // selesai: true = sudah selesai, false = sedang berjalan
  // label (opsional): teks status pengganti, mis. "Akan datang"
  // pengantar (opsional): kalimat pendek di atas daftar poin, mis. "Rencana tugas:"
  pengalaman: [
    { posisi: "Human Resources Generalist Intern", tempat: "Aston Batu Malang", kota: "", waktu: "Mulai Jan 2027", selesai: false, label: "Akan datang", pengantar: "Rencana tugas:",
      poin: ["Mengelola rekrutmen end-to-end (recruitment and selection) untuk on-job trainee, daily worker, serta karyawan tetap dan kontrak, mencakup analisis kebutuhan SDM, job description, penjadwalan interview, dan reference check",
        "Melakukan interview kandidat berbasis kompetensi dengan teknik Behavioral Event Interview (BEI) dan STAR, serta menyusun laporan asesmen untuk HR Manager",
        "Melaksanakan induction (onboarding) on-job trainee dan exit interview",
        "Mengelola administrasi HR, meliputi database karyawan, rekapitulasi absensi, dan memo, menggunakan Microsoft Excel, Word, dan Google Workspace (Docs, Sheets)",
        "Mengoordinasikan proses payroll dan service charge karyawan bersama General Manager dan Divisi Accounting",
        "Mendukung performance appraisal dan administrasi pelatihan (training and development), termasuk penjadwalan, koordinasi trainer, dan notulensi"],
      kompetensi: ["msdm", "asesmen", "kolaborasi"] },
    { posisi: "Associate Prompt Engineer", tempat: "Self-employed, Malang", kota: "", waktu: "Des 2026 – Sekarang", selesai: false,
      poin: ["Menyusun aturan, instruksi, dan konteks agar AI dapat mengerjakan proyek atau fungsi spesifik",
        "Menganalisis kelayakan alat ukur psikologi melalui uji validitas dan reliabilitas"],
      kompetensi: ["data", "asesmen", "analitis"] },
    { posisi: "ShopeeFood Driver", tempat: "Freelance, Malang", kota: "", waktu: "Apr 2026 – Des 2026", selesai: true,
      poin: ["Memenuhi 100% target SLA dan tenggat harian lewat manajemen waktu dan efisiensi rute",
        "Melayani pelanggan dengan beragam karakter secara komunikatif dan tenang di bawah tekanan"],
      kompetensi: ["waktu", "stres", "komunikasi", "adaptasi"] },
    { posisi: "Cleaning Service / Office Boy", tempat: "Koat Kopi Malang", kota: "", waktu: "Agt 2025 – Sep 2025", selesai: true,
      poin: ["Menjaga kualitas layanan dan kebersihan area operasional sesuai SOP",
        "Berkoordinasi dengan tim server dan bar saat jam sibuk"],
      kompetensi: ["kolaborasi", "adaptasi"] },
    { posisi: "Associate Meeting Minutes", tempat: "Freelance, Malang", kota: "", waktu: "Nov 2024", selesai: true,
      poin: ["Mencatat proses expert judgement dalam uji validitas dan reliabilitas adaptasi alat ukur psikologi untuk disertasi seorang dosen"],
      kompetensi: ["asesmen", "laporan"] },
  ],

  /* ---------- PORTOFOLIO (proyek dan karya) ---------- */
  // kategori: bebas, otomatis jadi tombol filter. link: alamat karya (opsional, "" jika tidak ada)
  // poin (opsional): rincian proyek dalam bentuk daftar
  portofolio: [
    { judul: "Desain assessment center untuk seleksi Management Trainee", kategori: "Asesmen dan MSDM", tahun: "Des 2026",
      ringkasan: "Rancangan assessment center untuk 225 kandidat Management Trainee Bank Indojaya. Bank Indojaya adalah perusahaan fiktif dalam studi kasus mata kuliah Asesmen Psikologi Industri dan Organisasi, dikerjakan dalam kelompok beranggotakan 4 mahasiswa.",
      poin: ["Merumuskan 6 kompetensi dan 30 indikator perilaku yang diadaptasi dari kamus kompetensi Spencer & Spencer, dengan bobot berdasarkan kekritisan, frekuensi, dan tingkat kesulitan pengembangannya",
        "Memadukan In-Tray, Leaderless Group Discussion (LGD), analisis kasus dan presentasi, role play, serta Behavioral Event Interview (BEI), sehingga tiap kompetensi dinilai melalui 2–3 metode",
        "Mengembangkan instrumen: materi kandidat, panduan assessor dan role-player, lembar penilaian, formulir etika, serta rekapitulasi hasil",
        "Merencanakan pelaksanaan 5 hari untuk 45 kandidat per hari dengan 27 assessor aktif dan 26 ruang, termasuk kalibrasi assessor dan versi paralel materi untuk mencegah kebocoran soal",
        "Menetapkan skor akhir berbobot dan panel konsensus untuk tiga kategori rekomendasi seleksi"], hasil: "",
      metode: ["Assessment center design", "Competency-based assessment", "Matriks kompetensi dan metode", "BEI (STAR)"], kompetensi: ["msdm", "asesmen", "analitis", "proyek", "perencanaan", "laporan"], link: "" },
    { judul: "Asisten AI untuk analisis dan trading saham", kategori: "AI dan analisis data", tahun: "Des 2026",
      ringkasan: "Proyek pribadi: alur kerja AI 12 tahap untuk saham BEI, dari screening hingga tiket order manual.",
      poin: ["Merancang tahapan analisis katalis, fundamental, bandarologi, dan teknikal",
        "Menetapkan aturan keputusan lewat pembobotan lima pilar analisis dan sembilan syarat pemeriksaan risiko, termasuk rasio risk-reward bersih minimal 1:2",
        "Menyusun aturan kualitas data: setiap angka wajib mencantumkan sumber, sedangkan keputusan dan eksekusi tetap di tangan pengguna (human-in-the-loop)",
        "Merancang jurnal serta evaluasi harian dan mingguan dengan metrik win rate dan expectancy"], hasil: "",
      metode: ["Prompt engineering", "AI workflow 12 tahap", "Human-in-the-loop"], kompetensi: ["data", "analitis", "proyek"], link: "" },
    { judul: "Website portofolio pribadi", kategori: "AI dan web", tahun: "Des 2026",
      ringkasan: "Proyek pribadi: website portofolio bidang Psikologi Industri dan Organisasi yang memuat kompetensi, pendidikan, pengalaman kerja, proyek, organisasi, dan pencapaian.",
      poin: ["Menyajikan hard skill dan soft skill dengan skala penilaian diri 1–5 serta jumlah pengalaman terkait untuk tiap kompetensi",
        "Mengarahkan AI lewat prompt untuk menyusun struktur, desain, kode, dan teks, lalu meninjau dan merevisi hasilnya",
        "Memisahkan konten dari kode, sehingga data dapat diperbarui dari satu file",
        "Menerapkan Content Security Policy dan header keamanan, lalu memublikasikannya di Vercel"], hasil: "",
      metode: ["Prompt engineering", "HTML", "CSS", "JavaScript", "Vercel"], kompetensi: ["data", "proyek"], link: "" },
  ],

  /* ---------- PENGALAMAN ORGANISASI ---------- */
  organisasi: [
    { posisi: "Staf Tetap, Departemen Penelitian", tempat: "Badan Riset Ilmu Sosial (BARIS) FISIP UB", kota: "", waktu: "Mar 2025 – Des 2025", selesai: true,
      poin: [], kompetensi: [] },
    { posisi: "Bendahara", tempat: "Program Kerja Research Day Out, BARIS FISIP UB", kota: "", waktu: "Mar 2025 – Mei 2025", selesai: true,
      poin: ["Mengelola dan membukukan anggaran operasional Rp2,7 juta secara akurat tanpa defisit",
        "Berkolaborasi dengan divisi perlengkapan dan acara untuk kelancaran program"],
      kompetensi: ["anggaran", "analitis", "kolaborasi"] },
  ],

  /* ---------- PENCAPAIAN (penghargaan, sertifikasi, publikasi) ---------- */
  // jenis: "Penghargaan", "Sertifikasi", atau "Publikasi" (otomatis jadi tombol filter)
  // penulis: khusus publikasi, mis. "Nama A, Nama B" (opsional). link: tautan sertifikat / artikel (opsional)
  // keterangan (opsional): baris tambahan, mis. judul proposal
  pencapaian: [
    { jenis: "Penghargaan", judul: "Juara 2 PKM-RE, program PKM Maba tingkat Fakultas Teknik", penerbit: "Fakultas Teknik Universitas Brawijaya", tahun: "2023", keterangan: "Judul proposal: Produksi Bioetanol Jerami Padi (Oryza sativa L.) melalui Proses Sakarifikasi dan Fermentasi Serentak sebagai Pengganti Isopropyl Alkohol dalam Hand Sanitizer", link: "" },
    { jenis: "Penghargaan", judul: "Penerima Beasiswa Dana Abadi Universitas Brawijaya", penerbit: "Universitas Brawijaya", tahun: "2025 – 2028", link: "" },
    { jenis: "Penghargaan", judul: "Penerima KIP Kuliah Skema 2 (S-1 Teknik Kimia)", penerbit: "Universitas Brawijaya", tahun: "2023 – 2024", link: "" },
    { jenis: "Penghargaan", judul: "Penerima Kartu Indonesia Pintar (KIP)", penerbit: "SMAN 1 Ngadirojo", tahun: "2020 – 2023", link: "" },
    { jenis: "Sertifikasi", judul: "Psychological First Aid (PFA)", penerbit: "Universitas Brawijaya", tahun: "Mar 2026", link: "" },
  ],

  /* ---------- HOBI ---------- */
  // Bagian hobi tidak ditampilkan karena tidak tercantum di CV.
  hobi: [],

  /* ---------- KONTAK ---------- */
  kontak: {
    ajakan: "Terbuka untuk kolaborasi dan posisi intern remote di bidang Human Capital, Recruitment, Talent Acquisition, dan Human Resources, terutama pada industri FMCG.",
    email: "falishesther@gmail.com",
    tautan: [
      { nama: "LinkedIn", handle: "falish-nur-rizki", url: "https://www.linkedin.com/in/falish-nur-rizki/", ikon: "linkedin" },
      { nama: "GitHub", handle: "falleaf-lyst", url: "https://github.com/falleaf-lyst", ikon: "github" },    ],
  },
};
