"use client"

import { useLanguage } from "@/components/language-provider"
import type { Text3 } from "@/data/portfolio-showcase"

const t = (id: string, en: string, ar: string): Text3 => ({ id, en, ar })

const UPDATED = t("Berlaku sejak 24 Desember 2026", "Effective 24 December 2026", "سارية منذ 24 ديسمبر 2026")

const INTRO = t(
  "Halaman ini menjelaskan data apa yang diproses saat Anda membuka hinaitech.com, untuk apa, dan pilihan yang Anda miliki. Situs ini dikelola oleh PT Heroic Inovasi Nusantara (HINAI Tech).",
  "This page explains what data is processed when you visit hinaitech.com, why, and the choices you have. The site is run by PT Heroic Inovasi Nusantara (HINAI Tech).",
  "توضح هذه الصفحة البيانات التي تُعالج عند زيارتك hinaitech.com وسبب ذلك والخيارات المتاحة لك. يدير الموقع شركة PT Heroic Inovasi Nusantara (HINAI Tech)."
)

const SECTIONS: { title: Text3; body: Text3[] }[] = [
  {
    title: t("Data yang Anda kirim sendiri", "Data you send us", "البيانات التي ترسلها إلينا"),
    body: [
      t("Formulir kebutuhan proyek: nama, kontak, keterangan proyek, dan berkas yang Anda unggah.", "Project brief form: name, contact details, project information, and any files you upload.", "نموذج متطلبات المشروع: الاسم وبيانات التواصل ومعلومات المشروع والملفات التي ترفعها."),
      t("Formulir lamaran kerja: nama, email, nomor telepon, pengalaman, dan CV.", "Job application form: name, email, phone number, experience, and resume.", "نموذج التوظيف: الاسم والبريد الإلكتروني ورقم الهاتف والخبرة والسيرة الذاتية."),
      t("Pesan lewat email atau WhatsApp: isi percakapan dan kontak Anda. WhatsApp memiliki kebijakan privasinya sendiri.", "Email or WhatsApp messages: the conversation and your contact details. WhatsApp has its own privacy policy.", "رسائل البريد أو واتساب: محتوى المحادثة وبيانات التواصل. لواتساب سياسة خصوصية خاصة به."),
      t("Data ini kami pakai untuk membalas, menyiapkan penawaran, dan mengerjakan proyek atau proses lamaran Anda. Kami tidak menjualnya.", "We use this data to reply, prepare quotes, and handle your project or application. We do not sell it.", "نستخدم هذه البيانات للرد وإعداد العروض وتنفيذ مشروعك أو معالجة طلبك، ولا نبيعها."),
    ],
  },
  {
    title: t("Data yang tercatat otomatis", "Data recorded automatically", "البيانات المسجلة تلقائيًا"),
    body: [
      t("Kami memakai Vercel Analytics untuk melihat jumlah kunjungan, halaman yang dibuka, jenis perangkat, dan negara asal.", "We use Vercel Analytics to see visit counts, pages opened, device type, and country.", "نستخدم Vercel Analytics لمعرفة عدد الزيارات والصفحات المفتوحة ونوع الجهاز والبلد."),
      t("Server hosting dapat mencatat alamat IP dan jenis browser untuk keamanan.", "Our hosting servers may log IP addresses and browser types for security.", "قد تسجل خوادم الاستضافة عنوان IP ونوع المتصفح لأغراض أمنية."),
      t("Pilihan bahasa Anda disimpan di browser Anda sendiri. Draf formulir proyek juga dapat tersimpan di sana.", "Your language choice is stored in your own browser. Project form drafts may be stored there too.", "يُحفظ اختيارك للغة في متصفحك، وقد تُحفظ فيه أيضًا مسودة نموذج المشروع."),
    ],
  },
  {
    title: t("Iklan dan cookie", "Advertising and cookies", "الإعلانات وملفات تعريف الارتباط"),
    body: [
      t("Situs ini dapat menampilkan iklan Google AdSense. Pihak ketiga, termasuk Google, memakai cookie untuk menayangkan iklan berdasarkan kunjungan Anda ke situs ini atau situs lain.", "This site may show Google AdSense ads. Third parties, including Google, use cookies to serve ads based on your visits to this or other websites.", "قد يعرض هذا الموقع إعلانات Google AdSense. تستخدم جهات خارجية، منها Google، ملفات تعريف الارتباط لعرض إعلانات بناءً على زياراتك لهذا الموقع أو مواقع أخرى."),
      t("Cookie iklan memungkinkan Google dan mitranya menayangkan iklan sesuai kunjungan Anda di internet.", "Advertising cookies let Google and its partners serve ads based on your visits across the internet.", "تتيح ملفات تعريف ارتباط الإعلانات لشركة Google وشركائها عرض إعلانات بناءً على زياراتك عبر الإنترنت."),
      t("HINAI Tech tidak bertanggung jawab atas isi iklan pihak ketiga. Sebagian tautan di situs ini mungkin tautan afiliasi, dan kami bisa menerima komisi tanpa biaya tambahan bagi Anda.", "HINAI Tech is not responsible for third-party ad content. Some links may be affiliate links, and we may earn a commission at no extra cost to you.", "لا تتحمل HINAI Tech مسؤولية محتوى إعلانات الجهات الخارجية. قد تكون بعض الروابط روابط تسويق بالعمولة، وقد نحصل على عمولة دون تكلفة إضافية عليك."),
    ],
  },
  {
    title: t("Pihak yang membantu kami", "Services that help us", "الجهات التي تساعدنا"),
    body: [
      t("Data formulir diproses melalui penyedia layanan kami, yaitu Supabase untuk penyimpanan dan Resend untuk pengiriman email. Mereka memprosesnya untuk menjalankan layanan tersebut, dan servernya bisa berada di luar Indonesia.", "Form data is processed through our service providers: Supabase for storage and Resend for email delivery. They process it to run those services, and their servers may be outside Indonesia.", "تُعالج بيانات النماذج عبر مزودي خدماتنا: Supabase للتخزين وResend لإرسال البريد. يعالجونها لتشغيل تلك الخدمات، وقد تقع خوادمهم خارج إندونيسيا."),
      t("Kami juga dapat memberikan data bila diwajibkan oleh hukum.", "We may also disclose data when required by law.", "قد نفصح أيضًا عن البيانات إذا ألزمنا القانون بذلك."),
    ],
  },
  {
    title: t("Hak dan pilihan Anda", "Your rights and choices", "حقوقك وخياراتك"),
    body: [
      t("Anda dapat meminta salinan, perbaikan, atau penghapusan data yang pernah Anda kirim. Hubungi kami lewat email di bawah.", "You can ask for a copy, correction, or deletion of data you sent us. Contact us at the email below.", "يمكنك طلب نسخة من بياناتك أو تصحيحها أو حذفها عبر البريد أدناه."),
      t("Anda dapat menghapus atau memblokir cookie lewat pengaturan browser. Situs ini tetap bisa dibuka.", "You can delete or block cookies in your browser settings. The site will still open.", "يمكنك حذف ملفات تعريف الارتباط أو حظرها من إعدادات المتصفح، وسيظل الموقع يعمل."),
    ],
  },
  {
    title: t("Anak-anak", "Children", "الأطفال"),
    body: [t("Situs ini tidak ditujukan untuk mengumpulkan data anak. Bila anak Anda telanjur mengirim data, beri tahu kami agar kami hapus.", "This site is not intended to collect data from children. If your child has sent us data, tell us and we will delete it.", "لا يهدف هذا الموقع إلى جمع بيانات الأطفال. إذا أرسل طفلك بيانات إلينا فأخبرنا لنحذفها.")],
  },
  {
    title: t("Perubahan kebijakan", "Changes to this policy", "تغييرات السياسة"),
    body: [t("Bila ada perubahan, versi terbaru dan tanggalnya kami tampilkan di halaman ini.", "If anything changes, the latest version and its date will appear on this page.", "عند حدوث أي تغيير ستظهر أحدث نسخة وتاريخها في هذه الصفحة.")],
  },
]

const ADS_SETTINGS = t("Matikan iklan hasil personalisasi di Setelan Iklan Google", "Turn off personalized ads in Google Ads Settings", "أوقف الإعلانات المخصصة من إعدادات إعلانات Google")
const PARTNERS = t("Cara Google memakai data dari situs mitra", "How Google uses data from partner sites", "كيف تستخدم Google بيانات مواقع الشركاء")

export function PrivacyPolicy() {
  const { language } = useLanguage()
  const link = "font-medium text-primary underline underline-offset-4"

  return (
    <div data-no-translate>
      <h1 className="mb-3 text-4xl font-bold text-foreground">{t("Kebijakan Privasi", "Privacy Policy", "سياسة الخصوصية")[language]}</h1>
      <p className="mb-8 text-sm text-muted-foreground">{UPDATED[language]}</p>
      <p className="mb-10 text-lg leading-relaxed text-muted-foreground">{INTRO[language]}</p>

      {SECTIONS.map((section, index) => (
        <section key={section.title.id} className="mb-10">
          <h2 className="mb-4 text-2xl font-semibold text-foreground">{section.title[language]}</h2>
          <div className="space-y-3 leading-relaxed text-muted-foreground">
            {section.body.map((text) => (
              <p key={text.id}>{text[language]}</p>
            ))}
            {index === 2 && (
              <ul className="list-disc space-y-2 ps-5">
                <li><a className={link} href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">{ADS_SETTINGS[language]}</a></li>
                <li><a className={link} href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">{PARTNERS[language]}</a></li>
              </ul>
            )}
          </div>
        </section>
      ))}

      <section>
        <h2 className="mb-4 text-2xl font-semibold text-foreground">{t("Hubungi kami", "Contact us", "تواصل معنا")[language]}</h2>
        <p className="space-x-3 text-muted-foreground rtl:space-x-reverse">
          <a className={link} href="mailto:info@hinaitech.com">info@hinaitech.com</a>
          <a className={link} href="mailto:cs.hinaitech@gmail.com">cs.hinaitech@gmail.com</a>
        </p>
      </section>
    </div>
  )
}
