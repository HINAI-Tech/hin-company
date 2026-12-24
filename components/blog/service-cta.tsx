import Link from "next/link"
import { ArrowRight, MessageCircle } from "lucide-react"

/** Ajakan di akhir artikel layanan: WhatsApp dan halaman jasanya. */
export function ServiceCta({ href, message }: { href: string; message: string }) {
  return (
    <aside className="mt-12 rounded-2xl bg-primary/10 p-6 sm:p-8">
      <h2 className="text-2xl font-bold text-foreground">Ceritakan kebutuhanmu, gratis</h2>
      <p className="mt-2 leading-relaxed text-muted-foreground">Kirim pesan lewat WhatsApp. Kami bantu melihat pilihan yang paling pas sebelum kamu memutuskan.</p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a
          href={`https://wa.me/6282144137914?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          <MessageCircle className="h-5 w-5" aria-hidden />
          <span>Konsultasi via WhatsApp</span>
        </a>
        <Link href={href} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-background px-6 font-semibold text-foreground transition-colors hover:border-primary hover:text-primary">
          <span>Lihat halaman layanan</span>
          <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
        </Link>
      </div>
    </aside>
  )
}
