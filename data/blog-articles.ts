/**
 * DIBUAT OTOMATIS oleh scripts/build-blog.mjs. Jangan diubah manual.
 * Untuk menambah artikel, buat satu file di content/blog/.
 * Contohnya ada di content/blog/_CONTOH.md
 */

export type BlogArticle = {
  title: string
  excerpt: string
  image: string
  imageAlt: string
  category: string
  date: string
  updated: string
  readTime: number
  slug: string
  keywords: string[]
  /** Artikel lain yang ditautkan dari isi artikel ini. */
  links: string[]
  /** Khusus artikel layanan: halaman jasa dan pesan awal WhatsApp. */
  service?: { href: string; message: string }
}

export const blogArticles: BlogArticle[] = [
  {
    "title": "Cara Membaca Google Analytics 4 untuk Pemula: 5 Laporan yang Benar-Benar Berguna",
    "excerpt": "GA4 penuh menu, tapi pemilik usaha cukup melihat lima laporan. Pahami istilahnya, contoh membacanya, dan rutinitas 15 menit seminggu.",
    "image": "/blog-img/cara-membaca-google-analytics.webp",
    "imageAlt": "Ilustrasi dasbor statistik website dengan grafik pengunjung dan sumber kunjungan",
    "category": "SEO",
    "date": "2027-01-15",
    "updated": "2027-01-15",
    "readTime": 4,
    "slug": "cara-membaca-google-analytics",
    "keywords": [
      "cara membaca google analytics",
      "google analytics 4 pemula",
      "ga4 untuk umkm",
      "laporan ga4",
      "statistik website",
      "engagement rate"
    ],
    "links": [
      "cara-mempercepat-website",
      "cara-membaca-google-search-console",
      "website-sudah-jadi-tapi-sepi-pengunjung"
    ]
  },
  {
    "title": "Cara Membuat Formulir Online yang Tidak Ditinggalkan di Tengah Jalan",
    "excerpt": "Setiap kolom tambahan memberi alasan untuk pergi. Pelajari cara memangkas, menyusun, dan menulis formulir yang nyaman diisi lewat HP.",
    "image": "/blog-img/formulir-online-yang-tidak-ditinggalkan.webp",
    "imageAlt": "Ilustrasi formulir panjang berisi banyak kolom di sebelah formulir pendek dengan tombol jelas",
    "category": "Landing Page",
    "date": "2027-01-14",
    "updated": "2027-01-14",
    "readTime": 4,
    "slug": "formulir-online-yang-tidak-ditinggalkan",
    "keywords": [
      "cara membuat formulir online",
      "formulir pendaftaran online",
      "desain formulir website",
      "formulir landing page",
      "meningkatkan konversi formulir"
    ],
    "links": [
      "prinsip-desain-aplikasi-mudah-dipakai",
      "cara-follow-up-pelanggan-whatsapp",
      "kalimat-pembuka-landing-page"
    ]
  },
  {
    "title": "Apa Itu Augmented Reality? Cara Kerja, Jenis, dan Contoh yang Bisa Dicoba",
    "excerpt": "AR menempelkan benda digital ke dunia nyata lewat kamera. Pahami cara kerjanya, bedanya dengan VR, dan kapan AR berguna untuk sekolah atau usaha.",
    "image": "/blog-img/apa-itu-augmented-reality.webp",
    "imageAlt": "Ilustrasi tablet menampilkan model tata surya 3D di atas meja lewat kamera",
    "category": "AR & Animasi",
    "date": "2027-01-13",
    "updated": "2027-01-13",
    "readTime": 4,
    "slug": "apa-itu-augmented-reality",
    "keywords": [
      "apa itu augmented reality",
      "contoh augmented reality",
      "perbedaan ar dan vr",
      "cara kerja ar",
      "ar untuk pendidikan",
      "marker based ar"
    ],
    "links": [
      "belajar-geometri-dari-siger-lampung",
      "jasa-pembuatan-aplikasi-ar-media-pembelajaran",
      "belajar-coding-untuk-pemula"
    ]
  },
  {
    "title": "8 Prinsip Desain Aplikasi yang Mudah Dipakai, dengan Contoh Sehari-hari",
    "excerpt": "Aplikasi yang baik tidak butuh buku petunjuk. Kenali delapan prinsip UI/UX lewat contoh nyata, lalu uji aplikasimu dengan lima orang.",
    "image": "/blog-img/prinsip-desain-aplikasi-mudah-dipakai.webp",
    "imageAlt": "Ilustrasi dua layar aplikasi, satu ramai membingungkan dan satu rapi dengan tombol jelas",
    "category": "Pembuatan Aplikasi",
    "date": "2027-01-12",
    "updated": "2027-01-12",
    "readTime": 4,
    "slug": "prinsip-desain-aplikasi-mudah-dipakai",
    "keywords": [
      "prinsip desain aplikasi",
      "ui ux design",
      "desain aplikasi mudah dipakai",
      "prinsip ux",
      "contoh ui ux yang baik",
      "usability testing"
    ],
    "links": [
      "tahapan-membuat-aplikasi-android",
      "formulir-online-yang-tidak-ditinggalkan"
    ]
  },
  {
    "title": "Persiapan Wawancara Kerja Online: Pertanyaan, Contoh Jawaban, dan Cek Alat",
    "excerpt": "Siapkan jawaban dengan rumus STAR, atur kamera dan suara, dan tahu harus apa saat internet putus. Ada daftar cek 30 menit sebelum mulai.",
    "image": "/blog-img/persiapan-wawancara-kerja-online.webp",
    "imageAlt": "Ilustrasi wawancara kerja online di laptop dengan daftar cek persiapan",
    "category": "Kampus & Karier",
    "date": "2027-01-11",
    "updated": "2027-01-11",
    "readTime": 5,
    "slug": "persiapan-wawancara-kerja-online",
    "keywords": [
      "persiapan wawancara kerja online",
      "tips interview online",
      "pertanyaan interview dan jawabannya",
      "metode star",
      "interview zoom"
    ],
    "links": [
      "cara-mengirim-lamaran-kerja-lewat-email",
      "cara-membuat-cv-ats-friendly",
      "cara-membuat-presentasi-yang-menarik"
    ]
  },
  {
    "title": "Ide Promosi Ramadan 2027 untuk UMKM dan Jadwal Persiapannya",
    "excerpt": "Ramadan 2027 diperkirakan mulai 8 Februari. Ini 10 ide promosi, jadwal empat minggu persiapan, dan cara menghitung paket tanpa rugi.",
    "image": "/blog-img/ide-promosi-ramadan-untuk-umkm.webp",
    "imageAlt": "Ilustrasi kios takjil dengan lampion, bulan sabit, dan kalender persiapan Ramadan 2027",
    "category": "Iklan & Media Sosial",
    "date": "2027-01-10",
    "updated": "2027-01-10",
    "readTime": 4,
    "slug": "ide-promosi-ramadan-untuk-umkm",
    "keywords": [
      "ide promosi ramadan",
      "promosi ramadan 2027",
      "jualan ramadan",
      "ide jualan bulan puasa",
      "paket lebaran umkm",
      "hampers lebaran"
    ],
    "links": [
      "cara-follow-up-pelanggan-whatsapp",
      "cara-menghitung-hpp-dan-harga-jual",
      "cara-membuat-video-pendek-untuk-usaha",
      "kalender-konten-usaha-kecil",
      "iklan-50-ribu-sehari",
      "cara-mengatur-stok-barang"
    ]
  },
  {
    "title": "Cara Membuat Halaman FAQ yang Benar-Benar Menjawab, Bukan Sekadar Pajangan",
    "excerpt": "Ambil pertanyaan dari chat, jawab di kalimat pertama, dan susun menurut kebutuhan. Lengkap dengan contoh dan kabar terbaru soal FAQ di Google.",
    "image": "/blog-img/cara-membuat-halaman-faq.webp",
    "imageAlt": "Ilustrasi halaman FAQ dengan kartu pertanyaan yang terbuka dan jawaban singkat",
    "category": "SEO",
    "date": "2027-01-09",
    "updated": "2027-01-09",
    "readTime": 4,
    "slug": "cara-membuat-halaman-faq",
    "keywords": [
      "cara membuat halaman faq",
      "contoh faq website",
      "faq toko online",
      "faq schema",
      "pertanyaan yang sering diajukan"
    ],
    "links": [
      "cara-membaca-google-search-console",
      "cara-menangani-keluhan-pelanggan",
      "kalimat-pembuka-landing-page",
      "cara-optimasi-seo-on-page"
    ]
  },
  {
    "title": "WiFi Publik Aman atau Tidak? Yang Masih Berbahaya dan yang Cuma Mitos",
    "excerpt": "WiFi kafe dan bandara tidak semenakutkan dulu, tapi tetap ada jebakannya. Kenali hotspot palsu dan enam kebiasaan yang melindungimu.",
    "image": "/blog-img/wifi-publik-aman-atau-tidak.webp",
    "imageAlt": "Ilustrasi laptop di kafe dengan dua sinyal WiFi, satu asli dan satu palsu",
    "category": "Keamanan Digital",
    "date": "2027-01-08",
    "updated": "2027-01-08",
    "readTime": 4,
    "slug": "wifi-publik-aman-atau-tidak",
    "keywords": [
      "wifi publik aman",
      "bahaya wifi publik",
      "wifi gratis",
      "hotspot palsu",
      "vpn untuk wifi publik",
      "tips keamanan wifi"
    ],
    "links": [
      "arti-tidak-aman-di-browser-dan-ssl",
      "waspada-undangan-apk-di-whatsapp",
      "cara-mengamankan-akun-dari-peretasan"
    ]
  },
  {
    "title": "Cara Memakai WhatsApp Business: Profil, Katalog, dan Label yang Berguna",
    "excerpt": "Pindah ke WhatsApp Business tanpa kehilangan chat, lalu atur profil, katalog, balasan cepat, dan label supaya pesanan tidak tercecer.",
    "image": "/blog-img/cara-memakai-whatsapp-business.webp",
    "imageAlt": "Ilustrasi HP dengan tampilan toko, katalog produk, dan label warna untuk pelanggan",
    "category": "Iklan & Media Sosial",
    "date": "2027-01-07",
    "updated": "2027-01-07",
    "readTime": 4,
    "slug": "cara-memakai-whatsapp-business",
    "keywords": [
      "cara memakai whatsapp business",
      "whatsapp business untuk jualan",
      "katalog whatsapp",
      "balasan cepat whatsapp",
      "label whatsapp business"
    ],
    "links": [
      "cara-mengamankan-akun-dari-peretasan",
      "cara-foto-produk-pakai-hp",
      "cara-follow-up-pelanggan-whatsapp",
      "apa-itu-crm-untuk-usaha-kecil"
    ]
  },
  {
    "title": "Cara Mengecek Jawaban AI: Kenapa Bisa Salah dan Apa yang Harus Dicurigai",
    "excerpt": "AI bisa salah dengan nada sangat yakin. Pelajari penyebabnya, lima tanda yang patut dicurigai, dan cara memeriksa dalam tiga menit.",
    "image": "/blog-img/cara-mengecek-jawaban-ai.webp",
    "imageAlt": "Ilustrasi kaca pembesar memeriksa jawaban robot AI dengan tanda benar dan salah",
    "category": "AI & Data",
    "date": "2027-01-06",
    "updated": "2027-01-06",
    "readTime": 4,
    "slug": "cara-mengecek-jawaban-ai",
    "keywords": [
      "jawaban ai salah",
      "halusinasi ai",
      "cara mengecek jawaban ai",
      "chatgpt salah",
      "verifikasi informasi ai"
    ],
    "links": [
      "cara-daftar-qris-untuk-usaha",
      "cara-membuat-prompt-ai",
      "belajar-dengan-ai-tanpa-menyontek"
    ]
  },
  {
    "title": "Cara Mempercepat Website: Urutan yang Paling Terasa Hasilnya",
    "excerpt": "Website lambat membuat pengunjung pergi. Pelajari cara mengukurnya, arti LCP, INP, dan CLS, lalu perbaiki dari yang dampaknya terbesar.",
    "image": "/blog-img/cara-mempercepat-website.webp",
    "imageAlt": "Ilustrasi speedometer website bergerak dari merah ke hijau di layar HP",
    "category": "Domain & Performa",
    "date": "2027-01-05",
    "updated": "2027-01-05",
    "readTime": 4,
    "slug": "cara-mempercepat-website",
    "keywords": [
      "cara mempercepat website",
      "website lambat",
      "core web vitals",
      "lcp inp cls",
      "pagespeed insights",
      "optimasi kecepatan website"
    ],
    "links": [
      "gambar-website-berat-bikin-lemot",
      "perbedaan-domain-dan-hosting",
      "cara-optimasi-seo-on-page"
    ]
  },
  {
    "title": "Cara Mengirim Lamaran Kerja Lewat Email, dengan Contoh yang Bisa Ditiru",
    "excerpt": "Subjek, isi, nama file, sampai jam kirim. Ini susunan email lamaran yang mudah dibaca HRD, plus contoh untuk lulusan baru.",
    "image": "/blog-img/cara-mengirim-lamaran-kerja-lewat-email.webp",
    "imageAlt": "Ilustrasi email lamaran kerja di layar laptop dengan lampiran CV",
    "category": "Kampus & Karier",
    "date": "2027-01-04",
    "updated": "2027-01-04",
    "readTime": 4,
    "slug": "cara-mengirim-lamaran-kerja-lewat-email",
    "keywords": [
      "cara mengirim lamaran kerja lewat email",
      "contoh email lamaran kerja",
      "subjek email lamaran",
      "body email lamaran",
      "lamaran fresh graduate"
    ],
    "links": [
      "cara-cek-website-penipu",
      "cara-membuat-cv-ats-friendly",
      "persiapan-wawancara-kerja-online"
    ]
  },
  {
    "title": "Cara Mengatur Stok Barang: Tidak Kehabisan, Tidak Juga Menumpuk",
    "excerpt": "Kapan harus belanja lagi dan berapa banyak? Pakai rumus titik pesan ulang, kelompok ABC, dan aturan barang lama keluar dulu.",
    "image": "/blog-img/cara-mengatur-stok-barang.webp",
    "imageAlt": "Ilustrasi rak toko dengan penanda batas stok minimum dan barang lama di depan",
    "category": "Kasir & Toko",
    "date": "2027-01-03",
    "updated": "2027-01-03",
    "readTime": 4,
    "slug": "cara-mengatur-stok-barang",
    "keywords": [
      "cara mengatur stok barang",
      "reorder point",
      "stok minimum",
      "metode fifo",
      "analisis abc",
      "manajemen stok toko"
    ],
    "links": [
      "cara-memakai-google-sheets-untuk-usaha",
      "cara-stok-opname-toko"
    ]
  },
  {
    "title": "Cara Memakai Google Sheets untuk Usaha: Catatan Penjualan yang Menghitung Sendiri",
    "excerpt": "Buat catatan penjualan di Google Sheets yang menjumlah, merangkum per bulan, dan bisa diisi dari HP. Lengkap dengan rumus siap salin.",
    "image": "/blog-img/cara-memakai-google-sheets-untuk-usaha.webp",
    "imageAlt": "Ilustrasi tabel penjualan di laptop dan HP yang isinya tersinkron dengan grafik bulanan",
    "category": "AI & Data",
    "date": "2027-01-02",
    "updated": "2027-01-02",
    "readTime": 4,
    "slug": "cara-memakai-google-sheets-untuk-usaha",
    "keywords": [
      "cara memakai google sheets",
      "catatan penjualan google sheets",
      "rumus sumifs",
      "pembukuan google sheets",
      "spreadsheet umkm"
    ],
    "links": [
      "rumus-excel-yang-sering-dipakai",
      "cara-backup-data-usaha-321",
      "tanda-warung-butuh-aplikasi-kasir"
    ]
  },
  {
    "title": "Cara Membuat Undangan Digital Pernikahan: Isi, Contoh Kata-Kata, dan Cara Mengirimnya",
    "excerpt": "Panduan membuat undangan digital pernikahan dari nol, lengkap dengan isi yang wajib ada, contoh kata-kata WhatsApp, cara mengatur RSVP, dan jadwal mengirim.",
    "image": "/blog-img/cara-membuat-undangan-digital-pernikahan.webp",
    "imageAlt": "Ilustrasi ponsel menampilkan undangan pernikahan digital dikelilingi bunga dan amplop",
    "category": "Tips Digital",
    "date": "2027-01-02",
    "updated": "2027-01-02",
    "readTime": 10,
    "slug": "cara-membuat-undangan-digital-pernikahan",
    "keywords": [
      "cara membuat undangan digital",
      "undangan digital pernikahan",
      "contoh kata-kata undangan WhatsApp",
      "undangan pernikahan online",
      "RSVP undangan"
    ],
    "links": [
      "waspada-undangan-apk-di-whatsapp",
      "cara-membuat-qr-code-yang-gampang-dipindai",
      "formulir-online-yang-tidak-ditinggalkan"
    ]
  },
  {
    "title": "Cara Memilih Aplikasi Kasir untuk Toko dan UMKM: 10 Hal yang Dicek Sebelum Membayar",
    "excerpt": "Jangan pilih aplikasi kasir dari iklannya. Cek 10 hal ini, hitung biaya tiga tahunnya, lalu uji dengan transaksi tokomu sendiri sebelum membayar.",
    "image": "/blog-img/cara-memilih-aplikasi-kasir.webp",
    "imageAlt": "Ilustrasi meja kasir dengan layar penjualan, pemindai barcode, printer struk, dan daftar periksa",
    "category": "Kasir & Toko",
    "date": "2027-01-02",
    "updated": "2027-01-02",
    "readTime": 10,
    "slug": "cara-memilih-aplikasi-kasir",
    "keywords": [
      "cara memilih aplikasi kasir",
      "aplikasi kasir untuk toko",
      "aplikasi kasir UMKM",
      "aplikasi kasir offline",
      "aplikasi kasir sekali bayar"
    ],
    "links": [
      "tanda-warung-butuh-aplikasi-kasir",
      "aplikasi-tetap-jalan-saat-internet-mati",
      "cara-daftar-qris-untuk-usaha",
      "printer-struk-58-atau-80-mm",
      "cara-stok-opname-toko",
      "jasa-pembuatan-aplikasi-custom",
      "cara-menghitung-hpp-dan-harga-jual",
      "cara-backup-data-usaha-321"
    ]
  },
  {
    "title": "Template Website atau Desain Custom? Cara Memilih yang Pas untuk Usahamu",
    "excerpt": "Template lebih cepat dan hemat, custom lebih leluasa. Kenali perbedaannya, hitung biayanya, lalu jawab 7 pertanyaan untuk memilih yang cocok bagi usahamu.",
    "image": "/blog-img/template-website-atau-desain-custom.webp",
    "imageAlt": "Ilustrasi dua bingkai website berdampingan, satu tersusun dari balok jadi dan satu dari gambar rancangan",
    "category": "Pembuatan Website",
    "date": "2027-01-02",
    "updated": "2027-01-02",
    "readTime": 10,
    "slug": "template-website-atau-desain-custom",
    "keywords": [
      "template website atau custom",
      "perbedaan template website dan custom",
      "template website untuk usaha",
      "website custom",
      "cara memilih template website"
    ],
    "links": [
      "perbedaan-domain-dan-hosting",
      "berapa-biaya-pembuatan-website-faktor-yang-memengaruhi-harga",
      "cara-foto-produk-pakai-hp"
    ]
  },
  {
    "title": "Cara Memulai Usaha Rumahan Modal Kecil Tanpa Buru-Buru Besar",
    "excerpt": "Uji dulu, baru beli peralatan. Ini cara memilih ide, menghitung modal dan titik impas, serta rencana 30 hari untuk usaha dari rumah.",
    "image": "/blog-img/cara-memulai-usaha-rumahan-modal-kecil.webp",
    "imageAlt": "Ilustrasi rumah dengan etalase kecil, tanaman koin, dan daftar rencana 30 hari",
    "category": "Penjualan & Keuangan",
    "date": "2027-01-01",
    "updated": "2027-01-01",
    "readTime": 4,
    "slug": "cara-memulai-usaha-rumahan-modal-kecil",
    "keywords": [
      "cara memulai usaha rumahan",
      "usaha modal kecil",
      "ide usaha dari rumah",
      "cara menghitung titik impas",
      "usaha sampingan"
    ],
    "links": [
      "cara-menghitung-hpp-dan-harga-jual",
      "cara-foto-produk-pakai-hp",
      "cara-memakai-whatsapp-business",
      "laporan-keuangan-sederhana-umkm"
    ]
  },
  {
    "title": "Beres-Beres Digital Akhir Tahun: 9 Hal yang Perlu Dirapikan dalam 90 Menit",
    "excerpt": "Memori HP penuh, langganan lupa dimatikan, foto belum disalin. Rapikan sembilan hal ini sebelum tahun berganti, cukup satu kali duduk.",
    "image": "/blog-img/beres-beres-digital-akhir-tahun.webp",
    "imageAlt": "Ilustrasi HP dan laptop yang dirapikan dengan daftar centang di samping kalender akhir tahun",
    "category": "Tips Digital",
    "date": "2026-12-31",
    "updated": "2026-12-31",
    "readTime": 4,
    "slug": "beres-beres-digital-akhir-tahun",
    "keywords": [
      "memori hp penuh",
      "cara membersihkan hp",
      "beres beres digital",
      "menghapus aplikasi tidak terpakai",
      "backup foto hp",
      "digital declutter"
    ],
    "links": [
      "cara-backup-data-usaha-321",
      "cara-mengamankan-akun-dari-peretasan",
      "evaluasi-usaha-akhir-tahun"
    ]
  },
  {
    "title": "Cara Menangani Keluhan Pelanggan, Lengkap dengan Contoh Balasannya",
    "excerpt": "Satu keluhan yang ditangani baik bisa membuat pelanggan bertahan. Ini lima langkah, contoh balasan chat, dan cara menjawab ulasan buruk.",
    "image": "/blog-img/cara-menangani-keluhan-pelanggan.webp",
    "imageAlt": "Ilustrasi percakapan chat keluhan pelanggan yang dijawab dengan solusi",
    "category": "Penjualan & Keuangan",
    "date": "2026-12-30",
    "updated": "2026-12-30",
    "readTime": 5,
    "slug": "cara-menangani-keluhan-pelanggan",
    "keywords": [
      "cara menangani keluhan pelanggan",
      "contoh balasan komplain",
      "cara menjawab ulasan buruk",
      "layanan pelanggan umkm",
      "komplain pelanggan"
    ],
    "links": [
      "cara-membuat-halaman-faq",
      "usaha-muncul-di-google-maps",
      "apa-itu-crm-untuk-usaha-kecil",
      "pakai-ai-balas-chat-pelanggan"
    ]
  },
  {
    "title": "Cara Evaluasi Usaha Akhir Tahun dan Menyusun Target 2027 yang Masuk Akal",
    "excerpt": "Jangan cuma menulis \"omzet naik dua kali lipat\". Ikuti cara mengevaluasi usaha setahun, memilih yang dihentikan, dan memecah target jadi angka harian.",
    "image": "/blog-img/evaluasi-usaha-akhir-tahun.webp",
    "imageAlt": "Ilustrasi papan evaluasi usaha dengan kalender 2026 dan 2027 serta target harian",
    "category": "Penjualan & Keuangan",
    "date": "2026-12-30",
    "updated": "2026-12-30",
    "readTime": 10,
    "slug": "evaluasi-usaha-akhir-tahun",
    "keywords": [
      "evaluasi usaha akhir tahun",
      "cara evaluasi bisnis",
      "target usaha 2027",
      "rencana bisnis umkm",
      "resolusi usaha",
      "cara menentukan target penjualan"
    ],
    "links": [
      "laporan-keuangan-sederhana-umkm",
      "cara-menghitung-hpp-dan-harga-jual",
      "cara-follow-up-pelanggan-whatsapp",
      "usaha-muncul-di-google-maps",
      "kalender-konten-usaha-kecil",
      "cara-backup-data-usaha-321",
      "rumus-excel-yang-sering-dipakai"
    ]
  },
  {
    "title": "Perbedaan Domain dan Hosting, Dijelaskan Seperti Menyewa Ruko",
    "excerpt": "Domain itu alamat, hosting itu tempatnya. Pahami bedanya, cara memilih jenis hosting, dan yang harus dipegang sendiri supaya website tidak hilang.",
    "image": "/blog-img/perbedaan-domain-dan-hosting.webp",
    "imageAlt": "Ilustrasi papan alamat toko sebagai domain dan bangunan ruko sebagai hosting",
    "category": "Domain & Performa",
    "date": "2026-12-30",
    "updated": "2026-12-30",
    "readTime": 4,
    "slug": "perbedaan-domain-dan-hosting",
    "keywords": [
      "perbedaan domain dan hosting",
      "apa itu hosting",
      "apa itu domain",
      "jenis hosting",
      "shared hosting vs vps",
      "cara memilih hosting"
    ],
    "links": [
      "pilih-domain-com-id-atau-my-id",
      "cara-mengamankan-akun-dari-peretasan",
      "cara-backup-data-usaha-321",
      "cara-mempercepat-website"
    ]
  },
  {
    "title": "Cara Foto Produk Pakai HP: Terang, Tajam, dan Sesuai Aslinya",
    "excerpt": "Tidak perlu studio. Dengan jendela, karton putih, dan HP, foto produkmu bisa terlihat bersih dan meyakinkan. Ini urutan kerjanya.",
    "image": "/blog-img/cara-foto-produk-pakai-hp.webp",
    "imageAlt": "Ilustrasi HP memotret botol produk di dekat jendela dengan alas karton putih",
    "category": "Konten & Desain",
    "date": "2026-12-29",
    "updated": "2026-12-29",
    "readTime": 5,
    "slug": "cara-foto-produk-pakai-hp",
    "keywords": [
      "cara foto produk pakai hp",
      "foto produk sederhana",
      "tips foto produk umkm",
      "background foto produk",
      "foto produk makanan"
    ],
    "links": [
      "gambar-website-berat-bikin-lemot",
      "cara-membuat-video-pendek-untuk-usaha",
      "kalender-konten-usaha-kecil"
    ]
  },
  {
    "title": "Cara Membuat Presentasi yang Menarik dan Tidak Membuat Orang Mengantuk",
    "excerpt": "Slide penuh tulisan membuat audiens berhenti mendengar. Pelajari cara menyusun isi, merapikan slide, dan latihan bicara dengan contoh nyata.",
    "image": "/blog-img/cara-membuat-presentasi-yang-menarik.webp",
    "imageAlt": "Ilustrasi seorang mahasiswi presentasi di depan layar dengan satu pesan besar dan satu grafik",
    "category": "Kampus & Karier",
    "date": "2026-12-29",
    "updated": "2026-12-30",
    "readTime": 10,
    "slug": "cara-membuat-presentasi-yang-menarik",
    "keywords": [
      "cara membuat presentasi yang menarik",
      "tips presentasi",
      "contoh ppt yang menarik",
      "cara presentasi yang baik",
      "susunan presentasi",
      "slide presentasi"
    ],
    "links": [
      "akurasi-99-persen-bisa-menipu",
      "belajar-dengan-ai-tanpa-menyontek"
    ]
  },
  {
    "title": "Cara Membuat Video Pendek untuk Usaha Tanpa Harus Joget",
    "excerpt": "Bingung mau rekam apa untuk Reels, TikTok, atau Shorts? Pakai rumus tiga bagian ini, lengkap dengan 12 ide dan contoh naskah 20 detik.",
    "image": "/blog-img/cara-membuat-video-pendek-untuk-usaha.webp",
    "imageAlt": "Ilustrasi HP di tripod merekam proses membuat minuman di meja usaha",
    "category": "Iklan & Media Sosial",
    "date": "2026-12-29",
    "updated": "2026-12-29",
    "readTime": 4,
    "slug": "cara-membuat-video-pendek-untuk-usaha",
    "keywords": [
      "cara membuat video pendek",
      "ide konten reels untuk jualan",
      "konten tiktok umkm",
      "naskah video promosi",
      "video pendek untuk usaha"
    ],
    "links": [
      "cara-foto-produk-pakai-hp",
      "kalender-konten-usaha-kecil",
      "cara-follow-up-pelanggan-whatsapp",
      "iklan-50-ribu-sehari"
    ]
  },
  {
    "title": "Cara Belajar dengan AI Tanpa Menyontek: Panduan untuk Siswa, Mahasiswa, dan Orang Tua",
    "excerpt": "AI bisa menjadi guru les yang sabar atau joki yang membuatmu makin bingung. Ini batasnya, 8 cara memakainya, dan contoh prompt-nya.",
    "image": "/blog-img/belajar-dengan-ai-tanpa-menyontek.webp",
    "imageAlt": "Ilustrasi pelajar berdiskusi dengan asisten AI yang memberi petunjuk, bukan jawaban",
    "category": "AI & Data",
    "date": "2026-12-28",
    "updated": "2026-12-28",
    "readTime": 10,
    "slug": "belajar-dengan-ai-tanpa-menyontek",
    "keywords": [
      "cara belajar dengan ai",
      "belajar pakai chatgpt",
      "ai untuk pelajar",
      "etika menggunakan ai untuk tugas",
      "prompt ai untuk belajar",
      "ai untuk mahasiswa"
    ],
    "links": [
      "atur-jadwal-kuliah-dan-hitung-ipk",
      "belajar-coding-untuk-pemula",
      "cara-membuat-prompt-ai"
    ]
  },
  {
    "title": "Cara Daftar QRIS untuk Usaha: Syarat, Biaya Terbaru, dan Cara Pakainya",
    "excerpt": "Mau terima pembayaran QRIS di warung atau toko? Ini syaratnya, tarif MDR terbaru sejak Oktober 2026, dan cara menghindari bukti transfer palsu.",
    "image": "/blog-img/cara-daftar-qris-untuk-usaha.webp",
    "imageAlt": "Ilustrasi pembeli memindai kode QR di meja kasir toko kecil",
    "category": "Kasir & Toko",
    "date": "2026-12-28",
    "updated": "2026-12-30",
    "readTime": 10,
    "slug": "cara-daftar-qris-untuk-usaha",
    "keywords": [
      "cara daftar qris",
      "cara membuat qris untuk usaha",
      "syarat daftar qris",
      "biaya mdr qris 2026",
      "qris umkm",
      "qris statis dan dinamis"
    ],
    "links": [
      "cara-membuat-qr-code-yang-gampang-dipindai",
      "cara-menghitung-hpp-dan-harga-jual",
      "tanda-warung-butuh-aplikasi-kasir",
      "laporan-keuangan-sederhana-umkm"
    ]
  },
  {
    "title": "Cara Membuat Invoice yang Benar, Contoh Isinya, dan Cara Menagih dengan Sopan",
    "excerpt": "Pekerjaan selesai, bayaran tak kunjung datang? Pelajari isi invoice, contoh tagihan dengan uang muka, dan kalimat menagih yang tetap sopan.",
    "image": "/blog-img/cara-membuat-invoice-dan-menagih.webp",
    "imageAlt": "Ilustrasi lembar invoice dengan rincian pekerjaan, tanggal jatuh tempo, dan cap lunas",
    "category": "Penjualan & Keuangan",
    "date": "2026-12-28",
    "updated": "2026-12-28",
    "readTime": 10,
    "slug": "cara-membuat-invoice-dan-menagih",
    "keywords": [
      "cara membuat invoice",
      "contoh invoice",
      "isi invoice",
      "cara menagih pembayaran dengan sopan",
      "invoice usaha kecil",
      "contoh kata menagih invoice"
    ],
    "links": [
      "rumus-excel-yang-sering-dipakai",
      "laporan-keuangan-sederhana-umkm",
      "cara-follow-up-pelanggan-whatsapp"
    ]
  },
  {
    "title": "Cara Menulis Artikel SEO yang Enak Dibaca: Dari Ide sampai Siap Terbit",
    "excerpt": "Artikel SEO tidak harus kaku. Ikuti 9 langkah menulisnya, dari membaca niat pencari, membuat kerangka, sampai menyunting, dengan contoh nyata.",
    "image": "/blog-img/cara-menulis-artikel-seo.webp",
    "imageAlt": "Ilustrasi meja kerja penulis dengan kerangka artikel, kata kunci, dan hasil pencarian",
    "category": "SEO",
    "date": "2026-12-28",
    "updated": "2026-12-28",
    "readTime": 10,
    "slug": "cara-menulis-artikel-seo",
    "keywords": [
      "cara menulis artikel seo",
      "artikel seo adalah",
      "contoh kerangka artikel seo",
      "teknik menulis artikel",
      "struktur artikel seo friendly"
    ],
    "links": [
      "cara-riset-keyword-gratis",
      "cara-optimasi-seo-on-page",
      "cara-membaca-google-search-console"
    ]
  },
  {
    "title": "Belajar Coding untuk Pemula: Mulai dari Mana, Bahasa Apa, dan Rencana 90 Hari",
    "excerpt": "Bingung memilih bahasa pemrograman? Tentukan dari hal yang ingin kamu buat, lalu ikuti rencana 90 hari yang realistis dan gratis.",
    "image": "/blog-img/belajar-coding-untuk-pemula.webp",
    "imageAlt": "Ilustrasi layar editor kode dengan tiga jalur belajar: website, data, dan aplikasi",
    "category": "Pembuatan Aplikasi",
    "date": "2026-12-27",
    "updated": "2026-12-28",
    "readTime": 10,
    "slug": "belajar-coding-untuk-pemula",
    "keywords": [
      "belajar coding untuk pemula",
      "cara belajar coding",
      "bahasa pemrograman untuk pemula",
      "belajar pemrograman dari nol",
      "belajar coding gratis"
    ],
    "links": [
      "tahapan-membuat-aplikasi-android",
      "belajar-dengan-ai-tanpa-menyontek",
      "cara-membuat-cv-ats-friendly"
    ]
  },
  {
    "title": "Cara Membuat Laporan Keuangan Sederhana untuk UMKM, Lengkap dengan Contoh Angkanya",
    "excerpt": "Laba ada, uangnya ke mana? Ikuti contoh satu usaha dari catatan harian sampai jadi laporan laba rugi, arus kas, dan neraca.",
    "image": "/blog-img/laporan-keuangan-sederhana-umkm.webp",
    "imageAlt": "Ilustrasi buku catatan, kalkulator, dan tiga lembar laporan keuangan usaha",
    "category": "Penjualan & Keuangan",
    "date": "2026-12-27",
    "updated": "2026-12-28",
    "readTime": 10,
    "slug": "laporan-keuangan-sederhana-umkm",
    "keywords": [
      "laporan keuangan sederhana umkm",
      "contoh laporan keuangan usaha kecil",
      "cara membuat laporan laba rugi",
      "laporan arus kas sederhana",
      "pembukuan umkm"
    ],
    "links": [
      "cara-menghitung-hpp-dan-harga-jual",
      "cara-membuat-invoice-dan-menagih",
      "rumus-excel-yang-sering-dipakai"
    ]
  },
  {
    "title": "Cara Mengecek Website Penipu Sebelum Belanja, Login, atau Transfer",
    "excerpt": "Gembok hijau bukan jaminan. Kenali ciri website penipu lewat 9 pemeriksaan sederhana, dan langkah cepat kalau uang terlanjur ditransfer.",
    "image": "/blog-img/cara-cek-website-penipu.webp",
    "imageAlt": "Ilustrasi kaca pembesar memeriksa alamat website palsu di layar laptop",
    "category": "Keamanan Digital",
    "date": "2026-12-26",
    "updated": "2026-12-28",
    "readTime": 10,
    "slug": "cara-cek-website-penipu",
    "keywords": [
      "cara cek website penipu",
      "ciri ciri website penipuan",
      "cara mengetahui website palsu",
      "cek toko online penipu",
      "lapor penipuan online"
    ],
    "links": [
      "arti-tidak-aman-di-browser-dan-ssl",
      "waspada-undangan-apk-di-whatsapp",
      "cara-mengamankan-akun-dari-peretasan"
    ]
  },
  {
    "title": "Cara Follow Up Pelanggan Lewat WhatsApp Tanpa Terkesan Memaksa, Plus Contoh Pesannya",
    "excerpt": "Calon pembeli bilang \"nanti dikabari\" lalu menghilang? Ini waktu yang tepat, 10 contoh pesan follow up, dan kapan harus berhenti.",
    "image": "/blog-img/cara-follow-up-pelanggan-whatsapp.webp",
    "imageAlt": "Ilustrasi percakapan WhatsApp dengan pengingat jadwal menghubungi pelanggan",
    "category": "Penjualan & Keuangan",
    "date": "2026-12-26",
    "updated": "2026-12-28",
    "readTime": 10,
    "slug": "cara-follow-up-pelanggan-whatsapp",
    "keywords": [
      "cara follow up pelanggan",
      "contoh pesan follow up whatsapp",
      "follow up customer",
      "kata kata follow up pelanggan",
      "jarak waktu follow up"
    ],
    "links": [
      "apa-itu-crm-untuk-usaha-kecil",
      "pakai-ai-balas-chat-pelanggan"
    ]
  },
  {
    "title": "SEO On-Page: Panduan Lengkap Optimasi Halaman Website Beserta Checklist",
    "excerpt": "Judul, struktur, link, gambar, dan kecepatan. Pelajari cara optimasi SEO on-page langkah demi langkah dengan contoh sebelum dan sesudah.",
    "image": "/blog-img/cara-optimasi-seo-on-page.webp",
    "imageAlt": "Ilustrasi halaman website dengan bagian judul, subjudul, gambar, dan link yang diberi tanda centang",
    "category": "SEO",
    "date": "2026-12-26",
    "updated": "2026-12-28",
    "readTime": 10,
    "slug": "cara-optimasi-seo-on-page",
    "keywords": [
      "seo on page",
      "cara optimasi seo on page",
      "checklist seo on page",
      "on page seo adalah",
      "cara membuat meta description"
    ],
    "links": [
      "cara-riset-keyword-gratis",
      "gambar-website-berat-bikin-lemot",
      "cara-membaca-google-search-console"
    ]
  },
  {
    "title": "Apa Itu CRM? Pengertian, Manfaat, dan Cara Kerjanya untuk Usaha Kecil",
    "excerpt": "Banyak yang bertanya, sedikit yang jadi membeli. Pahami apa itu CRM, contoh cara kerjanya, dan cara memulainya dari tabel sederhana.",
    "image": "/blog-img/apa-itu-crm-untuk-usaha-kecil.webp",
    "imageAlt": "Ilustrasi papan tahapan pelanggan dari bertanya sampai membeli lagi",
    "category": "Penjualan & Keuangan",
    "date": "2026-12-25",
    "updated": "2026-12-28",
    "readTime": 10,
    "slug": "apa-itu-crm-untuk-usaha-kecil",
    "keywords": [
      "apa itu crm",
      "pengertian crm",
      "manfaat crm",
      "contoh crm untuk umkm",
      "aplikasi crm usaha kecil"
    ],
    "links": [
      "tanda-warung-butuh-aplikasi-kasir",
      "aplikasi-tetap-jalan-saat-internet-mati",
      "cara-backup-data-usaha-321",
      "iklan-50-ribu-sehari",
      "cara-follow-up-pelanggan-whatsapp"
    ]
  },
  {
    "title": "15 Rumus Excel yang Paling Sering Dipakai di Kantor, Lengkap dengan Contoh",
    "excerpt": "SUM, IF, VLOOKUP, SUMIFS, sampai XLOOKUP dijelaskan memakai satu tabel penjualan yang sama, supaya kamu paham kapan memakainya.",
    "image": "/blog-img/rumus-excel-yang-sering-dipakai.webp",
    "imageAlt": "Ilustrasi lembar kerja berisi tabel penjualan dan rumus SUM, IF, dan VLOOKUP",
    "category": "Tips Digital",
    "date": "2026-12-25",
    "updated": "2026-12-28",
    "readTime": 10,
    "slug": "rumus-excel-yang-sering-dipakai",
    "keywords": [
      "rumus excel",
      "rumus excel yang sering dipakai",
      "rumus excel untuk pemula",
      "contoh vlookup",
      "rumus if excel",
      "sumif excel"
    ],
    "links": [
      "rapikan-data-excel-sebelum-dashboard",
      "cara-membuat-prompt-ai"
    ]
  },
  {
    "title": "Bikin Website Tiga Bahasa, dan Kejutan dari Bahasa Arab",
    "excerpt": "Menerjemahkan website bukan sekadar mengganti kata. Ini yang kami temui waktu menambahkan bahasa Inggris dan Arab di website sendiri.",
    "image": "/blog-img/website-tiga-bahasa-termasuk-arab.webp",
    "imageAlt": "Halaman utama HINAI Tech versi bahasa Arab dengan tata letak dari kanan ke kiri",
    "category": "Pembuatan Website",
    "date": "2026-12-24",
    "updated": "2026-12-24",
    "readTime": 3,
    "slug": "website-tiga-bahasa-termasuk-arab",
    "keywords": [
      "website multibahasa",
      "website bahasa arab",
      "RTL website"
    ],
    "links": []
  },
  {
    "title": "Dari 89 MB Jadi 4 MB: Cerita Gambar yang Bikin Website Kami Berat",
    "excerpt": "Halaman portofolio kami sendiri pernah memuat gambar puluhan megabyte. Ini cara kami mengecilkannya tanpa membuatnya buram.",
    "image": "/blog-img/gambar-website-berat-bikin-lemot.webp",
    "imageAlt": "Perbandingan ukuran gambar portofolio sebelum 89 MB dan sesudah 4 MB",
    "category": "Domain & Performa",
    "date": "2026-12-23",
    "updated": "2026-12-24",
    "readTime": 3,
    "slug": "gambar-website-berat-bikin-lemot",
    "keywords": [
      "kompres gambar website",
      "webp",
      "mempercepat website"
    ],
    "links": []
  },
  {
    "title": "Printer Struk 58 mm atau 80 mm? Jangan Salah Beli, Ini Bedanya",
    "excerpt": "Beda dua sentimeter ternyata berpengaruh ke isi struk, kecepatan, dan biaya kertas. Panduan memilih printer thermal untuk toko dan rumah makan.",
    "image": "/blog-img/printer-struk-58-atau-80-mm.webp",
    "imageAlt": "Ilustrasi dua struk belanja selebar 58 mm dan 80 mm yang disandingkan",
    "category": "Kasir & Toko",
    "date": "2026-12-22",
    "updated": "2026-12-24",
    "readTime": 3,
    "slug": "printer-struk-58-atau-80-mm",
    "keywords": [
      "printer thermal 58 vs 80",
      "printer struk kasir",
      "kertas thermal"
    ],
    "links": []
  },
  {
    "title": "Menulis Kalimat Pembuka Landing Page: Berhenti Bilang \"Solusi Terbaik\"",
    "excerpt": "Kalimat paling atas menentukan orang lanjut membaca atau kabur. Ini cara menulisnya, lengkap dengan contoh sebelum dan sesudah.",
    "image": "/blog-img/kalimat-pembuka-landing-page.webp",
    "imageAlt": "Ilustrasi kalimat pembuka yang dicoret dan ditulis ulang di halaman web",
    "category": "Landing Page",
    "date": "2026-12-21",
    "updated": "2026-12-24",
    "readTime": 3,
    "slug": "kalimat-pembuka-landing-page",
    "keywords": [
      "headline landing page",
      "copywriting landing page",
      "cara menulis headline"
    ],
    "links": [
      "iklan-50-ribu-sehari"
    ]
  },
  {
    "title": "Internet Mati, Kerjaan Jalan Terus: Kenapa Kami Suka Aplikasi Offline-First",
    "excerpt": "Tidak semua aplikasi harus hidup di cloud. Untuk kasir, gudang, dan sekolah, aplikasi yang jalan tanpa internet sering lebih masuk akal.",
    "image": "/blog-img/aplikasi-tetap-jalan-saat-internet-mati.webp",
    "imageAlt": "Ilustrasi komputer toko yang tetap bekerja walau ikon internet terputus",
    "category": "Pembuatan Aplikasi",
    "date": "2026-12-20",
    "updated": "2026-12-24",
    "readTime": 3,
    "slug": "aplikasi-tetap-jalan-saat-internet-mati",
    "keywords": [
      "aplikasi offline",
      "offline first",
      "aplikasi desktop bisnis"
    ],
    "links": []
  },
  {
    "title": "Akurasi 99% Bisa Menipu: Memahami Model Machine Learning Pakai Contoh Spam",
    "excerpt": "Model dengan akurasi tinggi belum tentu berguna. Kita pakai kotak masuk email untuk memahami akurasi, presisi, dan recall tanpa rumus yang bikin pusing.",
    "image": "/blog-img/akurasi-99-persen-bisa-menipu.webp",
    "imageAlt": "Ilustrasi confusion matrix sederhana dengan contoh email spam dan bukan spam",
    "category": "AI & Data",
    "date": "2026-12-19",
    "updated": "2026-12-24",
    "readTime": 3,
    "slug": "akurasi-99-persen-bisa-menipu",
    "keywords": [
      "confusion matrix",
      "presisi dan recall",
      "akurasi machine learning"
    ],
    "links": [
      "mengenal-artificial-intelligence-machine-learning-deep-learning"
    ]
  },
  {
    "title": "Rapikan Dulu Data Excel-nya, Baru Bikin Dashboard",
    "excerpt": "Dashboard yang cantik dari data berantakan hanya menghasilkan kesalahan yang enak dilihat. Ini tujuh langkah merapikannya.",
    "image": "/blog-img/rapikan-data-excel-sebelum-dashboard.webp",
    "imageAlt": "Ilustrasi tabel berantakan berubah menjadi tabel rapi dan grafik",
    "category": "AI & Data",
    "date": "2026-12-18",
    "updated": "2026-12-24",
    "readTime": 3,
    "slug": "rapikan-data-excel-sebelum-dashboard",
    "keywords": [
      "merapikan data excel",
      "data cleaning excel",
      "dashboard excel"
    ],
    "links": []
  },
  {
    "title": "Iklan 50 Ribu Sehari, Cukup Nggak Sih? Hitung Dulu Sebelum Pasang",
    "excerpt": "Iklan bukan soal besar kecilnya uang, tapi tahu angka impasnya. Ini cara menghitung dengan contoh sederhana, plus hal yang harus beres dulu.",
    "image": "/blog-img/iklan-50-ribu-sehari.webp",
    "imageAlt": "Ilustrasi corong iklan dari orang melihat, mengeklik, sampai membeli",
    "category": "Iklan & Media Sosial",
    "date": "2026-12-17",
    "updated": "2026-12-24",
    "readTime": 3,
    "slug": "iklan-50-ribu-sehari",
    "keywords": [
      "biaya iklan instagram",
      "budget iklan kecil",
      "cara menghitung iklan"
    ],
    "links": [
      "kalimat-pembuka-landing-page"
    ]
  },
  {
    "title": "Kehabisan Ide Posting? Bikin Kalender Konten Sebulan dalam Satu Sore",
    "excerpt": "Tidak perlu tim kreatif. Dengan empat jenis konten dan satu sore yang tenang, usaha kecil bisa punya bahan posting untuk sebulan.",
    "image": "/blog-img/kalender-konten-usaha-kecil.webp",
    "imageAlt": "Ilustrasi kalender konten bulanan dengan kotak warna untuk setiap jenis konten",
    "category": "Iklan & Media Sosial",
    "date": "2026-12-16",
    "updated": "2026-12-24",
    "readTime": 3,
    "slug": "kalender-konten-usaha-kecil",
    "keywords": [
      "kalender konten",
      "ide konten jualan",
      "konten instagram UMKM"
    ],
    "links": []
  },
  {
    "title": "Jadwal Kuliah Berantakan? Begini Cara Menatanya, Sekalian Hitung Target IPK",
    "excerpt": "Tugas menumpuk biasanya bukan karena malas, tapi karena semuanya disimpan di kepala. Ini sistem sederhana plus rumus menghitung target IPK.",
    "image": "/blog-img/atur-jadwal-kuliah-dan-hitung-ipk.webp",
    "imageAlt": "Tampilan nilai, skripsi, dan daftar mata kuliah di aplikasi Jadwal Pintarku",
    "category": "Kampus & Karier",
    "date": "2026-12-15",
    "updated": "2026-12-24",
    "readTime": 3,
    "slug": "atur-jadwal-kuliah-dan-hitung-ipk",
    "keywords": [
      "cara mengatur jadwal kuliah",
      "cara menghitung IPK",
      "target IPK"
    ],
    "links": []
  },
  {
    "title": "Mau Rilis Aplikasi di Google Play? Siapkan Ini Biar Tidak Kaget",
    "excerpt": "Aplikasinya jadi, tapi ternyata belum bisa langsung tayang. Ini daftar persiapan yang sering baru diketahui di hari terakhir.",
    "image": "/blog-img/sebelum-rilis-aplikasi-di-google-play.webp",
    "imageAlt": "Ilustrasi daftar periksa sebelum merilis aplikasi Android di Google Play",
    "category": "Pembuatan Aplikasi",
    "date": "2026-12-14",
    "updated": "2026-12-24",
    "readTime": 3,
    "slug": "sebelum-rilis-aplikasi-di-google-play",
    "keywords": [
      "cara upload aplikasi ke play store",
      "syarat google play",
      "12 penguji 14 hari"
    ],
    "links": [
      "tahapan-membuat-aplikasi-android",
      "aplikasi-web-mobile-dan-desktop-perbedaan-keunggulan"
    ]
  },
  {
    "title": "\"Logonya Kurang Greget, Kak\": Cara Bikin Brief Biar Revisi Tidak Sampai Sepuluh Kali",
    "excerpt": "Revisi logo yang tidak selesai-selesai biasanya bukan karena desainernya, tapi karena brief-nya. Pakai enam pertanyaan ini sebelum mulai.",
    "image": "/blog-img/cara-bikin-brief-logo.webp",
    "imageAlt": "Variasi logo HINAI Tech dalam beberapa bentuk dan warna",
    "category": "Konten & Desain",
    "date": "2026-12-13",
    "updated": "2026-12-24",
    "readTime": 3,
    "slug": "cara-bikin-brief-logo",
    "keywords": [
      "brief desain logo",
      "cara membuat brief",
      "revisi logo"
    ],
    "links": []
  },
  {
    "title": "Pakai AI Buat Balas Chat Pelanggan Tanpa Terasa Ngobrol dengan Robot",
    "excerpt": "AI bisa bantu admin yang kewalahan, asal tahu batasnya. Ini cara menyiapkan bahan, memberi instruksi, dan menentukan kapan manusia harus turun tangan.",
    "image": "/blog-img/pakai-ai-balas-chat-pelanggan.webp",
    "imageAlt": "Ilustrasi percakapan pelanggan yang dibantu AI lalu diteruskan ke manusia",
    "category": "AI & Data",
    "date": "2026-12-12",
    "updated": "2026-12-24",
    "readTime": 3,
    "slug": "pakai-ai-balas-chat-pelanggan",
    "keywords": [
      "AI customer service",
      "balas chat otomatis",
      "chatbot UMKM"
    ],
    "links": [
      "cara-membuat-prompt-ai"
    ]
  },
  {
    "title": "Biar Usahamu Muncul di Google Maps Waktu Orang Mencari \"Terdekat\"",
    "excerpt": "Orang yang mengetik \"bengkel terdekat\" sudah siap datang. Pastikan yang muncul usahamu. Panduan praktis merapikan Profil Bisnis Google.",
    "image": "/blog-img/usaha-muncul-di-google-maps.webp",
    "imageAlt": "Ilustrasi peta dengan pin lokasi usaha yang menonjol di antara pin lainnya",
    "category": "SEO",
    "date": "2026-12-11",
    "updated": "2026-12-24",
    "readTime": 3,
    "slug": "usaha-muncul-di-google-maps",
    "keywords": [
      "cara daftar google maps usaha",
      "profil bisnis google",
      "SEO lokal"
    ],
    "links": [
      "website-vs-landing-page"
    ]
  },
  {
    "title": "Undangan Nikah Kok Bentuknya APK? Kenali Jebakannya Sebelum Diklik",
    "excerpt": "File undangan, foto paket, sampai surat tilang palsu dikirim lewat WhatsApp. Ini cara mengenalinya, dan yang harus dilakukan kalau telanjur dipasang.",
    "image": "/blog-img/waspada-undangan-apk-di-whatsapp.webp",
    "imageAlt": "Ilustrasi pesan WhatsApp berisi berkas undangan berformat APK dengan tanda peringatan",
    "category": "Keamanan Digital",
    "date": "2026-12-10",
    "updated": "2026-12-24",
    "readTime": 3,
    "slug": "waspada-undangan-apk-di-whatsapp",
    "keywords": [
      "penipuan APK WhatsApp",
      "undangan nikah APK",
      "cara mengatasi APK penipuan"
    ],
    "links": [
      "cara-mengamankan-akun-dari-peretasan",
      "cara-melindungi-website-dari-hacker"
    ]
  },
  {
    "title": "Belajar Geometri dari Siger: Cerita di Balik Aplikasi AR Budaya Lampung",
    "excerpt": "Kerucut, limas, dan lingkaran ternyata ada di Menara Siger. Begini cara budaya Lampung dan rumus matematika bertemu di layar HP.",
    "image": "/blog-img/belajar-geometri-dari-siger-lampung.webp",
    "imageAlt": "Hasil pemindaian AR yang menampilkan model Siger tiga dimensi di layar ponsel",
    "category": "AR & Animasi",
    "date": "2026-12-09",
    "updated": "2026-12-24",
    "readTime": 3,
    "slug": "belajar-geometri-dari-siger-lampung",
    "keywords": [
      "aplikasi AR pendidikan",
      "media pembelajaran AR",
      "budaya Lampung",
      "Menara Siger"
    ],
    "links": []
  },
  {
    "title": "Kirim File Besar Tanpa Flashdisk dan Tanpa Hasil Foto Jadi Buram",
    "excerpt": "Video 3 GB, foto pernikahan ratusan lembar, atau file cetak pelanggan. Ini cara memindahkannya tanpa drama kabel dan tanpa kualitas turun.",
    "image": "/blog-img/kirim-file-besar-tanpa-flashdisk.webp",
    "imageAlt": "Layar kirim file SHAREHIN dengan tiga file siap dikirim ke laptop kantor",
    "category": "Tips Digital",
    "date": "2026-12-08",
    "updated": "2026-12-24",
    "readTime": 3,
    "slug": "kirim-file-besar-tanpa-flashdisk",
    "keywords": [
      "kirim file besar",
      "transfer file laptop ke hp",
      "kirim file tanpa flashdisk"
    ],
    "links": []
  },
  {
    "title": "Domain .com, .id, atau .my.id? Pilih yang Cocok, Bukan yang Keren",
    "excerpt": "Bingung pilih akhiran domain? Kita bedah bedanya dengan bahasa sehari-hari, plus kesalahan kecil yang bikin repot dua tahun kemudian.",
    "image": "/blog-img/pilih-domain-com-id-atau-my-id.webp",
    "imageAlt": "Ilustrasi papan penunjuk jalan bertuliskan pilihan domain .com, .id, .co.id, dan .my.id",
    "category": "Domain & Performa",
    "date": "2026-12-07",
    "updated": "2026-12-24",
    "readTime": 3,
    "slug": "pilih-domain-com-id-atau-my-id",
    "keywords": [
      "beda domain com dan id",
      "domain my.id",
      "syarat domain co.id"
    ],
    "links": []
  },
  {
    "title": "Masih Catat Penjualan di Buku? Ini Tanda Warungmu Sudah Butuh Aplikasi Kasir",
    "excerpt": "Buku catatan tidak salah. Tapi ada titik ketika warung mulai bocor halus tanpa ketahuan. Ini tanda-tandanya, dan cara pindah pelan-pelan.",
    "image": "/blog-img/tanda-warung-butuh-aplikasi-kasir.webp",
    "imageAlt": "Layar kasir HINPOS berdampingan dengan ilustrasi buku catatan penjualan",
    "category": "Kasir & Toko",
    "date": "2026-12-06",
    "updated": "2026-12-24",
    "readTime": 3,
    "slug": "tanda-warung-butuh-aplikasi-kasir",
    "keywords": [
      "aplikasi kasir warung",
      "kasir UMKM",
      "pembukuan warung"
    ],
    "links": [
      "printer-struk-58-atau-80-mm"
    ]
  },
  {
    "title": "Website Sudah Jadi, Tapi Kok Sepi? Cek 7 Hal Ini Dulu",
    "excerpt": "Punya website tapi pengunjungnya itu-itu saja? Sebelum buru-buru pasang iklan, cek tujuh hal sederhana yang paling sering bikin website sepi.",
    "image": "/blog-img/website-sudah-jadi-tapi-sepi-pengunjung.webp",
    "imageAlt": "Ilustrasi toko di jalan kosong sebagai perumpamaan website yang sepi pengunjung",
    "category": "Pembuatan Website",
    "date": "2026-12-05",
    "updated": "2026-12-24",
    "readTime": 4,
    "slug": "website-sudah-jadi-tapi-sepi-pengunjung",
    "keywords": [
      "website sepi pengunjung",
      "cara menaikkan pengunjung website",
      "website bisnis"
    ],
    "links": [
      "gambar-website-berat-bikin-lemot",
      "usaha-muncul-di-google-maps",
      "cara-membaca-google-search-console"
    ]
  },
  {
    "title": "Jasa Pembuatan Website Profesional: Apa Saja yang Kamu Dapat dari HINAI Tech",
    "excerpt": "Sebelum memesan website, kamu berhak tahu apa yang akan diterima. Ini isi layanan kami, dari konsultasi sampai setelah website tayang.",
    "image": "/blog-img/jasa-pembuatan-website-profesional.webp",
    "imageAlt": "Tampilan website HINAI Tech di laptop dengan daftar hal yang diterima klien",
    "category": "Pembuatan Website",
    "date": "2026-12-04",
    "updated": "2026-12-24",
    "readTime": 3,
    "slug": "jasa-pembuatan-website-profesional",
    "keywords": [
      "jasa pembuatan website",
      "jasa website profesional",
      "jasa pembuatan website company profile"
    ],
    "links": [
      "cara-membuat-website-untuk-usaha"
    ],
    "service": {
      "href": "/services/web",
      "message": "Halo HINAI Tech, saya ingin konsultasi pembuatan website."
    }
  },
  {
    "title": "Cara Membaca Google Search Console untuk Pemula: Cukup Pahami 4 Angka Ini",
    "excerpt": "Klik, tayangan, CTR, dan posisi. Pahami empat angka ini dan kamu tahu halaman mana yang harus dibenahi lebih dulu.",
    "image": "/blog-img/cara-membaca-google-search-console.webp",
    "imageAlt": "Ilustrasi panel performa pencarian dengan empat angka utama dan grafik",
    "category": "SEO",
    "date": "2026-12-03",
    "updated": "2026-12-24",
    "readTime": 3,
    "slug": "cara-membaca-google-search-console",
    "keywords": [
      "cara membaca google search console",
      "google search console pemula",
      "cara cek performa website"
    ],
    "links": [
      "gambar-website-berat-bikin-lemot",
      "cara-riset-keyword-gratis",
      "website-sudah-jadi-tapi-sepi-pengunjung"
    ]
  },
  {
    "title": "Jasa Pembuatan Landing Page: Halaman yang Siap Menyambut Orang dari Iklanmu",
    "excerpt": "Iklan mendatangkan orang, landing page yang meyakinkan mereka. Lihat apa saja yang kami siapkan supaya klik iklanmu tidak terbuang.",
    "image": "/blog-img/jasa-pembuatan-landing-page-untuk-iklan.webp",
    "imageAlt": "Landing page HINPOS buatan HINAI Tech ditampilkan di laptop",
    "category": "Landing Page",
    "date": "2026-12-02",
    "updated": "2026-12-24",
    "readTime": 3,
    "slug": "jasa-pembuatan-landing-page-untuk-iklan",
    "keywords": [
      "jasa pembuatan landing page",
      "jasa landing page",
      "landing page untuk iklan"
    ],
    "links": [
      "website-vs-landing-page",
      "iklan-50-ribu-sehari"
    ],
    "service": {
      "href": "/services/landing-page",
      "message": "Halo HINAI Tech, saya ingin konsultasi pembuatan landing page."
    }
  },
  {
    "title": "Cara Membuat QR Code yang Gampang Dipindai dan Tidak Mati di Tengah Jalan",
    "excerpt": "QR code terlihat sepele sampai pelanggan mengarahkan kamera tiga kali dan gagal. Ini aturan ukuran, warna, dan cara mengujinya.",
    "image": "/blog-img/cara-membuat-qr-code-yang-gampang-dipindai.webp",
    "imageAlt": "Ilustrasi QR code di kartu meja kafe yang sedang dipindai ponsel",
    "category": "Tips Digital",
    "date": "2026-12-01",
    "updated": "2026-12-24",
    "readTime": 3,
    "slug": "cara-membuat-qr-code-yang-gampang-dipindai",
    "keywords": [
      "cara membuat qr code",
      "qr code menu",
      "ukuran qr code"
    ],
    "links": []
  },
  {
    "title": "Jasa Pembuatan Aplikasi Custom: Kalau Aplikasi Jadi Tidak Lagi Pas",
    "excerpt": "Android, iOS, web, atau desktop. Kapan kamu butuh aplikasi custom, apa yang kami kerjakan, dan produk nyata yang bisa kamu coba sendiri.",
    "image": "/blog-img/jasa-pembuatan-aplikasi-custom.webp",
    "imageAlt": "Aplikasi SHAREHIN di laptop dan Jadwal Pintarku di ponsel buatan HINAI Tech",
    "category": "Pembuatan Aplikasi",
    "date": "2026-11-30",
    "updated": "2026-12-24",
    "readTime": 3,
    "slug": "jasa-pembuatan-aplikasi-custom",
    "keywords": [
      "jasa pembuatan aplikasi",
      "jasa pembuatan aplikasi android",
      "jasa aplikasi custom"
    ],
    "links": [
      "tahapan-membuat-aplikasi-android",
      "aplikasi-web-mobile-dan-desktop-perbedaan-keunggulan"
    ],
    "service": {
      "href": "/services/applications",
      "message": "Halo HINAI Tech, saya ingin konsultasi pembuatan aplikasi."
    }
  },
  {
    "title": "Muncul Tulisan \"Tidak Aman\" di Browser? Ini Artinya dan Cara Membereskannya",
    "excerpt": "Peringatan itu bukan berarti websitemu kena virus. Kenali fungsi SSL, bedanya dengan aman yang sesungguhnya, dan langkah memperbaikinya.",
    "image": "/blog-img/arti-tidak-aman-di-browser-dan-ssl.webp",
    "imageAlt": "Ilustrasi bilah alamat browser dengan status tidak aman dan status terkunci",
    "category": "Keamanan Digital",
    "date": "2026-11-29",
    "updated": "2026-12-24",
    "readTime": 3,
    "slug": "arti-tidak-aman-di-browser-dan-ssl",
    "keywords": [
      "website tidak aman",
      "apa itu SSL",
      "cara mengaktifkan https"
    ],
    "links": [
      "cara-melindungi-website-dari-hacker"
    ]
  },
  {
    "title": "Jasa Penulisan Artikel SEO: Tulisan yang Enak Dibaca Orang, Dipahami Google",
    "excerpt": "Artikel penuh kata kunci tapi tidak ada yang tahan membacanya? Begini cara kami menulis, apa yang kamu terima, dan contoh yang bisa dibaca sekarang.",
    "image": "/blog-img/jasa-penulisan-artikel-seo.webp",
    "imageAlt": "Halaman blog HINAI Tech sebagai contoh hasil penulisan artikel",
    "category": "SEO",
    "date": "2026-11-28",
    "updated": "2026-12-24",
    "readTime": 3,
    "slug": "jasa-penulisan-artikel-seo",
    "keywords": [
      "jasa penulisan artikel SEO",
      "jasa artikel SEO",
      "jasa penulis konten"
    ],
    "links": [
      "printer-struk-58-atau-80-mm",
      "akurasi-99-persen-bisa-menipu",
      "website-sudah-jadi-tapi-sepi-pengunjung",
      "cara-riset-keyword-gratis"
    ],
    "service": {
      "href": "/services/seo-articles",
      "message": "Halo HINAI Tech, saya ingin konsultasi penulisan artikel SEO."
    }
  },
  {
    "title": "Laptop Rusak, Data Hilang: Cara Backup 3-2-1 yang Bisa Diterapkan Warung Sekalipun",
    "excerpt": "Tidak perlu server mahal. Tiga salinan, dua tempat berbeda, satu di luar toko. Ini cara menerapkannya dalam satu sore.",
    "image": "/blog-img/cara-backup-data-usaha-321.webp",
    "imageAlt": "Ilustrasi tiga salinan data di laptop, hard disk, dan penyimpanan online",
    "category": "Keamanan Digital",
    "date": "2026-11-27",
    "updated": "2026-12-24",
    "readTime": 3,
    "slug": "cara-backup-data-usaha-321",
    "keywords": [
      "cara backup data usaha",
      "backup 3-2-1",
      "cara mencadangkan data"
    ],
    "links": []
  },
  {
    "title": "Jasa Pembuatan Aplikasi AR untuk Media Pembelajaran, dari Ide sampai Siap Dipakai",
    "excerpt": "Punya materi yang susah dibayangkan siswa? Lihat bagaimana kami mengubahnya menjadi objek 3D di layar ponsel, dan apa saja yang disiapkan.",
    "image": "/blog-img/jasa-pembuatan-aplikasi-ar-media-pembelajaran.webp",
    "imageAlt": "Menu dan hasil pemindaian aplikasi AR budaya Lampung buatan HINAI Tech",
    "category": "AR & Animasi",
    "date": "2026-11-26",
    "updated": "2026-12-24",
    "readTime": 3,
    "slug": "jasa-pembuatan-aplikasi-ar-media-pembelajaran",
    "keywords": [
      "jasa pembuatan aplikasi AR",
      "aplikasi AR media pembelajaran",
      "jasa augmented reality"
    ],
    "links": [
      "belajar-geometri-dari-siger-lampung"
    ],
    "service": {
      "href": "/services/ar-development",
      "message": "Halo HINAI Tech, saya ingin konsultasi pembuatan aplikasi AR."
    }
  },
  {
    "title": "Cara Membuat CV ATS Friendly Tanpa Mengorbankan Keterbacaan",
    "excerpt": "CV cantik dua kolom bisa berantakan saat dibaca sistem. Pelajari susunan yang aman, cara menulis pengalaman, dan tes gratis untuk mengeceknya.",
    "image": "/blog-img/cara-membuat-cv-ats-friendly.webp",
    "imageAlt": "Ilustrasi perbandingan CV penuh hiasan dan CV sederhana yang terbaca sistem",
    "category": "Kampus & Karier",
    "date": "2026-11-25",
    "updated": "2026-12-24",
    "readTime": 3,
    "slug": "cara-membuat-cv-ats-friendly",
    "keywords": [
      "cara membuat CV ATS friendly",
      "CV ATS",
      "CV fresh graduate"
    ],
    "links": []
  },
  {
    "title": "Cara Membuat Website untuk Usaha dari Nol: Panduan Lengkap untuk Pemula",
    "excerpt": "Dari menentukan tujuan, memilih domain, menyusun halaman, sampai website tayang dan ditemukan pelanggan. Panduan lengkap tanpa istilah yang bikin pusing.",
    "image": "/blog-img/cara-membuat-website-untuk-usaha.webp",
    "imageAlt": "Ilustrasi tahapan membangun website usaha dari sketsa sampai tayang",
    "category": "Pembuatan Website",
    "date": "2026-11-24",
    "updated": "2026-12-24",
    "readTime": 10,
    "slug": "cara-membuat-website-untuk-usaha",
    "keywords": [
      "cara membuat website",
      "cara membuat website usaha",
      "membuat website dari nol",
      "website bisnis pemula"
    ],
    "links": [
      "website-vs-landing-page",
      "pilih-domain-com-id-atau-my-id",
      "cara-riset-keyword-gratis",
      "berapa-biaya-pembuatan-website-faktor-yang-memengaruhi-harga",
      "website-tiga-bahasa-termasuk-arab"
    ]
  },
  {
    "title": "Cara Riset Keyword Gratis untuk Pemula: Temukan Kata yang Benar-Benar Dicari Orang",
    "excerpt": "Tidak perlu alat mahal. Pelajari cara mencari, memilah, dan memakai keyword dengan alat gratis, lengkap dengan contoh dan lembar kerja sederhana.",
    "image": "/blog-img/cara-riset-keyword-gratis.webp",
    "imageAlt": "Ilustrasi kolom pencarian dengan saran kata kunci yang dipilah",
    "category": "SEO",
    "date": "2026-11-23",
    "updated": "2026-12-24",
    "readTime": 10,
    "slug": "cara-riset-keyword-gratis",
    "keywords": [
      "cara riset keyword",
      "riset keyword gratis",
      "cara mencari kata kunci",
      "riset kata kunci pemula"
    ],
    "links": [
      "cara-membaca-google-search-console",
      "usaha-muncul-di-google-maps"
    ]
  },
  {
    "title": "Cara Menghitung HPP dan Harga Jual yang Benar, Lengkap dengan Contoh",
    "excerpt": "Laris tapi uangnya tidak kelihatan? Bisa jadi harga jualmu salah sejak awal. Ini cara menghitung HPP, biaya tersembunyi, dan harga jual dengan contoh nyata.",
    "image": "/blog-img/cara-menghitung-hpp-dan-harga-jual.webp",
    "imageAlt": "Ilustrasi kalkulator, bahan baku, dan label harga produk",
    "category": "Kasir & Toko",
    "date": "2026-11-22",
    "updated": "2026-12-24",
    "readTime": 9,
    "slug": "cara-menghitung-hpp-dan-harga-jual",
    "keywords": [
      "cara menghitung HPP",
      "rumus HPP",
      "cara menentukan harga jual",
      "harga pokok penjualan UMKM"
    ],
    "links": [
      "tanda-warung-butuh-aplikasi-kasir"
    ]
  },
  {
    "title": "Cara Jualan Online untuk Pemula: Dari Memilih Produk sampai Pesanan Pertama",
    "excerpt": "Panduan langkah demi langkah memulai jualan online dengan modal kecil. Memilih produk, tempat jualan, foto, harga, pengiriman, sampai pembeli kembali lagi.",
    "image": "/blog-img/cara-jualan-online-untuk-pemula.webp",
    "imageAlt": "Ilustrasi paket pesanan, ponsel, dan meja kerja penjual online",
    "category": "Kasir & Toko",
    "date": "2026-11-21",
    "updated": "2026-12-24",
    "readTime": 10,
    "slug": "cara-jualan-online-untuk-pemula",
    "keywords": [
      "cara jualan online",
      "jualan online untuk pemula",
      "cara memulai bisnis online",
      "jualan online modal kecil"
    ],
    "links": [
      "cara-menghitung-hpp-dan-harga-jual",
      "cara-riset-keyword-gratis",
      "pakai-ai-balas-chat-pelanggan",
      "waspada-undangan-apk-di-whatsapp",
      "cara-stok-opname-toko",
      "iklan-50-ribu-sehari",
      "cara-bikin-brief-logo"
    ]
  },
  {
    "title": "Cara Membuat Aplikasi Android untuk Pemula: Tahapan dari Ide sampai Rilis",
    "excerpt": "Punya ide aplikasi tapi bingung mulai dari mana? Ikuti tahapannya, dari menguji ide, merancang layar, memilih teknologi, sampai tayang di Google Play.",
    "image": "/blog-img/tahapan-membuat-aplikasi-android.webp",
    "imageAlt": "Ilustrasi sketsa layar aplikasi yang berubah menjadi aplikasi di ponsel",
    "category": "Pembuatan Aplikasi",
    "date": "2026-11-20",
    "updated": "2026-12-24",
    "readTime": 10,
    "slug": "tahapan-membuat-aplikasi-android",
    "keywords": [
      "cara membuat aplikasi android",
      "tahapan pembuatan aplikasi",
      "membuat aplikasi untuk pemula",
      "biaya membuat aplikasi"
    ],
    "links": [
      "aplikasi-web-mobile-dan-desktop-perbedaan-keunggulan",
      "sebelum-rilis-aplikasi-di-google-play"
    ]
  },
  {
    "title": "Cara Membuat Prompt AI yang Hasilnya Langsung Bisa Dipakai, Lengkap dengan Contoh",
    "excerpt": "Jawaban AI terasa umum dan kaku? Biasanya karena perintahnya kurang jelas. Pelajari enam unsur prompt yang baik, contoh sebelum dan sesudah, dan cara mengeceknya.",
    "image": "/blog-img/cara-membuat-prompt-ai.webp",
    "imageAlt": "Ilustrasi susunan prompt AI dari peran, konteks, tugas, sampai format",
    "category": "AI & Data",
    "date": "2026-11-19",
    "updated": "2026-12-24",
    "readTime": 10,
    "slug": "cara-membuat-prompt-ai",
    "keywords": [
      "cara membuat prompt AI",
      "contoh prompt AI",
      "prompt ChatGPT bahasa Indonesia",
      "prompt AI untuk bisnis"
    ],
    "links": [
      "pakai-ai-balas-chat-pelanggan"
    ]
  },
  {
    "title": "Cara Stok Opname Toko yang Rapi: Langkah, Contoh Tabel, dan Cara Mengatasi Selisih",
    "excerpt": "Catatan bilang ada 24, di rak cuma 19. Pelajari cara stok opname tanpa menutup toko seharian, membaca selisih, dan mencegahnya terulang.",
    "image": "/blog-img/cara-stok-opname-toko.webp",
    "imageAlt": "Ilustrasi rak barang dengan papan catatan hitung stok",
    "category": "Kasir & Toko",
    "date": "2026-11-18",
    "updated": "2026-12-24",
    "readTime": 9,
    "slug": "cara-stok-opname-toko",
    "keywords": [
      "cara stok opname",
      "stok opname toko",
      "contoh tabel stok opname",
      "cara mengatasi selisih stok"
    ],
    "links": [
      "cara-menghitung-hpp-dan-harga-jual",
      "rapikan-data-excel-sebelum-dashboard"
    ]
  },
  {
    "title": "Cara Mengamankan Akun WhatsApp, Email, dan Media Sosial dari Peretasan",
    "excerpt": "Akun diambil alih biasanya bukan karena peretas jenius, tapi karena satu kode yang dibagikan. Ini panduan lengkap mengamankan akun dan langkah kalau telanjur kena.",
    "image": "/blog-img/cara-mengamankan-akun-dari-peretasan.webp",
    "imageAlt": "Ilustrasi perisai yang melindungi ikon pesan, email, dan profil",
    "category": "Keamanan Digital",
    "date": "2026-11-17",
    "updated": "2026-12-24",
    "readTime": 10,
    "slug": "cara-mengamankan-akun-dari-peretasan",
    "keywords": [
      "cara mengamankan akun",
      "cara mengamankan WhatsApp",
      "verifikasi dua langkah",
      "akun diretas"
    ],
    "links": [
      "waspada-undangan-apk-di-whatsapp",
      "cara-melindungi-website-dari-hacker"
    ]
  }
]

export const getBlogArticle = (slug: string) => blogArticles.find((item) => item.slug === slug)
