# Teknik Prompt

Dokumen ini menguraikan teknik prompt yang digunakan dalam projek, alasan penggunaannya, serta penerapannya. Nomor prompt merujuk pada [Riwayat Prompt](01-riwayat-prompt.md).

## Ringkasan

| No. | Teknik | Manfaat | Prompt |
|---|---|---|---|
| 1 | Menetapkan satu sumber data | Menjaga akurasi informasi | 4.2 |
| 2 | Menyatakan batasan perubahan | Mencegah perubahan yang tidak diperlukan | 5.3 |
| 3 | Menyertakan contoh masalah | Memperjelas pola yang harus diperbaiki | 5.3 |
| 4 | Meminta usulan sebelum pengerjaan | Mengurangi pengerjaan ulang | 3.1, 8.1 |
| 5 | Menetapkan kriteria fungsional | Menghasilkan fitur yang berguna | 3.1 |
| 6 | Memadukan sifat dan batasnya | Mempersempit pilihan gaya | 1.2, 5.3 |
| 7 | Menyusun instruksi terstruktur | Memastikan setiap informasi diproses | 4.1 |
| 8 | Meninjau dan menolak usulan | Menjaga kendali atas hasil | 5.2, 8.2 |

---

## 1. Menetapkan satu sumber data

**Penjelasan:** AI diarahkan untuk menggunakan satu dokumen sebagai acuan.

**Penerapan:**

> Hapus semua informasi yang tidak tercantum dalam CV.

**Alasan:** AI dapat menghasilkan informasi yang terdengar wajar tetapi tidak akurat. Dengan CV sebagai acuan, setiap fakta dapat diperiksa pada satu dokumen.

## 2. Menyatakan batasan perubahan

**Penjelasan:** prompt menyebutkan bagian yang diubah sekaligus bagian yang dipertahankan.

**Perbandingan:**

| Sebelum | Sesudah |
|---|---|
| Jadikan website ini profesional dan tidak bertele-tele. | Pertahankan desain, revisi teks agar langsung pada intinya, dan gunakan font yang lebih formal tetapi tidak kaku. |
| Seluruh desain ikut berubah. | Hanya teks dan font yang berubah. |

**Alasan:** tanpa batasan, AI menafsirkan sendiri ruang lingkup perubahan.

## 3. Menyertakan contoh masalah

**Penjelasan:** teks yang bermasalah dikutip langsung di dalam prompt.

**Penerapan:**

> Label seperti "PIO·01" terasa tidak wajar. Revisi teks semacam itu agar langsung pada intinya.

**Alasan:** contoh konkret memperjelas masalah dan membantu AI menemukan teks lain dengan pola serupa.

## 4. Meminta usulan sebelum pengerjaan

**Penjelasan:** AI diminta menyampaikan rencana dan menunggu persetujuan.

**Penerapan:**

> Sebelum merevisi website, diskusikan terlebih dahulu perubahan yang diperlukan.

**Alasan:** keputusan diambil sebelum file diubah, sehingga kesalahpahaman dapat diketahui lebih awal.

## 5. Menetapkan kriteria fungsional

**Penjelasan:** prompt menjelaskan fungsi yang diharapkan, bukan hanya tampilannya.

**Penerapan:**

> Interaksi harus fungsional, bukan sekadar dekorasi.

**Alasan:** kriteria ini mengarahkan pengembangan matriks kompetensi yang menampilkan pengalaman terkait ketika dipilih.

## 6. Memadukan sifat dan batasnya

**Penjelasan:** dua sifat yang saling membatasi digunakan untuk menggambarkan gaya.

**Penerapan:**

> Gunakan font yang lebih formal tetapi tidak kaku.

**Alasan:** kata "profesional" saja sebelumnya menghasilkan font serif yang terlalu kaku. Penambahan batas mempersempit pilihan hingga diperoleh Public Sans.

## 7. Menyusun instruksi terstruktur

**Penjelasan:** informasi dan jawaban disampaikan dalam daftar bernomor.

**Penerapan:** data profil dikirim sebagai daftar bernomor. Pertanyaan bernomor dari AI juga dijawab dengan nomor yang sama.

**Alasan:** struktur ini mempermudah pemeriksaan dan mengurangi risiko informasi terlewat.

## 8. Meninjau dan menolak usulan

**Penjelasan:** setiap hasil AI dinilai sebelum diterima.

**Penerapan:**

- Desain minimalis dengan font serif ditolak karena terlalu kaku.
- Usulan menghapus grafik saham ditolak karena grafik tersebut merupakan ciri desain.

**Alasan:** AI memberikan alternatif, sedangkan keputusan akhir mempertimbangkan tujuan dan identitas yang ingin ditampilkan.

---

## Pola prompt yang efektif

Berdasarkan pengalaman dalam projek ini, prompt untuk perubahan besar sebaiknya memuat lima unsur:

1. **Tujuan:** hasil yang ingin dicapai.
2. **Konteks:** kondisi saat ini dan sasaran pembaca.
3. **Batasan:** bagian yang tidak boleh berubah.
4. **Contoh:** kutipan masalah atau gambaran hasil.
5. **Proses:** langkah yang memerlukan persetujuan.

## Pelajaran

- Prompt singkat memadai untuk perubahan kecil. Perubahan besar memerlukan batasan yang jelas.
- Hasil pertama perlu diperlakukan sebagai rancangan. Arah desain projek ini berubah beberapa kali sebelum ditetapkan.
- Hasil AI tetap memerlukan pemeriksaan, baik terhadap fakta, tampilan, maupun keamanan.
