"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { ALL_FIELDS } from "@/lib/validation"

type Status = "new" | "reviewing" | "accepted" | "declined"

interface Application {
  _id: string
  createdAt: string | null
  status: Status
  [key: string]: unknown
}

const STATUSES: Status[] = ["new", "reviewing", "accepted", "declined"]

const STATUS_STYLE: Record<Status, string> = {
  new: "border-rose/45 text-rose-soft bg-rose/10",
  reviewing: "border-gold/45 text-gold bg-gold/10",
  accepted: "border-emerald-400/45 text-emerald-300 bg-emerald-400/10",
  declined: "border-white/20 text-faint bg-white/5",
}

export default function AdminPage() {
  const [authed, setAuthed] = useState<boolean | null>(null)
  const [apps, setApps] = useState<Application[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState<Status | "all">("all")
  const [open, setOpen] = useState<Application | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError("")
    try {
      const res = await fetch("/api/admin/submissions")
      if (res.status === 401) {
        setAuthed(false)
        return
      }
      const data = await res.json()
      if (!res.ok) {
        setError(data.message ?? "Could not load applications.")
        setAuthed(true)
        return
      }
      setApps(data.applications)
      setAuthed(true)
    } catch {
      setError("Could not reach the server.")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const updateStatus = async (id: string, status: Status) => {
    setApps((list) => list.map((a) => (a._id === id ? { ...a, status } : a)))
    setOpen((o) => (o && o._id === id ? { ...o, status } : o))
    await fetch("/api/admin/submissions", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    })
  }

  const remove = async (id: string) => {
    if (!confirm("Delete this application permanently? This cannot be undone.")) return
    setApps((list) => list.filter((a) => a._id !== id))
    setOpen(null)
    await fetch("/api/admin/submissions", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    })
  }

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" })
    setAuthed(false)
    setApps([])
  }

  const exportCsv = () => {
    const headers = ["createdAt", "status", ...ALL_FIELDS.map((f) => f.name)]
    const escape = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`
    const rows = apps.map((a) => headers.map((h) => escape(a[h])).join(","))
    const csv = [headers.join(","), ...rows].join("\n")

    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }))
    const link = document.createElement("a")
    link.href = url
    link.download = `ourii-applications-${new Date().toISOString().slice(0, 10)}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return apps.filter((a) => {
      if (filter !== "all" && a.status !== filter) return false
      if (!q) return true
      return ["fullName", "email", "country", "instagram", "tiktok", "twitter"].some((k) =>
        String(a[k] ?? "").toLowerCase().includes(q),
      )
    })
  }, [apps, query, filter])

  const counts = useMemo(() => {
    const base: Record<string, number> = { all: apps.length }
    for (const s of STATUSES) base[s] = apps.filter((a) => a.status === s).length
    return base
  }, [apps])

  if (authed === null) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-rose" />
      </div>
    )
  }

  if (!authed) return <LoginGate onSuccess={load} />

  return (
    <div className="px-5 pt-32 pb-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[0.65rem] tracking-[0.2em] text-rose-soft uppercase">
              Admin
            </p>
            <h1 className="font-display mt-2 text-4xl text-ink">Applications</h1>
          </div>
          <div className="flex gap-2.5">
            <button
              onClick={exportCsv}
              disabled={apps.length === 0}
              className="rounded-full border border-white/16 px-5 py-2.5 text-sm text-ink transition-colors hover:bg-white/6 disabled:opacity-40"
            >
              Export CSV
            </button>
            <button
              onClick={load}
              className="rounded-full border border-white/16 px-5 py-2.5 text-sm text-ink transition-colors hover:bg-white/6"
            >
              Refresh
            </button>
            <button
              onClick={logout}
              className="rounded-full border border-white/16 px-5 py-2.5 text-sm text-muted transition-colors hover:bg-white/6 hover:text-ink"
            >
              Sign out
            </button>
          </div>
        </header>

        {error && (
          <p className="mt-6 rounded-xl border border-rose/35 bg-rose/10 px-4 py-3 text-sm text-rose-soft">
            {error}
          </p>
        )}

        {/* Filters */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, email, country or handle…"
            className="min-w-56 flex-1 rounded-full border border-white/12 bg-void/50 px-5 py-2.5 text-sm text-ink transition-colors focus:border-rose/60 focus:outline-none"
          />
          <div className="flex flex-wrap gap-1.5">
            {(["all", ...STATUSES] as const).map((s) => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`rounded-full border px-4 py-2 font-mono text-[0.65rem] tracking-wide uppercase transition-colors ${
                  filter === s
                    ? "border-rose/60 bg-rose/12 text-rose-soft"
                    : "border-white/12 text-muted hover:text-ink"
                }`}
              >
                {s} {counts[s] ?? 0}
              </button>
            ))}
          </div>
        </div>

        {/* List */}
        <div className="mt-6 overflow-hidden rounded-[var(--radius-card)] border border-white/10">
          {loading ? (
            <p className="p-10 text-center text-sm text-muted">Loading…</p>
          ) : visible.length === 0 ? (
            <div className="p-14 text-center">
              <p className="font-display text-xl text-ink">
                {apps.length === 0 ? "No applications yet" : "Nothing matches that filter"}
              </p>
              <p className="mt-2 text-sm text-muted">
                {apps.length === 0
                  ? "Submissions from /apply will appear here as soon as they arrive."
                  : "Try a different search or status."}
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-white/8">
              {visible.map((app) => (
                <li key={app._id}>
                  <button
                    onClick={() => setOpen(app)}
                    className="flex w-full items-center gap-5 px-6 py-4 text-left transition-colors hover:bg-white/4"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium text-ink">
                        {String(app.fullName ?? "Unnamed")}
                      </p>
                      <p className="truncate font-mono text-xs text-faint">
                        {String(app.email ?? "")}
                      </p>
                    </div>
                    <p className="hidden w-32 shrink-0 truncate text-sm text-muted md:block">
                      {String(app.currentEarnings ?? "")}
                    </p>
                    <p className="hidden w-24 shrink-0 font-mono text-xs text-faint sm:block">
                      {app.createdAt ? new Date(app.createdAt).toLocaleDateString() : ""}
                    </p>
                    <span
                      className={`shrink-0 rounded-full border px-3 py-1 font-mono text-[0.6rem] tracking-wider uppercase ${
                        STATUS_STYLE[app.status]
                      }`}
                    >
                      {app.status}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Detail drawer */}
      {open && (
        <div className="fixed inset-0 z-60 flex justify-end">
          <div
            className="absolute inset-0 bg-void/80 backdrop-blur-sm"
            onClick={() => setOpen(null)}
          />
          <div className="relative h-full w-full max-w-lg overflow-y-auto border-l border-white/10 bg-deep p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl text-ink">
                  {String(open.fullName ?? "Unnamed")}
                </h2>
                <p className="mt-1 font-mono text-xs text-faint">
                  {open.createdAt ? new Date(open.createdAt).toLocaleString() : ""}
                </p>
              </div>
              <button
                onClick={() => setOpen(null)}
                aria-label="Close"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/14 text-muted transition-colors hover:text-ink"
              >
                ✕
              </button>
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {STATUSES.map((s) => (
                <button
                  key={s}
                  onClick={() => updateStatus(open._id, s)}
                  className={`rounded-full border px-4 py-2 font-mono text-[0.6rem] tracking-wider uppercase transition-colors ${
                    open.status === s
                      ? STATUS_STYLE[s]
                      : "border-white/12 text-muted hover:text-ink"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <dl className="mt-8 space-y-4">
              {ALL_FIELDS.map((field) => {
                const value = open[field.name]
                if (!value) return null
                return (
                  <div key={field.name} className="border-b border-white/8 pb-4">
                    <dt className="font-mono text-[0.62rem] tracking-wider text-faint uppercase">
                      {field.label}
                    </dt>
                    <dd className="mt-1.5 leading-relaxed break-words text-ink/90">
                      {field.type === "email" ? (
                        <a
                          href={`mailto:${value}`}
                          className="text-rose-soft transition-colors hover:text-ink"
                        >
                          {String(value)}
                        </a>
                      ) : (
                        String(value)
                      )}
                    </dd>
                  </div>
                )
              })}
            </dl>

            <div className="mt-8 flex gap-2.5">
              <a
                href={`mailto:${String(open.email ?? "")}`}
                className="flex-1 rounded-full bg-linear-to-r from-rose to-violet px-5 py-3 text-center text-sm font-medium text-white"
              >
                Reply by email
              </a>
              <button
                onClick={() => remove(open._id)}
                className="rounded-full border border-white/14 px-5 py-3 text-sm text-muted transition-colors hover:border-rose/50 hover:text-rose-soft"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* ---------------- Login ---------------- */

function LoginGate({ onSuccess }: { onSuccess: () => void }) {
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError("")

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      })
      const data = await res.json()

      if (!res.ok) {
        setError(data.message ?? "Incorrect password.")
        return
      }
      onSuccess()
    } catch {
      setError("Could not reach the server.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-5">
      <form onSubmit={submit} className="glass w-full max-w-sm rounded-[var(--radius-card)] p-8">
        <p className="font-mono text-[0.65rem] tracking-[0.2em] text-rose-soft uppercase">Admin</p>
        <h1 className="font-display mt-2 text-2xl text-ink">Sign in</h1>
        <p className="mt-2 text-sm text-muted">Enter the admin password to view applications.</p>

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          autoFocus
          autoComplete="current-password"
          className="mt-6 w-full rounded-xl border border-white/12 bg-void/50 px-4 py-3.5 text-ink transition-colors focus:border-rose/60 focus:outline-none"
        />

        {error && (
          <p role="alert" className="mt-3 text-sm text-rose-soft">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={busy || !password}
          className="mt-5 w-full rounded-full bg-linear-to-r from-rose to-violet py-3.5 font-medium text-white transition-transform hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100"
        >
          {busy ? "Checking…" : "Sign in"}
        </button>
      </form>
    </div>
  )
}
