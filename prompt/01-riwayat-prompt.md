# Riwayat prompt

Prompt dikutip sesuai aslinya, termasuk gaya bahasa sehari-hari. Tanda `[...]` berarti ada bagian yang dipotong. Tidak semua prompt dimuat, hanya yang mengubah arah atau isi website.

## Tahap 1: Versi awal (13 Desember 2026)

> eksekusi untuk membuat website portofolio yang interaktif, menarik, dan profesional. [...]

**Hasil:** versi pertama website berisi kontak, dengan teks sementara di bagian lain.

> hmm, aku mau style-nya warna biru dan putih, lalu font-nya agak terlalu kaku ya. profesional tapi fleksibel gitu, jangan yang terlalu kaku style-nya

**Hasil:** warna diganti menjadi biru dan putih, dengan font yang lebih luwes.

## Tahap 2: Eksplorasi desain (13 Desember 2026)

> ntah kenapa rasanya desain website portofolio ini terkesan murah dan umum [...] aku ingin desain yang unik, tidak terlalu profesional pun tidak apa apa, jika bisa aku ingin desainnya mengandung unsur game Genshin Impact.
>
> khusus fitur selain kontakku, cukup berikan instruksi apa yang perlu dimuat dalam setiap section, tidak perlu menuliskan informasi tentang diriku yang kamu ketahui. biarkan aku saja yang mengedit [...]

**Hasil:** desain bernuansa fantasi dengan ornamen buatan sendiri, tanpa aset resmi dari game tersebut. Setiap bagian berisi instruksi pengisian, dan pola ini menjadi dasar pemisahan isi ke `content.js`.

**Evaluasi:** audit desain menemukan latar dan efeknya terlalu ramai, sehingga teks sulit dibaca. Arah ini tidak dilanjutkan.

## Tahap 3: Menemukan arah yang tepat (13 Desember 2026)

> sepertinya aku lebih memilih desain yang mengombinasikan profesionalisme di bidang asesmen dan manajemen sumber daya manusia (psikologi industri dan organisasi), sekaligus pasar modal saham
>
> aku juga ingin font yang digunakan menunjukkan kesan profesional, tetapi tidak kaku dan tetap mudah dibaca. desain juga perlu untuk interaktif, tapi tetap fungsional, bukan hanya interaktif untuk sekadar dekorasi. layar pembuka juga hapus saja
>
> bisa beri aku arah desain untuk yang seperti ini seperti apa?

**Hasil:** AI mengajukan arah desain dan pilihan font terlebih dahulu, dan pengerjaan dimulai setelah ada keputusan.

> garis grid tipis itu justru jadiin kesan websitenya kotor [...] gimana cara kamu gabungin vibes asesor assesment center, manajemen sumber daya manusia, dan trader saham untuk nuansa di background?

> background grafik itu bisa diubah jadi candle yang realistis g secara pergerakannya? lalu backgroundnya selalu mengikuti tampilan user meskipun discroll ke atas maupun bawah. khusus mode cerah, warna background jadi putih bersih? lalu font-nya hitam pekat?

**Hasil:** grafik candlestick sebagai latar yang tetap di layar, mode terang dan gelap, serta matriks kompetensi yang bisa diklik.

## Tahap 4: Mengisi data dari CV (15–23 Desember 2026)

> tambahkan semua informasi di bawah ini: [...]

> masukkan semua informasi terkait CV dan masukkan file CV dan fotoku ke dalam website, hapus semua informasi yang tidak tercantum dalam CV

**Hasil:** CV ditetapkan sebagai sumber data, dan informasi yang tidak ada di CV dihapus.

## Tahap 5: Penyederhanaan dan koreksi (23 Desember 2026)

> jadikan website portofolio ini profesional, tidak bertele tele

> muatan informasi intinya jangan dihapus, tapi muatan selain informasi inti

**Hasil:** AI merombak desain menjadi minimalis dengan font serif. Hasilnya ditolak:

> font-nya kembalikan semula, desainnya kembalikan semula aja. ini terlalu kaku

Desain semula dipulihkan. Masalah sebenarnya ternyata ada pada teks:

> tulisan seperti "PIO·01" "Disusun seperti laporan assessment center: setiap kompetensi dinilai dengan skala berjangkar 1–5 dan dibuktikan dari beberapa sumber. [...]" ini aneh gitu loh. kesannya jadi kek AI banget
>
> desainnya jadikan tetap sama, tapi tulisan kek gitu direvisi agar on point, kemudian fontnya jadikan lebih formal tapi tidak kaku

**Hasil:** kode dan kalimat pengantar yang tidak perlu dihapus, label disederhanakan, dan font diganti menjadi Public Sans. Desain tidak berubah.

## Tahap 6: Keamanan (23 Desember 2026)

> sekaligus perkuat sistem keamanan websitenya ya

**Hasil:** Content Security Policy dan header keamanan lain ditambahkan di `vercel.json`. Font disimpan di dalam projek, dan file pribadi tidak ikut dipublikasikan.

## Tahap 7: Memperdalam isi (23 Desember 2026)

> berikan juga rincian untuk portofolio website, masa cuma "website ini, dikerjakan dengan prompt engineering"

**Hasil:** setiap projek memiliki daftar rincian, bukan hanya satu kalimat.

## Tahap 8: Penyesuaian dengan CV terbaru (23–24 Desember 2026)

> aku barusan memperbarui CV-ku, identifikasi apa saja di website yg perlu kusesuaikan dan upload juga CV terbaru ke website. tapi sebelum website direvisi, diskusi dulu sama aku terkait apa aja yg perlu diubah

**Hasil:** AI membandingkan CV baru dengan CV yang tayang, lalu menyajikan daftar perbedaan dan usulan. Website belum diubah sampai ada jawaban:

> yang perlu disesuaikan di website, oke aja. tapi pasar modal juga pertahankan aja keknya [...] grafik saham pertahankan. proyek asisten trading saham okelah ganti kategori

**Hasil:** hanya perubahan yang disetujui yang diterapkan. Usulan menghapus grafik saham ditolak.

## Tahap 9: Rilis di GitHub (26 Desember 2026)

> aku mau upload projek ini ke github. boleh bantu aku untuk upload dan sampaikan padaku apa saja yg diupload serta apa yang tidak boleh diupload?

**Hasil:** file dipilah sebelum diunggah. File rahasia, arsip, dan catatan pribadi dikecualikan lewat `.gitignore`.
