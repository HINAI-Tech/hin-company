import type { Metadata } from "next"

import { ProductsOverview } from "@/components/product-pages"

export const metadata: Metadata = {
  title: "Produk HINAI Tech | HINPOS, HINDROP, HINOS, Jadwal Pintarku, Ruang Digital",
  description:
    "Lihat produk HINAI Tech secara singkat: aplikasi kasir HINPOS, aplikasi kirim file HINDROP, aplikasi bisnis HINOS, Jadwal Pintarku, dan Ruang Digital.",
}

export default function ProductsPage() {
  return <ProductsOverview />
}
