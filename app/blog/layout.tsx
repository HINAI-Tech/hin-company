import type { ReactNode } from "react"

import { MoreArticles } from "@/components/blog/more-articles"

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <MoreArticles />
    </>
  )
}
