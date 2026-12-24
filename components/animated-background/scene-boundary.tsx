"use client"

import { Component, type ReactNode } from "react"

/**
 * Perangkat tanpa WebGL melempar error saat latar 3D dibuat, dan tanpa
 * penahan ini seluruh beranda ikut kosong. Kalau gagal, latarnya saja yang hilang.
 */
export class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}
