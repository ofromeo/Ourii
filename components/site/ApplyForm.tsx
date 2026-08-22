"use client"

import { useState } from "react"
import { STEPS, validate, HONEYPOT_FIELD, type FieldDef, type FormValues } from "@/lib/validation"

type Status = "idle" | "sending" | "done"

export default function ApplyForm() {
  const [step, setStep] = useState(0)
  const [values, setValues] = useState<FormValues>({})
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<Status>("idle")
  const [formError, setFormError] = useState("")

  const isLast = step === STEPS.length - 1
  const current = STEPS[step]

  const setField = (name: string, value: string) => {
    setValues((v) => ({ ...v, [name]: value }))
    // Clear the error as soon as the person starts fixing it.
    setErrors((e) => {
      if (!e[name]) return e
      const next = { ...e }
      delete next[name]
      return next
    })
  }

  /** Validates only the fields on the current step. */
  const validateStep = (): boolean => {
    const all = validate(values)
    const names = current.fields.map((f) => f.name)
    const stepErrors: Record<string, string> = {}

    for (const name of names) {
      if (all[name]) stepErrors[name] = all[name]
    }

    setErrors(stepErrors)

    if (Object.keys(stepErrors).length > 0) {
      const first = document.querySelector<HTMLElement>(`[name="${Object.keys(stepErrors)[0]}"]`)
      first?.focus()
      return false
    }
    return true
  }

  const next = () => {
    if (!validateStep()) return
    setStep((s) => Math.min(s + 1, STEPS.length - 1))
    window.scrollTo({ top: 200, behavior: "smooth" })
  }

  const back = () => {
    setErrors({})
    setStep((s) => Math.max(s - 1, 0))
    window.scrollTo({ top: 200, behavior: "smooth" })
  }

  const submit = async () => {
    if (!validateStep()) return

    const all = validate(values)
    if (Object.keys(all).length > 0) {
      setErrors(all)
      // A required field on an earlier step is empty - jump back to it.
      const bad = Object.keys(all)[0]
      const owner = STEPS.findIndex((s) => s.fields.some((f) => f.name === bad))
      if (owner >= 0 && owner !== step) setStep(owner)
      return
    }

    setStatus("sending")
    setFormError("")

    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      })
      const data = await res.json()

      if (!res.ok) {
        if (data.errors) {
          setErrors(data.errors)
          const bad = Object.keys(data.errors)[0]
          const owner = STEPS.findIndex((s) => s.fields.some((f) => f.name === bad))
          if (owner >= 0) setStep(owner)
        }
        setFormError(data.message ?? "Please check the highlighted fields and try again.")
        setStatus("idle")
        return
      }

      setStatus("done")
      window.scrollTo({ top: 0, behavior: "smooth" })
    } catch {
      setFormError("We couldn't reach the server. Check your connection and try again.")
      setStatus("idle")
    }
  }

  // ---------------- Success ----------------
  if (status === "done") {
    return (
      <div className="glass rounded-[var(--radius-card)] p-10 text-center md:p-16">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-linear-to-br from-rose to-violet">
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h2 className="font-display mt-7 text-3xl text-ink md:text-4xl">Application received</h2>
        <p className="mx-auto mt-4 max-w-md leading-relaxed text-muted">
          It’s in front of our team now. You’ll get a reply at{" "}
          <span className="text-ink">{values.email}</span> within 48 hours — a yes or a no, but
          always an answer.
        </p>
        <p className="mt-7 font-mono text-xs text-faint">
          Nothing else is needed from you right now. Check your spam folder if you don’t see
          us.
        </p>
      </div>
    )
  }

  // ---------------- Form ----------------
  return (
    <div className="glass rounded-[var(--radius-card)] p-7 md:p-11">
      {/* Progress */}
      <div className="mb-9">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[0.65rem] tracking-[0.2em] text-rose-soft uppercase">
            Step {step + 1} of {STEPS.length}
          </p>
          <p className="font-mono text-[0.65rem] text-faint">
            {Math.round(((step + 1) / STEPS.length) * 100)}%
          </p>
        </div>

        <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/8">
          <div
            className="h-full rounded-full bg-linear-to-r from-rose to-violet transition-all duration-500 ease-out"
            style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
          />
        </div>

        <h2 className="font-display mt-6 text-2xl text-ink md:text-3xl">{current.title}</h2>
        <p className="mt-2 text-sm text-muted">{current.blurb}</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {current.fields.map((field) => (
          <Field
            key={field.name}
            field={field}
            value={values[field.name] ?? ""}
            error={errors[field.name]}
            onChange={setField}
          />
        ))}
      </div>

      {/* Honeypot - hidden from people, catches naive bots. */}
      <div aria-hidden="true" className="absolute h-0 w-0 overflow-hidden opacity-0">
        <label htmlFor={HONEYPOT_FIELD}>Company website</label>
        <input
          id={HONEYPOT_FIELD}
          name={HONEYPOT_FIELD}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          onChange={(e) => setField(HONEYPOT_FIELD, e.target.value)}
        />
      </div>

      {formError && (
        <p
          role="alert"
          className="mt-6 rounded-xl border border-rose/35 bg-rose/10 px-4 py-3 text-sm text-rose-soft"
        >
          {formError}
        </p>
      )}

      {/* Controls */}
      <div className="mt-9 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        {step > 0 ? (
          <button
            type="button"
            onClick={back}
            className="rounded-full border border-white/16 px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-white/6"
          >
            Back
          </button>
        ) : (
          <span className="hidden sm:block" />
        )}

        {isLast ? (
          <button
            type="button"
            onClick={submit}
            disabled={status === "sending"}
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-full px-8 py-3.5 font-medium text-white transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
          >
            <span className="absolute inset-0 bg-linear-to-r from-rose to-violet" />
            <span className="relative flex items-center gap-2">
              {status === "sending" ? (
                <>
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  Sending
                </>
              ) : (
                <>
                  Send application <span aria-hidden="true">&rarr;</span>
                </>
              )}
            </span>
          </button>
        ) : (
          <button
            type="button"
            onClick={next}
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-full px-8 py-3.5 font-medium text-white transition-transform hover:scale-[1.02]"
          >
            <span className="absolute inset-0 bg-linear-to-r from-rose to-violet" />
            <span className="relative flex items-center gap-2">
              Continue <span aria-hidden="true">&rarr;</span>
            </span>
          </button>
        )}
      </div>

      <p className="mt-6 border-t border-white/8 pt-5 text-xs leading-relaxed text-faint">
        We only use these answers to review your application. We never sell your details or share
        them outside our team. You must be 18 or older to apply.
      </p>
    </div>
  )
}

/* ---------------- Field renderer ---------------- */

function Field({
  field,
  value,
  error,
  onChange,
}: {
  field: FieldDef
  value: string
  error?: string
  onChange: (name: string, value: string) => void
}) {
  const id = `field-${field.name}`
  const describedBy = error ? `${id}-error` : field.help ? `${id}-help` : undefined

  const base =
    "w-full rounded-xl border bg-void/50 px-4 py-3.5 text-ink transition-colors placeholder:text-faint focus:outline-none " +
    (error
      ? "border-rose/60 focus:border-rose"
      : "border-white/12 hover:border-white/22 focus:border-rose/70")

  return (
    <div className={field.wide || field.type === "textarea" ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="mb-2 block font-mono text-[0.68rem] tracking-wide text-muted">
        {field.label}
        {field.required && <span className="ml-1 text-rose">*</span>}
      </label>

      {field.type === "select" ? (
        <select
          id={id}
          name={field.name}
          value={value}
          onChange={(e) => onChange(field.name, e.target.value)}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className={base}
        >
          <option value="">Choose one…</option>
          {field.options?.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : field.type === "textarea" ? (
        <textarea
          id={id}
          name={field.name}
          value={value}
          rows={4}
          maxLength={field.maxLength}
          placeholder={field.placeholder}
          onChange={(e) => onChange(field.name, e.target.value)}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className={`${base} resize-y`}
        />
      ) : (
        <input
          id={id}
          name={field.name}
          type={field.type}
          value={value}
          maxLength={field.maxLength}
          placeholder={field.placeholder}
          autoComplete={
            field.type === "email" ? "email" : field.type === "tel" ? "tel" : undefined
          }
          onChange={(e) => onChange(field.name, e.target.value)}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className={base}
        />
      )}

      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-rose-soft">
          {error}
        </p>
      ) : field.help ? (
        <p id={`${id}-help`} className="mt-1.5 text-xs leading-relaxed text-faint">
          {field.help}
        </p>
      ) : null}
    </div>
  )
}
