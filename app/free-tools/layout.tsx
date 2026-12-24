import type { Metadata } from "next"
import type { ReactNode } from "react"

export const metadata: Metadata = {
  title: "Tools Gratis: PDF, Gambar & QR Code | HINAI Tech",
  description: "Kumpulan alat gratis untuk menggabungkan PDF, mengubah gambar, mengompres file, dan membuat QR Code.",
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
