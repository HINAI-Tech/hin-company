"use client"

import { useState } from "react"

import { LiveShot } from "@/components/website/live-shot"

/** Rancangan di satu sisi, website jadi di sisi lain. Garisnya bisa digeser. */
export function Compare() {
  const [at, setAt] = useState(46)
  return (
    <div className="cmp in" style={{ animationDelay: ".12s" }}>
      <LiveShot url="/contoh/huni-properti" name="Huni" ratio={0.625} />
      <div className="over" aria-hidden style={{ clipPath: `inset(0 ${100 - at}% 0 0)` }}><LiveShot url="/contoh/huni-properti" name="Huni" ratio={0.625} frame /></div>
      <div className="bar" style={{ left: `${at}%` }} />
      <input type="range" min={4} max={96} value={at} aria-label="Geser untuk membandingkan rancangan dan website jadi" onChange={(event) => setAt(Number(event.target.value))} />
    </div>
  )
}
