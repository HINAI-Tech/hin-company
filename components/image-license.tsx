"use client"

import { useLanguage } from "@/components/language-provider"
import type { Text3 } from "@/data/portfolio-showcase"

const t = (id: string, en: string, ar: string): Text3 => ({ id, en, ar })

const BODY: { title: Text3; text: Text3 }[] = [
  {
    title: t("Milik siapa gambarnya?", "Who owns the images?", "من يملك الصور؟"),
    text: t(
      "Ilustrasi, grafik, dan sampul artikel yang bertanda \"HINAI Tech\" dibuat sendiri oleh HINAI Tech. Hak ciptanya milik PT Heroic Inovasi Nusantara. Sebagian memuat tangkapan layar produk atau proyek kami.",
      "Illustrations, charts, and article covers marked \"HINAI Tech\" are made by HINAI Tech. Copyright belongs to PT Heroic Inovasi Nusantara. Some include screenshots of our products or projects.",
      "الرسوم والمخططات وأغلفة المقالات التي تحمل علامة \"HINAI Tech\" من إنتاج HINAI Tech، وحقوقها مملوكة لشركة PT Heroic Inovasi Nusantara. يتضمن بعضها لقطات شاشة لمنتجاتنا أو مشاريعنا."
    ),
  },
  {
    title: t("Boleh dipakai ulang?", "Can I reuse them?", "هل يمكن إعادة استخدامها؟"),
    text: t(
      "Boleh untuk tugas sekolah, presentasi, dan artikel nonkomersial, asalkan menyebut \"Sumber: HINAI Tech\" dengan tautan ke halaman asalnya, dan tanda HINAI Tech pada gambar tidak dihapus.",
      "Yes, for school work, presentations, and non-commercial articles, as long as you credit \"Source: HINAI Tech\" with a link to the original page and keep the HINAI Tech mark on the image.",
      "نعم، للواجبات الدراسية والعروض والمقالات غير التجارية بشرط ذكر \"المصدر: HINAI Tech\" مع رابط الصفحة الأصلية وعدم إزالة علامة HINAI Tech من الصورة."
    ),
  },
  {
    title: t("Untuk iklan atau produk yang dijual", "For ads or products for sale", "للإعلانات أو المنتجات المعروضة للبيع"),
    text: t("Hubungi kami dulu untuk izin tertulis.", "Contact us first for written permission.", "تواصل معنا أولًا للحصول على إذن كتابي."),
  },
]

export function ImageLicense() {
  const { language } = useLanguage()

  return (
    <div data-no-translate>
      <h1 className="text-4xl font-bold text-foreground">{t("Lisensi Gambar", "Image License", "ترخيص الصور")[language]}</h1>
      {BODY.map(({ title, text }) => (
        <section key={title.id} className="mt-10">
          <h2 className="text-xl font-semibold text-foreground">{title[language]}</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">{text[language]}</p>
        </section>
      ))}
      <p className="mt-10">
        <a href="mailto:info@hinaitech.com" className="font-medium text-primary underline underline-offset-4">info@hinaitech.com</a>
      </p>
    </div>
  )
}
