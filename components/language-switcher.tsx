"use client"

import { useEffect, useId, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Check, ChevronDown } from "lucide-react"

import { useLanguage } from "@/components/language-provider"
import { prepareBrowserTranslator, type SiteLanguage } from "@/components/auto-translate"

function IndonesiaBadge() {
  return (
    <svg viewBox="0 0 32 32" className="h-full w-full" aria-hidden="true">
      <rect width="32" height="16" fill="#e11d2e" />
      <rect y="16" width="32" height="16" fill="#ffffff" />
    </svg>
  )
}

function EnglishBadge() {
  return (
    <svg viewBox="0 0 32 32" className="h-full w-full" aria-hidden="true">
      <rect width="32" height="32" fill="#1e3a8a" />
      <path d="M0 0 32 32M32 0 0 32" stroke="#fff" strokeWidth="6" />
      <path d="M0 0 32 32M32 0 0 32" stroke="#dc2626" strokeWidth="2.4" />
      <path d="M16 0V32M0 16H32" stroke="#fff" strokeWidth="9" />
      <path d="M16 0V32M0 16H32" stroke="#dc2626" strokeWidth="5" />
    </svg>
  )
}

function ArabicBadge() {
  return (
    <span
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-500 to-green-800 pb-1 text-lg font-bold leading-none text-white"
    >
      ع
    </span>
  )
}

const LANGUAGES: {
  code: SiteLanguage
  short: string
  native: string
  greeting: string
  Badge: () => JSX.Element
}[] = [
  { code: "id", short: "ID", native: "Bahasa Indonesia", greeting: "Halo, selamat datang", Badge: IndonesiaBadge },
  { code: "en", short: "EN", native: "English", greeting: "Hello, welcome", Badge: EnglishBadge },
  { code: "ar", short: "AR", native: "العربية", greeting: "مرحبًا بكم", Badge: ArabicBadge },
]

const LABEL: Record<SiteLanguage, string> = {
  id: "Ganti bahasa",
  en: "Change language",
  ar: "تغيير اللغة",
}

export function LanguageSwitcher({ placement = "bottom" }: { placement?: "bottom" | "top" }) {
  const { language, setLanguage } = useLanguage()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const listId = useId()

  const active = LANGUAGES.find((item) => item.code === language) ?? LANGUAGES[1]

  useEffect(() => {
    if (!open) return

    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }

    document.addEventListener("pointerdown", onPointer)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("pointerdown", onPointer)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  const choose = (code: SiteLanguage) => {
    prepareBrowserTranslator(code)
    setLanguage(code)
    setOpen(false)
    triggerRef.current?.focus()
  }

  return (
    <div ref={rootRef} className="relative" data-no-translate>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={`${LABEL[language]}: ${active.native}`}
        aria-expanded={open}
        aria-controls={listId}
        className="group relative flex h-10 items-center gap-2 rounded-full p-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        {/* Cincin gradasi yang berputar saat disentuh / dibuka */}
        <span aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-full">
          <span
            className={`absolute left-1/2 top-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,#22c55e,#67e8f9,#047857,#22c55e)] motion-safe:animate-[spin_4s_linear_infinite] ${
              open ? "" : "[animation-play-state:paused] group-hover:[animation-play-state:running]"
            }`}
          />
        </span>

        <span className="relative flex h-full items-center gap-2 rounded-full bg-background pe-2.5 ps-1 text-foreground">
          <span className="relative h-7 w-7 overflow-hidden rounded-full shadow-sm ring-1 ring-black/10 dark:ring-white/20">
            <AnimatePresence initial={false}>
              <motion.span
                key={active.code}
                initial={{ y: "100%", rotate: -35 }}
                animate={{ y: 0, rotate: 0 }}
                exit={{ y: "-100%", rotate: 35 }}
                transition={{ type: "spring", stiffness: 320, damping: 26 }}
                className="absolute inset-0 block"
              >
                <active.Badge />
              </motion.span>
            </AnimatePresence>
          </span>

          <span className="text-sm font-bold tracking-wide">{active.short}</span>
          <ChevronDown
            className={`h-3.5 w-3.5 text-muted-foreground transition-transform duration-300 ${open ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={listId}
            initial={{ opacity: 0, y: placement === "bottom" ? -8 : 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: placement === "bottom" ? -8 : 8, scale: 0.96 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className={`absolute z-[60] w-64 space-y-1 rounded-2xl border border-border bg-background p-2 shadow-2xl ${
              placement === "bottom" ? "end-0 top-full mt-3" : "bottom-full start-0 mb-3"
            }`}
          >
            {LANGUAGES.map(({ code, native, greeting, Badge }) => {
              const selected = code === language

              return (
                <li key={code}>
                  <button
                    type="button"
                    lang={code}
                    dir={code === "ar" ? "rtl" : "ltr"}
                    aria-current={selected ? "true" : undefined}
                    onClick={() => choose(code)}
                    className={`group/item flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      selected ? "bg-primary/10" : "hover:bg-muted"
                    }`}
                  >
                    <span className="h-9 w-9 shrink-0 overflow-hidden rounded-full shadow ring-1 ring-black/10 transition-transform duration-300 group-hover/item:scale-110 dark:ring-white/20">
                      <Badge />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-foreground">{native}</span>
                      <span className="block text-xs text-muted-foreground">{greeting}</span>
                    </span>
                    {selected && (
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                      </span>
                    )}
                  </button>
                </li>
              )
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}
