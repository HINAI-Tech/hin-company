"use client"

import { useState } from "react"

/** Rancangan di satu sisi, website jadi di sisi lain. Garisnya bisa digeser. */
export function Compare() {
  const [at, setAt] = useState(46)
  return (
    <div className="cmp in" style={{ animationDelay: ".12s" }}>
      <img src="/templates/gambar/huni-properti-desktop.webp" alt="Contoh website jadi dari katalog template" width={1440} height={900} />
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMin slice" aria-hidden style={{ clipPath: `inset(0 ${100 - at}% 0 0)`, background: "#0f2246" }}>
        <defs><pattern id="petak" width="45" height="45" patternUnits="userSpaceOnUse"><path d="M45 0H0V45" fill="none" stroke="#27406f" /></pattern></defs>
        <path d="M0 0h1440v900H0z" fill="url(#petak)" />
        <g fill="none" stroke="#f0cf82" strokeWidth="3"><path d="M58 24h70v30H58zM1262 24h120v30h-120zM58 72h1324v580H58zM92 612h1256v78H92zM58 750h306v150H58zM398 750h306v150H398zM736 750h306v150H736zM1076 750h306v150h-306z" /><path d="m640 290 270-84 272 84M676 296v312h470V296" /><circle cx="1174" cy="168" r="62" /><path d="M700 652v88M58 700v34h306v-34" strokeDasharray="8 8" /></g>
        <g fill="#f0cf82" fontFamily="inherit" fontSize="26"><text x="92" y="146" fontSize="84" fontWeight="700" fill="none" stroke="#f0cf82" strokeWidth="2">Judul utama</text><text x="92" y="238" fontSize="24">Huruf serif, tiga baris</text><text x="118" y="660">Formulir pencarian</text><text x="168" y="726">1/4 lebar</text></g>
      </svg>
      <div className="bar" style={{ left: `${at}%` }} />
      <input type="range" min={4} max={96} value={at} aria-label="Geser untuk membandingkan rancangan dan website jadi" onChange={(event) => setAt(Number(event.target.value))} />
    </div>
  )
}
