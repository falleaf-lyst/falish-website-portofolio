# 4. Panduan Penggunaan

## Yang dibutuhkan

- AI yang dapat menulis kode, misalnya Claude, ChatGPT, atau Gemini
- Foto berasio 4:5 dan CV dalam format PDF
- Editor teks, misalnya Visual Studio Code
- Akun Vercel dan [Node.js](https://nodejs.org) untuk publikasi

## Langkah

1. **Isi [data diri](02-data-diri.md).**
2. **Kirim [prompt utama](01-prompt-utama.md) dan data diri** dalam satu percakapan. Jawab pertanyaan AI jika ada. Jika jawaban terpotong, kirim: "Lanjutkan dari bagian terakhir tanpa mengulang."
3. **Simpan file.** AI yang dapat mengakses folder akan membuatnya langsung. Jika tidak, buat satu folder dan salin setiap blok kode ke file dengan nama yang sama.
4. **Tambahkan foto dan CV** dengan nama `photo.jpg` dan `cv.pdf`.
5. **Tambahkan font.** Unduh [Public Sans](https://cdn.jsdelivr.net/npm/@fontsource-variable/public-sans/files/public-sans-latin-wght-normal.woff2), simpan di folder `font/`, dan sesuaikan nama file di `font/font.css`. Tanpa file ini, website memakai font bawaan perangkat.
6. **Periksa di komputer.** Buka terminal di folder projek, jalankan perintah berikut, lalu buka http://localhost:8000.

   ```bash
   python -m http.server 8000
   ```

7. **Publikasikan.** Perintah pertama untuk masuk ke akun, perintah kedua untuk publikasi.

   ```bash
   npx vercel login
   npx vercel --prod
   ```

8. **Kembangkan** dengan [prompt pengembangan](03-prompt-pengembangan.md).

## Pemeriksaan sebelum publikasi

- [ ] Nama, tanggal, dan angka sesuai dengan CV
- [ ] Tidak ada informasi yang ditambahkan oleh AI
- [ ] Tombol Unduh CV membuka file yang benar
- [ ] Semua tautan berfungsi
- [ ] Tampilan rapi di komputer dan ponsel
- [ ] Tidak ada kata sandi atau data pribadi di dalam folder

## Kendala umum

| Kendala | Solusi |
|---|---|
| Halaman kosong | Buka konsol browser (F12), salin pesan galat, lalu kirim ke AI |
| Tampilan berbeda dari contoh | Sebutkan bagian yang berbeda dan minta AI mengikuti nomor spesifikasi terkait |
| Font atau gambar tidak muncul | Pastikan nama file dan foldernya sesuai. File dari situs lain diblokir oleh pengaturan keamanan |
| Perubahan tidak terlihat | Tekan Ctrl+F5 untuk memuat ulang halaman |

## Batasan

Hasil setiap AI dapat berbeda meskipun memakai prompt yang sama. Prompt ini dirancang untuk menghasilkan struktur, gaya, dan fungsi yang serupa dengan [contoh](https://falish-portfolio.vercel.app), bukan salinan yang identik.
