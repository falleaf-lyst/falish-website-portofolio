# Riwayat Prompt

Dokumen ini menyajikan prompt utama berdasarkan urutan pengerjaan. Prompt telah disunting ke dalam bahasa baku tanpa mengubah maksudnya.

## Ringkasan tahapan

| Tahap | Tanggal | Fokus | Hasil utama |
|---|---|---|---|
| 1 | 13 Desember 2026 | Versi awal | Website pertama dipublikasikan |
| 2 | 13 Desember 2026 | Eksplorasi desain | Konsep fantasi diuji, lalu tidak dilanjutkan |
| 3 | 13 Desember 2026 | Penetapan arah desain | Konsep asesmen, MSDM, dan pasar modal |
| 4 | 15–23 Desember 2026 | Pengisian data | CV ditetapkan sebagai sumber data |
| 5 | 23 Desember 2026 | Penyederhanaan | Teks diringkas dan font diganti |
| 6 | 23 Desember 2026 | Keamanan | Header keamanan diterapkan |
| 7 | 23 Desember 2026 | Pendalaman isi | Rincian projek ditambahkan |
| 8 | 23–24 Desember 2026 | Sinkronisasi dengan CV | Isi website disesuaikan dengan CV terbaru |
| 9 | 26 Desember 2026 | Rilis di GitHub | Kode dan dokumentasi dipublikasikan |

---

## Tahap 1: Versi awal

**Tujuan:** memperoleh website dasar yang dapat dipublikasikan dan dikembangkan.

**Prompt 1.1**

> Buatkan website portofolio yang interaktif, menarik, dan profesional, lalu publikasikan di Vercel. Cantumkan tautan kontak yang saya berikan.

**Prompt 1.2**

> Gunakan warna biru dan putih. Font saat ini terlalu kaku. Saya menginginkan kesan yang profesional, tetapi tetap fleksibel.

**Hasil:** website pertama berhasil dipublikasikan. Bagian selain kontak masih berisi teks sementara. Warna dan font kemudian disesuaikan dengan masukan.

**Evaluasi:** website sudah berfungsi, tetapi desainnya terkesan umum dan belum mencerminkan bidang yang ditekuni.

---

## Tahap 2: Eksplorasi desain

**Tujuan:** menemukan identitas visual yang lebih khas.

**Prompt 2.1**

> Desain website ini terkesan umum dan banyak digunakan. Saya menginginkan desain yang unik, dengan nuansa yang terinspirasi dari gim Genshin Impact.

**Prompt 2.2**

> Selain bagian kontak, cukup tuliskan instruksi mengenai informasi yang perlu dimuat pada setiap bagian. Jangan menuliskan informasi tentang diri saya. Saya akan mengisinya sendiri.

**Hasil:** dibuat desain bernuansa fantasi dengan ornamen buatan sendiri, tanpa aset resmi dari gim tersebut. Setiap bagian memuat instruksi pengisian.

**Evaluasi:** audit desain menunjukkan bahwa latar dan efek visual terlalu ramai sehingga teks sulit dibaca. Konsep ini juga kurang sesuai dengan tujuan profesional.

**Keputusan:** konsep fantasi tidak dilanjutkan. Pemisahan isi dari kode tetap dipertahankan melalui file `content.js`.

---

## Tahap 3: Penetapan arah desain

**Tujuan:** menetapkan desain yang mewakili bidang asesmen, manajemen sumber daya manusia, dan pasar modal.

**Prompt 3.1**

> Saya memilih desain yang memadukan profesionalisme di bidang asesmen dan manajemen sumber daya manusia dengan nuansa pasar modal. Font harus terkesan profesional, tidak kaku, dan mudah dibaca. Interaksi harus fungsional, bukan sekadar dekorasi. Hapus layar pembuka. Jelaskan arah desain yang Anda usulkan.

**Prompt 3.2**

> Garis grid tipis membuat website terkesan kotor. Jelaskan cara memadukan nuansa asesor assessment center, manajemen sumber daya manusia, dan pasar modal pada latar.

**Prompt 3.3**

> Ubah grafik latar menjadi candlestick dengan pergerakan yang realistis. Pastikan latar tetap terlihat saat halaman digulir. Pada mode terang, gunakan latar putih bersih dan teks hitam pekat.

**Hasil:**

- Grafik candlestick sebagai latar yang tetap di layar
- Mode terang dan mode gelap
- Matriks kompetensi yang menampilkan pengalaman terkait
- Filter pada bagian portofolio dan pencapaian

**Evaluasi:** meminta arah desain sebelum pengerjaan mempermudah pemilihan konsep. Masukan yang menyebutkan elemen dan masalahnya, seperti garis grid, menghasilkan perbaikan yang lebih tepat.

---

## Tahap 4: Pengisian data

**Tujuan:** mengganti teks sementara dengan data yang akurat.

**Prompt 4.1**

> Tambahkan seluruh informasi berikut ke bagian yang sesuai. *(Dilanjutkan dengan daftar bernomor berisi peran, pendidikan, IPK, bahasa, dan mata kuliah.)*

**Prompt 4.2**

> Masukkan seluruh informasi dari CV beserta file CV dan foto saya ke website. Hapus semua informasi yang tidak tercantum dalam CV.

**Hasil:** isi website bersumber dari CV, dan CV dapat diunduh langsung dari website.

**Evaluasi:** penetapan satu sumber data mempermudah pemeriksaan dan mencegah munculnya informasi yang tidak dapat dibuktikan.

---

## Tahap 5: Penyederhanaan dan koreksi

**Tujuan:** membuat website lebih ringkas tanpa menghilangkan informasi inti.

**Prompt 5.1**

> Jadikan website ini profesional dan tidak bertele-tele. Pertahankan informasi inti dan hapus hanya muatan di luar informasi inti. Gunakan font yang profesional, selayaknya seorang asesor.

**Hasil:** AI mengubah desain menjadi minimalis dengan font serif.

**Prompt 5.2**

> Kembalikan font dan desain seperti semula. Hasil ini terlalu kaku.

**Hasil:** desain sebelumnya dipulihkan.

**Prompt 5.3**

> Label seperti "PIO·01" dan kalimat "Disusun seperti laporan assessment center: setiap kompetensi dinilai dengan skala berjangkar 1–5 dan dibuktikan dari beberapa sumber" terasa tidak wajar. Pertahankan desain, revisi teks semacam itu agar langsung pada intinya, dan gunakan font yang lebih formal tetapi tidak kaku.

**Hasil:**

- Kode dan kalimat pengantar yang tidak diperlukan dihapus
- Label disederhanakan
- Font diganti menjadi Public Sans
- Desain tidak berubah

**Evaluasi:** Prompt 5.1 tidak menyebutkan bahwa desain harus dipertahankan, sehingga perubahan melampaui kebutuhan. Prompt 5.3 berhasil karena memuat contoh masalah, bagian yang dipertahankan, dan hasil yang diharapkan.

---

## Tahap 6: Keamanan

**Tujuan:** melindungi website dan file pribadi.

**Prompt 6.1**

> Perkuat sistem keamanan website, lalu publikasikan hasil revisi terbaru.

**Hasil:**

- Content Security Policy yang membatasi sumber skrip, gaya, font, dan gambar
- Header `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, dan HSTS
- Font disimpan di dalam projek sehingga tidak bergantung pada layanan luar
- File pribadi dikecualikan dari publikasi

**Evaluasi:** keamanan diperiksa kembali setelah deploy dengan memastikan header aktif dan file pribadi tidak dapat diakses publik.

---

## Tahap 7: Pendalaman isi

**Tujuan:** menjelaskan projek secara lebih informatif.

**Prompt 7.1**

> Tambahkan rincian untuk projek website portofolio. Keterangan "website ini, dikerjakan dengan prompt engineering" belum cukup menjelaskan projek.

**Prompt 7.2**

> Sesuaikan rincian pekerjaan dengan CV dan pastikan memenuhi standar Applicant Tracking System (ATS).

**Hasil:** setiap projek memuat ringkasan, daftar rincian, metode, dan kompetensi terkait. Rincian pekerjaan menggunakan istilah lengkap yang umum di bidang sumber daya manusia.

**Evaluasi:** kritik terhadap teks yang terlalu singkat membantu AI memahami tingkat kedalaman yang dibutuhkan.

---

## Tahap 8: Sinkronisasi dengan CV

**Tujuan:** menjaga kesesuaian website dengan CV yang terus diperbarui.

**Prompt 8.1**

> Saya telah memperbarui CV. Identifikasi bagian website yang perlu disesuaikan dan unggah CV terbaru. Sebelum merevisi website, diskusikan terlebih dahulu perubahan yang diperlukan.

**Hasil:** AI membandingkan kedua versi CV, lalu menyajikan daftar perbedaan, usulan teks, dan hal yang perlu diputuskan. Website belum diubah pada tahap ini.

**Prompt 8.2**

> Saya menyetujui usulan perubahan teks. Pertahankan minat pada pasar modal dan grafik saham di latar. Ubah kategori projek asisten trading.

**Hasil:** hanya perubahan yang disetujui yang diterapkan. Usulan AI untuk menghapus grafik saham tidak digunakan.

**Evaluasi:** diskusi sebelum pengerjaan memperjelas ruang lingkup dan mencegah perubahan yang tidak diinginkan.

---

## Tahap 9: Rilis di GitHub

**Tujuan:** mempublikasikan kode sumber dan dokumentasi secara aman.

**Prompt 9.1**

> Bantu saya mengunggah projek ini ke GitHub. Jelaskan file yang diunggah dan file yang tidak boleh diunggah.

**Prompt 9.2**

> Buatkan beberapa dokumen yang menjelaskan secara rinci prompt pengerjaan projek ini, lalu unggah ke GitHub.

**Hasil:** file dipilah sebelum diunggah. File rahasia, arsip, dan catatan pribadi dikecualikan melalui `.gitignore`. Dokumentasi prompt ditempatkan di folder `prompt/`.

**Evaluasi:** pemilahan sebelum unggahan pertama penting karena Git menyimpan riwayat perubahan, termasuk file yang kemudian dihapus.
