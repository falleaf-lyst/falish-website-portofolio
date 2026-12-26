# 1. Prompt Utama

Prompt ini siap pakai. Klik ikon salin di pojok kanan atas blok di bawah, tempelkan ke AI Anda, lalu ganti baris terakhir dengan [data diri](02-data-diri.md) yang sudah diisi. Langkah lengkapnya ada di [panduan](04-panduan.md).

````text
Anda adalah pengembang front-end senior. Buat website portofolio satu halaman dalam dua bahasa berdasarkan spesifikasi ini dan DATA DIRI di bagian akhir. Kode CSS, kerangka HTML, ikon, grafik latar, dan header keamanan sudah disediakan. Gunakan persis seperti yang tertulis. Tugas Anda adalah menyusun semua file, mengisi data, dan menulis fungsi JavaScript. Jangan mengganti desainnya dengan gaya templat lain.

## 1. Aturan isi

1. Gunakan hanya informasi dari DATA DIRI. Jangan menambahkan fakta, angka, klaim, atau testimoni.
2. Jika suatu data kosong, sembunyikan elemennya. Jangan membuat isi pengganti.
3. Tulis singkat dan langsung pada intinya, tanpa jargon promosi, emoji, atau tanda seru.
4. Awali rincian pengalaman dan proyek dengan kata kerja. Jangan memakai titik di akhir poin.
5. Jika DATA DIRI hanya tersedia dalam satu bahasa, terjemahkan ke bahasa kedua tanpa mengubah fakta. Pertahankan nama orang, institusi, program resmi, dan judul karya dalam bahasa aslinya.
6. Sesuaikan format angka dan tanggal dengan bahasanya, misalnya 3,80 dan Agt 2025 dalam bahasa Indonesia, serta 3.80 dan Aug 2025 dalam bahasa Inggris.

## 2. Teknologi dan susunan file

HTML, CSS, dan JavaScript tanpa framework, tanpa proses build, dan tanpa pustaka luar.

| File | Fungsi |
|---|---|
| `index.html` | Kerangka halaman dan ikon SVG |
| `content-id.js`, `content-en.js` | Isi website dalam bahasa Indonesia (`CONTENT_ID`) dan Inggris (`CONTENT_EN`) |
| `ui.js` | Teks menu, tombol, dan label dalam kedua bahasa |
| `script.js` | Menampilkan data dan menangani interaksi |
| `style.css` | Seluruh gaya (bagian 5) |
| `theme.js` | Menerapkan tema sebelum halaman tampil |
| `font/font.css` | Deklarasi font |
| `vercel.json` | Header keamanan (bagian 12) |

Jika DATA DIRI menyebut bahasa selain Indonesia atau Inggris, gunakan kode bahasanya untuk nama file, konstanta, dan tombol.

Muat `theme.js`, `font/font.css`, dan `style.css` di `<head>`. Muat `ui.js`, `content-id.js`, `content-en.js`, dan `script.js` di akhir `<body>`. Jangan menulis skrip atau gaya inline, termasuk atribut `style` dan `onclick`, karena diblokir oleh Content Security Policy.

Ikon tab di `<head>`:

```html
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='7' fill='%23172033'/><path d='M7 21l6-6 4 4 8-9' fill='none' stroke='%23f6f3ec' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/></svg>" />
```

Struktur isi. `CONTENT_EN` memiliki struktur, urutan item, `id`, `level`, `done`, dan tautan yang sama:

```js
const CONTENT_ID = {
  profile: {
    name: "", role: "", summary: "", field: "", location: "", photo: "photo.jpg", updated: "",
    cv: [{ name: "Bahasa Indonesia", file: "cv-id.pdf" }, { name: "English", file: "cv-en.pdf" }],
    facts: [{ label: "", value: "" }]
  },
  skills: {
    hard: [{ id: "", name: "", level: 3, description: "", tools: [""] }],
    soft: [{ id: "", name: "", level: 3, description: "", tools: [] }]
  },
  education: [{ school: "", program: "", period: "", gpa: "", courses: [""], note: "" }],
  experience: [{ title: "", place: "", period: "", done: true, label: "", intro: "", points: [""], skills: ["id"] }],
  projects: [{ title: "", category: "", date: "", summary: "", points: [""], methods: [""], skills: ["id"], link: "", linkLabel: "" }],
  organizations: [{ title: "", place: "", period: "", done: true, points: [""], skills: ["id"] }],
  achievements: [{ type: "", title: "", issuer: "", date: "", note: "", points: [""], link: "" }],
  contact: { invitation: "", email: "", links: [{ name: "LinkedIn", handle: "", url: "", icon: "linkedin" }] }
};
```

`skills` pada pengalaman, proyek, dan organisasi berisi `id` kompetensi, yang digunakan untuk menampilkan pengalaman terkait. Bersihkan (escape) semua teks sebelum dimasukkan ke HTML.

Teks antarmuka:

| Indonesia | Inggris |
|---|---|
| Kompetensi | Competencies |
| Pendidikan | Education |
| Pengalaman (menu), Pengalaman kerja (judul) | Experience (menu), Work experience (title) |
| Portofolio | Portfolio |
| Organisasi (menu), Pengalaman organisasi (judul) | Organizations (menu), Organizational experience (title) |
| Pencapaian | Achievements |
| Kontak | Contact |
| Unduh CV | Download CV |
| Hubungi saya | Contact me |
| Profil | Profile |
| Diperbarui | Updated |
| Kompetensi utama | Top competencies |
| Skala 1–5 | Scale 1–5 |
| Lihat semua | View all |
| Tingkat penguasaan berdasarkan penilaian diri. | Proficiency levels are self-assessed. |
| Dasar, Berkembang, Cakap, Mahir, Ahli | Basic, Developing, Competent, Proficient, Expert |
| Alat dan metode (hard skill), Cakupan (soft skill) | Tools and methods (hard skill), Scope (soft skill) |
| Pengalaman terkait | Related experience |
| Jumlah pengalaman, proyek, dan organisasi untuk tiap kompetensi | Number of work experiences, projects, and organizations for each competency |
| Proyek (kolom matriks) | Projects (matrix column) |
| Tampilkan di halaman | Show on page |
| IPK | GPA |
| Mata kuliah relevan | Relevant coursework |
| Selesai, Berjalan | Completed, Ongoing |
| Semua | All |
| Lihat karya | View work |
| Salin, Email disalin | Copy, Email copied |
| CV lengkap dalam format PDF | Full CV in PDF format |
| Terkait … · 3 item | Related to … · 3 items |
| Kembali ke atas | Back to top |
| Lewati ke isi | Skip to content |

## 3. Karakter desain

Tenang, tegas, dan profesional. Halaman menyerupai laporan profil yang mudah dipindai. Gunakan satu warna aksen, permukaan datar, garis tipis, dan ruang kosong yang cukup. Jangan menambahkan gradasi warna, efek cahaya, kaca buram pada kartu, bayangan tebal, atau label berhuruf kapital semua.

Jika DATA DIRI menentukan warna aksen, ganti `--accent` dan `--accent-soft` pada kedua tema. Jangan mengubah warna lain.

## 4. Tipografi

IBM Plex Sans dengan bobot 400 untuk teks isi, 500 untuk tombol, dan 600 untuk nama serta judul. Simpan kedua file berikut di folder `font/` tanpa mengganti namanya:

- https://cdn.jsdelivr.net/npm/@fontsource-variable/ibm-plex-sans/files/ibm-plex-sans-latin-wght-normal.woff2
- https://cdn.jsdelivr.net/npm/@fontsource-variable/ibm-plex-sans/files/ibm-plex-sans-latin-ext-wght-normal.woff2

Isi `font/font.css`:

```css
@font-face { font-family: "IBM Plex Sans"; font-style: normal; font-weight: 400 600; font-display: swap;
  src: url(ibm-plex-sans-latin-ext-wght-normal.woff2) format("woff2");
  unicode-range: U+0100-02BA, U+1E00-1E9F, U+20A0-20AB, U+20AD-20C4, U+2C60-2C7F, U+A720-A7FF; }
@font-face { font-family: "IBM Plex Sans"; font-style: normal; font-weight: 400 600; font-display: swap;
  src: url(ibm-plex-sans-latin-wght-normal.woff2) format("woff2");
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+20AC, U+2122, U+2212; }
```

## 5. Isi `style.css`

Salin seluruhnya tanpa perubahan, kecuali warna aksen yang diminta pada bagian 3.

```css
:root {
  --bg: #ffffff;
  --surface: #f5f6f8;
  --raised: #ffffff;
  --line: rgba(10, 13, 18, 0.1);
  --line-2: rgba(10, 13, 18, 0.18);
  --text: #0b0d12;
  --text-2: #262c38;
  --muted: #4f5665;
  --accent: #0f6b63;
  --accent-soft: rgba(15, 107, 99, 0.09);
  --up: #2f7a4a;
  --meter-off: rgba(10, 13, 18, 0.1);
  --ph: rgba(10, 13, 18, 0.04);
  --shadow: 0 1px 2px rgba(23, 32, 51, 0.05), 0 8px 24px -12px rgba(23, 32, 51, 0.12);
  --sans: "IBM Plex Sans", system-ui, sans-serif;
  --mono: var(--sans);
  --ease: cubic-bezier(0.2, 0.7, 0.2, 1);
  --r-ctl: 8px;
  --r-card: 14px;
  color-scheme: light;
}
[data-theme="dark"] {
  --bg: #0f1318;
  --surface: #141920;
  --raised: #1a2029;
  --line: rgba(232, 234, 238, 0.08);
  --line-2: rgba(232, 234, 238, 0.14);
  --text: #e8eaee;
  --text-2: #bcc3cf;
  --muted: #939bab;
  --accent: #5fb8ab;
  --accent-soft: rgba(95, 184, 171, 0.1);
  --up: #6cc08a;
  --meter-off: rgba(232, 234, 238, 0.1);
  --ph: rgba(232, 234, 238, 0.04);
  --shadow: none;
  color-scheme: dark;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; scroll-padding-top: 80px; }
body {
  font-family: var(--sans); font-size: 16px; line-height: 1.65; color: var(--text); background: var(--bg);
  -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility;
  transition: background-color 0.2s var(--ease), color 0.2s var(--ease);
}
img { display: block; max-width: 100%; }
a { color: inherit; text-decoration: none; }
button { font: inherit; color: inherit; background: none; border: 0; cursor: pointer; }
ul, ol { list-style: none; }
.mono { font-family: var(--mono); font-size: 13px; font-variant-numeric: tabular-nums; }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; border-radius: 4px; }
.ic { width: 16px; height: 16px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
.wrap { width: 100%; max-width: 1160px; margin: 0 auto; padding: 0 32px; }
.skip { position: absolute; left: 16px; top: -48px; z-index: 100; padding: 8px 12px; border-radius: var(--r-ctl); background: var(--text); color: var(--bg); }
.skip:focus { top: 12px; }
.btn {
  display: inline-flex; align-items: center; gap: 8px; height: 44px; padding: 0 20px; border-radius: var(--r-ctl);
  font-weight: 500; font-size: 15px; white-space: nowrap;
  transition: background-color 0.15s var(--ease), color 0.15s var(--ease), border-color 0.15s var(--ease), transform 0.1s var(--ease);
}
.btn:active { transform: scale(0.98); }
.btn-sm { height: 36px; padding: 0 14px; font-size: 15px; }
.btn-primary { background: var(--text); color: var(--bg); }
.btn-primary:hover { background: var(--accent); color: #fff; }
[data-theme="dark"] .btn-primary:hover { color: #0f1318; }
.btn-quiet { background: var(--raised); color: var(--text); box-shadow: inset 0 0 0 1px var(--line-2); }
.btn-quiet:hover { box-shadow: inset 0 0 0 1px var(--text-2); }
.btn[aria-disabled="true"] { background: var(--ph); color: var(--muted); box-shadow: inset 0 0 0 1px var(--line-2); cursor: not-allowed; }
.btn[aria-disabled="true"]:hover { background: var(--ph); color: var(--muted); }
.btn[aria-disabled="true"]:active { transform: none; }
.icon-btn { display: grid; place-items: center; width: 36px; height: 36px; border-radius: var(--r-ctl); color: var(--text-2); transition: background-color 0.15s var(--ease), color 0.15s var(--ease); }
.icon-btn:hover { background: var(--ph); color: var(--text); }
.nav { position: sticky; top: 0; z-index: 50; background: color-mix(in srgb, var(--bg) 92%, transparent); backdrop-filter: saturate(1.2) blur(8px); border-bottom: 1px solid transparent; transition: border-color 0.2s var(--ease); }
.nav.scrolled { border-bottom-color: var(--line); }
.nav-in { display: flex; align-items: center; gap: 16px; height: 64px; }
.brand { display: flex; align-items: center; gap: 10px; font-weight: 600; font-size: 16px; white-space: nowrap; }
.brand-mark { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 7px; background: var(--text); color: var(--bg); }
.brand-mark svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.links { display: flex; gap: 0; margin-left: auto; }
.links a { padding: 6px 8px; border-radius: 6px; font-size: 14px; white-space: nowrap; color: var(--text-2); transition: color 0.15s var(--ease), background-color 0.15s var(--ease); }
.links a:hover { color: var(--text); }
.links a.on { color: var(--text); background: var(--ph); box-shadow: inset 0 0 0 1px var(--line); }
.nav-act { display: flex; align-items: center; gap: 8px; }
.menu-btn { display: none; }
.hero { position: relative; padding: 72px 0 96px; }
.hero > .wrap { position: relative; }
.hero-grid { display: grid; grid-template-columns: minmax(0, 1fr) 440px; gap: 64px; align-items: center; }
.status { display: inline-flex; align-items: center; gap: 8px; font-size: 15px; color: var(--text-2); margin-bottom: 24px; }
.status[hidden] { display: none; }
.dot { width: 8px; height: 8px; border-radius: 50%; background: var(--up); }
.hero-name { font-size: clamp(40px, 6vw, 64px); line-height: 1.05; font-weight: 600; letter-spacing: -0.025em; }
.hero-role { margin-top: 16px; font-size: 18px; color: var(--text-2); }
.hero-sum { margin-top: 20px; max-width: 36rem; font-size: 18px; line-height: 1.6; color: var(--text-2); }
.hero-act { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 32px; }
.socials { display: flex; gap: 4px; margin-top: 24px; margin-left: -8px; }
.socials a { display: grid; place-items: center; width: 36px; height: 36px; border-radius: var(--r-ctl); color: var(--text-2); transition: color 0.15s var(--ease), background-color 0.15s var(--ease); }
.socials a:hover { color: var(--text); background: var(--ph); }
.socials .ic { width: 18px; height: 18px; }
.sheet { background: var(--raised); border: 1px solid var(--line); border-radius: 16px; box-shadow: var(--shadow); overflow: hidden; }
.sheet-main { display: grid; grid-template-columns: 136px 1fr; gap: 20px; padding: 20px; }
.photo { aspect-ratio: 4 / 5; border-radius: 10px; overflow: hidden; background: var(--ph); border: 1px solid var(--line); }
.photo img { width: 100%; height: 100%; object-fit: cover; }
.sheet-name { font-weight: 600; font-size: 16px; line-height: 1.35; }
.sheet-loc { display: flex; align-items: center; gap: 6px; margin-top: 4px; font-size: 14px; color: var(--muted); }
.sheet-loc .ic { width: 14px; height: 14px; }
.facts { margin-top: 16px; display: grid; }
.facts div { display: flex; justify-content: space-between; gap: 12px; padding: 8px 0; border-top: 1px solid var(--line); font-size: 14px; }
.facts dt { color: var(--muted); }
.facts dd { font-family: var(--mono); font-size: 13px; text-align: right; font-variant-numeric: tabular-nums; }
.sheet-foot { padding: 16px 20px 20px; background: var(--surface); border-top: 1px solid var(--line); }
.sheet-foot-head { display: flex; justify-content: space-between; align-items: baseline; font-size: 14px; font-weight: 500; margin-bottom: 12px; }
.sheet-foot-head a { color: var(--accent); }
.top { display: grid; gap: 12px; }
.top li { display: grid; grid-template-columns: minmax(0, 1fr) auto 24px; align-items: center; gap: 12px; font-size: 14px; }
.top li > span:first-child { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.top .lv { font-family: var(--mono); font-size: 13px; color: var(--muted); text-align: right; }
.meter { display: inline-grid; grid-template-columns: repeat(5, 16px); gap: 3px; }
.meter i { height: 6px; border-radius: 2px; background: var(--meter-off); }
.meter i.f { background: var(--text-2); }
.on .meter i.f, .meter.lead i.f { background: var(--accent); }
.sec { padding: 80px 0; border-top: 1px solid var(--line); }
.sec-grid { display: grid; grid-template-columns: 240px 1fr; gap: 48px; }
.sec-head { align-self: start; position: sticky; top: 96px; }
.sec-head h2 { font-size: 28px; line-height: 1.2; font-weight: 600; letter-spacing: -0.01em; }
.sec-head p:not(.code) { margin-top: 12px; font-size: 15px; color: var(--text-2); }
.sec-body { min-width: 0; }
.card { background: var(--raised); border: 1px solid var(--line); border-radius: var(--r-card); }
.label { font-size: 14px; color: var(--muted); }
.skill-bar { display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; margin-bottom: 16px; }
.seg { display: inline-flex; padding: 4px; gap: 4px; border-radius: 10px; background: var(--ph); box-shadow: inset 0 0 0 1px var(--line); }
.seg button { height: 32px; padding: 0 14px; border-radius: 6px; font-size: 15px; color: var(--text-2); transition: background-color 0.15s var(--ease), color 0.15s var(--ease); }
.seg button[aria-selected="true"] { background: var(--raised); color: var(--text); box-shadow: 0 0 0 1px var(--line-2); }
.skills { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 16px; align-items: start; }
.skill-list { padding: 8px; }
.skill-row { width: 100%; display: grid; grid-template-columns: minmax(0, 1fr) auto auto; align-items: center; gap: 16px; min-height: 48px; padding: 8px 12px; border-radius: var(--r-ctl); text-align: left; font-size: 15px; transition: background-color 0.15s var(--ease); }
.skill-row:hover { background: var(--ph); }
.skill-row.on { background: var(--accent-soft); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--accent) 30%, transparent); }
.skill-row .lvl { font-family: var(--mono); font-size: 13px; color: var(--muted); text-align: right;  white-space: nowrap; }
.skill-detail { padding: 24px; position: sticky; top: 96px; }
.sd-top { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
.sd-top h3 { font-size: 18px; font-weight: 600; line-height: 1.35; }
.sd-lv { font-family: var(--mono); font-size: 13px; color: var(--accent); white-space: nowrap; }
.sd-desc { margin-top: 12px; font-size: 15px; color: var(--text-2); }
.sd-h { margin-top: 20px; margin-bottom: 8px; font-size: 14px; color: var(--muted); }
.tags { display: flex; flex-wrap: wrap; gap: 6px; }
.tag { display: inline-flex; align-items: center; min-height: 24px; padding: 2px 8px; line-height: 20px; text-align: left; border-radius: 5px; font-size: 13px; color: var(--text-2); background: var(--ph); box-shadow: inset 0 0 0 1px var(--line); }
.evidence { display: grid; gap: 4px; }
.evidence a { display: grid; grid-template-columns: 1fr auto; gap: 12px; align-items: center; padding: 8px 10px; margin: 0 -10px; border-radius: 6px; font-size: 15px; transition: background-color 0.15s var(--ease); }
.evidence a:hover { background: var(--ph); }
.evidence small { font-family: var(--mono); font-size: 13px; color: var(--muted); }
.sd-act { margin-top: 20px; }
.edu { padding: 24px; }
.edu + .edu { margin-top: 16px; }
.edu-top { display: flex; justify-content: space-between; gap: 16px; align-items: baseline; flex-wrap: wrap; }
.edu h3 { font-size: 18px; font-weight: 600; }
.edu .prog { margin-top: 4px; color: var(--text-2); }
.edu-figs { display: flex; gap: 32px; margin-top: 20px; padding-top: 16px; border-top: 1px solid var(--line); flex-wrap: wrap; }
.fig dt { font-size: 14px; color: var(--muted); }
.fig dd { margin-top: 4px; font-size: 24px; font-weight: 600; font-variant-numeric: tabular-nums; line-height: 1.2; }
.edu .note { margin-top: 16px; font-size: 15px; color: var(--text-2); }
.entries { position: relative; }
.entry { display: grid; grid-template-columns: 160px 1fr; gap: 24px; padding: 24px 0; border-top: 1px solid var(--line); transition: opacity 0.2s var(--ease); }
.entry:first-child { border-top: 0; padding-top: 0; }
.entry-time { font-family: var(--mono); font-size: 13px; color: var(--muted); padding-top: 4px; font-variant-numeric: tabular-nums; }
.entry-time .st { display: flex; align-items: center; gap: 8px; margin-top: 8px; color: var(--up); }
.entry-time .st.done { color: var(--muted); }
.entry-time .st i { width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.entry h3 { font-size: 16px; font-weight: 600; line-height: 1.4; }
.entry .lead-in { margin-top: 12px; font-size: 15px; color: var(--text-2); }
.entry .where { margin-top: 2px; font-size: 15px; color: var(--text-2); }
.entry ul, .proj ul { margin-top: 12px; display: grid; gap: 8px; }
.entry li, .proj li { position: relative; padding-left: 16px; font-size: 15px; color: var(--text-2); }
.entry li::before, .proj li::before { content: ""; position: absolute; left: 2px; top: 10px; width: 5px; height: 1px; background: var(--muted); }
.entry .tags { margin-top: 12px; }
.ktag { cursor: pointer; transition: color 0.15s var(--ease), box-shadow 0.15s var(--ease); }
.ktag:hover { color: var(--accent); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--accent) 40%, transparent); }
body.focusing [data-skills]:not(.hit) { opacity: 0.35; }
.hit .ktag.match { color: var(--accent); background: var(--accent-soft); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--accent) 40%, transparent); }
.flash { animation: flash 1.2s var(--ease); }
@keyframes flash { 0%, 40% { background: var(--accent-soft); } 100% { background: transparent; } }
.focus-bar {
  position: fixed; left: 50%; bottom: 24px; z-index: 60; transform: translateX(-50%);
  display: flex; align-items: center; gap: 12px; padding: 6px 6px 6px 16px; border-radius: 12px;
  background: var(--text); color: var(--bg); font-size: 15px; box-shadow: 0 8px 24px -8px rgba(0, 0, 0, 0.3);
}
.focus-bar[hidden] { display: none; }
.focus-bar .icon-btn { color: var(--bg); }
.focus-bar .icon-btn:hover { background: rgba(127, 127, 127, 0.2); color: var(--bg); }
.focus-bar b { font-weight: 500; }
.chips-filter { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px; }
.chips-filter button { height: 32px; padding: 0 12px; border-radius: var(--r-ctl); font-size: 15px; color: var(--text-2); box-shadow: inset 0 0 0 1px var(--line-2); transition: background-color 0.15s var(--ease), color 0.15s var(--ease); }
.chips-filter button:hover { color: var(--text); }
.chips-filter button[aria-selected="true"] { background: var(--text); color: var(--bg); box-shadow: none; }
.chips-filter .n { font-family: var(--mono); font-size: 13px; margin-left: 6px; opacity: 0.7; }
.projects { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.proj { display: flex; flex-direction: column; padding: 24px; transition: opacity 0.2s var(--ease), border-color 0.15s var(--ease); }
.proj:hover { border-color: var(--line-2); }
.proj.lead { grid-column: 1 / -1; }
.proj-meta { display: flex; justify-content: space-between; gap: 12px; font-size: 14px; color: var(--muted); }
.proj-meta .mono { color: var(--muted); }
.proj h3 { margin-top: 12px; font-size: 18px; font-weight: 600; line-height: 1.35; }
.proj p { margin-top: 8px; font-size: 15px; color: var(--text-2); }
.proj .result { margin-top: 16px; padding: 12px 16px; border-radius: var(--r-ctl); background: var(--surface); box-shadow: inset 0 0 0 1px var(--line); font-size: 15px; }
.proj .result span { display: block; font-size: 13px; color: var(--muted); margin-bottom: 2px; }
.proj .tags { margin-top: 16px; }
.proj-foot { margin-top: auto; padding-top: 16px; display: flex; justify-content: space-between; align-items: center; gap: 12px; }
.proj-link { display: inline-flex; align-items: center; gap: 4px; font-size: 15px; font-weight: 500; color: var(--accent); }
.proj-link:hover { text-decoration: underline; text-underline-offset: 3px; }
.proj-link .ic { width: 14px; height: 14px; }
.ach { padding: 0 20px; }
.ach li { display: grid; grid-template-columns: 56px 1fr auto; gap: 16px; align-items: start; padding: 16px 0; border-top: 1px solid var(--line); }
.ach li:first-child { border-top: 0; }
.ach .yr { font-family: var(--mono); font-size: 13px; line-height: 21px; color: var(--muted); font-variant-numeric: tabular-nums; }
.ach h3 { font-size: 15px; font-weight: 600; line-height: 1.4; }
.ach p { font-size: 14px; color: var(--muted); }
.ach .kind { font-size: 13px; color: var(--text-2); }
.ach a.kind { display: inline-flex; align-items: center; gap: 4px; color: var(--accent); }
.ach a.kind .ic { width: 14px; height: 14px; }
.empty { padding: 20px 0; font-size: 15px; color: var(--muted); }
.contact { padding: 8px 24px; }
.mail { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 16px 0; }
.mail-link { font-size: 20px; font-weight: 500; word-break: break-all; }
.mail-link:hover { color: var(--accent); }
.c-links { border-top: 1px solid var(--line); }
.c-links a { display: grid; grid-template-columns: 20px 1fr auto 16px; gap: 12px; align-items: center; padding: 16px 0; border-bottom: 1px solid var(--line); font-size: 15px; transition: color 0.15s var(--ease); }
.c-links a:hover { color: var(--accent); }
.c-links .ic { width: 18px; height: 18px; color: var(--text-2); }
.c-links a:hover .ic { color: currentColor; }
.c-links .h { font-family: var(--mono); font-size: 13px; color: var(--muted); }
.c-links .go { width: 14px; height: 14px; }
.contact-cv { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 20px 0 16px; flex-wrap: wrap; }
.contact-cv p { font-size: 15px; color: var(--text-2); }
.foot { border-top: 1px solid var(--line); padding: 24px 0 40px; font-size: 14px; color: var(--muted); }
.foot-in { display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
.foot a:hover { color: var(--text); }
.toast { position: fixed; left: 50%; bottom: 24px; z-index: 70; transform: translate(-50%, 8px); opacity: 0; pointer-events: none;
  padding: 10px 16px; border-radius: 10px; background: var(--text); color: var(--bg); font-size: 15px;
  transition: opacity 0.2s var(--ease), transform 0.2s var(--ease); }
.toast.show { opacity: 1; transform: translate(-50%, 0); }
.hero-text, .sheet { animation: rise 0.5s var(--ease) both; }
.sheet { animation-delay: 0.08s; }
@keyframes rise { from { opacity: 0; transform: translateY(8px); } }
@media (max-width: 1180px) {
  .links { display: none; }
  .menu-btn { display: grid; }
  .nav-act { margin-left: auto; }
  .links.open {
    display: grid; position: absolute; top: 64px; left: 0; right: 0; gap: 2px; padding: 8px 32px 16px;
    background: var(--bg); border-bottom: 1px solid var(--line);
  }
  .links.open a { padding: 10px 12px; font-size: 15px; }
}
@media (max-width: 960px) {
  .hero { padding: 48px 0 64px; }
  .hero-grid { grid-template-columns: minmax(0, 1fr); gap: 40px; }
  .sheet { max-width: 520px; }
  .sec { padding: 64px 0; }
  .sec-grid { grid-template-columns: minmax(0, 1fr); gap: 24px; }
  .sec-head { position: static; }
  .skills { grid-template-columns: minmax(0, 1fr); }
  .skill-detail { position: static; }
}
@media (max-width: 640px) {
  body { font-size: 15px; }
  .wrap { padding: 0 20px; }
  .links.open { padding: 8px 20px 16px; }
  .cv-btn span { display: none; }
  .cv-btn { padding: 0 10px; }
  .hero-name { font-size: 40px; }
  .hero-sum, .hero-role { font-size: 16px; }
  .sheet-main { grid-template-columns: 96px 1fr; gap: 16px; padding: 16px; }
  .projects { grid-template-columns: 1fr; }
  .entry { grid-template-columns: 1fr; gap: 8px; }
  .entry-time .st { display: inline-flex; margin: 0 0 0 12px; }
  .skill-row { grid-template-columns: minmax(0, 1fr) auto; }
  .skill-row .lvl { display: none; }
  .ach li { grid-template-columns: 44px 1fr; }
  .ach .kind { grid-column: 2; }
  .mail-link { font-size: 17px; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
  html { scroll-behavior: auto; }
}
.facts dd, .entry-time { overflow-wrap: anywhere; }
.sheet-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; padding: 20px 20px 16px; border-bottom: 3px double var(--line-2); }
.sheet-title { font-size: 15px; font-weight: 600; line-height: 1.3; }
.sheet-sub { font-size: 13px; color: var(--muted); margin-top: 2px; }
.sheet-meta { display: grid; gap: 2px; text-align: right; }
.sheet-meta div { display: flex; justify-content: flex-end; gap: 8px; }
.sheet-meta dt { color: var(--muted); }
.sheet-meta dd { white-space: nowrap; }
.sheet .photo { border-radius: 4px; }
.sheet-foot { border-top: 1px solid var(--line); }
.scale-key { color: var(--muted); font-weight: 400; }
.sheet-more { display: inline-flex; align-items: center; gap: 4px; margin-top: 16px; font-size: 14px; font-weight: 500; color: var(--accent); }
.sheet-more:hover { text-decoration: underline; text-underline-offset: 3px; }
.sheet-more .ic { width: 14px; height: 14px; }
.bg-chart { position: fixed; left: 0; right: 0; bottom: 0; height: 52vh; z-index: -1; pointer-events: none;
  -webkit-mask-image: linear-gradient(to top, #000 0%, #000 35%, transparent 100%); mask-image: linear-gradient(to top, #000 0%, #000 35%, transparent 100%); }
.bg-chart svg { display: block; width: 100%; height: 100%; }
.bg-chart .up { fill: var(--c-up); stroke: var(--c-up); }
.bg-chart .down { fill: var(--c-down); stroke: var(--c-down); }
.bg-chart .wick { stroke-width: 1; vector-effect: non-scaling-stroke; }
.bg-chart .ma { fill: none; stroke: var(--accent); stroke-opacity: 0.3; stroke-width: 1.5; vector-effect: non-scaling-stroke; }
:root { --c-up: rgba(22, 128, 74, 0.13); --c-down: rgba(196, 58, 46, 0.11); }
[data-theme="dark"] { --c-up: rgba(108, 192, 138, 0.13); --c-down: rgba(232, 112, 100, 0.11); }
body { position: relative; z-index: 0; background-color: var(--bg); }
@media (max-width: 960px) { .bg-chart { height: 40vh; } }
.anchors { display: grid; grid-template-columns: repeat(5, 1fr); gap: 4px; margin-top: 16px; }
.anc { display: grid; gap: 2px; padding: 8px 6px; border-radius: 6px; text-align: center; background: var(--ph); box-shadow: inset 0 0 0 1px var(--line); }
.anc.f { background: var(--accent-soft); }
.anc.on { background: var(--accent); box-shadow: none; }
.anc-n { font-family: var(--mono); font-size: 14px; font-weight: 500; color: var(--text-2); }
.anc-l { font-size: 11px; color: var(--muted); }
.anc.on .anc-n, .anc.on .anc-l { color: var(--bg); }
.matrix { margin-top: 16px; padding: 20px 20px 8px; }
.matrix-head h3 { font-size: 16px; font-weight: 600; }
.matrix-head p { margin-top: 4px; font-size: 14px; color: var(--muted); }
.matrix-scroll { overflow-x: auto; margin-top: 12px; }
.matrix table { width: 100%; border-collapse: collapse; font-size: 15px; min-width: 520px; }
.matrix th, .matrix td { padding: 12px 8px; border-top: 1px solid var(--line); text-align: center; }
.matrix thead th { border-top: 0; font-size: 13px; font-weight: 500; color: var(--muted); }
.matrix th[scope="row"], .matrix thead th:first-child { text-align: left; font-weight: 400; color: var(--text); }
.matrix thead th:first-child { color: var(--muted); }
.matrix tbody tr { cursor: pointer; transition: background-color 0.15s var(--ease); }
.matrix tbody tr:hover { background: var(--ph); }
.matrix tbody tr.on { background: var(--accent-soft); }
.matrix tbody tr.on th[scope="row"] { box-shadow: inset 2px 0 0 var(--accent); }
.mx-dots { display: inline-flex; gap: 3px; vertical-align: middle; margin-right: 6px; }
.mx-dots i { width: 7px; height: 7px; border-radius: 50%; background: var(--accent); }
.mx-n { font-family: var(--mono); font-size: 13px; color: var(--text-2); }
.mx-none { color: var(--muted); }
.facts dd { font-family: var(--sans); font-size: 14px; line-height: 1.45; }
.sprite { position: absolute; }
.fig dd.courses { margin-top: 8px; font-weight: 400; }
.lang { display: inline-flex; padding: 4px; gap: 4px; border-radius: var(--r-ctl); background: var(--ph); box-shadow: inset 0 0 0 1px var(--line); }
.lang button { height: 28px; padding: 0 8px; border-radius: 4px; font-size: 13px; font-weight: 500; color: var(--muted); transition: background-color 0.15s var(--ease), color 0.15s var(--ease); }
.lang button:hover { color: var(--text); }
.lang button[aria-pressed="true"] { background: var(--raised); color: var(--text); box-shadow: 0 0 0 1px var(--line-2); }
.cv { position: relative; }
.chev { width: 14px; height: 14px; margin-left: -2px; }
.cv-menu { position: absolute; top: calc(100% + 8px); left: 0; z-index: 55; min-width: 208px; padding: 4px; border-radius: 12px; animation: rise 0.15s var(--ease); background: var(--raised); border: 1px solid var(--line-2); box-shadow: 0 8px 24px -8px rgba(0, 0, 0, 0.25); }
.cv-menu[hidden] { display: none; }
.nav .cv-menu { left: auto; right: 0; }
.cv-menu a { display: flex; justify-content: space-between; align-items: center; gap: 16px; height: 40px; padding: 0 12px; border-radius: 8px; font-size: 15px; transition: background-color 0.15s var(--ease); }
.cv-menu a:hover { background: var(--ph); }
.cv-menu small { font-size: 13px; color: var(--muted); }
.cv-direct { display: flex; flex-wrap: wrap; gap: 8px; }
.ach ul { margin-top: 8px; display: grid; gap: 8px; }
.ach ul li { display: block; position: relative; padding: 0 0 0 16px; border: 0; font-size: 14px; color: var(--text-2); }
.ach ul li::before { content: ""; position: absolute; left: 2px; top: 11px; width: 5px; height: 1px; background: var(--muted); }
@media (max-width: 640px) {
  .top li > span:first-child { white-space: normal; }
  .chev { display: none; }
  .hero .chev { display: block; }
  .nav-in { gap: 8px; }
  .brand { gap: 8px; }
  .lang button { padding: 0 6px; }
  .nav-act { gap: 4px; }
}
@media (max-width: 380px) { #brandName { display: none; } }
```

## 6. Kerangka halaman

Gunakan struktur dan nama class berikut agar sesuai dengan `style.css`. Tanda `…` diisi dari data atau teks antarmuka. Urutan bagian: Profil, Kompetensi, Pendidikan, Pengalaman kerja, Portofolio, Organisasi, Pencapaian, Kontak.

Navigasi:

```html
<a class="skip" href="#main">…</a>
<div class="bg-chart" aria-hidden="true"><svg id="bgChart"></svg></div>
<header class="nav" id="nav"><div class="wrap nav-in">
  <a href="#profile" class="brand"><span class="brand-mark"><svg><use href="#i-trend"/></svg></span><span id="brandName">…</span></a>
  <nav class="links" id="links"><a href="#skills">…</a> … </nav>
  <div class="nav-act">
    <div class="lang" role="group"><button data-lang="id" aria-pressed="true">ID</button><button data-lang="en" aria-pressed="false">EN</button></div>
    <button class="icon-btn" id="themeBtn"><svg class="ic"><use href="#i-moon"/></svg></button>
    <div class="cv">
      <button class="btn btn-primary btn-sm cv-btn" data-cv-btn aria-expanded="false"><svg class="ic"><use href="#i-download"/></svg><span>…</span><svg class="ic chev"><use href="#i-chevron"/></svg></button>
      <ul class="cv-menu" data-cv-list hidden><li><a href="cv-id.pdf" download>Bahasa Indonesia<small>PDF</small></a></li> … </ul>
    </div>
    <button class="icon-btn menu-btn" id="menuBtn" aria-expanded="false"><svg class="ic"><use href="#i-menu"/></svg></button>
  </div>
</div></header>
```

Profil. Lembar di kanan menampilkan tiga kompetensi dengan level tertinggi. Jika levelnya sama, dahulukan yang memiliki pengalaman terkait terbanyak. Posisi yang belum dimulai tidak dihitung:

```html
<section class="hero" id="profile"><div class="wrap hero-grid">
  <div class="hero-text">
    <h1 class="hero-name">…</h1><p class="hero-role">…</p><p class="hero-sum">…</p>
    <div class="hero-act"><div class="cv"><button class="btn btn-primary" data-cv-btn>…</button><ul class="cv-menu" data-cv-list hidden></ul></div><a class="btn btn-quiet" href="#contact">…</a></div>
    <ul class="socials"><li><a href="…" aria-label="…"><svg class="ic">…</svg></a></li></ul>
  </div>
  <aside class="sheet">
    <div class="sheet-head"><div><p class="sheet-title">…</p><p class="sheet-sub">…</p></div><dl class="sheet-meta mono"><div><dt>…</dt><dd>…</dd></div></dl></div>
    <div class="sheet-main"><div class="photo"><img src="photo.jpg" alt="…"></div>
      <div class="sheet-info"><p class="sheet-name">…</p><p class="sheet-loc"><svg class="ic"><use href="#i-pin"/></svg><span>…</span></p><dl class="facts"><div><dt>…</dt><dd>…</dd></div></dl></div></div>
    <div class="sheet-foot"><div class="sheet-foot-head"><span>…</span><span class="mono scale-key">…</span></div>
      <ul class="top"><li><span>…</span><span class="meter lead"><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i></i></span><span class="lv">4/5</span></li></ul>
      <a href="#skills" class="sheet-more">…<svg class="ic"><use href="#i-arrow"/></svg></a></div>
  </aside>
</div></section>
```

Kompetensi. Semua bagian berikutnya memakai pola `sec`, `sec-grid`, `sec-head`, dan `sec-body` yang sama. `main` memiliki `id="main"`:

```html
<section class="sec" id="skills"><div class="wrap sec-grid">
  <header class="sec-head"><h2>…</h2><p>…</p></header>
  <div class="sec-body">
    <div class="skill-bar"><div class="seg" role="tablist"><button role="tab" aria-selected="true">…</button><button role="tab" aria-selected="false">…</button></div></div>
    <div class="skills">
      <ul class="skill-list card"><li><button class="skill-row on"><span>…</span><span class="meter">…</span><span class="lvl">3 …</span></button></li></ul>
      <div class="skill-detail card" aria-live="polite">
        <div class="sd-top"><h3>…</h3><span class="sd-lv">Level 3 · …</span></div>
        <div class="anchors"><div class="anc f"><span class="anc-n">1</span><span class="anc-l">…</span></div> … <div class="anc on f">…</div> … </div>
        <p class="sd-desc">…</p><p class="sd-h">…</p><div class="tags"><span class="tag">…</span></div>
        <p class="sd-h">…</p><div class="evidence"><a href="#experience-0"><span>…</span><small>…</small></a></div>
        <div class="sd-act"><button class="btn btn-quiet btn-sm">…</button></div>
      </div>
    </div>
    <div class="matrix card"><div class="matrix-head"><h3>…</h3><p>…</p></div><div class="matrix-scroll"><table>
      <thead><tr><th scope="col">…</th> … </tr></thead>
      <tbody><tr class="on" tabindex="0"><th scope="row">…</th><td><span class="mx-dots"><i></i><i></i></span><span class="mx-n">2</span></td><td><span class="mx-none">–</span></td></tr></tbody></table></div></div>
  </div>
</div></section>
```

Komponen bagian lain:

```html
<!-- education -->
<article class="card edu"><div class="edu-top"><h3>…</h3><span class="mono">…</span></div><p class="prog">…</p>
  <dl class="edu-figs"><div class="fig"><dt>…</dt><dd>3.80 / 4.00</dd></div><div class="fig"><dt>…</dt><dd class="tags courses"><span class="tag">…</span></dd></div></dl><p class="note">…</p></article>

<!-- experience, organizations -->
<ol class="entries"><li class="entry" id="experience-0" data-skills="id1 id2">
  <div class="entry-time">…<span class="st done"><i></i>…</span></div>
  <div><h3>…</h3><p class="where">…</p><p class="lead-in">…</p><ul><li>…</li></ul><div class="tags"><button class="tag ktag" data-k="id1">…</button></div></div></li></ol>

<!-- projects -->
<div class="chips-filter" role="tablist"><button role="tab" aria-selected="true">…<span class="n">3</span></button></div>
<div class="projects"><article class="card proj lead" id="projects-0" data-skills="id1"><div class="proj-meta"><span>…</span><span class="mono">…</span></div><h3>…</h3><p>…</p><ul><li>…</li></ul>
  <div class="tags"><span class="tag">…</span></div><div class="proj-foot"><div class="tags"><button class="tag ktag" data-k="id1">…</button></div><a class="proj-link" href="…">…<svg class="ic"><use href="#i-arrow"/></svg></a></div></article></div>

<!-- achievements -->
<ul class="ach card"><li><span class="yr">2026</span><div><h3>…</h3><p>…</p><p>…</p><ul><li>…</li></ul></div><span class="kind">…</span></li></ul>

<!-- contact -->
<div class="contact card"><div class="mail"><div><p class="label">Email</p><a class="mail-link" href="mailto:…">…</a></div><button class="btn btn-quiet btn-sm"><svg class="ic"><use href="#i-copy"/></svg><span>…</span></button></div>
  <ul class="c-links"><li><a href="…"><svg class="ic">…</svg><span>…</span><span class="h">…</span><svg class="ic go"><use href="#i-arrow"/></svg></a></li></ul>
  <div class="contact-cv"><p>…</p><div class="cv-direct"><a class="btn btn-quiet" href="cv-id.pdf" download>…</a></div></div></div>

<!-- footer, highlight bar, notice -->
<footer class="foot"><div class="wrap foot-in"><p>© 2026 …</p><a href="#profile">…</a></div></footer>
<div class="focus-bar" role="status" hidden><span>… <b>…</b> · <span class="mono">…</span></span><button class="icon-btn"><svg class="ic"><use href="#i-x"/></svg></button></div>
<div class="toast" role="status" aria-live="polite"></div>
```

- Status memakai class `done` hanya jika sudah selesai. Jika `label` terisi, tampilkan teks tersebut sebagai status, misalnya "Akan datang".
- `intro` ditampilkan pada `lead-in`, misalnya "Rencana tugas:".
- Class `lead` pada proyek hanya untuk kartu pertama jika jumlah kartu yang tampil ganjil.

Ikon:

```html
<svg width="0" height="0" class="sprite" aria-hidden="true">
  <symbol id="i-trend" viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8M15 7h6v6"/></symbol>
  <symbol id="i-download" viewBox="0 0 24 24"><path d="M12 3v12M7 10l5 5 5-5M4 21h16"/></symbol>
  <symbol id="i-chevron" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></symbol>
  <symbol id="i-moon" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5z"/></symbol>
  <symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></symbol>
  <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>
  <symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></symbol>
  <symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></symbol>
  <symbol id="i-copy" viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/></symbol>
  <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M7 17L17 7M8 7h9v9"/></symbol>
  <symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></symbol>
  <symbol id="i-linkedin" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V17M8 7.5v.01M12 17v-6.5M12 13.2c0-1.6 1-2.7 2.4-2.7S16.5 11.4 16.5 13v4"/></symbol>
  <symbol id="i-github" viewBox="0 0 24 24"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></symbol>
</svg>
```

## 7. Bagian kompetensi

- Dua tab: Hard skill dan Soft skill.
- Tentukan level berdasarkan bukti pada DATA DIRI, bukan jumlah keahlian yang disebutkan:
  - 1 Dasar: memahami konsep, belum menerapkan
  - 2 Berkembang: baru dipelajari atau diterapkan dalam lingkup terbatas, misalnya satu kegiatan atau sertifikat tanpa praktik
  - 3 Cakap: diterapkan dalam beberapa tugas, termasuk proyek kuliah
  - 4 Mahir: diterapkan berulang di situasi nyata atau memiliki hasil terukur
  - 5 Ahli: menjadi rujukan atau membimbing orang lain
- Posisi yang belum dimulai bukan bukti. Jika level pada DATA DIRI kosong, tentukan dengan patokan ini. Jika level yang diisi melebihi buktinya, tetap gunakan level tersebut dan sampaikan saran Anda di akhir jawaban.
- Deskripsi kompetensi menyebutkan bukti yang nyata, misalnya kegiatan atau hasilnya.
- Meter terdiri atas lima ruas. Ruas hingga level kompetensi memakai class `f`.
- Panel rincian menampilkan lima kotak skala, deskripsi, alat, dan pengalaman terkait. Sembunyikan bagian yang kosong.
- Matriks memiliki kolom Pengalaman, Proyek, dan Organisasi. Setiap sel menampilkan maksimum empat titik dan jumlah item terkait, atau tanda hubung jika tidak ada.
- Memilih baris pada daftar atau matriks memperbarui keduanya beserta panel rincian.

## 8. Interaksi

- **Bahasa.** Tombol ID dan EN mengganti seluruh teks tanpa memuat ulang halaman, termasuk judul tab, deskripsi meta, `lang`, `alt`, dan `aria-label`. Urutan penentuan bahasa: parameter `?lang=`, pilihan tersimpan di `localStorage`, lalu bahasa utama pada DATA DIRI. Saat bahasa berganti, perbarui `?lang=` di alamat dan pertahankan tab, filter, serta kompetensi yang dipilih. Jika DATA DIRI hanya meminta satu bahasa, hilangkan tombol bahasa dan file isi kedua.
- **Unduh CV.** Tombol membuka menu berisi CV dalam setiap bahasa. Menu tertutup saat pengunjung mengklik di luar menu atau menekan Escape. Jika hanya ada satu CV, tombol langsung mengunduhnya.
- **Sorotan kompetensi.** Mengklik tag `ktag` menambahkan class `focusing` pada `body` dan `hit` pada item terkait, lalu menampilkan `focus-bar` berisi nama kompetensi dan jumlah item. Tombol tutup dan Escape menghapus sorotan. Tombol "Tampilkan di halaman" melakukan hal yang sama dan menggulir ke item pertama.
- **Pengalaman terkait.** Mengklik tautan menggulir ke item tujuan dan menambahkan class `flash`.
- **Filter.** Kategori proyek dan jenis pencapaian menjadi tombol filter otomatis beserta jumlahnya.
- **Tema.** Tombol mengganti `data-theme` antara `light` dan `dark`, ikon, serta pilihan di `localStorage`.
- **Navigasi.** Tambahkan class `scrolled` setelah halaman digulir 8px dan class `on` pada tautan bagian yang sedang dibaca. Pada layar kecil, tombol menu menambahkan class `open` pada `links`.
- **Salin email.** Menampilkan `toast` dengan class `show` selama 2,2 detik.

Isi `theme.js`:

```js
(function () {
  try {
    var t = localStorage.getItem("theme");
    if (!t) t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    document.documentElement.dataset.theme = t;
  } catch (e) {}
})();
```

## 9. Latar

Jika DATA DIRI memilih `candlestick`, tambahkan kode berikut ke `script.js`. Grafik ini hanya hiasan dengan data acak, bukan data pasar.

```js
(() => {
  const svg = document.querySelector("#bgChart");
  if (!svg) return;
  let seed = 20261213;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const norm = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(2 * Math.PI * rnd());
  const N = 96, W = 1920, H = 600, data = [];
  let c = 1000, sig = 0.012;
  for (let i = 0; i < N; i++) {
    const o = c * (1 + norm() * sig * 0.25);
    const r = 0.0012 + norm() * sig;
    const cl = o * Math.exp(r);
    const h = Math.max(o, cl) * (1 + Math.abs(norm()) * sig * 0.55);
    const l = Math.min(o, cl) * (1 - Math.abs(norm()) * sig * 0.55);
    data.push({ o, c: cl, h, l });
    sig = 0.7 * sig + 0.3 * 0.012 + 0.25 * Math.abs(r);
    c = cl;
  }
  const maxP = Math.max(...data.map(d => d.h)), minP = Math.min(...data.map(d => d.l));
  const y = p => 24 + (maxP - p) / (maxP - minP) * (H - 40);
  const step = W / N, bw = step * 0.6, f = n => n.toFixed(1);
  let out = "";
  data.forEach((d, i) => {
    const x = i * step + step / 2, cls = d.c >= d.o ? "up" : "down";
    out += `<line class="wick ${cls}" x1="${f(x)}" x2="${f(x)}" y1="${f(y(d.h))}" y2="${f(y(d.l))}"/>`;
    out += `<rect class="${cls}" x="${f(x - bw / 2)}" y="${f(y(Math.max(d.o, d.c)))}" width="${f(bw)}" height="${f(Math.max(1.5, Math.abs(y(d.o) - y(d.c))))}"/>`;
  });
  const ma = data.map((d, i) => { const s = data.slice(Math.max(0, i - 19), i + 1); return s.reduce((a, b) => a + b.c, 0) / s.length; });
  out += `<path class="ma" d="${ma.map((v, i) => (i ? "L" : "M") + f(i * step + step / 2) + " " + f(y(v))).join(" ")}"/>`;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.setAttribute("preserveAspectRatio", "none");
  svg.innerHTML = out;
})();
```

Jika memilih `polos`, hapus elemen `bg-chart`. Jika menyebut motif lain, buat motif SVG yang sama tenangnya di dalam elemen tersebut dengan opasitas sekitar 10%.

## 10. Tampilan responsif

Seluruh aturan sudah tersedia di `style.css`: menu ringkas hingga 1180px, satu kolom hingga 960px, dan tampilan ponsel hingga 640px. Pastikan tidak ada bagian yang melebar melewati layar pada lebar 1366px, 1200px, 768px, 390px, dan 360px dalam kedua bahasa.

## 11. Aksesibilitas

- Gunakan elemen semantik dan tautan "Lewati ke isi".
- Semua kontrol dapat digunakan dengan keyboard. Baris matriks merespons Enter dan Spasi.
- Berikan `aria-label` pada tombol ikon, `aria-selected` pada tab, `aria-pressed` pada tombol bahasa, dan `aria-expanded` pada menu.
- Kontras teks minimal 4,5:1 pada kedua tema.

## 12. Keamanan

Isi `vercel.json`:

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "Content-Security-Policy", "value": "default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; upgrade-insecure-requests" },
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
        { "key": "Cross-Origin-Opener-Policy", "value": "same-origin" },
        { "key": "Cross-Origin-Resource-Policy", "value": "same-origin" }
      ]
    }
  ]
}
```

Tautan luar memakai `target="_blank" rel="noopener"`. Jangan menulis kata sandi, token, atau kunci API di dalam file.

## 13. Cara kerja

1. Periksa DATA DIRI. Jika nama, peran, atau email kosong, atau ada data yang bertentangan, tanyakan terlebih dahulu. Selain itu, langsung kerjakan.
2. Jika Anda dapat membuat file, buat semuanya langsung dan unduh kedua file font. Jika tidak, tuliskan setiap file secara lengkap dalam blok kode terpisah. Jangan menyingkat atau menulis "sisanya sama".
3. Jika jawaban terlalu panjang, berhenti di akhir sebuah file, lalu lanjutkan pada jawaban berikutnya.
4. Setelah selesai, jelaskan singkat cara menjalankan dan mempublikasikannya.
5. Periksa hasil dengan daftar berikut dan laporkan yang belum terpenuhi:
   - Semua fakta berasal dari DATA DIRI
   - Struktur, urutan, dan `id` pada kedua file isi sama
   - Setiap `id` kompetensi yang dirujuk tersedia di daftar kompetensi
   - Setiap level didukung bukti, disertai daftar singkat berisi kompetensi, level, dan buktinya
   - Tidak ada teks yang tertinggal dalam bahasa lain setelah bahasa diganti
   - Tidak ada skrip atau gaya inline dan tidak ada galat di konsol
   - Bahasa, menu CV, tab, filter, matriks, sorotan, tema, dan salin email berfungsi
   - Tampilan rapi di komputer dan ponsel, dalam mode terang dan gelap

=== DATA DIRI ===
[Tempel formulir data diri yang sudah diisi di sini]
````
