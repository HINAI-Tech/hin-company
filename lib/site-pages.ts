/** Halaman tetap untuk /sitemap.xml dan halaman /sitemap. */
export const sitePages: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Perusahaan",
    links: [
      { href: "/", label: "Beranda" },
      { href: "/about", label: "Tentang Kami" },
      { href: "/why-choose-us", label: "Mengapa Memilih Kami" },
      { href: "/portfolio", label: "Portofolio" },
      { href: "/methodology", label: "Metodologi Proyek" },
      { href: "/career", label: "Karier" },
      { href: "/reseller-partner", label: "Reseller & Partner" },
      { href: "/contact", label: "Kontak" },
    ],
  },
  {
    title: "Layanan",
    links: [
      { href: "/services", label: "Semua Layanan" },
      { href: "/services/web", label: "Pembuatan Website" },
      { href: "/services/landing-page", label: "Pembuatan Landing Page" },
      { href: "/services/applications", label: "Pembuatan Aplikasi" },
      { href: "/services/ar-development", label: "Aplikasi Augmented Reality" },
      { href: "/services/ai-ml", label: "AI & Machine Learning" },
      { href: "/services/design", label: "Branding & Desain" },
      { href: "/services/seo", label: "Optimasi SEO" },
      { href: "/services/seo-articles", label: "Penulisan Artikel SEO" },
    ],
  },
  {
    title: "Sumber Daya",
    links: [
      { href: "/products", label: "Semua Produk" },
      { href: "/blog", label: "Blog" },
      { href: "/free-tools", label: "Tools Gratis" },
      { href: "/project-brief", label: "Formulir Kebutuhan Proyek" },
    ],
  },
  {
    title: "Informasi Legal",
    links: [
      { href: "/privacy-policy", label: "Kebijakan Privasi" },
      { href: "/terms-conditions", label: "Syarat & Ketentuan" },
      { href: "/disclaimer", label: "Penafian" },
      { href: "/sitemap", label: "Peta Situs" },
    ],
  },
]
