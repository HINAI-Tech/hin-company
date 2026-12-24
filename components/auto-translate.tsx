"use client"

/**
 * Penerjemah seluruh halaman (id / en / ar).
 *
 * Banyak teks di situs ini ditulis langsung di halaman, bukan lewat t().
 * Mesin ini membaca teks yang tampil lalu menggantinya dari kamus statis:
 *   public/i18n/{id,en,ar}.json            -> halaman inti
 *   public/i18n/articles-{id,en,ar}.json   -> artikel blog & metodologi
 *
 * Kamus artikel dibuat sekali dengan: node scripts/translate-articles.mjs
 * Isi artikel yang belum ada di kamus diterjemahkan oleh penerjemah bawaan
 * browser (Translator API) bila tersedia; jika tidak, teks asli tetap tampil.
 *
 * Tambahkan atribut data-no-translate pada elemen yang tidak boleh diubah.
 */

import { useEffect } from "react"

export type SiteLanguage = "en" | "id" | "ar"

type Dict = Record<string, string>
// auto: bahasa hasil penerjemah browser, agar tidak diterjemahkan berulang.
type Memo = { src: string; out: string; auto?: SiteLanguage }

const ATTRS = ["placeholder", "aria-label", "title", "alt"] as const
const SKIP = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "CODE", "PRE"])
const LONG_PAGES = /^\/(blog\/.+|methodology)/

const cache = new Map<string, Promise<Dict>>()
const textMemo = new WeakMap<Text, Memo>()
const attrMemo = new WeakMap<Element, Record<string, Memo>>()

const normalize = (value: string) => value.replace(/\s+/g, " ").trim()

function loadDict(name: string): Promise<Dict> {
  let pending = cache.get(name)

  if (!pending) {
    pending = fetch(`/i18n/${name}.json`)
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status))
        return res.json() as Promise<Dict>
      })
      .catch(() => {
        // Jangan simpan kegagalan, supaya bisa dicoba lagi.
        cache.delete(name)
        return {} as Dict
      })

    cache.set(name, pending)
  }

  return pending
}

// Pola harga artikel yang hanya berbeda angkanya.
const PATTERNS: [RegExp, Partial<Record<SiteLanguage, string>>][] = [
  [/^(\d+) menit$/, { en: "$1 min", ar: "$1 دقيقة" }],
  [/^Menampilkan (\d+) dari (\d+) artikel$/, { en: "Showing $1 of $2 articles", ar: "عرض $1 من $2 مقالة" }],
  [/^(\d+) Kata$/, { en: "$1 Words", ar: "$1 كلمة" }],
  [/^(\d+) Artikel (\d+) Kata$/, { en: "$1 Articles, $2 Words", ar: "$1 مقالات، $2 كلمة" }],
  [/^(\d+) Hari (\d+) Kata$/, { en: "$1 Days, $2 Words", ar: "$1 يومًا، $2 كلمة" }],
  [/^Output: (.+)$/, { id: "Hasil: $1", ar: "المخرجات: $1" }],
]

function lookup(source: string, lang: SiteLanguage, dict: Dict): string | null {
  const key = normalize(source)
  if (!key) return null

  let hit: string | undefined = Object.prototype.hasOwnProperty.call(dict, key)
    ? dict[key]
    : undefined

  if (hit === undefined) {
    for (const [pattern, replacement] of PATTERNS) {
      const target = replacement[lang]
      if (target && pattern.test(key)) {
        hit = key.replace(pattern, target)
        break
      }
    }
  }

  if (hit === undefined) return null

  // Pertahankan spasi di awal/akhir agar kata tidak menempel.
  const lead = /^\s/.test(source) ? " " : ""
  const tail = /\s$/.test(source) ? " " : ""
  return lead + hit + tail
}

const isSkipped = (el: Element | null) =>
  !el || SKIP.has(el.tagName) || el.closest("[data-no-translate]") !== null

/* ---------- Penerjemah bawaan browser untuk artikel panjang ---------- */

type BrowserTranslator = { translate: (text: string) => Promise<string> }
type TranslatorFactory = {
  availability: (o: { sourceLanguage: string; targetLanguage: string }) => Promise<string>
  create: (o: { sourceLanguage: string; targetLanguage: string }) => Promise<BrowserTranslator>
}

const translators = new Map<string, Promise<BrowserTranslator | null>>()

/** Dipanggil saat tombol bahasa ditekan: browser mensyaratkan klik pengguna. */
export function prepareBrowserTranslator(lang: SiteLanguage) {
  if (typeof window === "undefined" || lang === "id") return
  if (!LONG_PAGES.test(window.location.pathname)) return
  void getBrowserTranslator(lang)
}

function getBrowserTranslator(lang: SiteLanguage) {
  let pending = translators.get(lang)

  if (!pending) {
    pending = (async () => {
      const factory = (window as unknown as { Translator?: TranslatorFactory }).Translator
      if (!factory) return null
      const pair = { sourceLanguage: "id", targetLanguage: lang }
      if ((await factory.availability(pair)) === "unavailable") return null
      return factory.create(pair)
    })().catch(() => {
      translators.delete(lang)
      return null
    })

    translators.set(lang, pending)
  }

  return pending
}

/* ---------- Hook utama ---------- */

export function useAutoTranslate(lang: SiteLanguage, enabled: boolean, pathname: string) {
  useEffect(() => {
    if (!enabled) return

    const isLong = LONG_PAGES.test(pathname)
    let stopped = false
    let dict: Dict = {}
    let observer: MutationObserver | null = null
    let queue: Text[] = []
    let draining = false

    const handleText = (node: Text) => {
      if (isSkipped(node.parentElement)) return

      const current = node.nodeValue ?? ""
      const memo = textMemo.get(node)
      if (memo?.auto === lang && memo.out === current) return

      const src = memo && memo.out === current ? memo.src : current
      const found = lookup(src, lang, dict)
      const out = found ?? src

      if (out !== src || memo) textMemo.set(node, { src, out })
      if (out !== current) node.nodeValue = out
      if (
        found === null &&
        isLong &&
        lang !== "id" &&
        /\p{L}{3}/u.test(src) &&
        node.parentElement?.closest("main") &&
        !node.parentElement.closest("nav, footer")
      ) {
        queue.push(node)
      }
    }

    const handleAttrs = (el: Element) => {
      if (el.closest("[data-no-translate]")) return

      for (const name of ATTRS) {
        const current = el.getAttribute(name)
        if (!current) continue

        const memos = attrMemo.get(el) ?? {}
        const memo = memos[name]
        const src = memo && memo.out === current ? memo.src : current
        const out = lookup(src, lang, dict) ?? src

        if (out !== src || memo) {
          memos[name] = { src, out }
          attrMemo.set(el, memos)
        }
        if (out !== current) el.setAttribute(name, out)
      }
    }

    const walk = (root: Node) => {
      if (root.nodeType === Node.TEXT_NODE) {
        handleText(root as Text)
        return
      }
      if (root.nodeType !== Node.ELEMENT_NODE) return

      const el = root as Element
      handleAttrs(el)
      el.querySelectorAll("[placeholder],[aria-label],[title],[alt]").forEach(handleAttrs)

      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
      const nodes: Text[] = []
      while (walker.nextNode()) nodes.push(walker.currentNode as Text)
      nodes.forEach(handleText)
    }

    const drain = async () => {
      if (draining || queue.length === 0) return
      draining = true

      const translator = await getBrowserTranslator(lang)
      while (translator && !stopped && queue.length) {
        const node = queue.shift()!
        const src = node.nodeValue ?? ""
        if (!node.isConnected || !normalize(src)) continue

        try {
          const result = await translator.translate(normalize(src))
          if (stopped) break
          if (node.nodeValue !== src) continue
          const out =
            (/^\s/.test(src) ? " " : "") + result + (/\s$/.test(src) ? " " : "")
          textMemo.set(node, { src, out, auto: lang })
          node.nodeValue = out
        } catch {
          break
        }
      }

      queue = []
      draining = false
    }

    const start = async () => {
      const [core, articles] = await Promise.all([
        loadDict(lang),
        isLong ? loadDict(`articles-${lang}`) : Promise.resolve({} as Dict),
      ])
      if (stopped) return

      dict = { ...articles, ...core }
      walk(document.body)
      void drain()

      observer = new MutationObserver((records) => {
        for (const record of records) {
          if (record.type === "childList") record.addedNodes.forEach(walk)
          else if (record.type === "characterData") handleText(record.target as Text)
          else handleAttrs(record.target as Element)
        }
        void drain()
      })

      observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: [...ATTRS],
      })
    }

    void start()

    return () => {
      stopped = true
      observer?.disconnect()
    }
  }, [lang, enabled, pathname])
}
