Bos minta dashboard. Kamu buka file penjualannya, dan isinya begini: ada "Bandar Lampung", "B. Lampung", "bdl", dan "Bandarlampung". Semuanya kota yang sama.

Kalau langsung dibuat grafik, hasilnya empat kota berbeda. Grafiknya cantik, isinya salah.

Merapikan data memang bagian yang paling tidak seru. Tapi di situlah sebagian besar pekerjaannya.

## Aturan emas: satu baris satu kejadian

Setiap baris mewakili satu hal, misalnya satu transaksi. Setiap kolom satu jenis informasi. Judul kolom hanya di baris paling atas.

Yang harus dihindari:

- Judul bulan yang digabung melintang di tengah tabel
- Baris total yang diselipkan di antara data
- Satu sel berisi dua informasi, contohnya "2 pcs merah"

Kelihatannya rapi untuk dicetak, tapi Excel kebingungan membacanya.

## Tujuh langkah merapikan

**1. Gandakan filenya.** Selalu. Beri nama yang jelas, simpan yang asli.

**2. Buang spasi gelap.** "Budi" dan "Budi " kelihatan sama, tapi dianggap berbeda. Pakai `=TRIM(A2)`.

**3. Seragamkan huruf.** `=PROPER(A2)` mengubah "SITI aminah" jadi "Siti Aminah". Cek lagi untuk singkatan seperti PT dan CV, karena ikut berubah jadi "Pt" dan "Cv".

**4. Samakan penulisan.** Aktifkan Filter, lihat daftar isinya. Variasi yang aneh langsung kelihatan. Ganti lewat Find & Replace.

**5. Bereskan tanggal.** Cara mengeceknya: tanggal asli menempel ke kanan sel, teks menempel ke kiri. Kalau ada yang ke kiri, itu cuma tulisan yang menyamar jadi tanggal.

**6. Hapus duplikat dengan hati-hati.** Menu Data, lalu Remove Duplicates. Pastikan yang dicek adalah kolom yang benar-benar unik seperti nomor nota. Dua orang bisa membeli barang yang sama di hari yang sama.

**7. Putuskan nasib sel kosong.** Kosong itu artinya nol, belum diisi, atau memang tidak ada? Tiga hal itu berbeda. Jangan diisi nol semua.

## Cegah dari sumbernya

Kalau kamu membersihkan hal yang sama tiap bulan, masalahnya ada di cara mengisi. Pakai Data Validation supaya kolom kota hanya bisa dipilih dari daftar. Sepuluh menit memasangnya menghemat sekian jam tiap bulan.

## Baru sekarang bikin dashboard

Tanya dulu: siapa yang melihat, dan keputusan apa yang mau diambil? Pemilik toko mungkin cuma butuh empat angka: omzet, untung, barang terlaris, dan stok menipis.

Lalu:

1. Ubah data jadi Table dengan `Ctrl + T`, supaya data baru ikut terbaca.
2. Buat PivotTable untuk tiap pertanyaan.
3. Pilih grafik sederhana. Garis untuk waktu, batang untuk perbandingan.
4. Tulis judul yang berisi jawaban. "Penjualan turun sejak September" lebih berguna daripada "Grafik Penjualan".

Diagram lingkaran dengan dua belas potong warna-warni sebaiknya dilupakan.

## Kapan Excel sudah tidak cukup?

Kalau filenya dibuka lima orang sekaligus, sering rusak, atau butuh lima menit untuk terbuka, itu tandanya datamu sudah minta rumah sendiri berupa sistem dengan database. Contoh aplikasi dengan dashboard yang pernah kami kerjakan ada di [portofolio](/portfolio).
