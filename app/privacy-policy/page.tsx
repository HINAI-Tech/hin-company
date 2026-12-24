import type { Metadata } from "next"

import { PrivacyPolicy } from "@/components/privacy-policy"

export const metadata: Metadata = {
  title: "Kebijakan Privasi | HINAI Tech",
  description: "Data apa yang diproses saat Anda membuka hinaitech.com, termasuk formulir, analitik, cookie, dan iklan Google AdSense.",
}

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 pb-16 pt-36 sm:px-6 lg:px-8">
        <PrivacyPolicy />
      </div>
    </div>
  )
}
