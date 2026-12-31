import type { Text3 } from "@/data/portfolio-showcase"

/**
 * Produk HINAI Tech untuk /products dan /products/[slug].
 * Fakta diambil dari situs resmi tiap produk (24 Desember 2026 sampai 1 Januari 2027).
 * Ubah harga atau versi di sini bila situs produknya berubah.
 */

const t = (id: string, en: string, ar: string): Text3 => ({ id, en, ar })

export type Product = {
  slug: string
  name: string
  /** Nama singkat di navbar; kosong berarti sama dengan name */
  navName?: string
  url: string
  host: string
  icon: "pos" | "drop" | "schedule" | "globe" | "campus" | "crm" | "wedding" | "finance"
  /** Warna latar panel produk */
  tone: string
  kind: Text3
  headline: Text3
  summary: Text3
  price: Text3
  platforms: Text3
  forWhom: Text3
  points: { title: Text3; body: Text3 }[]
  images: string[]
  /** true: tidak masuk menu navbar, tampil di blok sebelum footer */
  beforeFooter?: boolean
}

const IMG = "/portfolio-img/produk/"

export const products: Product[] = [
  {
    slug: "hinpos",
    name: "HINPOS",
    url: "https://pos.hinaitech.com/",
    host: "pos.hinaitech.com",
    icon: "pos",
    tone: "from-[#1e3a8a] to-[#1e2f63]",
    kind: t("Aplikasi kasir", "Point-of-sale app", "تطبيق نقاط البيع"),
    headline: t("Kasir, stok, dan laporan dalam satu aplikasi.", "Cashier, stock, and reports in one app.", "الكاشير والمخزون والتقارير في تطبيق واحد."),
    summary: t(
      "HINPOS mencatat penjualan, stok, dan laporan di komputer toko Anda, dan bisa dibuka dari HP. Bayar sekali, tanpa tagihan bulanan.",
      "HINPOS records sales, stock, and reports on your store computer and can be opened from a phone. Pay once, with no monthly bill.",
      "يسجل HINPOS المبيعات والمخزون والتقارير على حاسوب متجرك ويمكن فتحه من الهاتف. ادفع مرة واحدة دون فاتورة شهرية."
    ),
    price: t("Rp 2.500.000, sekali bayar", "Rp 2,500,000, one-time payment", "Rp 2.500.000 دفعة واحدة"),
    platforms: t("Windows 7 sampai 11. HP dan tablet tersambung lewat Wi-Fi toko.", "Windows 7 to 11. Phones and tablets connect over store Wi-Fi.", "Windows 7 حتى 11، والهواتف والأجهزة اللوحية عبر شبكة المتجر."),
    forWhom: t("Warung, kafe, rumah makan, toko baju, laundry, bengkel, salon, dan toko bangunan.", "Small shops, cafes, restaurants, clothing stores, laundries, repair shops, salons, and hardware stores.", "البقالات والمقاهي والمطاعم ومتاجر الملابس والمغاسل والورش والصالونات ومتاجر مواد البناء."),
    points: [
      { title: t("Jualan lebih cepat", "Sell faster", "بيع أسرع"), body: t("Pindai barcode, terima tunai, transfer, atau QRIS, lalu cetak struk.", "Scan barcodes, accept cash, transfer, or QRIS, then print the receipt.", "امسح الباركود واقبل النقد أو التحويل أو QRIS ثم اطبع الإيصال.") },
      { title: t("Stok selalu jelas", "Stock stays clear", "مخزون واضح دائمًا"), body: t("Stok berkurang saat barang terjual, lengkap dengan stok opname.", "Stock drops as items sell, with stock counts included.", "ينقص المخزون مع كل عملية بيع، مع جرد كامل.") },
      { title: t("Laba rugi terlihat", "See profit and loss", "الأرباح والخسائر أمامك"), body: t("Laporan per kasir dan per kategori, tanpa hitung manual.", "Reports by cashier and category, with no manual counting.", "تقارير حسب الكاشير والفئة دون حساب يدوي.") },
      { title: t("Jalan tanpa internet", "Works offline", "يعمل دون إنترنت"), body: t("Data tersimpan di komputer toko dan dicadangkan otomatis tiap hari.", "Data stays on the store computer and is backed up daily.", "تُحفظ البيانات على حاسوب المتجر مع نسخ احتياطي يومي.") },
    ],
    images: [IMG + "hinpos-beranda.webp", IMG + "hinpos-kasir.webp", IMG + "hinpos-dasbor.webp"],
  },
  {
    slug: "sharehin",
    name: "SHAREHIN",
    url: "https://share.hinaitech.com/",
    host: "share.hinaitech.com",
    icon: "drop",
    tone: "from-[#0a1a4a] to-[#5b21b6]",
    kind: t("Aplikasi kirim file", "File transfer app", "تطبيق نقل الملفات"),
    headline: t("Kirim file sebesar apa pun, langsung ke perangkat tujuan.", "Send files of any size, straight to the other device.", "أرسل ملفات بأي حجم مباشرة إلى الجهاز الآخر."),
    summary: t(
      "SHAREHIN mengirim file dan folder antar komputer dan ponsel. Terenkripsi, tanpa unggah ke cloud, dan tetap jalan tanpa internet di satu jaringan.",
      "SHAREHIN moves files and folders between computers and phones. Encrypted, with no cloud upload, and it works offline on the same network.",
      "ينقل SHAREHIN الملفات والمجلدات بين الحواسيب والهواتف، مشفرًا ودون رفع إلى السحابة، ويعمل دون إنترنت على الشبكة نفسها."
    ),
    price: t("Gratis. Pro mulai Rp20.000 per bulan", "Free. Pro from Rp20,000 per month", "مجاني. النسخة Pro من Rp20.000 شهريًا"),
    platforms: t("Aplikasi untuk Windows, Android, dan Linux. Di perangkat lain, buka lewat browser.", "Apps for Windows, Android, and Linux. On other devices, open it in the browser.", "تطبيقات لأنظمة Windows وAndroid وLinux. وعلى الأجهزة الأخرى افتحه في المتصفح."),
    forWhom: t("Percetakan, fotografer, sekolah, kantor, dan pemakaian pribadi.", "Print shops, photographers, schools, offices, and personal use.", "المطابع والمصورون والمدارس والمكاتب والاستخدام الشخصي."),
    points: [
      { title: t("Tanpa batas ukuran", "No size limit", "دون حد للحجم"), body: t("Video besar dan folder proyek bisa dikirim tanpa dipecah.", "Send large videos and project folders without splitting them.", "أرسل الفيديوهات الكبيرة ومجلدات المشاريع دون تقسيم.") },
      { title: t("Hanya perangkat Anda", "Only your devices", "أجهزتك فقط"), body: t("Perangkat baru harus disetujui dengan mencocokkan kode di kedua layar.", "New devices must be approved by matching a code on both screens.", "يجب الموافقة على الأجهزة الجديدة بمطابقة رمز على الشاشتين.") },
      { title: t("Pelanggan tinggal pindai QR", "Customers just scan a QR", "يكفي أن يمسح العميل QR"), body: t("File pesanan cetak masuk rapi ke folder tiap pelanggan.", "Print orders arrive neatly in a folder per customer.", "تصل ملفات الطباعة مرتبة في مجلد لكل عميل.") },
      { title: t("Lanjut dari yang terakhir", "Resumes where it stopped", "يستأنف من حيث توقف"), body: t("Kalau koneksi putus, transfer tidak mengulang dari awal.", "If the connection drops, the transfer does not restart.", "إذا انقطع الاتصال لا يبدأ النقل من جديد.") },
    ],
    images: [IMG + "sharehin-beranda.webp", IMG + "sharehin-aplikasi.webp", IMG + "sharehin-kirim.webp", IMG + "sharehin-pesanan.webp"],
  },
  {
    slug: "hinos",
    name: "HINOS",
    url: "https://crm.hinaitech.com/",
    host: "crm.hinaitech.com",
    icon: "crm",
    tone: "from-[#0b1b38] to-[#163a78]",
    kind: t("Aplikasi operasional bisnis dan CRM", "Business operations and CRM app", "تطبيق لإدارة الأعمال والعملاء"),
    headline: t("Pelanggan, penjualan, stok, dan keuangan dalam satu aplikasi.", "Customers, sales, stock, and finance in one app.", "العملاء والمبيعات والمخزون والمالية في تطبيق واحد."),
    summary: t(
      "HINOS menyatukan pekerjaan usaha Anda, dari mencatat calon pembeli sampai mengurus pesanan dan keuangan. Data tersimpan di perangkat Anda, kecuali Anda menyalakan cloud atau sinkronisasi.",
      "HINOS brings your business work together, from tracking leads to handling orders and finance. Data stays on your device unless you turn on cloud or sync.",
      "يجمع HINOS أعمالك في مكان واحد، من تسجيل العملاء المحتملين إلى الطلبات والمالية. تبقى البيانات على جهازك ما لم تفعّل السحابة أو المزامنة."
    ),
    price: t("Gratis. Paket berbayar mulai Rp39.000 per bulan", "Free. Paid plans from Rp39,000 per month", "مجاني. الباقات المدفوعة من Rp39.000 شهريًا"),
    platforms: t("Windows 10 dan 11, Android, serta browser di Mac, Linux, iPhone, dan iPad.", "Windows 10 and 11, Android, and browsers on Mac, Linux, iPhone, and iPad.", "Windows 10 و11 وAndroid، والمتصفح على Mac وLinux وiPhone وiPad."),
    forWhom: t("UMKM, freelancer, konsultan, tim sales, dan perusahaan dengan banyak cabang.", "Small businesses, freelancers, consultants, sales teams, and multi-branch companies.", "المشاريع الصغيرة والمستقلون والمستشارون وفرق المبيعات والشركات متعددة الفروع."),
    points: [
      { title: t("Posisi transaksi terlihat", "See where every deal stands", "موقع كل صفقة أمامك"), body: t("Geser kartu dari kontak pertama sampai menang. Penjualannya langsung masuk laporan.", "Drag a card from first contact to won. The sale goes straight into your reports.", "اسحب البطاقة من أول تواصل حتى إتمام الصفقة، وتدخل المبيعات في التقارير مباشرة.") },
      { title: t("Follow-up tidak terlupa", "Follow-ups get done", "متابعة لا تُنسى"), body: t("Buat tugas otomatis saat prospek baru masuk, lalu hubungi lewat WhatsApp atau email.", "Create tasks automatically when a lead comes in, then reach out by WhatsApp or email.", "أنشئ المهام تلقائيًا عند وصول عميل محتمل، ثم تواصل عبر واتساب أو البريد.") },
      { title: t("Buka modul yang dibutuhkan", "Turn on the modules you need", "فعّل الوحدات التي تحتاجها"), body: t("Pesanan, kasir, stok, proyek, dan absensi tersedia sesuai paket yang dipilih.", "Orders, POS, stock, projects, and attendance are available depending on your plan.", "الطلبات والكاشير والمخزون والمشاريع والحضور متاحة حسب الباقة.") },
      { title: t("Data tetap milik Anda", "Your data stays yours", "بياناتك تبقى ملكك"), body: t("Impor dari Excel, lalu backup dan ekspor kapan saja di semua paket.", "Import from Excel, then back up and export anytime on every plan.", "استورد من Excel، ثم انسخ احتياطيًا وصدّر في أي وقت ضمن كل الباقات.") },
    ],
    images: [IMG + "hinos-dasbor.webp", IMG + "hinos-pipeline.webp", IMG + "hinos-pelanggan.webp"],
  },
  {
    slug: "nikahin-digital",
    name: "NIKAHIN Digital",
    navName: "NIKAHIN",
    url: "https://nikah.hinaitech.com/",
    host: "nikah.hinaitech.com",
    icon: "wedding",
    tone: "from-[#5c2747] to-[#1d2551]",
    kind: t("Undangan pernikahan digital", "Digital wedding invitations", "دعوات زفاف رقمية"),
    headline: t("Undangan pernikahan yang terasa seperti kalian.", "A wedding invitation that feels like the two of you.", "دعوة زفاف تشبهكما."),
    summary: t(
      "Pilih tema, isi nama dan acara, lalu kirim lewat WhatsApp. Tersedia 548 tema, termasuk motif dari 39 budaya Nusantara, dan semuanya bisa dilihat demonya sebelum membayar.",
      "Pick a theme, fill in the names and events, then send it on WhatsApp. There are 548 themes, including motifs from 39 Indonesian cultures, and every one has a demo to view before you pay.",
      "اختر تصميمًا واكتب الأسماء والمناسبات ثم أرسله عبر واتساب. يتوفر 548 تصميمًا، منها زخارف من 39 ثقافة إندونيسية، ويمكن معاينتها كلها قبل الدفع."
    ),
    price: t("Gratis. Paket berbayar mulai Rp49.000 per undangan", "Free. Paid plans from Rp49,000 per invitation", "مجاني. الباقات المدفوعة من Rp49.000 لكل دعوة"),
    platforms: t("Browser di HP, tablet, dan komputer. Tamu tidak perlu membuat akun.", "Any browser on phone, tablet, or computer. Guests do not need an account.", "المتصفح على الهاتف والجهاز اللوحي والحاسوب. لا يحتاج الضيوف إلى حساب."),
    forWhom: t("Calon pengantin, keluarga, dan wedding organizer.", "Couples, families, and wedding organizers.", "العرسان والعائلات ومنظمو حفلات الزفاف."),
    points: [
      { title: t("Tema yang benar-benar berbeda", "Themes that truly differ", "تصاميم مختلفة فعلًا"), body: t("Dari minimalis dan Islami sampai adat Jawa, Lampung, dan Minangkabau.", "From minimalist and Islamic to Javanese, Lampung, and Minangkabau traditions.", "من البسيطة والإسلامية إلى تقاليد جاوة ولامبونغ ومينانغكاباو.") },
      { title: t("Nama tamu di setiap undangan", "A name on every invitation", "اسم الضيف على كل دعوة"), body: t("Setiap tamu mendapat tautan sendiri, jumlahnya mengikuti paket.", "Each guest gets a personal link, with the number depending on your plan.", "يحصل كل ضيف على رابط خاص، ويختلف العدد حسب الباقة.") },
      { title: t("Kehadiran tercatat", "Attendance, recorded", "تسجيل الحضور"), body: t("RSVP, ucapan, dan rekening hadiah tersedia mulai paket Premium.", "RSVP, wishes, and gift accounts are available from the Premium plan.", "تأكيد الحضور والتهاني وحساب الهدايا متاحة من باقة Premium.") },
      { title: t("Buku tamu di lokasi acara", "Guest book at the venue", "سجل الضيوف في مكان الحفل"), body: t("Daftar tamu diisi dari HP lewat kontak, Excel, atau tempel nama.", "Fill the guest list from a phone using contacts, Excel, or pasted names.", "املأ قائمة الضيوف من الهاتف عبر جهات الاتصال أو Excel أو لصق الأسماء.") },
    ],
    images: [IMG + "nikahin-beranda.webp", IMG + "nikahin-template.webp", IMG + "nikahin-tema.webp"],
  },
  {
    slug: "catathin",
    name: "CATATHIN",
    url: "https://catat.hinaitech.com/",
    host: "catat.hinaitech.com",
    icon: "finance",
    tone: "from-[#065f46] to-[#0b2a4a]",
    kind: t("Aplikasi pencatat keuangan", "Money tracking app", "تطبيق لتسجيل الأموال"),
    headline: t("Uang masuk dan keluar tercatat, laporannya langsung jadi.", "Money in and out recorded, with the report ready.", "سجّل الدخل والمصروف، والتقرير جاهز فورًا."),
    summary: t(
      "CATATHIN mencatat pemasukan, pengeluaran, utang, dan piutang untuk pribadi maupun usaha. Tetap bisa dipakai saat offline, lalu data disamakan di web dan Android ketika tersambung.",
      "CATATHIN records income, expenses, debts, and receivables for personal or business use. It works offline, then syncs between web and Android once you are connected.",
      "يسجل CATATHIN الدخل والمصروفات والديون والمستحقات للأفراد والأعمال. يعمل دون اتصال، ثم يزامن البيانات بين الويب وAndroid عند توفر الإنترنت."
    ),
    price: t("Gratis. Paket berbayar mulai Rp5.000 per bulan", "Free. Paid plans from Rp5,000 per month", "مجاني. الباقات المدفوعة من Rp5.000 شهريًا"),
    platforms: t("Browser dan aplikasi Android.", "Web browser and Android app.", "المتصفح وتطبيق Android."),
    forWhom: t("Pribadi, freelancer, toko, UMKM, dan bendahara organisasi.", "Individuals, freelancers, shops, small businesses, and club treasurers.", "الأفراد والمستقلون والمتاجر والمشاريع الصغيرة وأمناء الصناديق."),
    points: [
      { title: t("Catat dalam hitungan detik", "Record in seconds", "سجّل في ثوانٍ"), body: t("Nominal, kategori, dan metode bayar cukup di satu layar.", "Amount, category, and payment method on one screen.", "المبلغ والفئة وطريقة الدفع في شاشة واحدة.") },
      { title: t("Laporan siap diunduh", "Reports ready to download", "تقارير جاهزة للتنزيل"), body: t("Lihat arus kas per bulan, lalu simpan sebagai PDF.", "See monthly cash flow, then save it as a PDF.", "اطّلع على التدفق النقدي الشهري ثم احفظه بصيغة PDF.") },
      { title: t("Tetap jalan saat offline", "Works offline", "يعمل دون اتصال"), body: t("Data tersimpan di perangkat dan bisa dicadangkan kapan saja.", "Data stays on your device and can be backed up anytime.", "تُحفظ البيانات على جهازك ويمكن نسخها احتياطيًا في أي وقت.") },
      { title: t("Bisa dipakai bersama tim", "Share it with your team", "شاركه مع فريقك"), body: t("Paket UMKM memuat 5 bisnis dan 5 anggota tim.", "The UMKM plan includes 5 businesses and 5 team members.", "تشمل باقة UMKM خمسة أنشطة وخمسة أعضاء.") },
    ],
    images: [IMG + "catathin-beranda.webp", IMG + "catathin-transaksi.webp", IMG + "catathin-laporan.webp"],
  },
  {
    slug: "jadwal-pintarku",
    name: "Jadwal Pintarku",
    url: "https://jadwal.hinaitech.com",
    host: "jadwal.hinaitech.com",
    icon: "schedule",
    tone: "from-[#1c5238] to-[#143c29]",
    kind: t("Aplikasi jadwal belajar", "Study schedule app", "تطبيق جدول الدراسة"),
    headline: t("Jadwal, tugas, ujian, dan nilai dalam satu aplikasi.", "Classes, assignments, exams, and grades in one app.", "الحصص والواجبات والاختبارات والدرجات في تطبيق واحد."),
    summary: t(
      "Aplikasi Android untuk siswa dan mahasiswa. Mengingatkan kelas, mencatat tugas, dan menghitung IPK, tanpa perlu membuat akun.",
      "An Android app for school and university students. It reminds you of classes, tracks assignments, and calculates GPA, with no account needed.",
      "تطبيق Android للطلاب يذكّرك بالحصص ويسجل الواجبات ويحسب المعدل دون الحاجة إلى حساب."
    ),
    price: t("Gratis, berisi iklan", "Free, with ads", "مجاني مع إعلانات"),
    platforms: t("Android, lewat Google Play.", "Android, on Google Play.", "Android عبر Google Play."),
    forWhom: t("Siswa sekolah dan mahasiswa.", "School and university students.", "طلاب المدارس والجامعات."),
    points: [
      { title: t("Pengingat kelas", "Class reminders", "تذكير بالحصص"), body: t("Dari 5 menit sampai 1 jam sebelum mulai, dengan peringatan bentrok.", "From 5 minutes to 1 hour before class, with clash warnings.", "من 5 دقائق إلى ساعة قبل البدء مع تنبيه عند التعارض.") },
      { title: t("Tugas dan ujian", "Assignments and exams", "الواجبات والاختبارات"), body: t("Deadline, foto soal, dan hitung mundur ujian di satu kalender.", "Deadlines, question photos, and exam countdowns in one calendar.", "المواعيد وصور الأسئلة والعد التنازلي في تقويم واحد.") },
      { title: t("IPK dan skripsi", "GPA and thesis", "المعدل ومشروع التخرج"), body: t("Simulasi target IPK dan tahapan skripsi untuk mahasiswa.", "GPA target simulation and thesis stages for university students.", "محاكاة المعدل المستهدف ومراحل مشروع التخرج.") },
      { title: t("Tetap jalan tanpa internet", "Works offline", "يعمل دون إنترنت"), body: t("Data tersimpan di HP dan bisa dicadangkan dalam satu file.", "Data stays on the phone and can be backed up to one file.", "تُحفظ البيانات على الهاتف ويمكن نسخها في ملف واحد.") },
    ],
    images: [IMG + "jadwal-beranda.webp", IMG + "jadwal-kuliah.webp", IMG + "jadwal-tampilan.webp"],
  },
  {
    slug: "hinai-tech",
    beforeFooter: true,
    name: "HINAI Tech",
    url: "https://www.hinaitech.com",
    host: "www.hinaitech.com",
    icon: "globe",
    tone: "from-[#047857] to-[#064e3b]",
    kind: t("Jasa pembuatan digital", "Digital development services", "خدمات التطوير الرقمي"),
    headline: t("Website, aplikasi, dan konten yang dibuat sesuai usaha Anda.", "Websites, apps, and content built around your business.", "مواقع وتطبيقات ومحتوى مصمم وفق عملك."),
    summary: t(
      "Tim yang membuat HINPOS, SHAREHIN, dan Jadwal Pintarku juga bisa mengerjakan proyek Anda, dari landing page sampai aplikasi AR.",
      "The team behind HINPOS, SHAREHIN, and Jadwal Pintarku can also build your project, from landing pages to AR apps.",
      "الفريق الذي بنى HINPOS وSHAREHIN وJadwal Pintarku يمكنه أيضًا تنفيذ مشروعك، من صفحات الهبوط إلى تطبيقات AR."
    ),
    price: t("Landing page mulai Rp500.000", "Landing pages from Rp500,000", "صفحات هبوط من Rp500.000"),
    platforms: t("Web, Android, iOS, dan desktop.", "Web, Android, iOS, and desktop.", "الويب وAndroid وiOS وسطح المكتب."),
    forWhom: t("UMKM, sekolah, kampus, startup, dan perusahaan.", "Small businesses, schools, campuses, startups, and companies.", "المشاريع الصغيرة والمدارس والجامعات والشركات الناشئة والشركات."),
    points: [
      { title: t("Website dan landing page", "Websites and landing pages", "المواقع وصفحات الهبوط"), body: t("Cepat dibuka, rapi di HP, dan siap dipakai beriklan.", "Fast to open, tidy on phones, and ready for ads.", "سريعة الفتح ومتناسقة على الهاتف وجاهزة للإعلانات.") },
      { title: t("Aplikasi mobile dan desktop", "Mobile and desktop apps", "تطبيقات الجوال وسطح المكتب"), body: t("Dari aplikasi internal sampai produk yang tayang di toko aplikasi.", "From internal tools to products published in app stores.", "من الأدوات الداخلية إلى منتجات منشورة في المتاجر.") },
      { title: t("AI, AR, dan data", "AI, AR, and data", "الذكاء الاصطناعي وAR والبيانات"), body: t("Otomasi, media belajar AR, dan model machine learning.", "Automation, AR learning media, and machine learning models.", "أتمتة ووسائل تعليم AR ونماذج تعلم الآلة.") },
      { title: t("Artikel SEO dan desain", "SEO articles and design", "مقالات SEO والتصميم"), body: t("Konten dan identitas visual untuk mengisi website Anda.", "Content and visual identity to fill your website.", "محتوى وهوية بصرية لموقعك.") },
    ],
    images: [IMG + "hinai-beranda.webp", IMG + "hinai-layanan.webp", IMG + "hinai-arab.webp"],
  },
  {
    slug: "ruang-digital",
    beforeFooter: true,
    name: "Ruang Digital",
    url: "https://digital.hinaitech.com",
    host: "digital.hinaitech.com",
    icon: "campus",
    tone: "from-[#4f46e5] to-[#7c3aed]",
    kind: t("Jasa untuk mahasiswa", "Services for students", "خدمات للطلاب"),
    headline: t("Kebutuhan kuliah, organisasi, dan karier di satu tempat.", "Campus, organization, and career needs in one place.", "احتياجات الدراسة والأنشطة والمسار المهني في مكان واحد."),
    summary: t(
      "Katalog jasa untuk mahasiswa: CV ATS, desain PowerPoint, formatting dokumen, edit foto formal, planner, sampai website portofolio.",
      "A service catalog for students: ATS resumes, PowerPoint design, document formatting, formal photo editing, planners, and portfolio websites.",
      "كتالوج خدمات للطلاب: سيرة ذاتية ATS وتصميم PowerPoint وتنسيق المستندات وتحرير الصور الرسمية ومواقع معرض الأعمال."
    ),
    price: t("Mulai Rp10.000", "From Rp10,000", "ابتداءً من Rp10.000"),
    platforms: t("Pesan lewat website dan WhatsApp.", "Order through the website and WhatsApp.", "الطلب عبر الموقع وواتساب."),
    forWhom: t("Mahasiswa baru, pengurus organisasi, dan pencari magang.", "New students, organization officers, and internship seekers.", "الطلاب الجدد ومسؤولو الأنشطة والباحثون عن تدريب."),
    points: [
      { title: t("Paket mahasiswa baru", "New student pack", "باقة الطلاب الجدد"), body: t("Checklist, planner kuliah, jadwal, dan catatan anggaran.", "Checklists, study planner, schedule, and budget tracker.", "قوائم مهام ومخطط دراسة وجدول ومتابعة ميزانية.") },
      { title: t("Siap melamar", "Ready to apply", "جاهز للتقديم"), body: t("CV ATS, surat lamaran, dan pelacak lamaran magang.", "ATS resume, cover letter, and internship tracker.", "سيرة ATS وخطاب تقديم ومتابعة طلبات التدريب.") },
      { title: t("Dokumen rapi", "Tidy documents", "مستندات مرتبة"), body: t("Daftar isi, heading, tabel, dan penomoran dibereskan.", "Contents, headings, tables, and numbering sorted out.", "تنظيم الفهرس والعناوين والجداول والترقيم.") },
      { title: t("Website portofolio", "Portfolio website", "موقع معرض أعمال"), body: t("Tampilkan proyek dan pengalaman dengan domain sendiri.", "Show projects and experience on your own domain.", "اعرض مشاريعك وخبراتك على نطاقك الخاص.") },
    ],
    images: [IMG + "ruang-beranda.webp", IMG + "ruang-katalog.webp"],
  },
]

export const getProduct = (slug: string) => products.find((item) => item.slug === slug)
