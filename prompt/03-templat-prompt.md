# Templat prompt

Templat ini disusun setelah projek selesai, berdasarkan pelajaran dari [riwayat prompt](01-riwayat-prompt.md). Teks dalam `[kurung siku]` diganti sesuai kebutuhan.

## 1. Memulai website portofolio

```text
Buatkan website portofolio untuk [nama/peran].

Tujuan: [misalnya melamar posisi di bidang ...]
Pembaca utama: [misalnya perekrut HR]
Bagian yang dibutuhkan: [daftar bagian]
Sumber data: hanya dari CV terlampir. Jangan menambahkan informasi yang tidak tercantum.
Gaya: [dua atau tiga sifat, misalnya profesional tetapi tidak kaku]
Hindari: [hal yang tidak diinginkan]

Sebelum menulis kode, ajukan arah desain dan pertanyaan yang perlu kuputuskan.
```

## 2. Merevisi teks tanpa mengubah desain

```text
Revisi teks di website agar singkat dan jelas.

Contoh teks yang bermasalah: "[kutipan]"
Alasannya: [misalnya terdengar kaku atau terlalu umum]

Pertahankan: desain, urutan bagian, dan semua informasi inti.
Tunjukkan teks sebelum dan sesudahnya.
```

## 3. Menyesuaikan website dengan CV terbaru

```text
CV-ku sudah diperbarui. Bandingkan dengan isi website, lalu buat daftar:
1. Informasi yang berbeda
2. Informasi yang belum ada di website
3. Informasi di website yang sudah tidak ada di CV

Beri usulan untuk setiap perbedaan. Jangan mengubah website sebelum kusetujui.
```

## 4. Memeriksa keamanan sebelum publikasi

```text
Periksa projek ini sebelum dipublikasikan.

1. Cari kata sandi, token, atau data pribadi di dalam file.
2. Pastikan file rahasia dan arsip tidak ikut terunggah.
3. Tambahkan header keamanan yang sesuai untuk website statis.

Setelah deploy, pastikan header aktif dan file pribadi tidak bisa dibuka publik.
```

## 5. Mengunggah projek ke GitHub

```text
Siapkan projek ini untuk diunggah ke GitHub.

1. Pilah file yang aman dan yang tidak boleh diunggah, beserta alasannya.
2. Buat .gitignore dan README.
3. Tunjukkan daftar akhir file sebelum diunggah.
```
