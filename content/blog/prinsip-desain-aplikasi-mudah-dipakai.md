---
title: 8 Prinsip Desain Aplikasi yang Mudah Dipakai, dengan Contoh Sehari-hari
date: 2027-01-12
updated: 2027-01-12
category: Pembuatan Aplikasi
excerpt: Aplikasi yang baik tidak butuh buku petunjuk. Kenali delapan prinsip UI/UX lewat contoh nyata, lalu uji aplikasimu dengan lima orang.
keywords: prinsip desain aplikasi, ui ux design, desain aplikasi mudah dipakai, prinsip ux, contoh ui ux yang baik, usability testing
imageAlt: Ilustrasi dua layar aplikasi, satu ramai membingungkan dan satu rapi dengan tombol jelas
---
Pernah menarik pintu yang seharusnya didorong? Kamu mungkin merasa bodoh sebentar. Padahal yang salah pintunya: gagangnya mengajakmu menarik.

Aplikasi juga begitu. Saat pengguna salah menekan, reaksi pertama pembuatnya sering, "Kan sudah ada tulisannya." Kalau sepuluh orang salah di tempat yang sama, itu bukan salah sepuluh orang.

Delapan prinsip ini tidak butuh bakat menggambar. Kamu bisa memakainya untuk menilai rancangan dari tim pengembang, atau memperbaiki aplikasi yang sudah berjalan.

## 1. Satu layar, satu pekerjaan utama

Tanyakan untuk setiap layar: apa satu hal yang paling ingin dilakukan orang di sini? Jadikan itu yang paling besar dan paling mudah dijangkau.

Di layar kasir, itu adalah menambah barang dan menerima pembayaran. Laporan bulanan tidak perlu ikut berdesakan di sana.

## 2. Pakai kata pengguna, bukan kata pembuat

| Bahasa pembuat | Bahasa pengguna |
|---|---|
| Submit | Kirim pesanan |
| Sinkronisasi gagal (kode 503) | Belum tersimpan. Kami coba lagi saat internet tersambung. |
| Entitas pelanggan | Pelanggan |
| Autentikasi | Masuk |

Tombol paling jelas kalau berupa kata kerja: Simpan, Cetak struk, Hapus barang. "OK" memaksa orang membaca ulang pertanyaannya.

## 3. Selalu beri kabar

Setelah menekan tombol, orang perlu tahu bahwa sesuatu terjadi. Tanpa kabar, mereka menekan lagi. Akibatnya, dua pesanan terkirim.

- Langsung: tombol berubah saat disentuh.
- Lebih dari satu detik: tampilkan tanda sedang memuat.
- Lebih dari sepuluh detik: tunjukkan kemajuannya, dan izinkan mereka mengerjakan hal lain.
- Selesai: katakan apa hasilnya. "Pesanan #214 tersimpan."

## 4. Cegah kesalahan sebelum terjadi

Pesan kesalahan yang baik memang berguna, tapi lebih baik lagi kalau kesalahannya tidak bisa terjadi.

Kolom tanggal memunculkan kalender. Kolom nomor HP memunculkan papan angka. Tombol "Bayar" baru aktif setelah barang dipilih. Jarak antara "Simpan" dan "Hapus" dibuat cukup jauh untuk jempol yang tergesa-gesa.

## 5. Sediakan jalan kembali

Orang berani mencoba kalau tahu bisa membatalkan. Pilihan "Urungkan" setelah menghapus lebih baik daripada pertanyaan "Apakah Anda yakin?" yang selalu dijawab "Ya" tanpa dibaca.

Simpan pertanyaan konfirmasi untuk hal yang benar-benar tidak bisa dikembalikan, dan sebutkan akibatnya: "Hapus 38 transaksi? Data ini tidak bisa dikembalikan."

## 6. Konsisten

Kalau tombol utama berwarna hijau di layar pertama, jangan berubah menjadi biru di layar ketiga. Kalau ikon tempat sampah berarti hapus, jangan dipakai untuk arsip.

Ikuti juga kebiasaan yang sudah dikenal. Keranjang belanja di kanan atas mungkin tidak unik, tapi semua orang tahu harus melihat ke mana. Keunikan simpan untuk isinya.

## 7. Terbaca oleh semua orang

Penggunamu ada yang berumur 60 tahun, ada yang buta warna, ada yang memakai HP di bawah terik matahari.

- Teks isi minimal sekitar 16 piksel dengan kontras yang kuat.
- Area sentuh minimal sekitar 48 x 48 piksel.
- Jangan mengandalkan warna saja. "Lunas" berwarna hijau dan "Belum" berwarna merah tetap perlu tulisannya.
- Pastikan tetap rapi saat ukuran huruf HP diperbesar.

Membuatnya ramah untuk mereka membuatnya nyaman untuk semua orang.

## 8. Kurangi, lalu kurangi lagi

Setiap fitur tambahan adalah satu hal lagi yang harus dilihat, dipahami, dan dilewati. Sebelum menambah tombol, tanyakan: berapa dari seratus pengguna yang memakainya setiap minggu?

Yang jarang dipakai boleh tetap ada, tapi di balik menu, bukan di halaman depan.

## Contoh: memperbaiki satu layar

![Layar pesanan sebelum dan sesudah diperbaiki](/blog-img/prinsip-desain-aplikasi-mudah-dipakai-1.webp)

Sebuah aplikasi katering rekaan punya layar pesanan dengan sembilan tombol berukuran sama, tulisan "Proses Data", dan tidak ada tanda setelah ditekan. Pelanggan sering memesan dua kali.

Perbaikannya:

1. Dari sembilan tombol, tersisa satu utama dan dua pendukung. Sisanya masuk menu.
2. "Proses Data" menjadi "Kirim pesanan – Rp85.000".
3. Setelah ditekan, tombolnya terkunci dan bertuliskan "Mengirim...".
4. Muncul ringkasan: apa yang dipesan, kapan diantar, dan cara mengubahnya.

Tidak ada warna baru dan tidak ada animasi. Tapi pesanan ganda berhenti karena penyebabnya, yaitu tidak adanya kabar, sudah diperbaiki.

## Uji dengan lima orang

Kamu terlalu mengenal aplikasimu untuk menilainya. Ajak lima orang yang belum pernah memakainya, satu per satu, lalu ikuti aturan ini:

1. Beri tugas, bukan petunjuk. "Coba pesan makan siang untuk besok."
2. Minta mereka berpikir keras-keras.
3. **Diam.** Jangan menolong, jangan menjelaskan. Ini bagian tersulit.
4. Catat di mana mereka berhenti, salah tekan, atau mengernyit.

Lima orang biasanya sudah cukup untuk menemukan masalah terbesar. Perbaiki, lalu uji lagi dengan lima orang lain. Dua putaran kecil lebih berguna daripada satu putaran besar.

Lakukan sejak masih berupa gambar di kertas. Mengubah sketsa butuh semenit, sedangkan mengubah aplikasi jadi butuh berhari-hari. Letaknya dalam keseluruhan proses bisa dilihat di [tahapan membuat aplikasi](/blog/tahapan-membuat-aplikasi-android).

## Bedanya UI dan UX

**UI** adalah yang terlihat: warna, huruf, tombol. **UX** adalah yang dirasakan dari awal sampai akhir: seberapa mudah tujuan tercapai.

Restoran dengan meja indah tapi pesanannya selalu tertukar punya UI bagus dan UX buruk. Keduanya penting, tapi kalau harus memilih yang lebih dulu, benahi pesanannya.

## Pertanyaan yang sering muncul

**Harus menguasai Figma?**
Tidak untuk memulai. Kertas dan pensil cukup untuk menguji alur. Figma membantu saat rancangannya perlu diserahkan ke pengembang.

**Bolehkah meniru aplikasi terkenal?**
Boleh meniru kebiasaannya, misalnya letak menu bawah. Jangan menyalin gambar, ikon, atau tampilannya mentah-mentah.

**Prinsip ini berlaku juga untuk website?**
Berlaku, terutama untuk [formulir](/blog/formulir-online-yang-tidak-ditinggalkan), tempat orang paling sering menyerah.

## Mulai dengan mengamati

Pinjamkan aplikasimu kepada satu orang di rumah malam ini, beri satu tugas, lalu tutup mulutmu selama tiga menit. Tiga menit itu akan mengajarkan lebih banyak daripada rapat dua jam.
