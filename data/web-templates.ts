/**
 * Template bawaan. Halaman contohnya ada di public/templates/<slug>.html.
 * Untuk menambah tanpa kode, pakai dashboard: /admin/template.
 * "features" hanya berisi hal yang benar-benar ada di halaman contohnya.
 */
export type WebTemplate = {
  slug: string; name: string; category: string; description: string; style: string; features: string[]; pages: string[]
  thumbnail: string; shot_desktop: string; shot_mobile: string; preview_url: string
  /** null: belum ditetapkan, jadi yang tampil adalah price_label. */
  price: number | null; price_label: string; sort: number
}

const make = (sort: number, slug: string, name: string, category: string, style: string, description: string, features: string[], pages: string[]): WebTemplate => ({
  slug, name, category, style, description, features, pages, sort, price: null, price_label: "Konsultasi Penawaran",
  thumbnail: `/templates/gambar/${slug}-desktop.webp`, shot_desktop: `/templates/gambar/${slug}-desktop.webp`, shot_mobile: `/templates/gambar/${slug}-hp.webp`, preview_url: `/templates/${slug}.html`,
})

export const webTemplates: WebTemplate[] = [
  make(1, "kedai-rantau", "Kedai Rantau", "Restaurant & Cafe", "Creative & Colorful", "Layar terbelah: cerita kedai menetap di kiri, papan menu bergulir di kanan.", ["Menu bertab per kategori", "Status buka atau tutup otomatis", "Tombol pesan meja", "Jam buka dan lokasi"], ["Pembuka", "Papan menu", "Jam buka", "Lokasi"]),
  make(2, "orbit-saas", "Orbit", "Technology & Startup", "Futuristic Technology", "Halaman produk digital dengan contoh aplikasi yang bergerak langsung di layar.", ["Grafik contoh yang bergerak", "Tab tampilan aplikasi", "Tabel harga bulanan dan tahunan", "Tampilan gelap"], ["Pembuka", "Demo aplikasi", "Keunggulan", "Harga"]),
  make(3, "pasar-rumah", "Pasar Rumah", "Online Store & E-Commerce", "Modern Minimalist", "Etalase toko dengan pencarian, kategori, dan keranjang belanja yang bisa dipakai.", ["Pencarian barang", "Filter kategori", "Keranjang belanja dan total", "Harga coret", "Pesan lewat WhatsApp"], ["Etalase", "Kategori", "Keranjang"]),
  make(4, "tegak-studio", "Tegak Studio", "Construction & Architecture", "Professional Business", "Denah yang tergambar sendiri saat halaman dibuka, dengan huruf besar khas studio.", ["Animasi gambar denah", "Galeri proyek yang bisa digeser", "Tahapan kerja", "Ajakan kunjungan lokasi"], ["Pembuka", "Proyek", "Cara kerja", "Kontak"]),
  make(5, "klinik-asih", "Klinik Asih", "Healthcare & Clinic", "Professional Business", "Pasien memilih dokter, hari, dan jam langsung dari layar pertama.", ["Pemilihan dokter dan jam praktik", "Penanda jam yang sudah penuh", "Daftar layanan", "Tombol darurat"], ["Buat janji", "Layanan", "Persiapan pasien"]),
  make(6, "kirana-lookbook", "Kirana", "Beauty & Fashion", "Elegant Luxury", "Lookbook seperti majalah mode, dengan gambar bertumpuk dan judul miring besar.", ["Lookbook bertumpuk", "Simpan barang favorit", "Tabel ukuran", "Tombol tanya stok"], ["Pembuka", "Koleksi", "Panduan ukuran"]),
  make(7, "rute-nusantara", "Rute Nusantara", "Travel & Tourism", "Playful & Friendly", "Pilih tujuan di peta, lalu tiket dan rencana perjalanannya ikut berubah.", ["Peta tujuan interaktif", "Tiket yang berubah otomatis", "Rencana per hari", "Daftar yang termasuk dan tidak"], ["Peta", "Tiket perjalanan", "Rencana harian", "Ketentuan"]),
  make(8, "sekolah-lentera", "Sekolah Lentera", "Education & School", "Playful & Friendly", "Ceria dan bulat, menampilkan jenjang kelas sebagai anak tangga.", ["Jadwal harian interaktif", "Formulir pendaftaran", "Informasi jenjang kelas", "Tahapan mendaftar"], ["Pembuka", "Jenjang", "Sehari di sekolah", "Pendaftaran"]),
  make(9, "nalar-rekan", "Nalar & Rekan", "Finance & Consulting", "Classic & Elegant", "Tata letak koran bisnis: tiga kolom, huruf serif, dan satu grafik yang bercerita.", ["Simulasi laba dengan penggeser", "Tanggal otomatis", "Tata letak tiga kolom", "Daftar layanan"], ["Halaman muka", "Layanan", "Simulasi laba", "Kantor"]),
  make(10, "huni-properti", "Huni", "Property & Real Estate", "Premium Corporate", "Cari rumah, buka denahnya, dan hitung cicilan di halaman yang sama.", ["Pencarian menurut lokasi, kamar, dan harga", "Simulasi cicilan", "Denah rumah", "Kartu daftar properti"], ["Pencarian", "Daftar rumah", "Denah", "Simulasi cicilan"]),
  make(11, "sehati-undangan", "Sehati", "Wedding & Event", "Elegant Luxury", "Undangan yang dibuka seperti amplop, lalu menghitung hari sampai acara.", ["Animasi buka undangan", "Hitung mundur", "Konfirmasi kehadiran", "Rangkaian acara dan lokasi"], ["Sampul", "Hitung mundur", "Acara", "Konfirmasi"]),
  make(12, "jejak-portofolio", "Jejak", "Personal & Portfolio", "Creative & Colorful", "Daftar karya dengan huruf raksasa. Gambar dan warna latar muncul saat disentuh.", ["Pratinjau karya saat disentuh", "Warna latar berubah per karya", "Tombol ajak kerja"], ["Pembuka", "Daftar karya", "Kontak"]),
]

export const TEMPLATE_CATEGORIES = [
  "Business & Company Profile", "Corporate & Enterprise", "Landing Page", "Online Store & E-Commerce", "Restaurant & Cafe", "Education & School", "Personal & Portfolio", "Creative Agency", "Technology & Startup",
  "Healthcare & Clinic", "Property & Real Estate", "Travel & Tourism", "Wedding & Event", "Organization & Community", "Automotive", "Finance & Consulting", "Beauty & Fashion", "Hotel & Hospitality", "Construction & Architecture", "Other & Custom",
].map((name) => ({ name, slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-") }))
