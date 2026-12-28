"use client"

import Link from "next/link"
import { ArrowRight, Globe2, GraduationCap } from "lucide-react"

import { useLanguage } from "@/components/language-provider"
import { products } from "@/data/products"

const TITLE = { id: "Layanan lain dari kami", en: "More from us", ar: "خدمات أخرى منا" }

/** Produk bertanda beforeFooter: tidak ada di navbar, tampil tepat sebelum footer. */
export function MoreProducts() {
  const { language } = useLanguage()
  const items = products.filter((product) => product.beforeFooter)
  if (!items.length) return null

  return (
    <section aria-labelledby="more-products" className="relative border-t border-border bg-background" data-no-translate>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 id="more-products" className="text-xl font-bold">
          {TITLE[language]}
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {items.map((product) => {
            const Icon = product.icon === "campus" ? GraduationCap : Globe2
            return (
              <li key={product.slug}>
                <Link
                  href={`/products/${product.slug}`}
                  className="group flex h-full items-center gap-4 rounded-2xl border border-border p-5 transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span
                    aria-hidden="true"
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white ${product.tone}`}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">{product.name}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                      {product.headline[language]}
                    </span>
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary rtl:-scale-x-100"
                  />
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
