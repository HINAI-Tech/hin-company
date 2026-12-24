import type { Metadata } from "next"
import type { ReactNode } from "react"

export const metadata: Metadata = {
  title: "Karier | HINAI Tech",
  description: "Posisi yang tersedia, budaya kerja, dan formulir lamaran di HINAI Tech.",
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
