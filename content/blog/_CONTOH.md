---
title: Judul artikel yang menyebut isinya
date: 2026-12-25
updated: 2026-12-25
category: SEO
excerpt: Satu atau dua kalimat yang tampil di daftar artikel dan hasil pencarian Google.
keywords: kata kunci satu, kata kunci dua
imageAlt: Penjelasan singkat isi gambar sampul
---
Salin file ini, ganti namanya, lalu tulis isinya di sini. Nama file menjadi alamat artikel:
`cara-membuat-logo.md` menjadi hinaitech.com/blog/cara-membuat-logo

File yang namanya diawali garis bawah, seperti file ini, tidak ikut terbit.

## Subjudul

Paragraf biasa. Pakai **tebal**, *miring*, dan [tautan](/contact).

- Daftar dengan titik
- Butir kedua

1. Daftar dengan angka
2. Butir kedua

> Kutipan atau rumus

| Kolom | Kolom |
|---|---|
| Isi | Isi |

![Penjelasan gambar](/blog-img/nama-gambar.webp)

Gambar sampul: simpan di public/blog-img/ dengan nama yang sama seperti file ini,
misalnya cara-membuat-logo.webp, ukuran 1200 x 675.

Terbit terjadwal: isi "date" dengan tanggal yang akan datang. Artikel muncul sendiri mulai
pukul 00.00 WIB pada tanggal itu (paling lambat sekitar 30 menit), tanpa push lagi.

Pilihan category ada di lib/blog-categories.ts.
Tambahkan baris "draft: true" di bagian atas bila belum mau diterbitkan.
