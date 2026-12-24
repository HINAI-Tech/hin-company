import type { Metadata } from "next"
import type { ReactNode } from "react"

export const metadata: Metadata = {
  title: "Jasa Pembuatan Aplikasi Mobile, Web & Desktop | HINAI Tech",
  description: "Pembuatan aplikasi Android, iOS, web, dan desktop sesuai kebutuhan bisnis, sekolah, dan organisasi bersama HINAI Tech.",
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
