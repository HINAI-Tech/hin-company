---
title: Akurasi 99% Bisa Menipu: Memahami Model Machine Learning Pakai Contoh Spam
date: 2026-12-19
updated: 2026-12-24
category: AI & Data
excerpt: Model dengan akurasi tinggi belum tentu berguna. Kita pakai kotak masuk email untuk memahami akurasi, presisi, dan recall tanpa rumus yang bikin pusing.
keywords: confusion matrix, presisi dan recall, akurasi machine learning
imageAlt: Ilustrasi confusion matrix sederhana dengan contoh email spam dan bukan spam
---
Bayangkan ada yang menawarkan alat pendeteksi penyakit langka dengan akurasi 99%. Kedengarannya hebat.

Lalu kamu cek cara kerjanya. Ternyata alat itu selalu menjawab "sehat" ke semua orang. Karena yang sakit cuma 1 dari 100, jawabannya benar 99 kali. Akurasinya memang 99%. Gunanya nol.

Itulah kenapa orang data tidak berhenti di kata akurasi.

## Pakai contoh yang lebih santai: email

Misalnya ada 100 email. Yang benar-benar spam 20, sisanya 80 email biasa. Model kita menandai 18 email sebagai spam, dan dari 18 itu yang memang spam ada 15.

Kalau disusun dalam tabel, namanya **confusion matrix**:

| | Ditebak spam | Ditebak bukan |
|---|---|---|
| **Sebenarnya spam** | 15 | 5 |
| **Sebenarnya bukan** | 3 | 77 |

Empat kotak itu menceritakan semuanya:

- **15** spam tertangkap. Bagus.
- **5** spam lolos ke kotak masuk. Mengganggu.
- **3** email penting masuk folder spam. Ini yang bikin panik.
- **77** email biasa aman.

## Tiga angka, tiga pertanyaan

**Akurasi: secara keseluruhan, berapa yang benar?**
(15 + 77) ÷ 100 = **92%**

**Presisi: waktu model bilang "ini spam", seberapa bisa dipercaya?**
15 ÷ 18 = **83%**

**Recall: dari semua spam yang ada, berapa yang tertangkap?**
15 ÷ 20 = **75%**

Akurasinya 92% dan terdengar mantap. Tapi seperempat spam masih lolos. Kalau cuma melihat satu angka, kamu tidak akan tahu.

Sebagai pembanding, model malas yang selalu menjawab "bukan spam" akan mendapat akurasi 80% di data ini, dengan recall 0%.

## Presisi atau recall, pilih mana?

Tergantung kesalahan mana yang lebih mahal.

**Filter spam** mementingkan presisi. Satu spam lolos cuma menyebalkan. Satu tawaran kerja masuk folder spam bisa bikin menyesal.

**Skrining penyakit** mementingkan recall. Lebih baik ada orang sehat yang diperiksa ulang daripada ada yang sakit dipulangkan.

**Deteksi transaksi mencurigakan** ada di tengah. Terlalu longgar, uang hilang. Terlalu galak, pelanggan marah karena kartunya diblokir waktu belanja bulanan.

Kalau butuh satu angka yang menyeimbangkan keduanya, ada F1-score. Di contoh ini nilainya sekitar 0,79.

## Pertanyaan untuk siapa pun yang menawarkan "AI akurasi 99%"

1. Datanya seimbang tidak? Berapa persen kasus positifnya?
2. Boleh lihat confusion matrix-nya?
3. Diuji pakai data yang belum pernah dilihat model, kan?
4. Datanya mirip kondisi di tempat saya?

Kalau pertanyaan kedua dijawab dengan mengalihkan pembicaraan, kamu sudah dapat jawabannya.

## Mengubah ambang batas

Model biasanya tidak langsung menjawab ya atau tidak. Ia memberi nilai kemungkinan, misalnya 0,72 spam. Kita yang menentukan di angka berapa sebuah email dianggap spam.

![Dampak menurunkan dan menaikkan ambang batas model klasifikasi](/blog-img/akurasi-99-persen-bisa-menipu-1.webp)

Tidak ada ambang yang benar untuk semua keadaan. Filter spam kantor hukum sebaiknya hati-hati karena satu email klien yang hilang bisa berakibat besar. Filter komentar blog bisa lebih galak.

## Data yang bocor tanpa disadari

Akurasi yang terlalu bagus sering bukan kabar gembira. Kemungkinan jawabannya ikut masuk ke data latihan.

Contoh klasik: model memprediksi pasien yang akan dirawat inap dengan akurasi hampir sempurna. Ternyata salah satu kolomnya adalah nomor kamar. Tentu saja yang punya nomor kamar dirawat inap.

Pertanyaan yang perlu diajukan untuk setiap kolom: apakah informasi ini sudah tersedia pada saat prediksi dibuat? Kalau belum, keluarkan.

## Cara menuliskannya di laporan

Alih-alih "model menghasilkan akurasi 92% sehingga dapat disimpulkan sangat baik", coba begini:

> Model mendeteksi 15 dari 20 email spam (recall 75%). Dari 18 email yang ditandai, 3 di antaranya email biasa (presisi 83%). Spam yang lolos umumnya berupa pesan pendek tanpa tautan. Penambahan contoh jenis tersebut dapat dicoba pada penelitian berikutnya.

Kalimatnya lebih panjang, tapi pembaca tahu apa yang bisa dan belum bisa dilakukan model itu. Dosen penguji biasanya lebih menghargai penjelasan semacam ini daripada angka yang diberi huruf tebal.

## Penutup buat yang sedang skripsi

Jangan hanya menulis akurasi di Bab IV. Tampilkan confusion matrix, lalu ceritakan kesalahan apa yang paling sering terjadi dan kenapa. Bagian itu yang menunjukkan kamu paham, bukan cuma menjalankan kode.

Mau mendalami dasarnya dulu? Mulai dari [mengenal AI, machine learning, dan deep learning](/blog/mengenal-artificial-intelligence-machine-learning-deep-learning).
