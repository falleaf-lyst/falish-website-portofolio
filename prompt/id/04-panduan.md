# 4. Panduan Penggunaan

## Yang dibutuhkan

- AI yang dapat menulis kode, misalnya Claude, ChatGPT, atau Gemini
- Foto berasio 4:5 dan CV dalam format PDF, satu atau dua bahasa
- Editor teks, misalnya Visual Studio Code
- Akun Vercel dan [Node.js](https://nodejs.org) untuk publikasi

## Langkah

1. **Isi [data diri](02-data-diri.md).**
2. **Salin [prompt utama](01-prompt-utama.md)** dengan ikon salin pada bloknya, tempelkan ke percakapan baru, lalu ganti baris terakhir dengan data diri Anda. Jika kotak pesan tidak cukup, simpan prompt sebagai file `.txt`, unggah, dan kirim: "Kerjakan sesuai file ini."
3. **Simpan file.** AI yang dapat mengakses folder akan membuatnya langsung. Jika tidak, buat satu folder dan salin setiap blok kode ke file dengan nama yang sama. Jika jawaban terpotong, kirim: "Lanjutkan dari bagian terakhir tanpa mengulang."
4. **Tambahkan foto dan CV** dengan nama `photo.jpg`, `cv-id.pdf`, dan `cv-en.pdf`.
5. **Tambahkan font** jika AI belum mengunduhnya. Simpan [file pertama](https://cdn.jsdelivr.net/npm/@fontsource-variable/ibm-plex-sans/files/ibm-plex-sans-latin-wght-normal.woff2) dan [file kedua](https://cdn.jsdelivr.net/npm/@fontsource-variable/ibm-plex-sans/files/ibm-plex-sans-latin-ext-wght-normal.woff2) di folder `font/` tanpa mengganti namanya.
6. **Periksa di komputer.** Buka terminal di folder proyek, jalankan perintah berikut, lalu buka http://localhost:8000.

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
- [ ] Setiap level kompetensi sesuai dengan bukti yang Anda miliki
- [ ] Terjemahan pada kedua bahasa sudah Anda baca dan sesuai
- [ ] Setiap pilihan Unduh CV membuka file yang benar
- [ ] Semua tautan berfungsi
- [ ] Tampilan rapi di komputer dan ponsel
- [ ] Tidak ada kata sandi atau data pribadi di dalam folder

## Kendala umum

| Kendala | Solusi |
|---|---|
| Halaman kosong | Buka konsol browser (F12), salin pesan galat, lalu kirim ke AI |
| Tampilan berbeda dari contoh | Minta AI menyalin ulang `style.css` dari bagian 5 dan mencocokkan nama class dengan bagian 6 |
| Sebagian teks tidak ikut berganti bahasa | Sebutkan teksnya dan minta AI menambahkannya ke `ui.js` atau kedua file isi |
| Font atau gambar tidak muncul | Pastikan nama file dan foldernya sesuai. File dari situs lain diblokir oleh pengaturan keamanan |
| Perubahan tidak terlihat | Tekan Ctrl+F5 untuk memuat ulang halaman |

## Membagikan website

Tambahkan `?lang=en` di akhir alamat untuk langsung membuka versi Inggris, atau `?lang=id` untuk versi Indonesia.

## Batasan

Prompt ini memuat gaya dan kerangka halaman dari [contoh](https://falish-portfolio.vercel.app), sehingga tampilannya dirancang sama. Fungsi JavaScript ditulis oleh AI, jadi hasilnya dapat sedikit berbeda antar-AI. Gunakan model terbaik yang tersedia karena promptnya panjang.
