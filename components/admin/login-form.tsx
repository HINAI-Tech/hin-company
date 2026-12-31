"use client"

import { useState, type FormEvent } from "react"

export function LoginForm() {
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setBusy(true)
    setError("")
    try {
      const response = await fetch("/api/admin/session", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: form.get("email"), password: form.get("password") }) })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error)
      window.location.assign("/admin/blog")
    } catch (problem) {
      setError((problem as Error).message || "Tidak bisa terhubung ke server.")
      setBusy(false)
    }
  }

  return (
    <main style={{ minHeight: "100dvh", display: "grid", placeItems: "center", padding: 16, background: "var(--navy)" }}>
      <form onSubmit={submit} className="adm-card adm-grid" style={{ width: "min(100%, 400px)", padding: 30 }}>
        <img src="/HINAI_Tech_Logo.png" alt="HINAI Tech" style={{ height: 64, width: "auto", justifySelf: "start" }} />
        <h1>Masuk ke dashboard</h1>
        {error && <p className="adm-err" role="alert">{error}</p>}
        <label className="adm-field"><span>Email</span><input name="email" type="email" autoComplete="username" required autoFocus /></label>
        <label className="adm-field"><span>Kata sandi</span><input name="password" type="password" autoComplete="current-password" required /></label>
        <button className="adm-btn go" disabled={busy}>{busy ? "Memeriksa..." : "Masuk"}</button>
      </form>
    </main>
  )
}
