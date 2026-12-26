# Portofolio Falish Nur Rizki

Website portofolio bidang Psikologi Industri dan Organisasi yang memuat kompetensi, pendidikan, pengalaman kerja, proyek, organisasi, dan pencapaian.

**Situs:** https://falish-portfolio.vercel.app

## Fitur

- Kompetensi dengan skala penilaian diri 1–5, terhubung ke pengalaman dan proyek terkait
- Filter proyek dan pencapaian
- Mode terang dan gelap
- Tampilan untuk desktop dan ponsel
- Content Security Policy dan header keamanan lain

## Teknologi

HTML, CSS, dan JavaScript tanpa framework, dipublikasikan di Vercel. Website dikembangkan dengan bantuan AI melalui prompt engineering. Prompt untuk membuat website serupa tersedia gratis di folder [`prompt/`](prompt/README.md), dalam bahasa Indonesia dan Inggris.

## Struktur

| Berkas | Isi |
|---|---|
| `index.html` | Kerangka halaman |
| `content.js` | Seluruh teks dan data |
| `script.js` | Logika tampilan |
| `style.css` | Gaya tampilan |
| `tema.js` | Pengaturan tema awal |
| `font/` | Font Public Sans |
| `prompt/` | Paket prompt untuk membuat website serupa |
| `vercel.json` | Header keamanan |

## Menjalankan secara lokal

```bash
python -m http.server 8000
```

Buka http://localhost:8000 di browser.

## Hak cipta

Isi, foto, dan CV adalah milik Falish Nur Rizki. Prompt di folder `prompt/` bebas digunakan dan dikembangkan. Font Public Sans memakai SIL Open Font License 1.1 (`font/OFL.txt`).
