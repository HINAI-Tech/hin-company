import "server-only"

/** Mengenali jenis berkas dari byte awalnya. SVG sengaja ditolak karena bisa memuat skrip. */
export function readImageType(bytes: Buffer): { mime: string; ext: string } | null {
  const head = bytes.subarray(0, 16)
  const ascii = head.toString("latin1")
  if (head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff) return { mime: "image/jpeg", ext: "jpg" }
  if (ascii.startsWith("\x89PNG\r\n\x1a\n")) return { mime: "image/png", ext: "png" }
  if (ascii.startsWith("GIF8")) return { mime: "image/gif", ext: "gif" }
  if (ascii.startsWith("RIFF") && ascii.slice(8, 12) === "WEBP") return { mime: "image/webp", ext: "webp" }
  if (ascii.slice(4, 8) === "ftyp" && /avi[fs]/.test(ascii.slice(8, 12))) return { mime: "image/avif", ext: "avif" }
  if (ascii.startsWith("%PDF-")) return { mime: "application/pdf", ext: "pdf" }
  return null
}
