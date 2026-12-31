import Link from "next/link"

/** Tautan halaman arsip: setiap artikel bisa dijangkau pembaca dan mesin pencari tanpa menekan tombol. */
export function BlogPages({ total, perPage, current }: { total: number; perPage: number; current?: number }) {
  const count = Math.ceil(total / perPage)
  if (count < 2) return null

  return (
    <nav aria-label="Halaman arsip artikel" className="flex flex-wrap items-center justify-center gap-2">
      {Array.from({ length: count }, (_, i) => i + 1).map((page) => (
        <Link
          key={page}
          href={`/blog/halaman/${page}`}
          aria-current={page === current ? "page" : undefined}
          className={`inline-flex h-10 min-w-10 items-center justify-center rounded-lg border px-3 text-sm font-medium tabular-nums transition-colors ${
            page === current ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground hover:border-primary hover:text-primary"
          }`}
        >
          {page}
        </Link>
      ))}
    </nav>
  )
}
