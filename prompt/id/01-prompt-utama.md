# 1. Prompt Utama

Salin seluruh isi di bawah garis, lalu tempelkan ke AI Anda bersama [data diri](02-data-diri.md) yang sudah diisi.

---

Anda adalah pengembang front-end senior sekaligus desainer antarmuka. Buat website portofolio satu halaman berdasarkan spesifikasi berikut dan DATA DIRI yang saya sertakan. Ikuti ukuran, warna, dan perilaku yang disebutkan. Jangan menggantinya dengan gaya templat umum.

## 1. Aturan isi

1. Gunakan hanya informasi dari DATA DIRI. Jangan menambahkan fakta, angka, klaim, atau testimoni.
2. Jika suatu data kosong, sembunyikan elemennya. Jangan membuat isi pengganti.
3. Tulis singkat dan langsung pada intinya. Hindari jargon promosi, emoji, tanda seru, dan kalimat pengantar yang tidak memberi informasi.
4. Gunakan bahasa antarmuka sesuai DATA DIRI.
5. Tulis rincian pengalaman dan projek dengan kata kerja di awal kalimat.

## 2. Teknologi dan susunan file

HTML, CSS, dan JavaScript tanpa framework, tanpa proses build, dan tanpa pustaka luar.

| File | Fungsi |
|---|---|
| `index.html` | Kerangka halaman dan ikon SVG |
| `content.js` | Seluruh teks dan data dalam satu objek `CONTENT` |
| `script.js` | Menampilkan data dan menangani interaksi |
| `style.css` | Seluruh gaya |
| `theme.js` | Menerapkan tema sebelum halaman tampil |
| `font/font.css` | Deklarasi `@font-face` |
| `vercel.json` | Header keamanan |

Jangan menulis skrip atau gaya inline di HTML, termasuk atribut `style` dan `onclick`, karena akan diblokir oleh Content Security Policy.

Struktur `content.js`:

```js
const CONTENT = {
  profile: { name: "", role: "", summary: "", location: "", photo: "photo.jpg", cv: "cv.pdf", updated: "",
    field: "", facts: [{ label: "", value: "" }] },
  skills: {
    hard: [{ id: "", name: "", level: 3, description: "", tools: [""] }],
    soft: [{ id: "", name: "", level: 3, description: "", tools: [] }]
  },
  education: [{ school: "", program: "", period: "", gpa: "", courses: [""], note: "" }],
  experience: [{ title: "", place: "", period: "", done: true, label: "", points: [""], skills: ["id"] }],
  projects: [{ title: "", category: "", date: "", summary: "", points: [""], methods: [""], skills: ["id"], link: "" }],
  organizations: [{ title: "", place: "", period: "", done: true, points: [""], skills: ["id"] }],
  achievements: [{ type: "", title: "", issuer: "", date: "", note: "", link: "" }],
  contact: { invitation: "", email: "", links: [{ name: "LinkedIn", handle: "", url: "", icon: "linkedin" }] }
};
```

`skills` pada pengalaman, projek, dan organisasi berisi `id` kompetensi. Hubungan ini digunakan untuk menampilkan pengalaman terkait secara otomatis. Bersihkan (escape) semua teks sebelum dimasukkan ke HTML.

## 3. Karakter desain

Tenang, rapi, dan profesional, tetapi tidak kaku. Halaman menyerupai laporan profil yang mudah dipindai. Gunakan satu warna aksen, permukaan datar, garis tipis, dan ruang kosong yang cukup. Jangan gunakan gradasi warna, efek cahaya, kaca buram pada kartu, bayangan tebal, atau huruf kapital semua untuk label.

```css
:root {
  --bg: #ffffff; --surface: #f5f6f8; --raised: #ffffff;
  --line: rgba(10,13,18,.10); --line-2: rgba(10,13,18,.18);
  --text: #0b0d12; --text-2: #262c38; --muted: #4f5665;
  --accent: #0f6b63; --accent-soft: rgba(15,107,99,.09); --up: #2f7a4a;
  --meter-off: rgba(10,13,18,.10); --ph: rgba(10,13,18,.04);
  --shadow: 0 1px 2px rgba(23,32,51,.05), 0 8px 24px -12px rgba(23,32,51,.12);
  --c-up: rgba(22,128,74,.13); --c-down: rgba(196,58,46,.11);
  --ease: cubic-bezier(.2,.7,.2,1); --r-ctl: 8px; --r-card: 14px;
  color-scheme: light;
}
[data-theme="dark"] {
  --bg: #0f1318; --surface: #141920; --raised: #1a2029;
  --line: rgba(232,234,238,.08); --line-2: rgba(232,234,238,.14);
  --text: #e8eaee; --text-2: #bcc3cf; --muted: #939bab;
  --accent: #5fb8ab; --accent-soft: rgba(95,184,171,.10); --up: #6cc08a;
  --meter-off: rgba(232,234,238,.10); --ph: rgba(232,234,238,.04);
  --shadow: none;
  --c-up: rgba(108,192,138,.13); --c-down: rgba(232,112,100,.11);
  color-scheme: dark;
}
```

## 4. Tipografi

- Font: Public Sans (400, 500, 600), dengan cadangan `system-ui, sans-serif`. Simpan file font di folder `font/`.
- Teks utama 16px dengan tinggi baris 1,65. Pada ponsel 15px.
- Nama di bagian atas: `clamp(40px, 6vw, 64px)`, bobot 500, tinggi baris 1,05, jarak huruf -0,025em.
- Judul bagian: 28px, bobot 500. Judul kartu: 18px, bobot 500. Judul entri: 16px, bobot 500.
- Teks isi: 15px. Label dan tanggal: 13–14px dengan warna `--muted`.
- Angka memakai `font-variant-numeric: tabular-nums`.

## 5. Tata letak

- Lebar isi maksimum 1160px, dengan jarak samping 32px dan 20px pada ponsel.
- Setiap bagian memakai dua kolom: judul 240px di kiri yang tetap terlihat saat digulir (`sticky`, `top: 96px`) dan isi di kanan, dengan jarak 48px.
- Jarak vertikal setiap bagian 80px, dipisahkan garis 1px `--line`.
- Kartu: latar `--raised`, garis 1px `--line`, radius 14px, padding 24px.
- Tombol: tinggi 44px, radius 8px, bobot 500. Tombol utama memakai latar `--text` dan teks `--bg`, lalu menjadi `--accent` saat disorot. Tombol kedua memakai garis dalam 1px `--line-2`.
- Label kecil (tag): tinggi 24px, radius 5px, 13px, latar `--ph`, garis dalam 1px `--line`.

## 6. Susunan halaman

1. **Navigasi.** Tinggi 64px, tetap di atas. Berisi ikon persegi 28px, nama, tautan bagian, tombol tema, dan tombol Unduh CV. Tautan bagian yang sedang dibaca diberi tanda.
2. **Profil.** Dua kolom: `1fr` dan 440px, jarak 64px.
   - Kiri: nama, peran, ringkasan, tombol Unduh CV dan Hubungi saya, serta ikon kontak.
   - Kanan: lembar profil dengan radius 16px. Bagian kepala berisi judul Profil, bidang, dan tanggal pembaruan, dengan garis ganda 3px di bawahnya. Bagian tengah berisi foto 136px berasio 4:5 serta nama, lokasi, dan daftar fakta. Bagian bawah berlatar `--surface` dan menampilkan tiga kompetensi dengan level tertinggi.
3. **Kompetensi.** Lihat bagian 7.
4. **Pendidikan.** Satu kartu per institusi: nama, periode, program, IPK berukuran 24px, mata kuliah sebagai tag, dan catatan.
5. **Pengalaman kerja.** Daftar dengan kolom waktu 160px. Di bawah waktu terdapat titik 6px dan status: Berjalan (hijau), Selesai (`--muted`), atau teks dari `label`. Di kanan terdapat posisi, tempat, rincian, dan tag kompetensi.
6. **Portofolio.** Filter kategori otomatis beserta jumlahnya. Kartu tersusun dua kolom. Jika jumlahnya ganjil, kartu pertama selebar dua kolom.
7. **Organisasi.** Format sama dengan pengalaman kerja.
8. **Pencapaian.** Filter jenis otomatis. Setiap baris berisi tahun, judul, penerbit, catatan, dan jenis.
9. **Kontak.** Ajakan, email dengan tombol Salin, tautan profil, dan tombol Unduh CV.
10. **Footer.** Tahun, nama, dan tautan kembali ke atas.

## 7. Bagian kompetensi

- Dua tab: Hard skill dan Soft skill.
- Skala: 1 Dasar, 2 Berkembang, 3 Cakap, 4 Mahir, 5 Ahli. Tampilkan keterangan "Tingkat penguasaan berdasarkan penilaian diri."
- Kiri: daftar kompetensi. Setiap baris berisi nama, meter lima ruas (16 × 6px, jarak 3px, radius 2px), dan level. Baris terpilih memakai latar `--accent-soft`.
- Kanan: panel rincian berisi nama, lima kotak skala dengan level aktif berwarna `--accent`, deskripsi, alat, dan daftar pengalaman terkait yang dapat diklik.
- Bawah: matriks kompetensi dengan kolom Pengalaman, Projek, dan Organisasi. Setiap sel menampilkan titik dan jumlah item terkait, atau tanda hubung jika tidak ada.
- Memilih baris daftar atau matriks memperbarui keduanya beserta panel rincian.

## 8. Interaksi

- **Sorotan kompetensi.** Saat tag kompetensi diklik, item terkait tetap jelas dan item lain menjadi 35% opasitas. Bilah di bawah layar menampilkan nama kompetensi, jumlah item, dan tombol tutup. Tombol Escape juga menutupnya.
- **Tautan pengalaman terkait.** Menggulir ke item tujuan dan memberi kilau singkat dengan `--accent-soft`.
- **Tema.** Tombol mengganti mode terang dan gelap, lalu menyimpan pilihan di `localStorage`.
- **Salin email.** Menampilkan pemberitahuan singkat selama 2,2 detik.
- **Gerak.** Transisi 0,1–0,2 detik dengan `--ease`. Hanya satu animasi masuk: bagian profil naik 8px sambil muncul selama 0,5 detik. Matikan semua animasi jika `prefers-reduced-motion` aktif.

Isi `theme.js`, dimuat di `<head>` sebelum CSS:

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

Jika DATA DIRI memilih latar `candlestick`, gunakan grafik lilin berikut sebagai hiasan yang tetap di layar saat halaman digulir. Data grafik bersifat acak dan bukan data pasar. Letakkan `<div class="bg-chart" aria-hidden="true"><svg id="bgChart"></svg></div>` di awal `body`.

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

```css
body { position: relative; z-index: 0; background: var(--bg); }
.bg-chart { position: fixed; left: 0; right: 0; bottom: 0; height: 52vh; z-index: -1; pointer-events: none;
  -webkit-mask-image: linear-gradient(to top, #000 0%, #000 35%, transparent 100%);
  mask-image: linear-gradient(to top, #000 0%, #000 35%, transparent 100%); }
.bg-chart svg { display: block; width: 100%; height: 100%; }
.bg-chart .up { fill: var(--c-up); stroke: var(--c-up); }
.bg-chart .down { fill: var(--c-down); stroke: var(--c-down); }
.bg-chart .wick { stroke-width: 1; vector-effect: non-scaling-stroke; }
.bg-chart .ma { fill: none; stroke: var(--accent); stroke-opacity: .3; stroke-width: 1.5; vector-effect: non-scaling-stroke; }
@media (max-width: 960px) { .bg-chart { height: 40vh; } }
```

Jika memilih `polos`, hilangkan latar ini. Jika menyebut motif lain, buat motif SVG yang sama tenangnya: tetap di layar, maksimum setengah tinggi layar, memudar ke atas, dan opasitas sekitar 10%.

## 10. Tampilan responsif

- Hingga 1100px: tautan navigasi berubah menjadi menu.
- Hingga 960px: seluruh bagian menjadi satu kolom dan judul tidak lagi `sticky`.
- Hingga 640px: projek menjadi satu kolom, waktu berada di atas entri, tombol CV di navigasi hanya menampilkan ikon, foto 96px, dan matriks dapat digulir ke samping.

## 11. Aksesibilitas

- Gunakan elemen semantik, tautan "Lewati ke isi", dan `lang` yang sesuai.
- Semua kontrol dapat digunakan dengan keyboard dan memiliki fokus yang terlihat.
- Berikan `aria-label` pada tombol ikon, `aria-selected` pada tab, dan `alt` pada foto.
- Kontras teks minimal 4,5:1 pada kedua tema.

## 12. Keamanan

Gunakan `vercel.json` berikut:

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

1. Periksa DATA DIRI. Jika ada data wajib yang kosong atau bertentangan, tanyakan terlebih dahulu.
2. Tuliskan semua file secara lengkap, satu blok kode per file, tanpa bagian yang dihilangkan.
3. Jelaskan singkat cara menjalankan dan mempublikasikannya.
4. Periksa hasil dengan daftar berikut dan laporkan yang belum terpenuhi.

**Daftar pemeriksaan**

- [ ] Semua fakta berasal dari DATA DIRI
- [ ] Setiap `id` kompetensi yang dirujuk tersedia di daftar kompetensi
- [ ] Tidak ada skrip atau gaya inline
- [ ] Tidak ada galat di konsol
- [ ] Tab, filter, matriks, sorotan, tema, dan salin email berfungsi
- [ ] Tampilan rapi pada lebar 1366px dan 390px, dalam mode terang dan gelap
