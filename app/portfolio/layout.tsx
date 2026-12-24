import type { Metadata } from "next"
import type { ReactNode } from "react"

export const metadata: Metadata = {
  title: "Portofolio Website, Aplikasi & Desain | HINAI Tech",
  description: "Lihat website, landing page, aplikasi, artikel, dan desain yang pernah dikerjakan HINAI Tech.",
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
