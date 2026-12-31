import { A } from "./catalog-a"
import { B } from "./catalog-b"
import { pool } from "./photos"
import { SPECS } from "./schema"
import type { Data, Design, Section, Tone } from "./types"

/**
 * 200 template bawaan. Setiap baris di catalog-a dan catalog-b adalah satu
 * jenis usaha; "alur" menentukan cara menutup penjualannya.
 */
const STYLES: Record<string, { name: string; fonts: [string, string][]; radius: number[]; nav: string[]; scale?: number; caps?: boolean }> = {
  P: { name: "Professional Business", fonts: [["Plus Jakarta", "Plus Jakarta"], ["Archivo", "Archivo"], ["Manrope", "Manrope"], ["Work Sans", "Work Sans"], ["Rubik", "Rubik"]], radius: [10, 4, 18], nav: ["bar", "warna", "bar", "garis"] },
  C: { name: "Premium Corporate", fonts: [["Sora", "Figtree"], ["Montserrat", "Figtree"], ["Urbanist", "DM Sans"], ["Epilogue", "DM Sans"]], radius: [0, 6, 2], nav: ["atas", "bar", "garis"], scale: 0.96 },
  M: { name: "Modern Minimalist", fonts: [["DM Sans", "DM Sans"], ["Outfit", "Outfit"], ["Figtree", "Figtree"], ["Instrument Serif", "DM Sans"], ["Manrope", "Manrope"]], radius: [0, 24, 12], nav: ["bar", "tengah", "pil"] },
  L: { name: "Elegant Luxury", fonts: [["Cormorant", "Figtree"], ["Bodoni", "DM Sans"], ["Italiana", "Outfit"], ["Playfair", "Figtree"], ["Marcellus", "DM Sans"]], radius: [0, 2, 0], nav: ["tengah", "atas", "bar"], scale: 1.08 },
  K: { name: "Creative & Colorful", fonts: [["Syne", "DM Sans"], ["Bricolage", "Bricolage"], ["Anton", "DM Sans"], ["Epilogue", "Epilogue"], ["Unbounded", "Figtree"]], radius: [0, 28, 16], nav: ["garis", "pil", "warna"], scale: 1.05 },
  F: { name: "Futuristic Technology", fonts: [["Space Grotesk", "Space Grotesk"], ["Sora", "Sora"], ["Unbounded", "Space Grotesk"], ["Outfit", "Outfit"]], radius: [14, 22, 6], nav: ["pil", "bar", "atas"], scale: 0.96 },
  E: { name: "Classic & Elegant", fonts: [["Fraunces", "Work Sans"], ["Lora", "Lora"], ["Newsreader", "Work Sans"], ["DM Serif", "DM Sans"], ["Playfair", "Work Sans"]], radius: [2, 8, 0], nav: ["tengah", "bar", "garis"] },
  R: { name: "Playful & Friendly", fonts: [["Fredoka", "Figtree"], ["Rubik", "Rubik"], ["Josefin", "Figtree"], ["Bricolage", "Figtree"]], radius: [30, 24, 34], nav: ["pil", "warna", "bar"] },
}

type Pair = [string, string]
type Flow = { cta: string; cta2: string; jual: string; judul: string; cara: string; langkah: Pair[]; janji: Pair[]; tanya: Pair[]; form: string; keperluan: string; isian: string; ajakan: Pair; jam: string }
const isi = (text: string): Data[] => text.split("~").map((row) => { const [label, jenis, opsi = "", wajib = "1"] = row.split(";"); return { label, jenis, opsi, wajib: wajib === "1" } })
const NAMA = "Nama;text~Nomor WhatsApp;tel"

const FLOWS: Record<string, Flow> = {
  b2b: { cta: "Minta penawaran", cta2: "Lihat layanan", jual: "layanan", judul: "Yang kami kerjakan", cara: "Dari pertanyaan sampai barang atau jasa diterima",
    langkah: [["Ceritakan kebutuhan", "Lewat formulir atau WhatsApp, cukup beberapa kalimat."], ["Terima hitungan", "Harga, waktu, dan syaratnya tertulis."], ["Setujui dan jadwalkan", "Pekerjaan mulai setelah Anda setuju."], ["Terima laporan", "Anda tahu perkembangannya tanpa bertanya."]],
    janji: [["Harga tertulis", "Tidak ada biaya yang muncul belakangan."], ["Satu penanggung jawab", "Orang yang sama dari awal sampai selesai."], ["Jadwal jelas", "Tanggal mulai dan selesai disepakati."]],
    tanya: [["Apakah ada jumlah minimum?", "Tergantung jenis pesanannya. Tuliskan jumlah yang Anda butuhkan, nanti kami beri pilihan."], ["Berapa lama prosesnya?", "Perkiraan waktunya kami cantumkan di penawaran."], ["Bagaimana pembayarannya?", "Bertahap sesuai kesepakatan, dengan bukti di setiap tahap."], ["Bisa melayani luar kota?", "Bisa. Biaya pengirimannya kami hitung terpisah supaya jelas."]],
    form: "Minta penawaran", keperluan: "saya mau minta penawaran", isian: `${NAMA}~Nama perusahaan;text;;0~Kebutuhan;area`, ajakan: ["Hitungannya gratis, keputusannya tetap di Anda", "Kirim kebutuhan Anda dan terima penawaran tertulis."], jam: "Senin sampai Jumat, 08.00–17.00\nSabtu, 08.00–13.00" },
  kuliner: { cta: "Pesan sekarang", cta2: "Lihat menu", jual: "katalog", judul: "Menu", cara: "Pesan tanpa antre",
    langkah: [["Pilih menu", "Tekan tanda tambah di setiap menu."], ["Kirim pesanan", "Rinciannya langsung masuk ke WhatsApp kami."], ["Ambil atau diantar", "Kami kabari saat pesanan siap."]],
    janji: [["Dimasak saat dipesan", "Sampai di meja masih hangat."], ["Bisa diantar", "Atau ambil sendiri tanpa menunggu."], ["Terima pesanan besar", "Untuk rapat, arisan, dan pesta."]],
    tanya: [["Bisa pesan untuk acara?", "Bisa. Kabari jumlah porsi dan tanggalnya, sebaiknya tiga hari sebelumnya."], ["Apakah perlu reservasi?", "Tidak wajib, tetapi disarankan untuk akhir pekan dan rombongan."], ["Bisa minta tidak pedas?", "Bisa. Tuliskan saat memesan."], ["Pembayarannya bagaimana?", "Tunai, transfer, atau QRIS di tempat."]],
    form: "Pesan meja", keperluan: "saya mau pesan meja", isian: `${NAMA}~Tanggal;date~Jam;time~Jumlah orang;number`, ajakan: ["Lapar sekarang?", "Pesan lewat WhatsApp, kami siapkan selagi Anda di jalan."], jam: "Setiap hari, 10.00–22.00" },
  toko: { cta: "Belanja sekarang", cta2: "Lihat produk", jual: "katalog", judul: "Produk pilihan", cara: "Belanja dalam tiga langkah",
    langkah: [["Pilih barang", "Tekan tanda tambah untuk memasukkan ke keranjang."], ["Kirim pesanan", "Rinciannya terkirim ke WhatsApp kami."], ["Bayar dan terima", "Kami kirim ongkir, lalu barang berangkat."]],
    janji: [["Foto sesuai barang", "Minta foto tambahan kapan saja."], ["Dikemas aman", "Sampai dalam keadaan baik."], ["Boleh ditukar", "Bila barang salah atau rusak."]],
    tanya: [["Berapa ongkos kirimnya?", "Kami hitung setelah Anda mengirim alamat, dan Anda pilih kurirnya."], ["Kapan barang dikirim?", "Di hari yang sama untuk pembayaran sebelum sore."], ["Bisa ambil di toko?", "Bisa, kabari jam datangnya."], ["Bagaimana kalau barang rusak?", "Kirim foto saat membuka paket, kami ganti atau kembalikan uangnya."]],
    form: "Tanya stok", keperluan: "saya mau tanya stok", isian: `${NAMA}~Barang yang dicari;area`, ajakan: ["Barangnya menunggu Anda", "Tanya stok dan ongkir sekarang juga."], jam: "Setiap hari, 09.00–20.00" },
  janji: { cta: "Buat janji", cta2: "Lihat layanan", jual: "layanan", judul: "Layanan", cara: "Tanpa menunggu lama",
    langkah: [["Pilih layanan dan jam", "Isi formulir singkat di bawah."], ["Kami konfirmasi", "Jadwal Anda dipastikan lewat WhatsApp."], ["Datang sesuai jam", "Langsung dilayani."]],
    janji: [["Harga disampaikan di awal", "Anda setuju dulu, baru kami mulai."], ["Jadwal bisa digeser", "Cukup kabari sehari sebelumnya."], ["Alat bersih", "Dibersihkan setiap selesai dipakai."]],
    tanya: [["Harus buat janji dulu?", "Boleh datang langsung, tetapi yang membuat janji didahulukan."], ["Bisa ganti jadwal?", "Bisa, kabari kami lewat WhatsApp."], ["Pembayarannya bagaimana?", "Tunai, transfer, atau QRIS setelah selesai."], ["Bisa konsultasi dulu?", "Bisa. Kirim pertanyaan Anda, tidak dipungut biaya."]],
    form: "Pilih jadwal Anda", keperluan: "saya mau buat janji", isian: `${NAMA}~Layanan;select;@~Tanggal;date~Jam;select;Pagi | Siang | Sore | Malam`, ajakan: ["Jadwal minggu ini masih bisa dipilih", "Kirim tanggal yang Anda mau, kami pastikan tempatnya."], jam: "Senin sampai Sabtu, 09.00–20.00\nMinggu, 10.00–17.00" },
  proyek: { cta: "Konsultasi gratis", cta2: "Lihat pilihan", jual: "layanan", judul: "Pilihan untuk Anda", cara: "Dari obrolan sampai serah terima",
    langkah: [["Konsultasi", "Ceritakan keinginan dan anggarannya."], ["Survei atau kunjungan", "Kita lihat langsung keadaannya."], ["Penawaran tertulis", "Rincian harga dan waktu."], ["Pengerjaan dan serah terima", "Dengan laporan di setiap tahap."]],
    janji: [["Hitungan terbuka", "Setiap bagian ada harganya."], ["Kontrak tertulis", "Hak dan kewajiban jelas."], ["Tetap bisa dihubungi", "Setelah selesai pun kami menjawab."]],
    tanya: [["Apakah konsultasinya berbayar?", "Tidak. Biaya baru muncul setelah Anda menyetujui penawaran."], ["Bisa menyesuaikan anggaran?", "Bisa. Sebutkan angkanya, kami beri pilihan yang masuk."], ["Berapa lama prosesnya?", "Tergantung ukuran pekerjaan, dan tertulis di penawaran."], ["Bisa lihat contoh langsung?", "Bisa, buat janji kunjungan lewat formulir."]],
    form: "Mulai dari obrolan", keperluan: "saya mau konsultasi", isian: `${NAMA}~Yang diminati;select;@~Lokasi;text;;0~Cerita singkat;area;;0`, ajakan: ["Ceritakan rencana Anda, kami bantu hitung", "Konsultasi pertama tidak dipungut biaya."], jam: "Senin sampai Sabtu, 08.00–17.00" },
  inap: { cta: "Cek ketersediaan", cta2: "Lihat kamar", jual: "layanan", judul: "Pilihan kamar", cara: "Pesan langsung, tanpa perantara",
    langkah: [["Pilih tanggal", "Isi tanggal datang dan pulang."], ["Kami cek kamarnya", "Jawaban dikirim lewat WhatsApp."], ["Bayar uang muka", "Kamar langsung kami simpan."]],
    janji: [["Harga langsung", "Lebih hemat karena tanpa perantara."], ["Datang lebih awal", "Tas boleh dititipkan."], ["Tanya apa saja", "Tempat makan, jalan, dan kendaraan."]],
    tanya: [["Jam berapa bisa masuk?", "Mulai pukul 14.00, dan keluar sebelum pukul 12.00."], ["Apakah boleh membawa anak?", "Boleh. Kabari usianya supaya kami siapkan ranjang tambahan."], ["Bisa membatalkan?", "Bisa, sesuai ketentuan yang kami kirim saat pemesanan."], ["Apakah ada parkir?", "Ada, tanpa biaya tambahan."]],
    form: "Pesan kamar", keperluan: "saya mau pesan kamar", isian: `${NAMA}~Tanggal datang;date~Tanggal pulang;date~Jumlah tamu;number~Pilihan;select;@`, ajakan: ["Kamarnya terbatas di akhir pekan", "Kirim tanggal Anda, kami cek sekarang."], jam: "Resepsionis buka setiap hari, 24 jam" },
  tur: { cta: "Tanya jadwal", cta2: "Lihat paket", jual: "layanan", judul: "Paket perjalanan", cara: "Tinggal berangkat",
    langkah: [["Pilih paket", "Atau minta disusunkan sendiri."], ["Kunci tanggal", "Dengan uang muka."], ["Terima panduan", "Daftar bawaan dan titik kumpul."], ["Berangkat", "Pemandu mendampingi sampai pulang."]],
    janji: [["Rincian termasuk dan tidak", "Tertulis sebelum Anda membayar."], ["Kelompok kecil", "Tidak terburu-buru."], ["Jadwal bisa diubah", "Bila cuaca tidak memungkinkan."]],
    tanya: [["Bisa berangkat sendiri?", "Bisa. Anda digabung dengan peserta lain."], ["Apa saja yang termasuk?", "Tertulis di setiap paket. Minta rinciannya lewat WhatsApp."], ["Bagaimana kalau batal?", "Ada ketentuan pengembalian yang kami kirim di awal."], ["Bisa membuat paket sendiri?", "Bisa, untuk keluarga, sekolah, dan kantor."]],
    form: "Rencanakan perjalanan", keperluan: "saya mau tanya perjalanan", isian: `${NAMA}~Paket;select;@~Tanggal berangkat;date~Jumlah orang;number`, ajakan: ["Tanggalnya Anda yang pilih, sisanya kami", "Tanya jadwal keberangkatan terdekat."], jam: "Setiap hari, 08.00–21.00" },
  sekolah: { cta: "Daftar sekarang", cta2: "Lihat program", jual: "layanan", judul: "Program", cara: "Cara mendaftar",
    langkah: [["Isi formulir", "Data singkat, tidak sampai dua menit."], ["Berkunjung atau mencoba", "Lihat suasana dan bertemu pengajar."], ["Lengkapi berkas", "Daftarnya kami kirim."], ["Mulai belajar", "Sesuai jadwal yang dipilih."]],
    janji: [["Kelompok kecil", "Setiap peserta diperhatikan."], ["Laporan berkala", "Perkembangan disampaikan apa adanya."], ["Biaya jelas", "Tertulis sejak pendaftaran."]],
    tanya: [["Bisa berkunjung dulu?", "Bisa. Pilih harinya, kami temani berkeliling."], ["Berapa biayanya?", "Rinciannya kami kirim lengkap lewat WhatsApp, termasuk cara mencicil."], ["Kapan pendaftaran dibuka?", "Hubungi kami untuk jadwal terdekat."], ["Apa saja syaratnya?", "Daftar berkas dikirim setelah Anda mengisi formulir."]],
    form: "Formulir pendaftaran", keperluan: "saya mau mendaftar", isian: "Nama peserta;text~Nomor WhatsApp;tel~Program;select;@~Pertanyaan;area;;0", ajakan: ["Kursinya terbatas supaya belajarnya tetap nyaman", "Daftar sekarang atau jadwalkan kunjungan."], jam: "Senin sampai Jumat, 07.00–16.00\nSabtu, 08.00–12.00" },
  digital: { cta: "Coba demo", cta2: "Lihat fitur", jual: "layanan", judul: "Yang bisa dilakukan", cara: "Mulai dalam satu hari",
    langkah: [["Minta demo", "Kami tunjukkan dengan contoh usaha Anda."], ["Siapkan akun", "Data lama bisa kami bantu pindahkan."], ["Latih tim", "Sampai semua bisa memakai."], ["Pakai setiap hari", "Tim bantuan siap menjawab."]],
    janji: [["Data milik Anda", "Bisa diunduh kapan saja."], ["Bantuan berbahasa Indonesia", "Lewat WhatsApp dan telepon."], ["Berhenti kapan saja", "Tanpa denda."]],
    tanya: [["Apakah bisa dicoba dulu?", "Bisa. Minta demo dan kami siapkan akun percobaan."], ["Apakah perlu komputer baru?", "Tidak. Cukup HP atau laptop yang ada."], ["Bagaimana keamanan datanya?", "Akses diatur per orang dan cadangan dibuat rutin."], ["Bisa untuk banyak cabang?", "Bisa, semuanya terlihat dari satu akun."]],
    form: "Jadwalkan demo", keperluan: "saya mau demo", isian: `${NAMA}~Nama usaha;text~Kebutuhan utama;select;@`, ajakan: ["Lihat sendiri cara kerjanya", "Demo dilakukan dengan contoh dari usaha Anda."], jam: "Senin sampai Jumat, 08.00–18.00" },
  karya: { cta: "Ajak bekerja sama", cta2: "Lihat karya", jual: "galeri", judul: "Karya", cara: "Cara bekerja bersama saya",
    langkah: [["Cerita dulu", "Apa yang dibutuhkan dan kapan."], ["Sepakat", "Lingkup, harga, dan tenggat tertulis."], ["Dikerjakan", "Anda melihat hasil sementara."], ["Diserahkan", "Berkas akhir siap dipakai."]],
    janji: [["Balasan di hari yang sama", "Pada jam kerja."], ["Revisi disepakati", "Jumlahnya tertulis."], ["Berkas asli diserahkan", "Setelah pelunasan."]],
    tanya: [["Berapa lama pengerjaannya?", "Tergantung jenisnya. Perkiraan waktunya saya tulis di penawaran."], ["Bisa bekerja jarak jauh?", "Bisa, lewat panggilan video dan pesan."], ["Bagaimana pembayarannya?", "Uang muka di awal, sisanya setelah selesai."]],
    form: "Mulai percakapan", keperluan: "saya tertarik bekerja sama", isian: `${NAMA}~Jenis pekerjaan;select;@~Ceritakan sedikit;area`, ajakan: ["Punya ide? Ceritakan sekarang", "Saya balas dengan perkiraan waktu dan biaya."], jam: "Senin sampai Jumat, 09.00–17.00" },
  acara: { cta: "Konfirmasi kehadiran", cta2: "Lihat acara", jual: "jadwal", judul: "Rangkaian acara", cara: "Sebelum hari acara",
    langkah: [["Konfirmasi", "Isi formulir supaya tempat Anda kami siapkan."], ["Catat tanggalnya", "Jadwal lengkap ada di halaman ini."], ["Datang lebih awal", "Pintu dibuka tiga puluh menit sebelumnya."]],
    janji: [["Tempat mudah dicapai", "Petunjuk arah ada di peta."], ["Parkir tersedia", "Ikuti petunjuk petugas."], ["Bisa ditanya", "Panitia siap lewat WhatsApp."]],
    tanya: [["Boleh membawa anak?", "Boleh. Tuliskan jumlah tamu saat konfirmasi."], ["Apakah ada tempat parkir?", "Ada, di dekat pintu masuk."], ["Sampai kapan bisa konfirmasi?", "Sebaiknya tujuh hari sebelum acara."]],
    form: "Konfirmasi kehadiran", keperluan: "saya konfirmasi kehadiran", isian: `${NAMA}~Kehadiran;select;Hadir | Masih ragu | Tidak bisa hadir~Jumlah tamu;number~Ucapan;area;;0`, ajakan: ["Sampai jumpa di hari acara", "Konfirmasi sekarang supaya tempat Anda siap."], jam: "" },
  sosial: { cta: "Ikut bergabung", cta2: "Lihat kegiatan", jual: "layanan", judul: "Kegiatan kami", cara: "Cara ikut serta",
    langkah: [["Isi data singkat", "Nama dan nomor yang bisa dihubungi."], ["Pilih peran", "Relawan, anggota, atau donatur."], ["Ikut kegiatan terdekat", "Kami kirim jadwalnya."]],
    janji: [["Laporan terbuka", "Pemasukan dan pengeluaran bisa dibaca."], ["Kegiatan rutin", "Jadwal diumumkan lebih awal."], ["Siapa saja boleh", "Tidak perlu pengalaman."]],
    tanya: [["Apakah ada biaya pendaftaran?", "Tidak ada."], ["Bagaimana cara membantu tanpa datang?", "Bisa lewat donasi barang, dana, atau menyebarkan informasi."], ["Apakah laporannya bisa dilihat?", "Bisa. Kami kirim setiap bulan kepada pendukung."]],
    form: "Bergabung", keperluan: "saya mau ikut serta", isian: `${NAMA}~Ingin membantu sebagai;select;Relawan | Anggota | Donatur~Pesan;area;;0`, ajakan: ["Langkah kecil Anda berarti", "Ikut kegiatan terdekat atau bantu dari rumah."], jam: "Senin sampai Jumat, 08.00–16.00" },
}

export type Template = { slug: string; name: string; usaha: string; category: string; style: string; features: string[]; pages: string[]; design: Design; thumb: string }
type Row = { nama: string; teks: string; harga: string; foto: number | null }

const rupiah = (text: string) => { const m = text.match(/^(Mulai )?(\d+)k$/); return m ? { text: `${m[1] ?? ""}Rp${(Number(m[2]) * 1000).toLocaleString("id-ID")}`, number: Number(m[2]) * 1000 } : { text, number: 0 } }
const KATALOG = new Set(["toko", "kuliner"])

function build(line: string, category: string, i: number, group: number): Template {
  const [slug, name, usaha, style, hero, alur, colors, topics, judul, teks, itemText] = line.split("|")
  const flow = FLOWS[alur], look = STYLES[style], [primary, accent, bg] = colors.split(" ")
  const photos = pool(topics)
  // Baris dengan harga koma memuat foto khusus; nomor foto menunjuk ke urutan di temanya.
  const items: Row[] = itemText.split("~").map((row) => { const [nama, note = "", harga = "", foto = ""] = row.split(";"); return { nama, teks: note, harga, foto: foto === "" ? null : Number(foto) } })
  const hasPhotos = items.every((item) => item.foto !== null)
  const at = (n: number) => photos[n % photos.length]
  let counter = 0
  const make = (type: string, variant: string, data: Data, tone?: Tone): Section => ({ id: `${type.slice(0, 3)}${counter++}`, type, variant, ...(tone && tone !== "biasa" ? { tone } : {}), data: { ...SPECS[type].awal, ...data } })
  const shot = (src: string, alt: string): Data => ({ src, alt })
  const options = items.map((item) => item.nama).join(" | ")
  const isian = isi(flow.isian).map((field) => ({ ...field, opsi: field.opsi === "@" ? options : field.opsi }))
  const pick = <T,>(list: T[], shift = 0) => list[(i + shift) % list.length]

  const heroSection = make("hero", hero, {
    judul, teks, cta: flow.cta, cta2: hero === "cari" || hero === "form" ? "" : flow.cta2, ctaLink2: `#${flow.jual === "katalog" ? "produk" : flow.jual}`,
    foto: [0, 1, 2].map((n) => shot(at(n), n && hero === "geser" ? items[n % items.length].nama : name)), isian: hero === "cari" ? (isian as Data[]).filter((field) => !/Nama|Cerita|Pertanyaan/.test(String(field.label))).slice(0, 3) as Data[] : hero === "form" ? isian : [],
  })
  const tones: Tone[][] = [["biasa", "lembut", "gelap"], ["lembut", "gelap", "biasa"], ["gelap", "biasa", "lembut"], ["biasa", "utama", "lembut"]]
  const tone = pick(tones, group)
  // Pada tema gelap, latar "utama" dan "gelap" tetap berbeda dari latar halaman.
  const prices = items.map((item) => ({ ...item, cost: rupiah(item.harga) }))

  const sell: Section = KATALOG.has(alur)
    ? make("katalog", hasPhotos ? "kisi" : "papan", { judul: flow.judul, teks: "", cari: items.length > 5, item: prices.map((item) => ({ nama: item.nama, teks: item.teks, harga: item.cost.number, jenis: "", foto: item.foto === null ? "" : at(item.foto) })) })
    : make("layanan", hasPhotos ? pick(["kartu", "ubin", "selang", "tab"], group) : pick(["kartu", "daftar", "ubin", "tab", "daftar", "selang"], group), { judul: flow.jual === "jadwal" ? "Yang akan Anda temui" : flow.jual === "galeri" ? "Yang saya kerjakan" : flow.judul, teks: "", item: prices.map((item, n) => ({ nama: item.nama, teks: item.teks, harga: item.cost.text, foto: at(item.foto ?? n + 1) })) })
  const gallery = make("galeri", pick(["mosaik", "geser"], group), { judul: flow.jual === "galeri" ? "Karya" : pick(["Lihat lebih dekat", "Suasananya", "Dari dekat"], 0), teks: "", foto: Array.from({ length: photos.length >= 11 ? 9 : 5 }, (_, n) => shot(at(n + 2), usaha)) }, flow.jual === "galeri" ? "biasa" : tone[1])
  const about = make("tentang", pick(["kanan", "pernyataan", "dua", "kiri"], group), {
    judul: pick([`${name} dibuat untuk satu hal: memudahkan Anda.`, "Kami lebih suka menunjukkan daripada menjanjikan.", "Dikerjakan orang yang sama setiap hari, dengan ketelitian yang sama.", "Kalau hasilnya tidak ingin kami pakai sendiri, tidak kami serahkan.", "Usaha kecil yang serius dengan hal-hal kecil.", "Anda bertanya sekali, kami menjawab sampai jelas.", "Yang datang karena teman biasanya kembali membawa teman.", "Kami belajar dari setiap pelanggan yang jujur.", `Di balik ${name} ada orang yang bisa Anda ajak bicara.`, "Pelan-pelan, tetapi benar sejak awal."], group * 3),
    teks: `Yang paling sering diminta di ${name}: ${items.slice(0, 3).map((item) => item.nama.toLowerCase()).join(", ")}. Belum tahu mana yang cocok? Ceritakan dulu kebutuhan Anda, kami bantu memilih.\n\n${flow.janji[0][0]}. ${flow.janji[0][1]}`, poin: flow.janji.slice(1).map(([a, b]) => ({ teks: `${a}. ${b}` })), foto: [shot(at(3), usaha), shot(at(4), name)],
  }, tone[0])
  const steps = make("langkah", pick(["baris", "garis"], group), { judul: flow.cara, teks: "", item: flow.langkah.map(([a, b]) => ({ nama: a, teks: b })) }, tone[2] === "gelap" ? "biasa" : tone[2])
  const promise = make("janji", pick(["strip", "kartu"], group), { judul: "", item: flow.janji.map(([a, b]) => ({ nama: a, teks: b })) }, pick(["lembut", "utama", "biasa"] as Tone[]))
  const faq = make("tanya", pick(["dua", "satu", "dua"], group), { judul: pick(["Yang sering ditanyakan", "Sebelum Anda bertanya", "Pertanyaan umum"]), teks: "", item: flow.tanya.map(([a, b]) => ({ nama: a, teks: b })) })
  const order = make("pesan", pick(["belah", "kotak", "belah"], group), { judul: flow.form, teks: "", keperluan: flow.keperluan, isian, cta: flow.cta, foto: at(1) }, pick(["lembut", "utama", "lembut", "gelap"] as Tone[], 1))
  const push = make("ajakan", pick(["foto", "polos", "baris"], group), { judul: flow.ajakan[0], teks: flow.ajakan[1], cta: flow.cta, foto: at(5) }, pick(["foto", "polos", "baris"], group) === "foto" ? "biasa" : pick(["utama", "gelap"] as Tone[]))
  const place = make("lokasi", "peta", { judul: pick(["Kunjungi kami", "Temukan kami", "Lokasi dan kontak"]), teks: "", peta: "Bandar Lampung" })
  const calc = category === "Property & Real Estate" || slug === "promo-hunian" || slug === "pusat-mobil" ? make("hitung", "cicilan", { judul: "Hitung cicilannya", teks: "Geser angkanya sesuai kemampuan Anda.", harga: Math.min(3e9, Math.max(1.5e8, prices[0].cost.number)), bunga: 8 }, "lembut")
    : prices.some((item) => /per meter|kiloan|per rit|per kilogram|per sepuluh|per 100|per jam|per porsi/i.test(`${item.nama} ${item.teks}`) && item.cost.number) && !KATALOG.has(alur) ? make("hitung", "estimasi", { judul: "Perkirakan biayanya", teks: "Angka akhir kami pastikan setelah pengecekan.", pilihan: prices.filter((item) => item.cost.number).map((item) => ({ nama: item.nama, harga: item.cost.number })), satuan: "", awal: 5, maks: 100 }, "lembut") : null
  const agenda = flow.jual === "jadwal" ? make("jadwal", "tabel", { judul: flow.judul, teks: "", item: items.map((item) => ({ nama: item.nama, teks: item.teks, info: "" })) }, tone[0]) : null
  const count = flow.jual === "jadwal" ? make("mundur", "angka", { judul: "Menuju hari acara", teks: "", sampai: "2027-08-14T09:00" }, "utama") : null

  // Lima susunan halaman, supaya urutannya pun tidak seragam.
  const layouts: (Section | null)[][] = [
    [promise, sell, about, calc, gallery, steps, faq, order, place],
    [sell, about, steps, gallery, calc, push, faq, order, place],
    [about, sell, gallery, promise, calc, order, faq, place, push],
    [sell, calc, promise, gallery, about, steps, order, faq, place],
    [about, promise, sell, steps, calc, push, gallery, order, faq, place],
  ]
  const plan = agenda ? [count, agenda, about, gallery, sell.variant === "daftar" ? null : null, faq, order, place] : flow.jual === "galeri" ? [gallery, sell, about, steps, faq, order] : layouts[(i * 2 + group) % 5]
  const sections = [heroSection, ...plan.filter((item): item is Section => Boolean(item))]
  // Dua latar gelap atau warna utama tidak pernah berdempetan.
  sections.forEach((item, n) => { const before = sections[n - 1]?.tone; if (n && item.tone && item.tone !== "lembut" && before && before !== "lembut" && before !== "biasa") delete item.tone })

  const dark = /^#[01]/.test(bg)
  const used = new Set(sections.map((item) => item.type))
  const features = [used.has("katalog") && "Keranjang dan pesanan ke WhatsApp", used.has("pesan") && flow.form, calc && (calc.variant === "cicilan" ? "Simulasi cicilan" : "Perkiraan biaya otomatis"), used.has("mundur") && "Hitung mundur", hero === "cari" && "Pencarian cepat di halaman depan", hero === "geser" && "Foto pembuka bergantian", used.has("galeri") && "Galeri foto", used.has("lokasi") && "Peta lokasi", used.has("tanya") && "Tanya jawab", "Tombol WhatsApp di setiap halaman"].filter(Boolean).slice(0, 6) as string[]
  return {
    slug, name, usaha, category, style: look.name, features, pages: sections.map((item) => SPECS[item.type].label), thumb: at(0),
    design: {
      v: 1,
      brand: { name, tagline: usaha, logo: "", whatsapp: "", phone: "", email: "", address: "Bandar Lampung, Indonesia", hours: flow.jam, instagram: "", facebook: "", tiktok: "", youtube: "", cta: flow.cta },
      seo: { title: `${name}: ${judul}`, description: teks, image: at(0) },
      theme: { primary, accent, bg, ink: dark ? "#f4f4f6" : "#16191f", display: pick(look.fonts, group)[0], body: pick(look.fonts, group)[1], radius: pick(look.radius, group), nav: pick(look.nav, group), scale: look.scale ?? 1, caps: pick(look.fonts, group)[0] === "Anton" },
      sections, pages: [],
    },
  }
}

export const TEMPLATES: Template[] = (() => {
  const out: Template[] = []
  let category = "", i = 0, group = -1
  for (const line of `${A}\n${B}`.split("\n")) {
    if (line.startsWith("#")) { category = line.slice(1); i = 0; group++ }
    else if (line.trim()) out.push(build(line, category, i++, group))
  }
  return out
})()
const BY_SLUG = new Map(TEMPLATES.map((item) => [item.slug, item]))
export const builtIn = (slug: string) => BY_SLUG.get(slug)
