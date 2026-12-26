# Portofolio Falish Nur Rizki

Website portofolio bidang Psikologi Industri dan Organisasi yang memuat kompetensi, pendidikan, pengalaman kerja, proyek, organisasi, dan pencapaian.

**Situs:** https://falish-portfolio.vercel.app

## Fitur

- Kompetensi dengan skala penilaian diri 1–5, terhubung ke pengalaman dan proyek terkait
- Dua bahasa (Indonesia dan Inggris) yang dapat dialihkan langsung, beserta CV dalam kedua bahasa
- Filter proyek dan pencapaian
- Mode terang dan gelap
- Tampilan untuk desktop dan ponsel
- Content Security Policy dan header keamanan lain

## Teknologi

HTML, CSS, dan JavaScript tanpa framework, dipublikasikan di Vercel. Prompt untuk membuat website serupa tersedia gratis di folder [`prompt/`](prompt/README.md), dalam bahasa Indonesia dan Inggris.

## Kontribusi

- **Prompt engineering:** Falish Nur Rizki
- **Penyusunan website:** Falish Nur Rizki dengan bantuan AI

## Struktur

| Berkas | Isi |
|---|---|
| `index.html` | Kerangka halaman |
| `content.js`, `content-en.js` | Isi website dalam bahasa Indonesia dan Inggris |
| `bahasa.js` | Teks antarmuka dalam dua bahasa |
| `script.js` | Logika tampilan |
| `style.css` | Gaya tampilan |
| `tema.js` | Pengaturan tema awal |
| `font/` | Font IBM Plex Sans |
| `prompt/` | Paket prompt untuk membuat website serupa |
| `vercel.json` | Header keamanan |
| `LICENSE` | Lisensi MIT dan cakupannya |

## Menjalankan secara lokal

```bash
python -m http.server 8000
```

Buka http://localhost:8000 di browser.

## Lisensi

Kode website dan prompt gratis untuk digunakan dan dikembangkan dengan [lisensi MIT](LICENSE), dengan tetap mencantumkan pemberitahuan hak cipta.

Lisensi ini tidak mencakup foto, CV, isi website, dan informasi pribadi lainnya. Semuanya tetap milik Falish Nur Rizki dan tidak boleh digunakan tanpa izin tertulis. Ganti dengan data Anda sendiri jika memakai kode ini.

Font IBM Plex Sans memakai SIL Open Font License 1.1 (`font/OFL.txt`).
