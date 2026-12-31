import type { Metadata } from "next"
import type { ReactNode } from "react"

import "./admin.css"

export const metadata: Metadata = { title: "Dashboard HINAI Tech", robots: { index: false, follow: false } }

/** Menutup navbar dan footer situs supaya dashboard punya layar sendiri. */
export default function AdminRoot({ children }: { children: ReactNode }) {
  return <div className="adm" data-no-translate dir="ltr" lang="id">{children}</div>
}
