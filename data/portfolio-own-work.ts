import type { FeatureKey } from "@/data/portfolio-showcase"

/**
 * Karya HINAI Tech sendiri: produk yang sudah tayang, artikel yang sudah
 * terbit, dan materi desain yang benar-benar dibuat. Jangan menambahkan klien
 * atau angka hasil yang tidak bisa dibuktikan.
 */
export type OwnWork = {
  id: number
  title: string
  category: string
  images: string[]
  client: string
  year: string
  description: string
  results: string[]
  services: string[]
  features: FeatureKey[]
  link?: { href: string; kind: "site" | "product" | "article" | "service" }
}

const P = "/portfolio-img/produk/"
const K = "/portfolio-img/karya/"
const HINAI = "HINAI Tech"

const article = (
  id: number,
  slug: string,
  title: string,
  description: string,
  image: string,
  features: FeatureKey[] = ["seo", "keyword", "internallink"]
): OwnWork => ({
  id,
  title,
  category: "Artikel",
  images: [image],
  client: "Blog HINAI Tech",
  year: "2026",
  description,
  results: ["Sudah terbit dan bisa dibaca lengkap", "Ditulis dan dirancang oleh tim HINAI Tech"],
  services: ["SEO Article Writing", "Content Strategy"],
  features,
  link: { href: `/blog/${slug}`, kind: "article" },
})

/** Ditampilkan paling awal: produk yang bisa langsung dicoba. */
export const featuredWork: OwnWork[] = [
  {
    id: 109,
    title: "NIKAHIN Digital – Website Undangan Pernikahan",
    category: "Website",
    images: [P + "nikahin-beranda.webp", P + "nikahin-template.webp", P + "nikahin-tema.webp"],
    client: HINAI,
    year: "2026",
    description:
      "Aplikasi website untuk membuat undangan pernikahan sendiri: pilih tema, isi nama dan acara, pilih paket, lalu bagikan lewat WhatsApp.",
    results: [
      "Sudah online di nikah.hinaitech.com",
      "548 tema dengan motif dari 39 budaya Nusantara",
      "Setiap tema punya demo yang bisa dibuka tanpa akun",
    ],
    services: ["Web Application", "UI/UX Design", "Backend Development"],
    features: ["weddingthemes", "livepreview", "search", "responsive"],
    link: { href: "/products/nikahin-digital", kind: "product" },
  },
  {
    id: 101,
    title: "HINPOS – Aplikasi Kasir untuk Semua Jenis Usaha",
    category: "Application",
    images: [P + "hinpos-kasir.webp", P + "hinpos-dasbor.webp"],
    client: HINAI,
    year: "2026",
    description:
      "Aplikasi kasir Windows dengan stok, laporan laba rugi, meja, dapur, dan struk printer thermal. HP dan tablet tersambung lewat Wi-Fi toko.",
    results: [
      "42 fitur dalam satu paket",
      "Berjalan tanpa internet, data tersimpan di komputer toko",
      "Mendukung Windows 7 sampai 11",
    ],
    services: ["UI/UX Design", "Backend Development", "Pengembangan Aplikasi Desktop"],
    features: ["cashier", "stock", "receipt", "chart"],
    link: { href: "/products/hinpos", kind: "product" },
  },
  {
    id: 102,
    title: "SHAREHIN – Kirim File Antar Perangkat",
    category: "Application",
    images: [P + "sharehin-aplikasi.webp", P + "sharehin-kirim.webp", P + "sharehin-pesanan.webp"],
    client: HINAI,
    year: "2026",
    description:
      "Aplikasi untuk mengirim file dan folder langsung ke komputer atau ponsel lain, terenkripsi dan tanpa batas ukuran.",
    results: [
      "Tersedia untuk Windows, Android, Linux, dan browser",
      "Tetap jalan tanpa internet di satu jaringan",
      "Setiap file dicek dengan SHA-256 saat tiba",
    ],
    services: ["UI/UX Design", "Pengembangan Aplikasi Desktop", "Web Application"],
    features: ["transfer", "encrypted", "qr", "offline"],
    link: { href: "/products/sharehin", kind: "product" },
  },
  {
    id: 103,
    title: "Jadwal Pintarku – Aplikasi Jadwal Siswa dan Mahasiswa",
    category: "Application",
    images: [P + "jadwal-kuliah.webp", P + "jadwal-tampilan.webp"],
    client: HINAI,
    year: "2026",
    description:
      "Aplikasi Android di Google Play untuk jadwal kelas, tugas, ujian, presensi, nilai, dan IPK.",
    results: [
      "Sudah tayang di Google Play",
      "Bisa dipakai tanpa akun dan tanpa internet",
      "Impor jadwal dari Excel dan CSV",
    ],
    services: ["UI/UX Design", "Mobile Application Development"],
    features: ["calendar", "reminderclass", "gpa", "offline"],
    link: { href: "/products/jadwal-pintarku", kind: "product" },
  },
  {
    id: 104,
    title: "Ruang Digital – Website Jasa untuk Mahasiswa",
    category: "Website",
    images: [P + "ruang-beranda.webp", P + "ruang-katalog.webp"],
    client: HINAI,
    year: "2026",
    description:
      "Website katalog jasa mahasiswa dengan pencarian, filter kategori, halaman detail, dan pemesanan lewat WhatsApp.",
    results: ["Sudah online di digital.hinaitech.com", "Katalog bisa dicari dan disaring per kategori"],
    services: ["Website Development", "UI/UX Design", "Responsive Web Design"],
    features: ["catalog", "search", "whatsapp", "responsive"],
    link: { href: "https://digital.hinaitech.com", kind: "site" },
  },
  {
    id: 105,
    title: "Website Perusahaan HINAI Tech Tiga Bahasa",
    category: "Website",
    images: [P + "hinai-beranda.webp", P + "hinai-layanan.webp", P + "hinai-arab.webp"],
    client: HINAI,
    year: "2026",
    description:
      "Website yang sedang Anda buka: profil perusahaan, layanan, produk, blog, dan portofolio dalam bahasa Indonesia, Inggris, dan Arab.",
    results: ["Pilihan tiga bahasa, termasuk tata letak kanan ke kiri", "Mode terang dan gelap"],
    services: ["Next.js Development", "UI/UX Design", "Responsive Web Design"],
    features: ["multilang", "darklight", "cms", "responsive"],
    link: { href: "/", kind: "site" },
  },
  {
    id: 106,
    title: "Landing Page HINPOS",
    category: "Landing Page",
    images: [P + "hinpos-beranda.webp"],
    client: HINAI,
    year: "2026",
    description:
      "Landing page dengan contoh struk yang berubah sesuai jenis usaha pengunjung, galeri layar aplikasi, dan tombol unduh langsung.",
    results: ["Contoh struk untuk 10 jenis usaha", "Unduhan dan WhatsApp terlihat sejak layar pertama"],
    services: ["Landing Page Development", "Copywriting", "UI/UX Design"],
    features: ["leadform", "whatsapp", "responsive"],
    link: { href: "https://pos.hinaitech.com/", kind: "site" },
  },
  {
    id: 107,
    title: "Landing Page SHAREHIN",
    category: "Landing Page",
    images: [P + "sharehin-beranda.webp"],
    client: HINAI,
    year: "2026",
    description:
      "Landing page produk dengan penjelasan per situasi, tampilan asli aplikasi, perbandingan paket, dan cara membeli.",
    results: ["Tombol unduh menyesuaikan sistem operasi pengunjung", "Harga dan langkah pembelian ada di satu halaman"],
    services: ["Landing Page Development", "Copywriting", "UI/UX Design"],
    features: ["leadform", "responsive", "darklight"],
    link: { href: "https://share.hinaitech.com/", kind: "site" },
  },
  {
    id: 108,
    title: "Landing Page Jadwal Pintarku",
    category: "Landing Page",
    images: [P + "jadwal-beranda.webp"],
    client: HINAI,
    year: "2026",
    description:
      "Landing page aplikasi yang bercerita lewat satu hari seorang siswa atau mahasiswa, lalu mengarahkan ke Google Play.",
    results: ["Mode siswa dan mahasiswa di halaman yang sama", "Kode QR menuju Google Play"],
    services: ["Landing Page Development", "Copywriting", "UI/UX Design"],
    features: ["leadform", "qr", "responsive"],
    link: { href: "https://jadwal.hinaitech.com", kind: "site" },
  },
]

export const moreWork: OwnWork[] = [
  /* ---------- Media sosial ---------- */
  {
    id: 201,
    title: "Seri Feed “Kolom Pencarian” HINAI Tech",
    category: "Social Media",
    images: [1, 2, 3, 4, 5].map((n) => `${K}sosmed-pencarian-${n}.webp`),
    client: HINAI,
    year: "2025",
    description:
      "Seri konten dengan satu format yang mudah dikenali: kolom pencarian sebagai judul, satu gambar sebagai pesan.",
    results: ["Satu template untuk banyak topik", "Pesan terbaca sebelum pengguna menggeser layar"],
    services: ["Social Media Design", "Content Strategy"],
    features: ["feed", "template", "brand"],
    link: { href: "https://instagram.com/hinaitech", kind: "site" },
  },
  {
    id: 202,
    title: "Konten Promosi Jasa Website",
    category: "Social Media",
    images: [1, 2, 3].map((n) => `${K}sosmed-web-${n}.webp`),
    client: HINAI,
    year: "2026",
    description:
      "Rangkaian konten yang memperkenalkan jasa pembuatan website: manfaat, jenis layanan, dan contoh tampilan di berbagai perangkat.",
    results: ["Warna dan tata letak seragam di semua konten", "Ajakan bertindak jelas di setiap gambar"],
    services: ["Social Media Design", "Copywriting"],
    features: ["feed", "copy", "brand"],
    link: { href: "/services/web", kind: "service" },
  },
  {
    id: 203,
    title: "Konten Edukasi AI dan Keamanan Siber",
    category: "Social Media",
    images: [1, 2, 3].map((n) => `${K}sosmed-ai-${n}.webp`),
    client: HINAI,
    year: "2026",
    description:
      "Konten yang menjelaskan AI dan ancaman siber dengan bahasa ringan, dalam format potret 4:5 untuk feed.",
    results: ["Topik teknis disampaikan dalam satu kalimat utama", "Ukuran 1080 × 1350 piksel, siap unggah"],
    services: ["Social Media Design", "Content Strategy"],
    features: ["feed", "ready", "brand"],
    link: { href: "https://instagram.com/hinaitech", kind: "site" },
  },
  {
    id: 204,
    title: "Carousel Daftar Harga Artikel SEO",
    category: "Social Media",
    images: [1, 2, 3, 4].map((n) => `${K}sosmed-artikel-${n}.webp`),
    client: "Heroic Web by HINAI Tech",
    year: "2026",
    description:
      "Carousel yang menyusun puluhan pilihan harga menjadi tabel yang mudah dibaca di layar ponsel.",
    results: ["Harga dua bahasa dalam satu tabel", "Dipisah per paket agar mudah digeser"],
    services: ["Social Media Design", "Graphic Design"],
    features: ["feed", "pricetable", "template"],
    link: { href: "/services/seo-articles", kind: "service" },
  },
  {
    id: 205,
    title: "Konten Ajakan Bergabung Reseller",
    category: "Social Media",
    images: [K + "sosmed-reseller.webp"],
    client: HINAI,
    year: "2026",
    description:
      "Konten untuk mengajak orang bergabung ke program reseller, dengan satu objek mencolok dan sedikit teks.",
    results: ["Satu pesan, satu ajakan", "Terhubung ke halaman program reseller"],
    services: ["Social Media Design", "Copywriting"],
    features: ["feed", "copy"],
    link: { href: "/reseller-partner", kind: "service" },
  },

  /* ---------- Iklan digital ---------- */
  {
    id: 211,
    title: "Materi Promo Website Ramadhan",
    category: "Digital Ads",
    images: [K + "iklan-ramadhan.webp", K + "iklan-landing.webp"],
    client: HINAI,
    year: "2026",
    description:
      "Materi iklan untuk promo pembuatan website di bulan Ramadhan, dipasangkan dengan materi jasa landing page.",
    results: ["Harga promo menjadi pusat perhatian", "Format persegi 1080 × 1080 piksel"],
    services: ["Marketing Design", "Copywriting"],
    features: ["copy", "ready", "brand"],
    link: { href: "/services/landing-page", kind: "service" },
  },
  {
    id: 212,
    title: "Materi Promo Website Portofolio",
    category: "Digital Ads",
    images: [K + "iklan-portofolio-1.webp", K + "iklan-portofolio-2.webp"],
    client: HINAI,
    year: "2026",
    description:
      "Dua materi yang saling melengkapi: gambar pertama menjelaskan manfaat, gambar kedua menunjukkan tiga pilihan paket.",
    results: ["Manfaat dan harga dipisah agar mudah dicerna", "Tiga paket dibandingkan berdampingan"],
    services: ["Marketing Design", "Copywriting"],
    features: ["copy", "pricetable", "brand"],
    link: { href: "/services/web", kind: "service" },
  },

  /* ---------- SEO ---------- */
  {
    id: 221,
    title: "Struktur SEO Blog HINAI Tech",
    category: "SEO",
    images: [P + "seo-blog.webp", P + "seo-artikel.webp"],
    client: HINAI,
    year: "2026",
    description:
      "Penerapan SEO di blog kami sendiri: metadata tiap artikel, data terstruktur, dan tautan antarartikel serta halaman layanan.",
    results: [
      "12 artikel dengan judul dan deskripsi meta masing-masing",
      "Data terstruktur JSON-LD pada 7 artikel",
      "URL kanonis pada 8 artikel",
    ],
    services: ["Technical SEO", "On Page Optimization", "Content Strategy"],
    features: ["seo", "schema", "internallink", "keyword"],
    link: { href: "/blog", kind: "article" },
  },

  /* ---------- Desain ---------- */
  {
    id: 231,
    title: "Logo dan Variasi Merek HINAI Tech",
    category: "Design",
    images: [1, 2, 3].map((n) => `${K}desain-logo-${n}.webp`),
    client: HINAI,
    year: "2026",
    description: "Eksplorasi logo HINAI Tech dalam beberapa bentuk dan warna untuk website, dokumen, dan media sosial.",
    results: ["Tiga variasi logo", "Terbaca jelas di ukuran kecil"],
    services: ["Logo Design", "Brand Identity"],
    features: ["logo", "brand", "typography"],
  },
  {
    id: 232,
    title: "Logo HIN Global News",
    category: "Design",
    images: [K + "desain-news.webp"],
    client: "HIN Global News",
    year: "2025",
    description: "Logo media berita yang menggabungkan simbol dan nama dalam satu baris, dengan slogan di atasnya.",
    results: ["Bentuk horizontal untuk header website", "Dua warna biru yang mudah dicetak"],
    services: ["Logo Design", "Brand Identity"],
    features: ["logo", "typography", "brand"],
  },
  {
    id: 233,
    title: "Poster Layanan Machine Learning",
    category: "Design",
    images: [K + "desain-ml.webp"],
    client: HINAI,
    year: "2026",
    description: "Poster digital yang merangkum layanan machine learning dengan ilustrasi robot dan daftar layanan singkat.",
    results: ["Informasi inti terbaca dalam satu pandangan", "Format persegi 1080 × 1080 piksel"],
    services: ["Graphic Design", "Marketing Design"],
    features: ["ready", "typography", "brand"],
    link: { href: "/services/ai-ml", kind: "service" },
  },
  {
    id: 234,
    title: "Poster Jasa Desain dan Layanan Digital",
    category: "Design",
    images: [K + "desain-jasa.webp", K + "desain-buka.webp", K + "desain-buka-1.webp"],
    client: HINAI,
    year: "2026",
    description: "Tiga poster layanan dengan susunan daftar yang rapi, area kontak yang jelas, dan warna merek yang sama.",
    results: ["Daftar layanan mudah dipindai", "Kontak dan alamat website selalu di posisi bawah"],
    services: ["Graphic Design", "Marketing Design"],
    features: ["copy", "ready", "brand"],
    link: { href: "/services/design", kind: "service" },
  },
  {
    id: 235,
    title: "Sampul dan Promosi E-Book Teknik Rahasia SEO",
    category: "Design",
    images: [K + "desain-ebook.webp"],
    client: HINAI,
    year: "2026",
    description: "Desain sampul e-book beserta gambar promosinya, dengan judul besar dan tombol unduh yang menonjol.",
    results: ["Sampul dan materi promosi dalam satu gaya", "Judul terbaca pada ukuran thumbnail"],
    services: ["Graphic Design", "Document Design"],
    features: ["copy", "typography", "brand"],
    link: { href: "/services/design", kind: "service" },
  },

  /* ---------- Artikel yang sudah terbit di blog ---------- */
  article(241, "manfaat-video-animasi-2d-3d-promosi-pendidikan-bisnis", "Manfaat Video Animasi 2D dan 3D untuk Promosi, Pendidikan, dan Bisnis", "Pelajari manfaat video animasi 2D dan 3D untuk promosi, pendidikan, dan bisnis. Kenali perbedaan, proses produksi, contoh penerapan, serta solusi animasi dari HINAI Tech.", K + "artikel-animasi.webp", ["seo", "schema"]),
  article(242, "mengenal-artificial-intelligence-machine-learning-deep-learning", "Mengenal Artificial Intelligence, Machine Learning, dan Deep Learning serta Penerapannya dalam Dunia Bisnis", "Pelajari pengertian Artificial Intelligence, Machine Learning, dan Deep Learning, perbedaan, cara kerja, contoh penerapan, manfaat, serta implementasinya untuk bisnis modern.", K + "artikel-ai.webp", ["seo", "schema", "internallink"]),
  article(243, "aplikasi-web-mobile-dan-desktop-perbedaan-keunggulan", "Aplikasi Web, Mobile, dan Desktop: Apa Perbedaan dan Keunggulannya?", "Kenali perbedaan aplikasi web, mobile, dan desktop dari cara kerja, kelebihan, kekurangan, teknologi, biaya pengembangan, hingga cara memilih solusi yang tepat untuk bisnis.", K + "artikel-aplikasi.webp", ["seo", "schema", "internallink"]),
  article(244, "berapa-biaya-pembuatan-website-faktor-yang-memengaruhi-harga", "Berapa Biaya Pembuatan Website? Faktor yang Memengaruhi Harga", "Biaya pembuatan website bervariasi tergantung jenis, fitur, desain, dan kompleksitasnya. Temukan faktor-faktor yang memengaruhi harga website.", K + "artikel-biaya.webp", ["seo", "schema", "internallink"]),
  article(245, "mengapa-bisnis-butuh-website-profesional", "Mengapa Bisnis Membutuhkan Website Profesional di Era Digital?", "Website profesional adalah fondasi penting untuk membangun kehadiran digital bisnis, meningkatkan kredibilitas, dan memperluas jangkauan pasar.", K + "artikel-bisnis.webp", ["seo", "schema", "internallink"]),
  article(246, "website-vs-landing-page", "Website vs Landing Page: Perbedaan, Fungsi, dan Kegunaannya", "Masih bingung memilih website atau landing page untuk bisnis? Kenali perbedaan, fungsi, kelebihan, kekurangan, biaya, serta kapan bisnis membutuhkan keduanya.", K + "artikel-landing.webp", ["seo", "schema", "internallink"]),
  article(247, "apa-itu-website", "Apa Itu Website? Pengertian, Fungsi, Jenis, dan Manfaatnya untuk Bisnis", "Pelajari pengertian website, fungsi, jenis, dan manfaatnya sebagai sarana informasi, branding, dan pengembangan bisnis digital.", K + "artikel-website.webp", ["seo", "schema", "internallink"]),
  article(248, "cara-melindungi-website-dari-hacker", "Cara Melindungi Website dari Hacker", "Panduan lengkap keamanan website modern untuk melindungi bisnis dari serangan siber, malware, dan kebocoran data sensitif perusahaan.", K + "sosmed-ai-2.webp", ["seo", "keyword"]),
  article(249, "cara-website-muncul-di-halaman-pertama-google", "Cara Website Muncul di Halaman Pertama Google", "Panduan SEO modern untuk meningkatkan ranking website secara organik dan stabil di Google dengan strategi white-hat SEO terbaru 2026.", K + "desain-ebook.webp", ["seo", "keyword"]),
  article(250, "ai-automation-untuk-bisnis-kecil", "AI Automation untuk Bisnis Kecil", "Pemanfaatan AI untuk UMKM dalam meningkatkan efisiensi operasional, menghemat biaya, dan meningkatkan konversi penjualan secara otomatis.", K + "sosmed-ai-1.webp", ["seo", "keyword"]),
]
