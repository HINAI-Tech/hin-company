import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { PdfReader } from "@/components/pdf-reader"
import { getProduct, products } from "@/data/products"
import { getProductGuide } from "@/lib/product-guide"

type Props = { params: { slug: string } }

export function generateMetadata({ params }: Props): Metadata {
  const product = getProduct(params.slug)
  return product ? { title: `Buku Panduan ${product.name} | HINAI Tech`, description: `Baca buku panduan ${product.name} langsung di browser atau unduh PDF-nya.` } : {}
}

export const generateStaticParams = () => products.filter(({ slug }) => getProductGuide(slug)).map(({ slug }) => ({ slug }))

export const dynamicParams = false

export default function ProductGuidePage({ params }: Props) {
  const product = getProduct(params.slug)
  const guide = getProductGuide(params.slug)
  if (!product || !guide) notFound()

  return <PdfReader file={guide.file} name={product.name} backHref={`/products/${product.slug}`} />
}
