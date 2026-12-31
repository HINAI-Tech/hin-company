"use client"

import { useState } from "react"
import { Check, Link2 } from "lucide-react"
import { FaFacebookF, FaLinkedinIn, FaWhatsapp, FaXTwitter } from "react-icons/fa6"

export function ShareLinks({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false)
  const u = encodeURIComponent(url)
  const text = encodeURIComponent(title)
  const links = [
    { name: "WhatsApp", href: `https://wa.me/?text=${text}%20${u}`, Icon: FaWhatsapp },
    { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, Icon: FaFacebookF },
    { name: "X", href: `https://twitter.com/intent/tweet?url=${u}&text=${text}`, Icon: FaXTwitter },
    { name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, Icon: FaLinkedinIn },
  ]
  const button = "inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:text-primary"

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="me-2 text-sm font-medium text-muted-foreground">Bagikan</span>
      {links.map(({ name, href, Icon }) => (
        <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name} className={button}><Icon className="h-4 w-4" aria-hidden /></a>
      ))}
      <button
        type="button"
        aria-label={copied ? "Tautan disalin" : "Salin tautan"}
        className={button}
        onClick={() => navigator.clipboard?.writeText(url).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000) })}
      >
        {copied ? <Check className="h-4 w-4 text-primary" aria-hidden /> : <Link2 className="h-4 w-4" aria-hidden />}
      </button>
    </div>
  )
}
