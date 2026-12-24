Tukang cukur rambutnya sering gondrong. Pembuat website, ya begitu juga.

Waktu merapikan halaman portofolio kami, ketahuan bahwa 66 gambar di dalamnya berukuran total sekitar **89 MB**. Ada satu tangkapan layar yang beratnya hampir 7 MB sendirian. Dibuka dari HP dengan sinyal pas-pasan, gambarnya muncul satu per satu seperti orang malas bangun.

Setelah dibereskan, totalnya jadi sekitar **4 MB**. Gambarnya sama, jumlahnya sama.

## Kenapa bisa sebesar itu?

Tangkapan layar dari laptop modern lebarnya hampir 3.000 piksel dan disimpan sebagai PNG. PNG bagus untuk logo dan gambar transparan, tapi boros untuk tampilan yang penuh foto.

Lalu gambar 3.000 piksel itu ditampilkan di kotak selebar 500 piksel. Pengunjung mengunduh baliho untuk ditempel di kulkas.

## Tiga langkah yang kami lakukan

**1. Perkecil dimensinya.** Lebar maksimal kami tetapkan 1.440 piksel. Masih tajam waktu diperbesar, tapi tidak berlebihan.

**2. Ganti format ke WebP.** Browser modern sudah mendukungnya. Untuk tangkapan layar, hemat ukurannya besar sekali.

**3. Pilih kualitas 82 persen.** Bukan angka keramat. Kami bandingkan berdampingan, dan di angka itu mata sudah tidak bisa membedakan, sementara ukurannya turun jauh.

| | Sebelum | Sesudah |
|---|---|---|
| Format | PNG | WebP |
| Lebar maksimal | Hampir 3.000 px | 1.440 px |
| Total 66 gambar | Sekitar 89 MB | Sekitar 4 MB |

## Cara melakukannya tanpa coding

Buka [squoosh.app](https://squoosh.app), masukkan gambar, pilih WebP, geser kualitasnya sambil melihat perbandingan kiri kanan. Gratis, dan prosesnya di browser kamu sendiri.

Kalau gambarnya puluhan, lebih enak pakai skrip atau plugin. Pengguna WordPress punya banyak pilihan plugin kompres gambar.

## Hal kecil yang ikut membantu

- **Muat belakangan.** Gambar di bawah layar tidak perlu dimuat di awal. Tambahkan `loading="lazy"`.
- **Sediakan tempatnya.** Tulis lebar dan tinggi gambar, supaya teks tidak loncat waktu gambar muncul. Loncatan itu yang bikin orang salah pencet.
- **Jangan malas-malasan di gambar utama.** Gambar paling atas justru harus dimuat duluan.

## Patokan yang dipakai Google

Google punya ukuran bernama [Core Web Vitals](https://web.dev/vitals/). Tiga yang perlu diingat:

- Konten utama muncul dalam **2,5 detik** atau kurang (LCP)
- Halaman merespons sentuhan dalam **200 milidetik** atau kurang (INP)
- Pergeseran tata letak **0,1** atau kurang (CLS)

Cek websitemu di [PageSpeed Insights](https://pagespeed.web.dev). Jangan terobsesi mengejar angka 100. Yang penting pengunjungmu tidak keburu pergi.

## Pelajaran buat kami

Gambar berat jarang terjadi karena satu keputusan buruk. Terjadinya pelan-pelan: hari ini tambah satu, minggu depan tambah tiga, tidak ada yang mengecek totalnya.

Obatnya kebiasaan: kecilkan gambar sebelum diunggah, bukan sesudah ada yang mengeluh. Lihat hasilnya di [halaman portofolio](/portfolio), dan silakan dites sendiri pakai data seluler.
