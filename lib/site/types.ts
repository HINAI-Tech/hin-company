/** Bentuk data sebuah website: dipakai template, editor, dan situs klien yang terbit. */
export type Value = string | number | boolean | Value[] | { [key: string]: Value }
export type Data = Record<string, Value>
export type Section = { id: string; type: string; variant: string; tone?: Tone; hidden?: boolean; data: Data }
export type Tone = "biasa" | "lembut" | "gelap" | "utama"
export type Theme = { primary: string; accent: string; bg: string; ink: string; display: string; body: string; radius: number; nav: string; scale: number; caps: boolean }
export type Brand = {
  name: string; tagline: string; logo: string; whatsapp: string; phone: string; email: string; address: string; hours: string
  instagram: string; facebook: string; tiktok: string; youtube: string; cta: string
}
export type Page = { slug: string; title: string; sections: Section[] }
export type Design = { v: 1; brand: Brand; seo: { title: string; description: string; image: string }; theme: Theme; sections: Section[]; pages: Page[] }
