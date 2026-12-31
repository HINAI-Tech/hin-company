---
title: Cara Mempercepat Website: Urutan yang Paling Terasa Hasilnya
date: 2027-01-05
updated: 2027-01-05
category: Domain & Performa
excerpt: Website lambat membuat pengunjung pergi. Pelajari cara mengukurnya, arti LCP, INP, dan CLS, lalu perbaiki dari yang dampaknya terbesar.
keywords: cara mempercepat website, website lambat, core web vitals, lcp inp cls, pagespeed insights, optimasi kecepatan website
imageAlt: Ilustrasi speedometer website bergerak dari merah ke hijau di layar HP
---
Buka websitemu dari HP, matikan WiFi, lalu hitung dalam hati. Satu. Dua. Tiga. Empat.

Kalau hitungannya sampai lima dan gambarnya belum muncul, calon pelangganmu sudah kembali ke hasil pencarian.

Di laptop kantor dengan internet cepat, website itu mungkin terasa baik-baik saja. Masalahnya, pelangganmu tidak duduk di sana.

## Ukur dulu, jangan menebak

Buka [PageSpeed Insights](https://pagespeed.web.dev/) milik Google, tempel alamat halamanmu, lalu lihat tab **Seluler**. Uji tiga halaman: beranda, halaman layanan, dan satu artikel.

Ada tiga ukuran yang penting:

| Ukuran | Artinya sehari-hari | Dianggap baik |
|---|---|---|
| LCP | Kapan bagian terbesar muncul | 2,5 detik atau kurang |
| INP | Seberapa cepat halaman merespons sentuhan | 200 milidetik atau kurang |
| CLS | Seberapa banyak isi halaman bergeser sendiri | 0,1 atau kurang |

CLS adalah alasan kamu pernah salah menekan iklan: tombolnya bergeser tepat saat jarimu turun.

Kalau websitemu cukup ramai, bagian atas laporan menampilkan pengalaman pengunjung sungguhan. Itulah yang paling layak dipercaya. Nilai 0 sampai 100 di bawahnya berasal dari simulasi dan bisa naik turun setiap diuji. Jangan mengejar angka 100. Kejar halaman yang terasa cepat.

## Urutan perbaikan

![Urutan perbaikan kecepatan website dari dampak terbesar](/blog-img/cara-mempercepat-website-1.webp)

### 1. Gambar

Ini hampir selalu juaranya. Satu foto 4 MB bisa lebih berat daripada seluruh isi halaman lainnya.

- Kecilkan dimensinya. Foto selebar 4.000 piksel sia-sia di layar HP.
- Simpan sebagai WebP atau AVIF.
- Tunda pemuatan gambar yang ada di bawah layar.
- Jangan menunda gambar utama di bagian atas. Itu justru memperlambat LCP.
- Cantumkan lebar dan tingginya supaya halaman tidak bergeser.

Langkah rincinya ada di [gambar website berat bikin lemot](/blog/gambar-website-berat-bikin-lemot).

### 2. Skrip dari pihak luar

Setiap widget chat, piksel iklan, peta, dan tombol berbagi membawa kodenya sendiri. Buat daftarnya, lalu tanyakan: siapa yang memakai ini, dan kapan terakhir datanya dilihat?

Hapus yang tidak terpakai. Untuk yang tersisa, muat belakangan atau setelah diklik. Peta Google, misalnya, bisa diganti gambar yang baru berubah menjadi peta saat disentuh.

### 3. Huruf

Dua jenis huruf dengan empat ketebalan berarti delapan berkas. Kurangi menjadi satu atau dua jenis dan ketebalan yang benar-benar dipakai. Atur supaya teks tetap tampil dengan huruf bawaan selama menunggu.

### 4. Plugin dan tema

Di WordPress, setiap plugin bisa menambah beban ke semua halaman. Nonaktifkan satu per satu sambil mengukur. Tema serbabisa sering memuat fitur yang tidak pernah kamu sentuh.

Buat cadangan dulu sebelum mencopot apa pun.

### 5. Penyimpanan sementara

Dengan cache, server tidak perlu menyusun halaman yang sama dari awal untuk setiap pengunjung. Banyak hosting menyediakannya, tinggal diaktifkan. CDN membantu mengirim berkas dari lokasi yang lebih dekat ke pengunjung.

### 6. Hosting

Letaknya terakhir dengan sengaja. Pindah ke server mahal tidak akan mengecilkan foto 4 MB. Kalau semua hal di atas sudah beres dan server masih lama merespons, barulah pertimbangkan. Bedanya jenis hosting dijelaskan di [perbedaan domain dan hosting](/blog/perbedaan-domain-dan-hosting).

## Contoh perhitungan

Sebuah halaman rekaan berukuran 6,2 MB:

| Bagian | Sebelum | Sesudah |
|---|---|---|
| Gambar | 4,8 MB | 0,6 MB |
| Skrip pihak luar | 0,9 MB | 0,3 MB |
| Huruf | 0,3 MB | 0,1 MB |
| Lainnya | 0,2 MB | 0,2 MB |
| **Total** | **6,2 MB** | **1,2 MB** |

Di jaringan 10 Mbps, 6,2 MB butuh sekitar 5 detik hanya untuk diunduh. Setelah diperbaiki, sekitar 1 detik. Lebih dari tiga perempat penghematannya datang dari gambar.

Pengunjung yang kuotanya terbatas juga akan berterima kasih.

## Apakah kecepatan menaikkan peringkat Google?

Google memakai pengalaman halaman sebagai salah satu pertimbangan, tapi isi yang relevan tetap lebih menentukan. Halaman lambat yang menjawab pertanyaan dengan baik bisa mengalahkan halaman kilat yang kosong.

Alasan terkuat untuk mempercepat website adalah orangnya. Mereka yang tidak menunggu tidak akan membaca, apalagi membeli. Untuk sisi isinya, lanjutkan ke [optimasi SEO on page](/blog/cara-optimasi-seo-on-page).

## Kesalahan yang sering terjadi

**Memasang tiga plugin percepatan sekaligus.** Mereka saling bertabrakan dan halaman bisa rusak. Cukup satu.

**Hanya menguji beranda.** Banyak pengunjung masuk lewat artikel atau halaman produk.

**Slider lima foto di bagian atas.** Lima gambar besar dimuat, sementara kebanyakan orang hanya melihat yang pertama.

**Video yang berputar otomatis.** Berat, dan sering menghabiskan kuota tanpa diminta.

## Jaga supaya tetap cepat

Website jarang menjadi lambat dalam semalam. Ia melambat sedikit demi sedikit, satu foto dan satu widget setiap kali.

Tetapkan batas sederhana: gambar maksimal 200 KB, dan tidak ada skrip baru tanpa alasan. Ukur lagi setiap tiga bulan, dan catat hasilnya supaya kelihatan arahnya.

## Pertanyaan yang sering muncul

**Berapa nilai PageSpeed yang bagus?**
Di atas 90 dianggap baik, tapi lihat dulu ketiga ukuran tadi. Halaman bernilai 78 yang terasa cepat lebih baik daripada 95 yang tombolnya lambat merespons.

**Kenapa hasilnya berubah setiap diuji?**
Karena jaringan dan beban server juga berubah. Uji tiga kali, lalu ambil yang tengah.

**Bisa dikerjakan sendiri?**
Gambar, plugin, dan widget bisa. Untuk kode dan server, mintalah bantuan pengembang sambil menyerahkan hasil pengukuranmu.

## Mulai dari satu halaman

Pilih halaman yang paling sering dibuka. Ukur, kecilkan semua gambarnya, lalu ukur lagi. Biasanya satu sore sudah cukup untuk merasakan bedanya, dan kamu tahu persis bagian mana yang harus dikerjakan berikutnya.
