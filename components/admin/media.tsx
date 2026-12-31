"use client"

import { useMemo, useRef, useState } from "react"
import { toast } from "sonner"

import { act, api, Head, Modal, State, useApi } from "@/components/admin/ui"

export type Media = { id: string; name: string; url: string; mime: string; size: number; width: number | null; height: number | null; alt: string; caption: string; created_at: string }

const MAX_SIDE = 1920

/** Mengecilkan dan mengubah foto ke WebP di browser sebelum dikirim. */
async function shrink(file: File): Promise<{ file: Blob; width: number; height: number }> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return { file, width: 0, height: 0 }
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height))
  const width = Math.round(bitmap.width * scale)
  const height = Math.round(bitmap.height * scale)
  const canvas = Object.assign(document.createElement("canvas"), { width, height })
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, width, height)
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/webp", 0.84))
  return blob && blob.type === "image/webp" && (scale < 1 || blob.size < file.size) ? { file: blob, width, height } : { file, width: bitmap.width, height: bitmap.height }
}

export async function uploadFiles(files: File[]): Promise<Media[]> {
  const saved: Media[] = []
  for (const file of files) {
    try {
      const small = await shrink(file)
      if (small.file.size > 4 * 1024 * 1024) throw new Error("ukurannya lebih dari 4 MB")
      const form = new FormData()
      form.set("file", small.file, file.name)
      form.set("name", file.name)
      form.set("width", String(small.width))
      form.set("height", String(small.height))
      saved.push(await api<Media>("media", "POST", form))
    } catch (error) {
      toast.error(`${file.name}: ${(error as Error).message}`)
    }
  }
  if (saved.length) toast.success(`${saved.length} berkas diunggah.`)
  return saved
}

const kb = (size: number) => (size > 1048576 ? `${(size / 1048576).toFixed(1)} MB` : `${Math.round(size / 1024)} KB`)

function Grid({ pick }: { pick: (item: Media) => void }) {
  const { data, error, setData } = useApi<Media[]>("media")
  const [query, setQuery] = useState("")
  const [type, setType] = useState("")
  const [over, setOver] = useState(false)
  const [busy, setBusy] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const list = useMemo(() => data?.filter((item) => (!type || item.mime.includes(type)) && `${item.name} ${item.alt} ${item.caption}`.toLowerCase().includes(query.toLowerCase())), [data, query, type])

  const send = async (files: File[]) => {
    setBusy(true)
    const saved = await uploadFiles(files)
    setData((now) => [...saved, ...(now ?? [])])
    setBusy(false)
  }

  return (
    <div className="adm-grid">
      <div
        className={`adm-drop ${over ? "over" : ""}`}
        onDragOver={(event) => { event.preventDefault(); setOver(true) }}
        onDragLeave={() => setOver(false)}
        onDrop={(event) => { event.preventDefault(); setOver(false); void send(Array.from(event.dataTransfer.files)) }}
      >
        <p>{busy ? "Mengunggah..." : "Tarik gambar ke sini, atau pilih dari perangkat. Foto otomatis dikecilkan dan diubah ke WebP."}</p>
        <button type="button" className="adm-btn" style={{ marginTop: 10 }} disabled={busy} onClick={() => input.current?.click()}>Pilih berkas</button>
        <input ref={input} type="file" multiple hidden accept="image/webp,image/avif,image/png,image/jpeg,image/gif,application/pdf" onChange={(event) => { void send(Array.from(event.target.files ?? [])); event.target.value = "" }} />
      </div>
      <div className="adm-row">
        <input style={{ flex: "1 1 200px" }} type="search" placeholder="Cari nama, alt text, atau caption" aria-label="Cari media" value={query} onChange={(event) => setQuery(event.target.value)} />
        <select style={{ width: 150 }} aria-label="Jenis berkas" value={type} onChange={(event) => setType(event.target.value)}>
          <option value="">Semua jenis</option><option value="webp">WebP</option><option value="png">PNG</option><option value="jpeg">JPG</option><option value="gif">GIF</option><option value="avif">AVIF</option><option value="pdf">PDF</option>
        </select>
      </div>
      <State error={error} loading={!list} empty={list?.length === 0 && (data?.length ? "Tidak ada berkas yang cocok." : "Belum ada berkas. Unggah gambar pertamamu.")}>
        <div className="adm-media">
          {list?.map((item) => (
            <button type="button" key={item.id} onClick={() => pick(item)}>
              {item.mime.startsWith("image/") ? <img src={item.url} alt={item.alt} loading="lazy" /> : <div className="doc">PDF</div>}
              <span title={item.name}>{item.name}</span>
            </button>
          ))}
        </div>
      </State>
    </div>
  )
}

export function MediaPicker({ onPick, onClose }: { onPick: (item: Media) => void; onClose: () => void }) {
  return <Modal title="Pilih gambar" wide onClose={onClose}><Grid pick={(item) => { if (!item.mime.startsWith("image/")) return toast.error("Pilih berkas gambar."); onPick(item); onClose() }} /></Modal>
}

export function MediaPage() {
  const [item, setItem] = useState<Media | null>(null)
  const [version, setVersion] = useState(0)

  const remove = async () => {
    if (!item || !window.confirm(`Hapus "${item.name}"? Tindakan ini tidak bisa dibatalkan.`)) return
    try {
      await api(`media/${item.id}`, "DELETE")
    } catch (error) {
      if ((error as { status?: number }).status !== 409) return void toast.error((error as Error).message)
      if (!window.confirm(`${(error as Error).message} Gambar di artikel itu akan hilang. Tetap hapus?`)) return
      if (!(await act(() => api(`media/${item.id}?paksa=1`, "DELETE"), "Berkas dihapus."))) return
    }
    setItem(null)
    setVersion((n) => n + 1)
  }

  return (
    <>
      <Head title="Media Library" sub="Berkas tersimpan di VPS sendiri, jadi tidak hilang saat situs diperbarui, dan ikut dalam backup." />
      <Grid key={version} pick={setItem} />
      {item && (
        <Modal title="Detail berkas" onClose={() => setItem(null)}>
          <form className="adm-grid" onSubmit={async (event) => { event.preventDefault(); if (await act(() => api(`media/${item.id}`, "PUT", { name: item.name, alt: item.alt, caption: item.caption }), "Berkas disimpan.")) { setItem(null); setVersion((n) => n + 1) } }}>
            {item.mime.startsWith("image/") && <img src={item.url} alt={item.alt} style={{ maxHeight: 280, justifySelf: "center", borderRadius: 8 }} />}
            <p className="adm-sub">{item.mime} · {kb(item.size)}{item.width ? ` · ${item.width} x ${item.height}` : ""}</p>
            <label className="adm-field"><span>Nama berkas</span><input value={item.name} onChange={(event) => setItem({ ...item, name: event.target.value })} /></label>
            <label className="adm-field"><span>Alt text</span><input value={item.alt} onChange={(event) => setItem({ ...item, alt: event.target.value })} /><small>Jelaskan isi gambarnya untuk pembaca layar dan Google.</small></label>
            <label className="adm-field"><span>Caption</span><input value={item.caption} onChange={(event) => setItem({ ...item, caption: event.target.value })} /></label>
            <label className="adm-field"><span>Alamat</span><input readOnly value={item.url} onFocus={(event) => event.target.select()} /></label>
            <div className="adm-row"><button className="adm-btn go">Simpan</button><button type="button" className="adm-btn bad" onClick={remove}>Hapus berkas</button></div>
          </form>
        </Modal>
      )}
    </>
  )
}
