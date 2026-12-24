import type { Metadata } from "next"
import type { ReactNode } from "react"

export const metadata: Metadata = {
  title: "Disclaimer | HINAI Tech",
  description: "Batasan tanggung jawab atas informasi yang dimuat di situs HINAI Tech.",
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
