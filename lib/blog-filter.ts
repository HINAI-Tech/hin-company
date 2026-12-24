"use client"

import { useEffect, useSyncExternalStore } from "react"

/** Kata pencarian dan kategori yang dipakai bersama oleh hero, sidebar, dan daftar artikel. */
type Filter = { query: string; category: string }

const EMPTY: Filter = { query: "", category: "" }
let state = EMPTY
const listeners = new Set<() => void>()

export function setBlogFilter(next: Partial<Filter>, scroll = false) {
  state = { ...state, ...next }
  listeners.forEach((run) => run())
  if (scroll) document.getElementById("daftar-artikel")?.scrollIntoView({ behavior: "smooth" })
}

export function useBlogFilter() {
  return useSyncExternalStore(
    (run) => {
      listeners.add(run)
      return () => listeners.delete(run)
    },
    () => state,
    () => EMPTY
  )
}

/** Membaca /blog?kategori=... atau ?q=... saat halaman dibuka, dan mengosongkannya saat pergi. */
export function useBlogFilterFromUrl() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const next = { query: params.get("q") ?? "", category: params.get("kategori") ?? "" }
    if (next.query || next.category) setBlogFilter(next, true)
    return () => setBlogFilter(EMPTY)
  }, [])
}
