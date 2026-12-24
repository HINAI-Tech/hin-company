import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ProductDetail } from "@/components/product-pages"
import { getProduct, products } from "@/data/products"
import { getProductGuide } from "@/lib/product-guide"

type Props = { params: { slug: string } }

export const dynamicParams = false

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const product = getProduct(params.slug)
  if (!product) return {}

  return {
    title: `${product.name}: ${product.kind.id} | HINAI Tech`,
    description: product.summary.id,
    openGraph: {
      title: `${product.name}: ${product.kind.id}`,
      description: product.summary.id,
      images: [product.images[0]],
    },
  }
}

export default function ProductPage({ params }: Props) {
  if (!getProduct(params.slug)) notFound()

  return <ProductDetail slug={params.slug} guide={getProductGuide(params.slug)} />
}
