/** nama: [berkas, rentang tebal, tebal judul, jarak huruf judul, cadangan] */
export const FONTS: Record<string, [string, string, number, string, string]> = {
  Archivo: ["archivo", "100 900", 750, "-.025em", "sans-serif"], Anton: ["anton", "400", 400, "0", "sans-serif"], Bricolage: ["bricolage", "200 800", 700, "-.03em", "sans-serif"],
  Cormorant: ["cormorant", "300 700", 500, "-.01em", "serif"], "DM Sans": ["dmsans", "100 1000", 650, "-.025em", "sans-serif"], "DM Serif": ["dmserif", "400", 400, "-.01em", "serif"],
  Figtree: ["figtree", "300 900", 700, "-.025em", "sans-serif"], Fredoka: ["fredoka", "300 700", 600, "-.01em", "sans-serif"], Manrope: ["manrope", "200 800", 700, "-.035em", "sans-serif"],
  Newsreader: ["newsreader", "200 800", 500, "-.02em", "serif"], Outfit: ["outfit", "100 900", 600, "-.025em", "sans-serif"], Playfair: ["playfair", "400 900", 600, "-.015em", "serif"], Sora: ["sora", "100 800", 650, "-.04em", "sans-serif"],
  "Space Grotesk": ["spacegrotesk", "300 700", 600, "-.035em", "sans-serif"], "Plus Jakarta": ["plusjakartasans", "200 800", 700, "-.03em", "sans-serif"], Lora: ["lora", "400 700", 600, "-.015em", "serif"],
  Josefin: ["josefinsans", "100 700", 600, "-.02em", "sans-serif"], Oswald: ["oswald", "200 700", 600, "0", "sans-serif"], Syne: ["syne", "400 800", 700, "-.03em", "sans-serif"], Epilogue: ["epilogue", "100 900", 750, "-.04em", "sans-serif"],
  Fraunces: ["fraunces", "100 900", 550, "-.025em", "serif"], Urbanist: ["urbanist", "100 900", 750, "-.02em", "sans-serif"], Unbounded: ["unbounded", "200 900", 600, "-.045em", "sans-serif"], Rubik: ["rubik", "300 900", 650, "-.02em", "sans-serif"],
  "Work Sans": ["worksans", "100 900", 650, "-.03em", "sans-serif"], Bodoni: ["bodonimoda", "400 900", 500, "-.02em", "serif"], Montserrat: ["montserrat", "100 900", 750, "-.03em", "sans-serif"],
  Marcellus: ["marcellus", "400", 400, "-.01em", "serif"], "Instrument Serif": ["instrumentserif", "400", 400, "-.02em", "serif"], Italiana: ["italiana", "400", 400, "0", "serif"],
}
export const font = (name: string) => FONTS[name] ?? FONTS.Figtree
