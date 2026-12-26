# 2. Data Diri

Salin formulir ini, isi sesuai CV Anda, lalu tempelkan di baris terakhir [prompt utama](01-prompt-utama.md). Cukup isi dalam satu bahasa karena AI akan menerjemahkannya. Jika Anda memiliki CV dalam dua bahasa, isi keduanya agar istilahnya sesuai. Kosongkan bagian yang tidak diperlukan. Tambahkan nomor baru jika memiliki lebih banyak item.

**Privasi:** website bersifat publik. Jangan mencantumkan nomor identitas, alamat lengkap, atau nomor telepon pribadi.

---

```text
DATA DIRI

PENGATURAN
Bahasa website: [Indonesia dan Inggris / satu bahasa saja]
Bahasa utama: [bahasa yang tampil pertama kali]
Latar: [candlestick / polos / motif lain, misalnya garis denah untuk arsitek]
Warna aksen: [kosongkan untuk hijau kebiruan bawaan, atau isi kode warna]

PROFIL
Nama:
Peran: [satu baris, misalnya "Desainer Grafis" atau "Mahasiswa S-1 Akuntansi"]
Bidang:
Ringkasan: [2–3 kalimat: bidang yang ditekuni dan peran yang dicari]
Kota:
File foto: photo.jpg [rasio 4:5]
File CV: cv-id.pdf (Indonesia), cv-en.pdf (Inggris) [hapus salah satu jika hanya memiliki satu CV]
Diperbarui: [bulan dan tahun]
Fakta singkat: [3–4 baris, misalnya Fokus, Angkatan, IPK, Bahasa]

HARD SKILL
1. ID: [kode pendek, misalnya data]
   Nama:
   Level 1–5:
   Deskripsi: [satu kalimat]
   Alat:

SOFT SKILL
1. ID:
   Nama:
   Level 1–5:
   Deskripsi:

PENDIDIKAN
1. Institusi:
   Program:
   Periode:
   IPK:
   Mata kuliah relevan:
   Catatan: [misalnya beasiswa]

PENGALAMAN KERJA
1. Posisi:
   Tempat:
   Periode:
   Status: [selesai / berjalan / akan datang]
   Kalimat pengantar: [opsional, misalnya "Rencana tugas:" untuk posisi yang belum dimulai]
   Rincian: [2–6 poin, diawali kata kerja]
   ID kompetensi terkait:

PROYEK
1. Judul:
   Kategori:
   Tanggal:
   Ringkasan: [1–2 kalimat, sebutkan jika proyek kelompok atau studi kasus]
   Rincian:
   Metode atau alat:
   ID kompetensi terkait:
   Tautan:

ORGANISASI
1. Posisi:
   Tempat:
   Periode:
   Rincian:
   ID kompetensi terkait:

PENCAPAIAN
1. Jenis: [Prestasi / Beasiswa / Sertifikasi / Publikasi]
   Judul:
   Penerbit:
   Tahun:
   Catatan: [misalnya judul karya atau proposal]
   Rincian: [opsional, peran dan kontribusi Anda]
   Tautan:

KONTAK
Kalimat ajakan:
Email:
LinkedIn:
GitHub:
Lainnya:
```

## Panduan menentukan level

| Level | Bukti yang dibutuhkan |
|---|---|
| 1 Dasar | Memahami konsep, belum menerapkan |
| 2 Berkembang | Baru dipelajari atau diterapkan dalam lingkup terbatas, misalnya satu kegiatan atau sertifikat tanpa praktik |
| 3 Cakap | Diterapkan dalam beberapa tugas, termasuk proyek kuliah |
| 4 Mahir | Diterapkan berulang di situasi nyata atau memiliki hasil terukur |
| 5 Ahli | Menjadi rujukan atau membimbing orang lain |

- Posisi yang belum dimulai tidak dihitung sebagai bukti.
- Pilih level yang dapat Anda jelaskan dengan contoh saat wawancara.
- Kosongkan level jika ragu. AI akan menentukannya berdasarkan bukti pada data Anda.

## Mengisi formulir dari CV

Jika CV sudah tersedia, lampirkan CV dan gunakan prompt berikut:

```text
Isi formulir DATA DIRI berikut berdasarkan CV terlampir. Gunakan hanya informasi yang tercantum di CV. Beri tanda [PERLU DIISI] pada data yang tidak ditemukan. Jangan menebak. Kosongkan level kompetensi.

[tempel formulir]
```
