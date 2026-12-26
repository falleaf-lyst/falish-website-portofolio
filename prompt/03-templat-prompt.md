# Templat Prompt

Templat berikut disusun berdasarkan pelajaran dari projek ini. Ganti teks dalam `[kurung siku]` sesuai dengan kebutuhan.

| No. | Templat | Digunakan ketika |
|---|---|---|
| 1 | Memulai website portofolio | Projek belum memiliki desain dan isi |
| 2 | Merevisi teks tanpa mengubah desain | Desain sudah sesuai, tetapi teks perlu diperbaiki |
| 3 | Menyesuaikan website dengan CV | CV telah diperbarui |
| 4 | Memeriksa keamanan | Website akan dipublikasikan |
| 5 | Mengunggah projek ke GitHub | Kode sumber akan dibagikan |

---

## 1. Memulai website portofolio

```text
Buatkan website portofolio untuk [nama atau peran].

Tujuan: [misalnya melamar posisi di bidang tertentu]
Sasaran pembaca: [misalnya perekrut HR]
Bagian yang dibutuhkan: [daftar bagian]
Sumber data: hanya CV terlampir. Jangan menambahkan informasi yang tidak tercantum.
Gaya: [dua atau tiga sifat, misalnya profesional tetapi tidak kaku]
Hindari: [hal yang tidak diinginkan]

Sebelum menulis kode, sampaikan arah desain dan pertanyaan yang perlu saya putuskan.
```

**Kriteria hasil:** arah desain disampaikan sebelum pengerjaan, dan seluruh fakta dapat ditemukan di CV.

## 2. Merevisi teks tanpa mengubah desain

```text
Revisi teks di website agar singkat dan jelas.

Contoh teks yang bermasalah: "[kutipan]"
Alasan: [misalnya terdengar kaku atau terlalu umum]

Pertahankan desain, urutan bagian, dan semua informasi inti.
Tampilkan teks sebelum dan sesudah revisi.
```

**Kriteria hasil:** desain tidak berubah, dan tidak ada informasi inti yang hilang.

## 3. Menyesuaikan website dengan CV

```text
CV saya telah diperbarui. Bandingkan CV tersebut dengan isi website, lalu susun daftar:

1. Informasi yang berbeda
2. Informasi yang belum tercantum di website
3. Informasi di website yang tidak lagi tercantum di CV

Berikan usulan untuk setiap perbedaan. Jangan mengubah website sebelum saya menyetujuinya.
```

**Kriteria hasil:** setiap perbedaan memiliki usulan, dan website belum diubah sebelum ada persetujuan.

## 4. Memeriksa keamanan

```text
Periksa projek ini sebelum dipublikasikan.

1. Cari kata sandi, token, atau data pribadi di dalam file.
2. Pastikan file rahasia dan arsip tidak ikut terunggah.
3. Tambahkan header keamanan yang sesuai untuk website statis.

Setelah deploy, pastikan header aktif dan file pribadi tidak dapat diakses publik.
```

**Kriteria hasil:** pemeriksaan dilakukan sebelum dan sesudah publikasi, disertai laporan hasilnya.

## 5. Mengunggah projek ke GitHub

```text
Siapkan projek ini untuk diunggah ke GitHub.

1. Kelompokkan file yang aman dan yang tidak boleh diunggah, beserta alasannya.
2. Buat .gitignore dan README.
3. Tampilkan daftar akhir file sebelum diunggah.
```

**Kriteria hasil:** tidak ada file rahasia di dalam repositori maupun riwayatnya.
