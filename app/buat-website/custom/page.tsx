import type { Metadata } from "next"

import { CustomWizard } from "@/components/website/custom-wizard"

import "@/components/website/website.css"

export const metadata: Metadata = {
  title: "Custom Website untuk Brand Anda | HINAI Tech",
  description: "Isi kebutuhan, identitas brand, dan gaya yang Anda suka. Tim HINAI Tech merancang website khusus dan menghubungi Anda untuk konsultasi.",
}

export default function CustomPage() {
  return (
    <div className="web">
      <div className="light pb-24 pt-32 lg:pt-40">
        <div className="w" style={{ maxWidth: 880 }}>
          <h1 className="mb-6 text-sm font-semibold !tracking-normal !text-[#566076]" style={{ fontSize: "1rem", lineHeight: 1.5 }}>Custom Website untuk Brand Anda</h1>
          <CustomWizard />
        </div>
      </div>
    </div>
  )
}
