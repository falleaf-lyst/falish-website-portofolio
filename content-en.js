/* =====================================================================
   WEBSITE CONTENT · ENGLISH
   ---------------------------------------------------------------------
   Pasangan dari content.js. Urutan item, "id", "kompetensi", "level",
   "selesai", dan "link" harus sama dengan content.js.
   Disusun dari CV_Falish Nur Rizki_English.pdf (26 Des 2026).
   ===================================================================== */

const CONTENT_EN = {

  profil: {
    nama: "Falish Nur Rizki",
    peran: "Psychology undergraduate at Universitas Brawijaya and Associate Prompt Engineer",
    ringkasan: "Interested in industrial and organizational psychology (assessment and human resource management), prompt engineering, and capital markets. Skilled in end-to-end recruitment and selection, competency-based assessment, talent mapping, and psychometric analysis. Seeking a career in human capital in the fast-moving consumer goods (FMCG) industry, and open to collaborations and remote internships.",
    status: "",
    bidang: "Industrial and Organizational Psychology",
    lokasi: "Lowokwaru, Malang, Indonesia",
    foto: "foto.jpg?v=2",
    cv: [
      { nama: "Bahasa Indonesia", file: "CV_Falish Nur Rizki_Indonesian.pdf" },
      { nama: "English", file: "CV_Falish Nur Rizki_English.pdf" },
    ],
    diperbarui: "Dec 2026",
    indikator: [
      { label: "Focus", nilai: "I/O assessment and HRM" },
      { label: "Enrolled", nilai: "2024" },
      { label: "GPA", nilai: "3.73" },
      { label: "Languages", nilai: "Indonesian (native), Javanese ngoko and krama (proficient), English (professional)" },
    ],
  },

  kompetensi: {
    hard: [
      { id: "msdm", nama: "Human resource management", level: 3, deskripsi: "End-to-end recruitment and selection, talent mapping, competency-based assessment, and assessment center design.", alat: ["End-to-end recruitment", "Talent mapping (9-box grid)", "Competency-based assessment", "Assessment center design"] },
      { id: "asesmen", nama: "Psychological assessment", level: 3, deskripsi: "Administration and scoring of cognitive and non-cognitive tests, and interviewing with the behavioral event interview (STAR) technique.", alat: ["Cognitive tests", "Non-cognitive tests", "Behavioral event interview (STAR)", "Interviewing"] },
      { id: "data", nama: "Data analysis, AI, and tools", level: 3, deskripsi: "Data processing, behavioral experiment design, psychometric analysis through validity and reliability testing, and prompt engineering.", alat: ["SPSS", "JASP", "PsychoPy", "Prompt engineering", "Validity and reliability testing", "Google Workspace", "Microsoft Office"] },
      { id: "konseling", nama: "Counseling and psychological support", level: 2, deskripsi: "Basic counseling from coursework and certified psychological first aid (PFA).", alat: ["Basic counseling", "Psychological first aid (PFA)"] },
    ],
    soft: [
      { id: "stres", nama: "Pressure handling", level: 4, deskripsi: "Stays resilient and calm under pressure while serving a diverse range of customers.", alat: [] },
      { id: "waktu", nama: "Time management", level: 4, deskripsi: "Met daily SLA targets and operational deadlines, and served as timekeeper for three community service programs.", alat: [] },
      { id: "kolaborasi", nama: "Cross-functional coordination", level: 4, deskripsi: "Coordinates across divisions during peak hours and in event committees to keep operations running smoothly.", alat: [] },
      { id: "komunikasi", nama: "Effective communication", level: 4, deskripsi: "Communicates clearly with a diverse range of customers, earning a 4.90 rating as a ShopeeFood Driver.", alat: ["Professional communication", "Customer communication"] },
      { id: "analitis", nama: "Analytical thinking", level: 4, deskripsi: "Analyzes data and measurement instruments, and keeps accurate budget records.", alat: [] },
      { id: "adaptasi", nama: "Adaptability", level: 4, deskripsi: "Adjusts to different environments, from café operations and delivery services to a community service program replaced at the residents’ request.", alat: [] },
      { id: "proyek", nama: "Project management", level: 4, deskripsi: "Led the PKM-GFT team through the university’s internal selection, and completes group and personal projects from design to final output.", alat: [] },
      { id: "perencanaan", nama: "Planning", level: 3, deskripsi: "Prepared rundowns and task delegation for community service programs, and an assessment center implementation plan for a case study.", alat: [] },
      { id: "laporan", nama: "Report writing", level: 3, deskripsi: "Wrote two of the three PKM-GFT proposal chapters, records of an expert judgment process, and assessment center design documents.", alat: [] },
      { id: "anggaran", nama: "Budgeting and forecasting", level: 2, deskripsi: "Managed and recorded a program budget of IDR 2.7 million with no deficit.", alat: [] },
    ],
  },

  pendidikan: [
    { institusi: "Universitas Brawijaya", program: "Bachelor’s Degree Program (S-1) in Psychology", waktu: "Aug 2024 – Aug 2028 (expected graduation)", ipk: "3.73 / 4.00",
      mataKuliah: ["Industrial and Organizational Psychology Assessment", "Organizational Development Theory", "Industrial and Organizational Psychology",
        "Psychological Assessment: Cognitive", "Psychological Assessment: Non-Cognitive", "Psychological Assessment: Observation and Interview", "Counseling Psychology"],
      catatan: "Recipient of the Beasiswa Dana Abadi scholarship, Universitas Brawijaya (2025 – 2028)." },
    { institusi: "Universitas Brawijaya", program: "Bachelor’s Degree Program (S-1) in Chemical Engineering", waktu: "Aug 2023 – Jan 2024", ipk: "", mataKuliah: [], catatan: "Recipient of the KIP Kuliah Skema 2 scholarship. Second Place, PKM-RE, in the faculty-level Program PKM Mahasiswa Baru, Fakultas Teknik (2023)." },
    { institusi: "SMAN 1 Ngadirojo (Senior High School)", program: "Mathematics and Natural Sciences", waktu: "Aug 2020 – May 2023", ipk: "", mataKuliah: [], catatan: "Recipient of the Kartu Indonesia Pintar (KIP) scholarship." },
  ],

  pengalaman: [
    { posisi: "Human Resources Generalist Intern", tempat: "Aston Batu Malang", waktu: "Starting Jan 2027", selesai: false, label: "Upcoming", pengantar: "Planned responsibilities:",
      poin: ["Manage end-to-end recruitment and selection for on-the-job trainees, daily workers, and permanent and contract employees, from workforce needs analysis, job descriptions, interview scheduling, and reference checks to on-the-job trainee induction (onboarding) and exit interviews",
        "Conduct competency-based interviews using behavioral event interview (BEI) and STAR techniques, prepare assessment reports for the HR Manager, and support performance appraisals and training and development (scheduling, trainer coordination, and minute-taking)",
        "Manage HR administration (employee database, attendance summaries, and memos) using Microsoft Excel, Word, and Google Workspace (Docs and Sheets), and coordinate payroll and service charge processing with the General Manager and the Accounting Division"],
      kompetensi: ["msdm", "asesmen", "kolaborasi"] },
    { posisi: "Associate Prompt Engineer", tempat: "Self-employed, Malang", waktu: "Dec 2026 – Present", selesai: false,
      poin: ["Independently designed and published a bilingual (Indonesian and English) prompt package on GitHub under the MIT License, consisting of 1 main prompt (13 sections), 8 extension prompts, 1 personal data form, and 1 user guide",
        "Develop rules, instructions, and context that enable AI to carry out specific projects or functions, use only user-provided data, and add no unsupported facts",
        "Analyze the soundness of psychological instrument construction through validity and reliability testing (psychometric analysis)"],
      kompetensi: ["data", "asesmen", "analitis"] },
    { posisi: "ShopeeFood Driver", tempat: "Freelance, Malang", waktu: "Apr 2026 – Dec 2026", selesai: true,
      poin: ["Earned a 4.90 rating across an estimated 150+ orders by providing customer service to a diverse range of customers with clear communication, grit, and stress tolerance",
        "Met daily service level agreement (SLA) targets and operational deadlines through time management and route efficiency"],
      kompetensi: ["waktu", "stres", "komunikasi", "adaptasi"] },
    { posisi: "Cleaning Service / Office Boy", tempat: "Koat Kopi Malang", waktu: "Aug 2025 – Sep 2025", selesai: true,
      poin: ["Maintained service quality and the cleanliness of operational areas by strictly following the company’s standard operating procedures (SOPs)",
        "Actively coordinated with two divisions (Server and Bar) to support smooth operations during peak hours"],
      kompetensi: ["kolaborasi", "adaptasi"] },
    { posisi: "Associate Meeting Minutes", tempat: "Freelance, Malang", waktu: "Nov 2024", selesai: true,
      poin: ["Recorded the expert judgment process in the validity and reliability testing of an adapted psychological instrument for a lecturer’s dissertation"],
      kompetensi: ["asesmen", "laporan"] },
  ],

  portofolio: [
    { judul: "Assessment center design for management trainee selection", kategori: "Assessment and HRM", tahun: "Dec 2026",
      ringkasan: "Group project (4 people): an assessment center design for 225 management trainee candidates at Bank Indojaya, a fictional company in a recruitment and selection case study.",
      poin: ["Contributed to defining 6 competencies and 30 behavioral indicators adapted from the Spencer & Spencer dictionary, weighted by criticality, frequency, and difficulty of development",
        "Combined five assessment methods (in-tray, leaderless group discussion/LGD, case analysis and presentation, role play, and behavioral event interview/BEI), with 2–3 methods per competency",
        "Supported the design with candidate materials, assessor and role-player guides, scoring sheets, ethics forms, and results summaries",
        "Planned a 5-day assessment for 45 candidates per day with 27 active assessors and 26 rooms, including assessor calibration and parallel versions of materials to prevent leaks",
        "Set weighted final scores and a consensus panel for 3 recommendation categories"],
      metode: ["Assessment center design", "Competency-based assessment", "Competency-method matrix", "BEI (STAR)"], kompetensi: ["msdm", "asesmen", "analitis", "proyek", "perencanaan", "laporan"], link: "" },
    { judul: "AI assistant for stock analysis and trading", kategori: "AI and data analysis", tahun: "Dec 2026",
      ringkasan: "Personal project: a twelve-stage AI workflow for Bursa Efek Indonesia (IDX) stocks, from screening to manual order tickets.",
      poin: ["Independently designed the screening stage and the catalyst, fundamental, bandarmologi (large-player flow), and technical analysis stages",
        "Established weightings for 5 analysis pillars and 9 risk-check requirements, including a minimum net risk-reward ratio of 1:2, while keeping decisions and execution in the user’s hands (human-in-the-loop)",
        "Developed data quality rules requiring a source for every figure, along with a daily and weekly evaluation journal using win rate and expectancy metrics"],
      metode: ["Prompt engineering", "12-stage AI workflow", "Human-in-the-loop"], kompetensi: ["data", "analitis", "proyek"], link: "" },
    { judul: "Personal portfolio website", kategori: "AI and web", tahun: "Dec 2026",
      ringkasan: "Personal project: an industrial and organizational psychology website covering competencies, education, work experience, projects, organizations, and achievements.",
      poin: ["Directed AI to produce the structure, design, code, and text, then reviewed and revised the results",
        "Made the site available in two languages (Indonesian and English), with a 1–5 self-assessment scale, an experience matrix, project filters, light and dark modes, a mobile layout, and security headers",
        "Shared the prompt package used to build the site free of charge for all fields: design, accessibility, and security specifications, a personal data form, and a publishing guide"],
      metode: ["Prompt engineering", "HTML", "CSS", "JavaScript", "Vercel"], kompetensi: ["data", "proyek"], link: "https://github.com/falleaf-lyst/falish-website-portofolio", labelLink: "Repository" },
  ],

  organisasi: [
    { posisi: "Events Division Staff, Community Service", tempat: "KKN FBD 17 Universitas Brawijaya (19-member team), Desa Poncokusumo, Kabupaten Malang", waktu: "Jul 2026", selesai: true,
      poin: ["Prepared event rundowns, delegated persons in charge (PICs), and served as timekeeper for three programs: the opening ceremony, a traditional games (dolanan) competition for elementary school children, and an outreach session on maggot farming",
        "Led the preparation of one combined program through to completion, covering English language development for a tourism village and QRIS (QR code payment) outreach (rundown, PIC delegation for each division, and resident invitations); the program was replaced with cyberbullying education at the residents’ request",
        "Developed an English module (100 basic vocabulary words, grammar, and situational case studies), a QRIS setup module, and presentation materials on the advantages, disadvantages, and solutions to QRIS issues, such as checking transaction history to prevent fraud and paying in cash during network problems"],
      kompetensi: ["perencanaan", "waktu", "kolaborasi", "proyek", "adaptasi"] },
    { posisi: "Permanent Staff, Research Department", tempat: "Badan Riset Ilmu Sosial (BARIS), FISIP Universitas Brawijaya", waktu: "Mar 2025 – Dec 2025", selesai: true,
      poin: [], kompetensi: [] },
    { posisi: "Treasurer, Research Day Out Program", tempat: "Badan Riset Ilmu Sosial (BARIS), FISIP Universitas Brawijaya", waktu: "Mar 2025 – May 2025", selesai: true,
      poin: ["Accurately managed and recorded an operational budget of IDR 2.7 million with no deficit while maintaining financial efficiency and logistics availability",
        "Collaborated with two divisions (Equipment and Events) to ensure the smooth delivery of the program"],
      kompetensi: ["anggaran", "analitis", "kolaborasi"] },
  ],

  pencapaian: [
    { jenis: "Achievement", judul: "Passed university-level internal selection, PKM-GFT", penerbit: "Team Leader, Program PKM Dikti, Universitas Brawijaya", tahun: "2026",
      keterangan: "Proposal title: Model Asesmen Psikologi Forensik untuk Reintegrasi Sosial dan Ketenagakerjaan Individu Pasca-Pemidanaan di Indonesia",
      poin: ["Led an interdisciplinary team of five students (2 Psychology, 1 Law, 1 Administrative Science, and 1 Computer Science), took responsibility for the entire program, and reached out to a faculty advisor with expertise in clinical psychology",
        "Conceived the initial idea and developed the BANGKIT concept, a risk-based recruitment framework with three assessments (recidivism risk, social support, and Big Five personality)",
        "Wrote Chapters 1 and 2 of the three-chapter proposal, and reviewed and refined the final version"], link: "" },
    { jenis: "Achievement", judul: "Second Place, PKM-RE (faculty level)", penerbit: "Program PKM Mahasiswa Baru, Fakultas Teknik, Universitas Brawijaya", tahun: "2023", keterangan: "Proposal title: Produksi Bioetanol Jerami Padi (Oryza sativa L.) melalui Proses Sakarifikasi dan Fermentasi Serentak sebagai Pengganti Isopropyl Alkohol dalam Hand Sanitizer", link: "" },
    { jenis: "Scholarship", judul: "Beasiswa Dana Abadi", penerbit: "Universitas Brawijaya", tahun: "2025 – 2028", link: "" },
    { jenis: "Scholarship", judul: "KIP Kuliah Skema 2", penerbit: "Universitas Brawijaya", tahun: "2023 – 2024", link: "" },
    { jenis: "Scholarship", judul: "Kartu Indonesia Pintar (KIP)", penerbit: "SMAN 1 Ngadirojo", tahun: "2020 – 2023", link: "" },
    { jenis: "Certification", judul: "Psychological First Aid", penerbit: "Universitas Brawijaya", tahun: "Mar 2026", link: "" },
  ],

  kontak: {
    ajakan: "Open to collaborations and remote internships in human capital, recruitment, talent acquisition, and human resources (HR).",
    email: "falishesther@gmail.com",
    tautan: [
      { nama: "LinkedIn", handle: "falish-nur-rizki", url: "https://www.linkedin.com/in/falish-nur-rizki/", ikon: "linkedin" },
      { nama: "GitHub", handle: "falleaf-lyst", url: "https://github.com/falleaf-lyst", ikon: "github" },
    ],
  },
};
