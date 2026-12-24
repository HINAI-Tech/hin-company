Pelanggan mengirim tangkapan layar. "Kak, kok website-nya ada tulisan Tidak Aman? Kena hack ya?"

Tenang. Kemungkinan besar tidak ada yang diretas. Cuma ada satu hal yang belum dipasang.

## Kartu pos dan amplop

Website tanpa SSL mengirim data seperti kartu pos. Siapa pun yang memegangnya di perjalanan bisa membaca isinya. Website dengan SSL memasukkan data itu ke amplop tertutup.

Tandanya ada di awal alamat: `http` untuk kartu pos, `https` untuk amplop. Browser memberi peringatan pada yang pertama.

Yang terasa berbahaya adalah saat orang mengisi formulir, kata sandi, atau nomor kartu di jaringan Wi-Fi umum.

## Yang sering disalahpahami

**Gembok bukan jaminan websitenya jujur.** Penipu juga bisa memasang SSL. Gembok cuma berarti perjalanan datanya tertutup, bukan berarti penerimanya baik hati. Tetap baca nama domainnya.

**SSL tidak menangkal semua serangan.** Kata sandi admin yang lemah atau plugin usang tetap jadi celah.

**SSL tidak harus mahal.** Banyak hosting menyediakannya gratis. Untuk sebagian besar usaha kecil, versi gratis sudah memadai.

## Cara membereskannya

1. Masuk ke panel hosting, cari menu SSL.
2. Aktifkan sertifikat untuk domain utama dan versi `www`-nya.
3. Nyalakan pengalihan otomatis dari `http` ke `https`.
4. Buka websitemu dari jendela penyamaran, lalu cek beberapa halaman.
5. Perbarui alamat di Google Search Console, Profil Bisnis Google, dan bio media sosial.

Cadangkan dulu websitenya sebelum mengubah apa pun. Selalu.

## SSL sudah aktif, tapi peringatannya masih ada

Tiga penyebab yang paling umum:

**Isi campuran.** Halamannya `https`, tapi ada gambar atau skrip yang masih dipanggil lewat `http`. Cari alamat lama itu dan ganti.

**Sertifikat kedaluwarsa.** Sertifikat punya masa berlaku. Pastikan perpanjangan otomatisnya menyala. Gejalanya khas: kemarin normal, hari ini seluruh pengunjung diadang halaman merah.

**Nama domain tidak cocok.** Sertifikat dibuat untuk `tokokamu.com`, tapi orang membuka `www.tokokamu.com`.

## Pengaruhnya ke Google

HTTPS memang salah satu pertimbangan Google, tapi kecil. Memasangnya tidak otomatis menaikkan peringkat. Efek yang lebih terasa ada di manusianya: calon pembeli yang melihat "Tidak Aman" di halaman pemesanan biasanya langsung mundur.

## Daftar cek lima menit

- Alamat dibuka tanpa mengetik `https`, tetap dialihkan ke versi aman
- Halaman formulir dan pembayaran tidak menampilkan peringatan
- Versi dengan dan tanpa `www` sama-sama bisa dibuka
- Tanggal kedaluwarsa sertifikat sudah dicatat di kalender

Kalau SSL sudah beres, langkah berikutnya adalah kata sandi, pembaruan, dan cadangan. Semuanya dibahas di [cara melindungi website dari hacker](/blog/cara-melindungi-website-dari-hacker).
