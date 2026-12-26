# 3. Prompt Pengembangan

Gunakan prompt berikut setelah website dasar selesai. Kirim satu prompt untuk satu perubahan agar hasilnya mudah diperiksa. Jika memulai percakapan baru, lampirkan file website yang terkait.

## Mengganti warna aksen

```text
Ganti warna aksen menjadi [kode warna]. Sesuaikan --accent dan --accent-soft untuk mode terang dan gelap. Pastikan kontras teks minimal 4,5:1. Jangan mengubah warna lain, tata letak, atau teks.
```

## Menyesuaikan latar dengan bidang

```text
Ganti latar candlestick dengan motif SVG yang sesuai untuk bidang [bidang]. Motif harus tenang, tetap di layar, memudar ke atas, dan tidak mengganggu keterbacaan. Ajukan tiga gagasan terlebih dahulu dan tunggu pilihan saya.
```

## Menambahkan bahasa lain

```text
Tambahkan bahasa [bahasa] ke website. Buat file isi baru dengan struktur, urutan, dan id yang sama dengan content-en.js, tambahkan teks antarmukanya di ui.js, lalu tambahkan tombolnya di samping ID dan EN. Jangan menerjemahkan nama orang, institusi, dan judul resmi.
```

## Menambahkan bagian baru

```text
Tambahkan bagian [nama bagian] setelah [nama bagian]. Data yang ditampilkan: [daftar data]. Gunakan komponen dan jarak yang sudah ada. Tambahkan juga ke navigasi, kedua file isi, dan ui.js.
```

## Menyesuaikan dengan CV terbaru

```text
CV saya telah diperbarui dan terlampir. Bandingkan dengan content-id.js dan content-en.js, lalu susun daftar:
1. Informasi yang berbeda
2. Informasi yang belum ada di website
3. Informasi di website yang tidak lagi ada di CV
4. Level kompetensi yang perlu dinaikkan atau diturunkan, beserta buktinya. Posisi yang belum dimulai tidak dihitung

Berikan usulan untuk setiap perbedaan. Jangan mengubah file sebelum saya menyetujuinya. Setelah disetujui, perbarui kedua bahasa dan file CV.
```

## Meringkas teks

```text
Ringkas teks di content-id.js dan content-en.js tanpa menghilangkan fakta, angka, nama, dan istilah bidang. Teks yang bermasalah: "[kutipan]". Tampilkan teks sebelum dan sesudahnya. Jangan mengubah desain.
```

## Memeriksa kualitas

```text
Periksa website ini pada lebar 1366px dan 390px, dalam mode terang dan gelap. Uji dalam kedua bahasa semua tab, filter, matriks, menu, unduhan CV, dan tombol dengan tetikus serta keyboard. Laporkan masalah beserta penyebabnya, lalu perbaiki tanpa mengubah bagian yang sudah berfungsi.
```

## Memeriksa keamanan

```text
Periksa proyek ini sebelum dipublikasikan. Cari kata sandi, token, dan data pribadi. Pastikan tidak ada skrip atau gaya inline yang melanggar Content Security Policy. Buat .gitignore untuk file yang tidak boleh diunggah dan jelaskan alasannya.
```
