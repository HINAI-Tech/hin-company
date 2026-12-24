import fs from "node:fs"
import path from "node:path"

/**
 * Buku panduan PDF per produk. Cukup simpan filenya di public/panduan/
 * dengan nama yang memuat nama produk, misalnya panduan-hinpos.pdf.
 * Tombol "Baca panduan" dan "Unduh PDF" muncul sendiri di halaman produknya.
 */
export type ProductGuide = { file: string; size: string }

export function getProductGuide(slug: string): ProductGuide | null {
  const folder = path.join(process.cwd(), "public/panduan")
  if (!fs.existsSync(folder)) return null

  const name = fs
    .readdirSync(folder)
    .filter((file) => /\.pdf$/i.test(file) && file.toLowerCase().includes(slug))
    .sort()
    .at(-1)
  if (!name) return null

  const mb = fs.statSync(path.join(folder, name)).size / 1024 / 1024
  return { file: `/panduan/${encodeURIComponent(name)}`, size: `${mb < 0.1 ? "< 0,1" : mb.toFixed(1).replace(".", ",")} MB` }
}
