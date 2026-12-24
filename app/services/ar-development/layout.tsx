import type { Metadata } from "next"
import type { ReactNode } from "react"

export const metadata: Metadata = {
  title: "Jasa Pembuatan Aplikasi AR | HINAI Tech",
  description: "Aplikasi augmented reality untuk media belajar, budaya, dan promosi, lengkap dengan model 3D interaktif.",
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
