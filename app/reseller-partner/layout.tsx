import type { Metadata } from "next"
import type { ReactNode } from "react"

export const metadata: Metadata = {
  title: "Program Reseller & Partner | HINAI Tech",
  description: "Bergabung sebagai reseller atau partner HINAI Tech dan tawarkan layanan website, SEO, dan desain ke jaringan Anda.",
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
