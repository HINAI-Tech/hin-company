---
title: 15 Rumus Excel yang Paling Sering Dipakai di Kantor, Lengkap dengan Contoh
date: 2026-12-25
updated: 2026-12-28
category: Tips Digital
excerpt: SUM, IF, VLOOKUP, SUMIFS, sampai XLOOKUP dijelaskan memakai satu tabel penjualan yang sama, supaya kamu paham kapan memakainya.
keywords: rumus excel, rumus excel yang sering dipakai, rumus excel untuk pemula, contoh vlookup, rumus if excel, sumif excel
imageAlt: Ilustrasi lembar kerja berisi tabel penjualan dan rumus SUM, IF, dan VLOOKUP
---
Ada ratusan rumus di Excel. Kabar baiknya, pekerjaan kantor sehari-hari biasanya cukup dengan belasan saja.

Yang bikin sulit bukan menghafal rumusnya, tapi tahu kapan memakainya. Jadi di sini semua rumus dijelaskan dengan **satu tabel yang sama**. Buka Excel atau Google Sheets, salin tabelnya, dan coba sambil membaca.

## Tabel latihan

Ketik tabel ini mulai dari sel A1. Baris pertama adalah judul kolom.

| | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| **1** | Tanggal | Kasir | Barang | Jumlah | Harga | Total |
| **2** | 1 Des | Sari | Kopi | 3 | 15.000 | 45.000 |
| **3** | 1 Des | Budi | Teh | 2 | 8.000 | 16.000 |
| **4** | 2 Des | Sari | Roti | 5 | 12.000 | 60.000 |
| **5** | 2 Des | Budi | Kopi | 4 | 15.000 | 60.000 |
| **6** | 3 Des | Sari | Teh | 6 | 8.000 | 48.000 |

Kolom Total jangan diketik. Isi F2 dengan `=D2*E2`, lalu tarik ke bawah sampai F6. Itulah rumus pertamamu.

## Koma atau titik koma?

Sebelum lanjut, satu hal yang membuat banyak orang frustrasi. Rumus dari internet sering memakai koma, seperti `=IF(A1>5,"Ya","Tidak")`, lalu muncul pesan kesalahan saat disalin.

Penyebabnya pengaturan wilayah komputer. Kalau komputermu memakai format Indonesia, desimalnya koma, sehingga pemisah di dalam rumus menjadi **titik koma**. Tulisan ini memakai titik koma. Kalau rumusnya ditolak, ganti titik koma menjadi koma.

## Rumus untuk menghitung

### 1. SUM: menjumlahkan

`=SUM(F2:F6)`

Hasilnya 229.000, yaitu total seluruh penjualan. Tanda titik dua berarti "dari sampai". Jalan pintasnya: klik sel di bawah angka terakhir, lalu tekan Alt dan tanda sama dengan secara bersamaan.

### 2. AVERAGE: mencari rata-rata

`=AVERAGE(F2:F6)`

Hasilnya 45.800, nilai rata-rata per transaksi. Hati-hati, sel kosong tidak ikut dihitung, tapi sel berisi angka 0 ikut. Bedanya bisa besar.

### 3. MIN dan MAX: nilai terkecil dan terbesar

`=MIN(F2:F6)` menghasilkan 16.000.
`=MAX(F2:F6)` menghasilkan 60.000.

Rumus ini juga berguna untuk memeriksa data. Kalau MAX menunjukkan 6.000.000 padahal harga termahalmu 15.000, berarti ada yang kelebihan mengetik nol.

### 4. COUNTA: menghitung jumlah baris terisi

`=COUNTA(C2:C6)`

Hasilnya 5. COUNTA menghitung semua sel yang ada isinya, termasuk teks. Saudaranya, `COUNT`, hanya menghitung sel berisi angka. Kalau COUNT menghasilkan 0 pada kolom yang tampak berisi angka, itu petunjuk bahwa angkanya tersimpan sebagai teks.

### 5. ROUND: membulatkan

`=ROUND(45833,33;0)` menghasilkan 45.833.
`=ROUND(45833,33;-3)` menghasilkan 46.000.

Angka kedua menentukan jumlah desimal. Nilai minus membulatkan ke puluhan, ratusan, atau ribuan, cocok untuk harga jual. Mengubah tampilan sel menjadi tanpa desimal berbeda dengan ROUND. Tampilan hanya menyembunyikan, sedangkan ROUND benar-benar mengubah nilainya.

## Rumus untuk memilih dan menyaring

### 6. IF: membuat keputusan

`=IF(F2>=50000;"Besar";"Kecil")`

Cara membacanya: kalau F2 paling sedikit 50.000, tulis "Besar", selain itu tulis "Kecil". Untuk F2 yang berisi 45.000, hasilnya "Kecil".

Tiga bagiannya selalu sama: syarat, hasil kalau benar, hasil kalau salah. Teks harus diapit tanda petik, angka tidak perlu.

Contoh yang sering dipakai: `=IF(D2=0;"Habis";"Ada")` untuk stok, atau `=IF(F2>=75;"Lulus";"Remedial")` untuk nilai.

### 7. COUNTIF: menghitung yang memenuhi syarat

`=COUNTIF(C2:C6;"Kopi")`

Hasilnya 2, karena kopi muncul di dua transaksi. Bagian pertama adalah tempat mencari, bagian kedua yang dicari. Huruf besar dan kecil dianggap sama.

### 8. SUMIF: menjumlahkan dengan satu syarat

`=SUMIF(B2:B6;"Sari";F2:F6)`

Hasilnya 153.000, total penjualan Sari. Urutannya: kolom yang diperiksa, syaratnya, lalu kolom yang dijumlahkan.

Daripada mengetik nama di dalam rumus, lebih enak merujuk ke sel. Tulis "Sari" di H2, lalu pakai `=SUMIF(B2:B6;H2;F2:F6)`. Ganti isi H2 menjadi "Budi", hasilnya langsung berubah menjadi 76.000.

### 9. SUMIFS: menjumlahkan dengan beberapa syarat

`=SUMIFS(F2:F6;B2:B6;"Sari";C2:C6;"Kopi")`

Hasilnya 45.000, penjualan kopi oleh Sari. Perhatikan urutannya berbeda dari SUMIF: kolom yang dijumlahkan ada **di depan**. Banyak kesalahan terjadi di sini.

Kalau sering bingung, pakai SUMIFS untuk semuanya, termasuk yang syaratnya cuma satu. Kamu hanya perlu mengingat satu urutan.

## Rumus untuk mencari data

![Cara kerja VLOOKUP: mencari ke bawah lalu mengambil ke samping](/blog-img/rumus-excel-yang-sering-dipakai-1.webp)

Buat tabel harga kecil di sel I1 sampai J4: kolom I berisi nama barang, kolom J berisi harga.

| | I | J |
|---|---|---|
| **1** | Barang | Harga |
| **2** | Kopi | 15.000 |
| **3** | Teh | 8.000 |
| **4** | Roti | 12.000 |

### 10. VLOOKUP: mengambil data dari tabel lain

`=VLOOKUP(C2;$I$2:$J$4;2;FALSE)`

Hasilnya 15.000. Empat bagiannya:

1. **Yang dicari:** isi C2, yaitu Kopi.
2. **Tabel tempat mencari:** I2 sampai J4. Kolom pertamanya harus berisi hal yang dicari.
3. **Kolom keberapa yang diambil:** kolom ke-2, yaitu harga.
4. **FALSE:** hanya terima yang sama persis.

Jangan menghilangkan FALSE. Tanpa itu, Excel mencari yang "mendekati" dan bisa memberi harga yang salah tanpa memperingatkanmu.

Tanda dolar mengunci alamat supaya tidak bergeser saat rumus ditarik ke bawah. Tekan F4 saat kursor berada di alamat sel untuk memunculkannya. Lupa mengunci tabel adalah alasan paling umum VLOOKUP berhasil di baris pertama lalu gagal di baris berikutnya.

### 11. XLOOKUP: penerus VLOOKUP

`=XLOOKUP(C2;$I$2:$I$4;$J$2:$J$4;"Tidak ada")`

Lebih mudah dibaca: cari C2 di kolom I, ambil dari kolom J, dan kalau tidak ketemu tulis "Tidak ada". Kolom yang diambil boleh berada di sebelah kiri, hal yang tidak bisa dilakukan VLOOKUP.

XLOOKUP tersedia di Microsoft 365, Excel 2021 ke atas, dan Google Sheets. Kalau berkasmu akan dibuka di komputer dengan Excel lama, tetap pakai VLOOKUP.

### 12. IFERROR: mengganti pesan kesalahan

`=IFERROR(VLOOKUP(C2;$I$2:$J$4;2;FALSE);"Cek nama barang")`

Kalau pencarian gagal, yang muncul bukan `#N/A` melainkan pesanmu sendiri. Pasang IFERROR **setelah** rumusnya terbukti benar. Kalau dipasang dari awal, kesalahan yang sebenarnya ikut tersembunyi.

## Rumus untuk merapikan teks

### 13. TRIM: membuang spasi berlebih

`=TRIM(C2)`

Kata "Kopi" dan "Kopi " dengan spasi di belakang tampak sama di mata, tapi berbeda bagi Excel. Inilah penyebab VLOOKUP tidak menemukan data yang jelas-jelas ada. TRIM membuang spasi di depan, di belakang, dan spasi ganda di tengah.

Untuk merapikan data yang lebih kacau, ikuti langkah di tulisan [merapikan data Excel sebelum membuat dashboard](/blog/rapikan-data-excel-sebelum-dashboard).

### 14. LEFT, MID, dan RIGHT: memotong teks

Misalkan ada kode barang `MKN-2026-014` di sel L2.

`=LEFT(L2;3)` menghasilkan MKN.
`=MID(L2;5;4)` menghasilkan 2026, artinya mulai dari huruf kelima, ambil empat huruf.
`=RIGHT(L2;3)` menghasilkan 014.

Untuk menggabungkan teks, pakai tanda dan: `=B2&" menjual "&C2` menghasilkan "Sari menjual Kopi".

## Rumus untuk tanggal

### 15. TODAY: tanggal hari ini

`=TODAY()`

Tanda kurungnya tetap ditulis walaupun kosong. Tanggalnya berubah sendiri setiap hari, jadi jangan dipakai untuk mencatat tanggal transaksi. Untuk itu, tekan Ctrl dan titik koma supaya tanggalnya menetap.

Kegunaan terbaiknya adalah menghitung selisih hari. Kalau tanggal jatuh tempo ada di M2, `=M2-TODAY()` memberi tahu tinggal berapa hari lagi. Hasil minus berarti sudah lewat. Gabungkan dengan IF:

`=IF(M2<TODAY();"Lewat tempo";"Aman")`

Untuk mencari umur atau masa kerja dalam tahun, ada `=DATEDIF(M2;TODAY();"Y")`. Rumus ini bekerja, meskipun tidak muncul dalam saran saat kamu mengetik.

## Membaca pesan kesalahan

Pesan kesalahan sebenarnya petunjuk. Begini artinya:

| Pesan | Arti | Yang dicek |
|---|---|---|
| `#N/A` | Data yang dicari tidak ditemukan | Ejaan, spasi berlebih |
| `#DIV/0!` | Membagi dengan nol atau sel kosong | Isi sel pembagi |
| `#VALUE!` | Jenis data tidak cocok | Angka tersimpan sebagai teks |
| `#REF!` | Sel yang dirujuk sudah dihapus | Batalkan penghapusan dengan Ctrl+Z |
| `#NAME?` | Nama rumus tidak dikenal | Salah ketik, kurang tanda petik |
| `#####` | Kolom terlalu sempit | Lebarkan kolom, datanya tidak rusak |

## Contoh gabungan: laporan harian sederhana

Sekarang rangkai semuanya. Buat lembar baru bernama Laporan, lalu isi seperti ini:

| Yang ingin diketahui | Rumus | Hasil |
|---|---|---|
| Total penjualan | `=SUM(F2:F6)` | 229.000 |
| Jumlah transaksi | `=COUNTA(C2:C6)` | 5 |
| Rata-rata per transaksi | `=AVERAGE(F2:F6)` | 45.800 |
| Penjualan Sari | `=SUMIF(B2:B6;"Sari";F2:F6)` | 153.000 |
| Penjualan Budi | `=SUMIF(B2:B6;"Budi";F2:F6)` | 76.000 |
| Jumlah kopi terjual | `=SUMIF(C2:C6;"Kopi";D2:D6)` | 7 |

Kalau laporannya di lembar lain, tambahkan nama lembar di depan alamat, misalnya `=SUM(Data!F2:F6)`.

Selalu cek silang. Penjualan Sari ditambah Budi harus sama dengan total: 153.000 + 76.000 = 229.000. Kalau tidak cocok, ada nama yang salah ketik.

## Kebiasaan yang menghindarkanmu dari masalah

**Jangan menaruh angka di dalam rumus.** Daripada `=F2*0,1` untuk komisi, tulis 10% di satu sel dan rujuk selnya. Saat komisinya berubah, kamu cukup mengganti satu tempat.

**Satu baris untuk satu kejadian.** Jangan menggabungkan sel di tengah data dan jangan menyisipkan baris kosong sebagai pemanis. Rumus dan filter jadi kacau.

**Jadikan tabel.** Blok datanya, tekan Ctrl+T. Rumus akan ikut memanjang saat ada baris baru, sehingga kamu tidak perlu memperbaiki alamat.

**Simpan salinan sebelum mengubah besar-besaran.** Beri tanggal pada nama berkasnya.

**Uji dengan data kecil.** Sebelum menerapkan ke lima ribu baris, coba di lima baris yang jawabannya bisa kamu hitung di kepala.

## Kalau rumusnya sudah benar tapi hasilnya aneh

Pernah menjumlahkan kolom dan hasilnya 0, padahal angkanya terlihat jelas? Hampir selalu penyebabnya salah satu dari ini.

**Angka tersimpan sebagai teks.** Cirinya rata kiri dan kadang ada segitiga hijau kecil di pojok sel. Ini sering terjadi pada data yang disalin dari website atau aplikasi lain. Blok kolomnya, klik tanda peringatan yang muncul, lalu pilih ubah menjadi angka. Bisa juga dengan membuat kolom baru berisi `=VALUE(TRIM(F2))`.

**Titik dan koma tertukar.** Di format Indonesia, 15.000 berarti lima belas ribu. Di format Amerika, 15.000 berarti lima belas. Saat menerima berkas dari luar, periksa satu angka yang kamu tahu nilainya.

**Tanggal terbaca terbalik.** 03/04 bisa berarti 3 April atau 4 Maret. Untuk berkas yang dipakai banyak orang, tampilkan nama bulannya, misalnya 3 Apr 2026, supaya tidak ada yang salah baca.

**Perhitungan otomatis dimatikan.** Kalau hasilnya tidak berubah setelah data diganti, buka tab Formulas, pilih Calculation Options, dan pastikan Automatic yang aktif.

## Rumus atau PivotTable?

Untuk merangkum data yang banyak, rumus bukan satu-satunya jalan. PivotTable bisa membuat ringkasan tanpa mengetik rumus sama sekali.

Cobalah dengan tabel latihan tadi. Klik salah satu selnya, pilih Insert, lalu PivotTable. Seret **Kasir** ke bagian Rows dan **Total** ke bagian Values. Dalam hitungan detik muncul penjualan Sari 153.000 dan Budi 76.000. Seret **Barang** ke Columns, dan kamu mendapat rincian per barang.

Kapan memakai yang mana?

| Kebutuhan | Lebih cocok |
|---|---|
| Laporan dengan bentuk tetap setiap bulan | Rumus SUMIFS |
| Menjelajah data dari berbagai sisi | PivotTable |
| Mengambil harga atau nama dari tabel lain | XLOOKUP atau VLOOKUP |
| Menandai baris tertentu | IF, atau Conditional Formatting |

Satu hal yang perlu diingat: PivotTable tidak memperbarui diri setelah datanya berubah. Klik kanan, lalu pilih Refresh.

## Tombol yang menghemat waktu

- **Ctrl + panah** melompat ke ujung data.
- **Ctrl + Shift + panah** memblok sampai ujung data.
- **Alt + Enter** membuat baris baru di dalam satu sel.
- **Ctrl + Shift + L** memasang atau mencabut filter.
- **F2** membuka isi sel untuk disunting.
- **Ctrl + `** menampilkan semua rumus di lembar itu, berguna untuk memeriksa berkas buatan orang lain.

## Menggabungkan beberapa syarat dengan AND dan OR

IF hanya memeriksa satu syarat. Kalau butuh lebih, selipkan AND atau OR di dalamnya.

`=IF(AND(F2>=50000;B2="Sari");"Bonus";"-")` memberi bonus hanya kalau kedua syarat terpenuhi.
`=IF(OR(C2="Kopi";C2="Teh");"Minuman";"Makanan")` cukup salah satunya yang benar.

Pada tabel latihan, rumus pertama menghasilkan "Bonus" di baris 4 saja. Baris 5 nilainya juga 60.000, tapi kasirnya Budi.

Untuk nilai bertingkat, seperti A, B, C, dan D, pakai IFS supaya tidak perlu menumpuk IF:

`=IFS(F2>=85;"A";F2>=70;"B";F2>=55;"C";TRUE;"D")`

Excel memeriksa dari kiri dan berhenti di syarat pertama yang benar, jadi urutkan dari nilai tertinggi. Bagian `TRUE` di akhir berarti "selain itu semua". IFS tersedia di Excel 2019 ke atas, Microsoft 365, dan Google Sheets.

## Menjaga berkas supaya tidak rusak oleh orang lain

Rumus yang sudah susah payah dibuat sering hilang karena seseorang tidak sengaja mengetik di atasnya. Tiga cara mencegahnya:

- **Validasi data.** Di tab Data, batasi isi kolom Kasir hanya pada nama yang terdaftar. Salah ketik langsung ditolak.
- **Kunci sel.** Buka kunci pada sel yang boleh diisi, lalu aktifkan Protect Sheet di tab Review.
- **Bedakan warnanya.** Misalnya biru untuk sel yang diisi manusia, hitam untuk hasil rumus. Kebiasaan ini membuat siapa pun langsung tahu mana yang boleh disentuh.

## Pertanyaan yang sering muncul

**Apakah rumus ini berlaku di Google Sheets?**
Ya, semuanya. Nama dan cara menulisnya sama. Jalan pintas keyboard-nya saja yang kadang berbeda.

**Mana yang harus dipelajari dulu?**
SUM, IF, SUMIFS, lalu VLOOKUP atau XLOOKUP. Empat itu sudah menutup sebagian besar kebutuhan kantor.

**Kenapa rumusnya tampil sebagai tulisan, bukan hasil?**
Biasanya format selnya Text. Ubah menjadi General, klik dua kali selnya, lalu tekan Enter. Bisa juga karena ada spasi atau tanda petik sebelum tanda sama dengan.

**Boleh meminta AI membuatkan rumus?**
Boleh, dan sering membantu. Jelaskan susunan kolommu, sebutkan memakai titik koma, lalu uji hasilnya di data kecil. Cara menulis permintaan yang jelas ada di panduan [membuat prompt AI](/blog/cara-membuat-prompt-ai).

**Kapan sebaiknya berhenti memakai Excel?**
Saat berkasnya dipakai banyak orang bersamaan, sering bentrok, atau satu kesalahan ketik bisa merusak laporan. Biasanya itu tanda prosesnya butuh aplikasi, bukan rumus yang lebih rumit.

## Latihan lima belas menit

Tambahkan lima baris transaksi baru ke tabel di atas dengan kasir ketiga bernama Tono. Lalu jawab tiga pertanyaan memakai rumus: siapa yang penjualannya paling besar, barang apa yang paling banyak terjual, dan berapa rata-rata transaksi Tono.

Kalau ketiganya terjawab tanpa menghitung manual, kamu sudah menguasai rumus yang paling banyak dipakai di kantor.
