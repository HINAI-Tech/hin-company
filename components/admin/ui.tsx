"use client"

import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react"
import { toast } from "sonner"

export type Me = { id: string; email: string; name: string; role: "admin" | "editor" | "author" | "klien" }

export async function api<T = unknown>(path: string, method = "GET", body?: unknown): Promise<T> {
  const isForm = body instanceof FormData
  let response: Response
  try {
    response = await fetch(`/api/admin/${path}`, { method, headers: body && !isForm ? { "content-type": "application/json" } : undefined, body: body === undefined ? undefined : isForm ? body : JSON.stringify(body) })
  } catch {
    throw new Error("Koneksi internet terputus.")
  }
  const data = await response.json().catch(() => ({ error: `Server menjawab ${response.status}.` }))
  if (response.status === 401) window.location.assign("/admin/masuk")
  if (!response.ok) throw Object.assign(new Error(data.error), { status: response.status })
  return data as T
}

export function useApi<T>(path: string) {
  const [data, setData] = useState<T | null>(null)
  const [error, setError] = useState("")
  const load = useCallback(() => api<T>(path).then((value) => { setData(value); setError("") }).catch((problem: Error) => setError(problem.message)), [path])
  useEffect(() => {
    void load()
    // Ada notifikasi baru: daftar yang sedang dilihat ikut diperbarui. Editor tidak, supaya ketikan aman.
    if (/^situs\/[^/]+$|^pengaturan$/.test(path)) return
    window.addEventListener("hin:baru", load)
    return () => window.removeEventListener("hin:baru", load)
  }, [load, path])
  return { data, error, load, setData }
}

/** Menjalankan tindakan, lalu memberi tahu hasilnya. */
export async function act(task: () => Promise<unknown>, done: string) {
  try {
    await task()
    toast.success(done)
    return true
  } catch (error) {
    toast.error((error as Error).message)
    return false
  }
}

export const slugify = (text: string) => text.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/&/g, " dan ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 100).replace(/-$/, "")

export const when = (iso?: string | null) => (iso ? new Date(iso).toLocaleString("id-ID", { timeZone: "Asia/Jakarta", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "-")

/** Nilai kolom datetime-local selalu dibaca sebagai WIB, di mana pun perangkatnya. */
export const toWibInput = (iso?: string | null) => (iso ? new Date(new Date(iso).getTime() + 7 * 3600_000).toISOString().slice(0, 16) : "")
export const fromWibInput = (value: string) => (value ? new Date(`${value}:00+07:00`).toISOString() : "")

export const Pill = ({ value, label }: { value: string; label?: string }) => <span className={`adm-pill ${value}`}>{label ?? value}</span>

export function Head({ title, sub, children }: { title: string; sub?: string; children?: ReactNode }) {
  return (
    <header className="adm-head">
      <div>
        <h1>{title}</h1>
        {sub && <p className="adm-sub">{sub}</p>}
      </div>
      {children && <div className="adm-row">{children}</div>}
    </header>
  )
}

export function State({ error, loading, empty, children }: { error?: string; loading?: boolean; empty?: ReactNode; children?: ReactNode }) {
  if (error) return <p className="adm-err" role="alert">{error}</p>
  if (loading) return <div className="adm-card adm-empty" role="status">Memuat data...</div>
  if (empty) return <div className="adm-card adm-empty">{empty}</div>
  return <>{children}</>
}

export function Modal({ title, onClose, wide, children }: { title: string; onClose: () => void; wide?: boolean; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null
    box.current?.focus()
    const key = (event: KeyboardEvent) => event.key === "Escape" && onClose()
    window.addEventListener("keydown", key)
    return () => { window.removeEventListener("keydown", key); before?.focus?.() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <div className="adm-modal" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div ref={box} role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} className={`adm-grid ${wide ? "wide" : ""}`} style={{ outline: "none" }}>
        <div className="adm-row" style={{ justifyContent: "space-between" }}>
          <h3>{title}</h3>
          <button type="button" className="adm-btn sm" onClick={onClose}>Tutup</button>
        </div>
        {children}
      </div>
    </div>
  )
}

export type Field = { key: string; label: string; type?: "text" | "area" | "number" | "select" | "check" | "email" | "password"; options?: [string, string][]; help?: string; from?: string; hide?: boolean; onlyNew?: boolean; onlyOld?: boolean }
type Item = Record<string, unknown>

export function Input({ field, value, onChange }: { field: Field; value: unknown; onChange: (value: unknown) => void }) {
  if (field.type === "check") return <label className="adm-check"><input type="checkbox" checked={Boolean(value)} onChange={(event) => onChange(event.target.checked)} />{field.label}</label>
  const text = value == null ? "" : String(value)
  return (
    <label className="adm-field">
      <span>{field.label}</span>
      {field.type === "area" ? <textarea value={text} onChange={(event) => onChange(event.target.value)} />
        : field.type === "select" ? <select value={text} onChange={(event) => onChange(event.target.value)}>{field.options?.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
        : <input type={field.type ?? "text"} value={text} autoComplete={field.type === "password" ? "new-password" : "off"} onChange={(event) => onChange(event.target.value)} />}
      {field.help && <small>{field.help}</small>}
    </label>
  )
}

/** Daftar dengan formulir tambah, ubah, dan hapus. */
export function Crud({ path, title, sub, noun, fields, blank, columns, idKey = "id", canWrite = true, canDelete = true, extra }: { path: string; title: string; sub?: string; noun: string; fields: Field[]; blank: Item; columns: [string, (item: Item) => ReactNode][]; idKey?: string; canWrite?: boolean; canDelete?: boolean; extra?: ReactNode }) {
  const { data, error, load } = useApi<Item[]>(path)
  const [edit, setEdit] = useState<Item | null>(null)
  const [busy, setBusy] = useState(false)
  const isNew = edit !== null && !edit[idKey]

  const change = (field: Field, value: unknown) =>
    setEdit((now) => {
      const next = { ...now, [field.key]: value }
      // Slug mengikuti nama sampai diubah sendiri.
      const slug = fields.find((item) => item.from === field.key)
      if (slug && isNew && (now?.[slug.key] ?? "") === slugify(String(now?.[field.key] ?? ""))) next[slug.key] = slugify(String(value))
      return next
    })

  const save = async (event: FormEvent) => {
    event.preventDefault()
    const body = Object.fromEntries(fields.map((field) => [field.key, edit![field.key] ?? (field.type === "check" ? false : "")]))
    setBusy(true)
    if (await act(() => (isNew ? api(path, "POST", body) : api(`${path}/${edit![idKey]}`, "PUT", body)), `${noun} disimpan.`)) { setEdit(null); await load() }
    setBusy(false)
  }

  const remove = async (item: Item) => {
    const name = String(item.name ?? item.source ?? "")
    if (!window.confirm(`Hapus ${noun.toLowerCase()} "${name}"? Tindakan ini tidak bisa dibatalkan.`)) return
    if (await act(() => api(`${path}/${item[idKey]}?nama=${encodeURIComponent(name)}`, "DELETE"), `${noun} dihapus.`)) await load()
  }

  return (
    <>
      <Head title={title} sub={sub}>{canWrite && <button className="adm-btn go" onClick={() => setEdit({ ...blank })}>Tambah {noun.toLowerCase()}</button>}</Head>
      {extra}
      <State error={error} loading={!data} empty={data?.length === 0 && `Belum ada ${noun.toLowerCase()}.`}>
        <div className="adm-scroll">
          <table className="adm-table">
            <thead><tr>{columns.map(([label]) => <th key={label}>{label}</th>)}<th /></tr></thead>
            <tbody>
              {data?.map((item) => (
                <tr key={String(item[idKey])}>
                  {columns.map(([label, cell]) => <td key={label}>{cell(item)}</td>)}
                  <td><div className="adm-row" style={{ justifyContent: "flex-end", flexWrap: "nowrap" }}>
                    {canWrite && <button className="adm-btn sm" onClick={() => setEdit({ ...item })}>Ubah</button>}
                    {canWrite && canDelete && <button className="adm-btn sm bad" onClick={() => remove(item)}>Hapus</button>}
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </State>
      {edit && (
        <Modal title={isNew ? `Tambah ${noun.toLowerCase()}` : `Ubah ${noun.toLowerCase()}`} onClose={() => setEdit(null)}>
          <form onSubmit={save} className="adm-grid">
            {fields.filter((field) => (isNew ? !field.onlyOld : !field.onlyNew)).map((field) => <Input key={field.key} field={field} value={edit[field.key]} onChange={(value) => change(field, value)} />)}
            <div><button className="adm-btn go" disabled={busy}>{busy ? "Menyimpan..." : "Simpan"}</button></div>
          </form>
        </Modal>
      )}
    </>
  )
}
