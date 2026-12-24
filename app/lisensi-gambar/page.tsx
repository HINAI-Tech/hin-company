import type { Metadata } from "next"

import { ImageLicense } from "@/components/image-license"

export const metadata: Metadata = {
  title: "Lisensi Gambar | HINAI Tech",
  description: "Pemilik, sumber, dan aturan pemakaian gambar di blog HINAI Tech.",
}

export default function ImageLicensePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-20 pt-32 sm:px-6">
      <ImageLicense />
    </div>
  )
}
