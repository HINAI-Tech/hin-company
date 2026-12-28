---
title: Belajar Coding untuk Pemula: Mulai dari Mana, Bahasa Apa, dan Rencana 90 Hari
date: 2026-12-27
updated: 2026-12-28
category: Pembuatan Aplikasi
excerpt: Bingung memilih bahasa pemrograman? Tentukan dari hal yang ingin kamu buat, lalu ikuti rencana 90 hari yang realistis dan gratis.
keywords: belajar coding untuk pemula, cara belajar coding, bahasa pemrograman untuk pemula, belajar pemrograman dari nol, belajar coding gratis
imageAlt: Ilustrasi layar editor kode dengan tiga jalur belajar: website, data, dan aplikasi
---
Kamu membuka YouTube, mengetik "belajar coding", dan mendapat ratusan video. Satu orang bilang mulai dari Python. Yang lain bilang JavaScript. Yang ketiga bilang keduanya sudah ketinggalan zaman. Dua jam kemudian, kamu belum menulis satu baris pun.

Memilih bahasa memang terasa seperti keputusan besar. Sebenarnya tidak. Bahasa kedua jauh lebih mudah dipelajari daripada yang pertama, karena cara berpikirnya sama. Yang menentukan berhasil atau tidak adalah apakah kamu masih menulis kode di minggu keenam.

Tulisan ini membantumu memulai hari ini dan tetap berjalan sampai punya sesuatu yang bisa ditunjukkan.

## Coding itu sebenarnya apa?

Coding adalah menulis perintah yang sangat jelas supaya komputer mengerjakannya. Komputer cepat, tapi tidak pernah menebak maksudmu.

Bayangkan menyuruh orang membuat teh, tapi orang itu menuruti kata-katamu secara harfiah. "Masukkan teh ke gelas" akan menghasilkan satu kotak teh di dalam gelas. Kamu harus bilang: ambil satu kantong, buka bungkusnya, masukkan, tuang air panas 200 ml, tunggu tiga menit.

Kemampuan memecah pekerjaan menjadi langkah kecil inilah inti dari pemrograman. Bahasanya hanya alat untuk menuliskannya.

## Perlukah pintar matematika?

Untuk kebanyakan pekerjaan, cukup penjumlahan, perkalian, persen, dan logika "kalau begini, maka begitu".

Matematika yang lebih dalam dibutuhkan di bidang tertentu, seperti game 3D, machine learning, dan grafik komputer. Itu bisa dipelajari nanti, saat kamu memang memerlukannya.

Yang lebih penting justru kesabaran membaca pesan kesalahan. Programmer berpengalaman pun menghabiskan banyak waktunya mencari kenapa sesuatu tidak jalan.

## Tentukan dulu apa yang ingin dibuat

Jangan mulai dari bahasa. Mulai dari hal yang ingin kamu lihat jadi.

![Memilih jalur belajar dari hal yang ingin dibuat](/blog-img/belajar-coding-untuk-pemula-1.webp)

| Ingin membuat | Mulai dari | Lalu |
|---|---|---|
| Website dan aplikasi web | HTML, CSS | JavaScript |
| Mengolah data, otomatisasi, AI | Python | Pustaka seperti pandas |
| Aplikasi Android | Kotlin | Android Studio |
| Aplikasi iPhone | Swift | Xcode, perlu Mac |
| Game | GDScript di Godot, atau C# di Unity | Desain level |

Masih bingung? Ambil salah satu dari dua pilihan ini:

- **Suka melihat hasil langsung di layar?** Pilih HTML, CSS, dan JavaScript. Kamu hanya butuh browser dan editor teks.
- **Suka angka, data, atau mengotomatiskan pekerjaan membosankan?** Pilih Python. Tulisannya paling mirip bahasa manusia.

Setelah memilih, **jangan berganti selama 90 hari**. Rumput di jalur sebelah akan selalu tampak lebih hijau, terutama saat kamu mentok.

## Yang perlu disiapkan

**Laptop.** Tidak harus baru. Untuk web dan Python, laptop dengan RAM 4 GB masih bisa dipakai, walaupun 8 GB lebih nyaman. Android Studio lebih berat, sebaiknya 16 GB.

**Editor kode.** Visual Studio Code gratis dan tersedia untuk Windows, Mac, dan Linux.

**Belum punya laptop?** Kamu tetap bisa mempelajari dasarnya di ponsel melalui situs latihan interaktif. Untuk mengerjakan proyek, papan ketik sungguhan akan sangat terasa bedanya. Coba lab komputer sekolah atau perpustakaan.

## Baris pertamamu

### Jalur web

Buat berkas bernama `halo.html`, isi dengan baris ini, simpan, lalu klik dua kali untuk membukanya di browser:

`<h1>Halo, ini website pertamaku</h1>`

Ganti tulisannya, simpan, lalu muat ulang. Kamu baru saja membuat halaman web.

### Jalur Python

Pasang Python dari python.org, atau pakai Google Colab supaya tidak perlu memasang apa pun. Ketik:

`nama = input("Siapa namamu? ")`
`print("Halo,", nama)`

Jalankan, isi namamu, dan komputer menyapamu balik.

Kelihatannya sepele, tapi di dua baris itu sudah ada tiga konsep besar: menerima masukan, menyimpannya, dan menampilkan hasil.

## Enam konsep yang ada di semua bahasa

Kuasai ini, dan bahasa apa pun akan terasa akrab.

**Variabel** adalah kotak berlabel untuk menyimpan sesuatu.
`harga = 15000`

**Tipe data** menentukan jenis isinya: angka, teks, atau benar-salah. Angka 5 dan teks "5" berbeda. Menjumlahkan dua teks "5" menghasilkan "55", bukan 10.

**Percabangan** membuat program mengambil keputusan.
`print("Gratis ongkir" if harga >= 100000 else "Ongkir normal")`

**Perulangan** mengerjakan hal yang sama berkali-kali.
`for i in range(1, 6): print("Baris ke", i)`

**Fungsi** adalah kumpulan perintah yang diberi nama supaya bisa dipakai ulang.
`def total(harga, jumlah): return harga * jumlah`

**Daftar** menyimpan banyak hal sekaligus.
`menu = ["kopi", "teh", "roti"]`

Tidak perlu hafal penulisannya. Programmer sungguhan pun masih sering membuka dokumentasi. Yang penting tahu bahwa konsepnya ada dan kapan dipakai.

## Rencana 90 hari

Hitungannya 45 menit sehari, lima hari seminggu. Kalau waktumu lebih sedikit, perpanjang harinya, jangan padatkan materinya.

### Hari 1 sampai 30: dasar

| Minggu | Target | Bukti selesai |
|---|---|---|
| 1 | Menyiapkan alat, menjalankan contoh | Programmu tampil di layar |
| 2 | Variabel, tipe data, percabangan | Penghitung diskon sederhana |
| 3 | Perulangan dan daftar | Daftar belanja yang bisa dijumlahkan |
| 4 | Fungsi, lalu mengulang yang belum paham | Menulis ulang proyek minggu 2 tanpa melihat |

### Hari 31 sampai 60: proyek kecil

Berhenti menonton tutorial panjang. Bangun tiga hal kecil, masing-masing sekitar seminggu lebih. Contoh untuk jalur web: halaman profil, kalkulator HPP, dan daftar tugas yang tersimpan di browser. Contoh untuk Python: pengganti nama berkas massal, pencatat pengeluaran, dan pengolah data penjualan dari berkas CSV.

Pilih yang benar-benar akan kamu pakai. Kebutuhan sendiri adalah bahan bakar terbaik.

### Hari 61 sampai 90: satu proyek yang ditunjukkan

Kerjakan satu proyek sampai bisa dipakai orang lain. Tidak perlu besar, tapi harus selesai. Minta dua orang mencobanya tanpa kamu bantu, lalu perbaiki bagian yang membuat mereka bingung.

Simpan kodenya di GitHub dengan penjelasan singkat: untuk apa, cara memakainya, dan apa yang kamu pelajari.

Kalau proyeknya aplikasi ponsel, gambaran tahap selanjutnya ada di [tahapan membuat aplikasi Android](/blog/tahapan-membuat-aplikasi-android).

## Cara belajar yang membuat ilmunya menetap

**Ketik sendiri, jangan menyalin.** Jarimu akan membuat salah ketik, dan dari situ kamu belajar membaca kesalahan.

**Ubah contohnya.** Setelah kodenya jalan, ganti sesuatu dan tebak hasilnya sebelum dijalankan. Tebakan yang salah adalah pelajaran terbaik hari itu.

**Tutup tutorialnya, lalu bangun ulang.** Kalau tidak bisa, berarti kamu baru menonton, belum belajar.

**Tulis catatan dengan kata sendiri.** Satu kalimat untuk setiap hal baru sudah cukup.

**Berhenti di tengah, bukan di akhir.** Sisakan satu hal mudah untuk besok supaya memulainya ringan.

Menonton tutorial terus-menerus tanpa pernah membuat apa pun punya julukan: *tutorial hell*. Tandanya kamu merasa paham saat menonton, tapi kosong saat membuka editor sendiri. Obatnya cuma satu, yaitu membangun sesuatu yang kecil dan jelek.

## Bertemu pesan kesalahan

Pesan merah di layar bukan tanda kamu bodoh. Itu petunjuk yang cukup jujur.

1. Baca baris terakhir. Biasanya di sana jenis kesalahannya.
2. Cari nomor barisnya, lalu lihat baris itu dan satu baris di atasnya.
3. Periksa yang sepele dulu: tanda kutip, kurung, titik dua, dan huruf besar kecil.
4. Tampilkan isi variabelnya dengan `print` untuk memastikan isinya sesuai dugaan.
5. Salin pesannya ke mesin pencari. Hampir pasti orang lain pernah mengalaminya.

Kalau sudah 30 menit dan masih mentok, istirahatlah atau jelaskan masalahnya keras-keras kepada seseorang. Bahkan kepada boneka di meja. Banyak jawaban muncul saat kita terpaksa menjelaskannya pelan-pelan.

## Bolehkah belajar memakai AI?

Boleh, dan bisa sangat membantu, asalkan perannya guru, bukan joki.

| Baik untuk belajar | Merugikan belajar |
|---|---|
| "Jelaskan kesalahan ini dengan bahasa sederhana" | "Kerjakan tugas ini" |
| "Beri petunjuk, jangan jawabannya" | Menempel kode yang tidak kamu mengerti |
| "Buatkan lima soal latihan tentang perulangan" | Melewati latihan karena AI bisa |

Aturan sederhananya: jangan memakai kode yang tidak bisa kamu jelaskan. AI juga bisa salah dengan nada sangat yakin, jadi selalu jalankan dan periksa. Cara belajar bersama AI secara umum dibahas di [tulisan ini](/blog/belajar-dengan-ai-tanpa-menyontek).

Lalu, masih perlukah belajar coding kalau AI bisa menulis kode? Menurut kami masih. Seseorang tetap harus tahu apa yang diminta, apakah hasilnya benar, dan apa yang terjadi saat ada yang rusak. Yang berkurang adalah pekerjaan mengetik, bukan pekerjaan berpikir.

## Tempat belajar gratis

- **MDN Web Docs** untuk HTML, CSS, dan JavaScript. Lengkap dan rapi.
- **freeCodeCamp** dengan latihan langsung di browser.
- **Dokumentasi resmi Python**, yang punya bagian tutorial untuk pemula.
- **CS50** dari Harvard di internet, untuk dasar ilmu komputer yang kuat.

Pilih satu sumber utama saja. Lima kursus yang masing-masing diselesaikan sepuluh persen tidak setara dengan satu kursus yang tuntas.

Sebagian besar bahan terbaik berbahasa Inggris. Kalau belum lancar, pakai penerjemah di browser untuk teksnya, tapi biarkan istilah seperti *function* dan *loop* apa adanya karena akan kamu temui di mana-mana.

## Istilah yang akan sering kamu dengar

Setiap bidang punya bahasanya sendiri. Sepuluh kata ini cukup untuk mengikuti kebanyakan pembicaraan:

| Istilah | Artinya |
|---|---|
| Frontend | Bagian yang dilihat dan disentuh pengguna |
| Backend | Bagian di server yang mengolah dan menyimpan data |
| Database | Tempat menyimpan data secara teratur |
| API | Pintu resmi supaya dua program bisa bertukar data |
| Library | Kumpulan kode siap pakai buatan orang lain |
| Framework | Kerangka yang mengatur cara membangun aplikasi |
| Bug | Kesalahan dalam program |
| Debugging | Mencari dan memperbaiki kesalahan itu |
| Git | Alat pencatat riwayat perubahan kode |
| Deploy | Memasang program supaya bisa dipakai orang lain |

Tidak perlu menghafalnya hari ini. Simpan saja, dan kembali ke sini saat bertemu salah satunya. Dari semua itu, Git layak dipelajari paling awal, kira-kira di minggu kelima, karena ia menyelamatkanmu ketika perubahan hari ini merusak semua yang sudah jalan kemarin.

## Kesalahan yang sering terjadi

**Berganti bahasa setiap dua minggu.** Kamu akan terus mengulang bab pertama.

**Memulai dengan proyek raksasa.** "Aplikasi seperti Gojek" dibuat oleh ratusan orang. Mulailah dari pencatat uang jajan.

**Belajar delapan jam di hari Sabtu, lalu berhenti dua minggu.** Sedikit tapi sering lebih menempel.

**Membandingkan diri dengan orang di media sosial.** Yang tampil hanya hasil akhirnya, bukan ratusan malam sebelumnya.

**Mengabaikan dasar demi kerangka kerja populer.** React lebih mudah dipahami setelah JavaScript-nya nyaman.

## Setelah bisa, bisa jadi apa?

Kemampuan ini berguna meski kamu tidak menjadi programmer. Staf administrasi bisa mengotomatiskan laporan. Guru bisa membuat kuis sendiri. Pemilik toko bisa memahami apa yang ditawarkan vendor.

Kalau ingin serius sebagai karier, pilihannya antara lain pengembang web, pengembang aplikasi, analis data, penguji perangkat lunak, dan keamanan siber. Untuk melamar, proyek yang selesai dan bisa dijelaskan biasanya lebih meyakinkan daripada tumpukan sertifikat. Cara menuliskannya ada di [panduan CV ATS](/blog/cara-membuat-cv-ats-friendly).

## Contoh proyek pertama: penghitung diskon

Supaya terbayang, begini cara memecah satu proyek kecil sebelum menulis kodenya.

**Yang diinginkan:** pengguna memasukkan harga dan persen diskon, lalu program menampilkan harga akhir.

**Langkahnya dalam bahasa sehari-hari:**

1. Tanyakan harga.
2. Tanyakan persen diskon.
3. Hitung potongannya: harga dikali persen, dibagi seratus.
4. Kurangi harga dengan potongan.
5. Tampilkan hasilnya.

**Langkahnya dalam Python:**

`harga = int(input("Harga: "))`
`diskon = int(input("Diskon (%): "))`
`potongan = harga * diskon / 100`
`print("Bayar:", harga - potongan)`

Empat baris, dan sudah berguna. Coba dengan harga 80000 dan diskon 25. Hasilnya harus 60000.

Sekarang ganggu programnya. Apa yang terjadi kalau diskon diisi 150? Kalau harga diisi "delapan puluh ribu"? Kalau dikosongkan? Setiap gangguan memberimu hal baru untuk dipelajari: memeriksa masukan, menolak angka yang tidak masuk akal, dan memberi pesan yang ramah.

Cara berpikir inilah yang membedakan orang yang bisa menyalin kode dengan orang yang bisa membuat program: tulis langkahnya dulu, buat versi paling sederhana, lalu coba merusaknya.

## Mengatasi rasa ingin berhenti

Hampir semua orang yang belajar coding melewati titik ini, biasanya sekitar minggu ketiga sampai keenam. Dasar-dasarnya sudah tidak baru lagi, tapi kemampuan membuat sesuatu yang keren belum datang.

Beberapa hal yang membantu:

- **Turunkan targetnya, jangan hentikan.** Di hari yang berat, cukup buka editor dan ubah satu baris. Rantainya tidak putus.
- **Buka kode lamamu.** Lihat yang kamu tulis di minggu pertama. Kamu akan tersenyum, dan sadar sudah sejauh apa.
- **Cari satu teman.** Tidak harus sama tingkatnya. Cukup saling mengirim kabar setiap Jumat tentang apa yang dibuat minggu itu.
- **Ceritakan ke orang rumah.** Menunjukkan kalkulator buatanmu ke ibu terasa sederhana, tapi semangatnya bertahan lama.

Kalau setelah 90 hari ternyata kamu tidak menikmatinya, itu juga jawaban yang berharga. Kamu tetap pulang dengan kemampuan berpikir runtut dan pemahaman tentang cara kerja aplikasi yang kamu pakai setiap hari.

## Pertanyaan yang sering muncul

**Umur berapa paling telat untuk mulai?**
Tidak ada batasnya. Orang dewasa malah punya kelebihan: tahu masalah nyata yang ingin diselesaikan.

**Berapa lama sampai bisa bekerja?**
Sangat bergantung pada waktu latihan dan bidangnya. Banyak yang butuh enam bulan sampai lebih dari setahun. Curigai siapa pun yang menjanjikan gaji besar dalam hitungan minggu.

**Perlu kuliah informatika?**
Tidak selalu, tapi kuliah memberi dasar yang kuat dan jaringan pertemanan. Belajar mandiri menuntut disiplin yang lebih besar.

**Kursus berbayar layak dibeli?**
Layak kalau yang kamu butuhkan adalah pembimbing dan tenggat. Untuk materinya saja, yang gratis sudah sangat cukup. Selesaikan 30 hari pertama dulu sebelum membayar.

**Anak SD boleh belajar coding?**
Boleh. Scratch cocok karena memakai balok warna-warni, bukan ketikan.

## Lima belas menit pertamamu

Jangan menutup halaman ini lalu mencari video lagi. Buka editor teks, buat berkas `halo.html`, dan ketik baris yang tadi. Ganti kalimatnya dengan namamu. Kalau sudah tampil di browser, kamu resmi memulai. Besok, tambahkan satu paragraf.
