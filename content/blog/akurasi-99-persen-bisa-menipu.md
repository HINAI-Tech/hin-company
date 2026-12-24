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

## Penutup buat yang sedang skripsi

Jangan hanya menulis akurasi di Bab IV. Tampilkan confusion matrix, lalu ceritakan kesalahan apa yang paling sering terjadi dan kenapa. Bagian itu yang menunjukkan kamu paham, bukan cuma menjalankan kode.

Mau mendalami dasarnya dulu? Mulai dari [mengenal AI, machine learning, dan deep learning](/blog/mengenal-artificial-intelligence-machine-learning-deep-learning).
