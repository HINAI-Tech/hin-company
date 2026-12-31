---
title: Cara Memakai Google Sheets untuk Usaha: Catatan Penjualan yang Menghitung Sendiri
date: 2027-01-02
updated: 2027-01-02
category: AI & Data
excerpt: Buat catatan penjualan di Google Sheets yang menjumlah, merangkum per bulan, dan bisa diisi dari HP. Lengkap dengan rumus siap salin.
keywords: cara memakai google sheets, catatan penjualan google sheets, rumus sumifs, pembukuan google sheets, spreadsheet umkm
imageAlt: Ilustrasi tabel penjualan di laptop dan HP yang isinya tersinkron dengan grafik bulanan
---
Buku catatan penjualanmu punya satu kelemahan: ia tidak bisa menjumlah. Setiap akhir bulan kamu mengambil kalkulator, menghitung dua kali, dan mendapat dua angka berbeda.

Google Sheets bisa mengambil alih bagian itu. Gratis dengan akun Google, bisa dibuka dari HP, dan dua orang bisa mengisinya bersamaan. Kita buat dari nol, sekitar setengah jam.

## Tiga lembar yang dibutuhkan

![Hubungan lembar Penjualan, Produk, dan Ringkasan](/blog-img/cara-memakai-google-sheets-untuk-usaha-1.webp)

- **Produk:** daftar barang dan harganya.
- **Penjualan:** diisi setiap ada transaksi.
- **Ringkasan:** terisi sendiri dari dua lembar tadi.

Prinsipnya, kamu hanya mengetik di dua lembar pertama. Lembar ketiga tidak pernah disentuh.

## Lembar 1: Produk

| | A | B | C |
|---|---|---|---|
| 1 | Nama | Harga Jual | Modal |
| 2 | Kopi Susu | 15000 | 8000 |
| 3 | Teh Tarik | 12000 | 5500 |
| 4 | Roti Bakar | 18000 | 10000 |

Tulis angka tanpa "Rp" dan tanpa titik. Tampilannya diatur lewat menu Format, lalu Angka. Kalau kamu mengetik "Rp15.000" sebagai teks, rumusnya tidak bisa menghitung.

## Lembar 2: Penjualan

Buat judul kolom: Tanggal, Produk, Jumlah, Harga, Total, Laba.

Tiga kolom pertama kamu isi. Tiga sisanya memakai rumus. Di baris 2:

- Harga, sel D2: `=IFERROR(VLOOKUP(B2;Produk!A:C;2;FALSE);"")`
- Total, sel E2: `=IF(C2="";"";C2*D2)`
- Laba, sel F2: `=IF(C2="";"";C2*(D2-VLOOKUP(B2;Produk!A:C;3;FALSE)))`

Salin ketiganya ke bawah dengan menarik kotak kecil di sudut sel.

Kalau muncul pesan kesalahan, periksa pemisahnya. Pengaturan Indonesia memakai titik koma, sedangkan pengaturan Amerika memakai koma. Kamu bisa mengubahnya di File, Setelan, lalu Lokal.

**Penting tentang harga.** Kalau harga di lembar Produk diubah, catatan lama ikut berubah. Karena itu setiap akhir bulan, blok kolom Harga sampai Laba yang sudah selesai, salin, lalu tempel sebagai nilai saja. Sejarahnya terkunci.

## Cegah salah ketik dengan pilihan

"Kopi Susu", "kopi susu ", dan "Kopsus" adalah tiga produk berbeda bagi komputer. Buat pilihan supaya orang tidak perlu mengetik:

1. Blok kolom Produk di lembar Penjualan.
2. Buka menu Data, lalu Validasi data.
3. Pilih menu dari rentang, lalu isi `Produk!A2:A100`.
4. Atur supaya masukan yang tidak cocok ditolak.

Untuk kolom Tanggal, pilih validasi "tanggal valid". Mengisi tanggal hari ini bisa dilakukan dengan Ctrl dan titik koma di komputer.

## Lembar 3: Ringkasan

Tulis tanggal awal setiap bulan di kolom A, misalnya 01/01/2027, 01/02/2027, dan seterusnya. Lalu di B2:

`=SUMIFS(Penjualan!E:E;Penjualan!A:A;">="&A2;Penjualan!A:A;"<"&EDATE(A2;1))`

Artinya: jumlahkan Total yang tanggalnya mulai tanggal 1 bulan ini sampai sebelum tanggal 1 bulan depan. Ganti `E:E` dengan `F:F` untuk mendapatkan laba.

Untuk mengetahui produk terlaris, tulis nama produk di kolom lain lalu pakai:

`=SUMIFS(Penjualan!C:C;Penjualan!B:B;D2)`

Contoh hasilnya, dengan angka rekaan:

| Bulan | Penjualan | Laba |
|---|---|---|
| Jan 2027 | 6.300.000 | 2.835.000 |
| Feb 2027 | 5.850.000 | 2.574.000 |

Dari sini terlihat bahwa Januari menghasilkan laba 45 persen dan Februari 44 persen. Penjualannya turun, tapi untung per rupiahnya hampir sama. Artinya yang perlu dicari adalah pembeli, bukan harga.

Rumus lain yang sering berguna dijelaskan di [rumus Excel yang sering dipakai](/blog/rumus-excel-yang-sering-dipakai). Hampir semuanya bekerja sama persis di Sheets.

## Buat grafik dalam tiga klik

Blok kolom Bulan dan Penjualan, buka menu Sisipkan, lalu Diagram. Pilih diagram kolom. Hapus garis dan hiasan yang tidak perlu, dan beri judul yang menjawab sesuatu, misalnya "Penjualan per bulan 2027".

Grafik akan ikut berubah setiap ada baris baru.

## Mengisi dari HP

Aplikasi Google Sheets di HP bisa dipakai, tapi mengetik di sel kecil sambil melayani pembeli cukup merepotkan. Alternatifnya, buat Google Formulir berisi tiga pertanyaan: produk, jumlah, dan cara bayar. Jawabannya masuk ke lembar baru secara otomatis.

Simpan tautan formulirnya di layar utama HP. Satu transaksi selesai dalam beberapa detik.

## Berbagi dengan aman

- Berikan akses **Editor** hanya kepada yang mengisi, dan **Pelihat** untuk lainnya.
- Jangan memakai pilihan "siapa saja yang memiliki link" untuk data keuangan.
- Kunci lembar Ringkasan dan kolom rumus lewat Data, lalu Lindungi sheet dan rentang.
- Kalau ada yang terhapus, buka Histori versi di menu File. Kamu bisa kembali ke keadaan kemarin.
- Unduh salinan setiap akhir bulan. Penyimpanan online tetap perlu [cadangan](/blog/cara-backup-data-usaha-321).

Cabut akses karyawan yang sudah berhenti pada hari yang sama.

## Kapan Sheets tidak lagi cukup?

Sheets bukan aplikasi kasir. Tandanya kamu sudah melewatinya:

- Lebih dari satu kasir melayani bersamaan.
- Stok sering berbeda dengan kenyataan.
- Kamu butuh struk.
- Lembarnya mulai lambat karena puluhan ribu baris.

Saat itu tiba, baca [tanda warung butuh aplikasi kasir](/blog/tanda-warung-butuh-aplikasi-kasir). Data di Sheets tidak terbuang, karena daftar produknya bisa dipindahkan.

## Pertanyaan yang sering muncul

**Bisa dipakai tanpa internet?**
Bisa, kalau mode offline diaktifkan lebih dulu. Perubahannya akan disinkronkan saat tersambung lagi.

**Lebih baik Sheets atau Excel?**
Sheets unggul untuk diisi bersama, Excel lebih kuat untuk data besar dan perhitungan rumit. Untuk catatan penjualan warung, keduanya cukup.

**Aman untuk data pelanggan?**
Aman sejauh akun dan pembagian aksesnya aman. Simpan seperlunya, dan nyalakan verifikasi dua langkah.

## Coba dengan data kemarin

Buat ketiga lembar tadi, lalu masukkan sepuluh transaksi kemarin. Bandingkan totalnya dengan bukumu. Kalau sama, mulai besok kalkulatornya boleh pensiun.
