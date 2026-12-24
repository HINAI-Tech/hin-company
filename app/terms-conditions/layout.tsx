import type { Metadata } from "next"
import type { ReactNode } from "react"

export const metadata: Metadata = {
  title: "Syarat & Ketentuan | HINAI Tech",
  description: "Ketentuan penggunaan situs dan layanan HINAI Tech.",
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
