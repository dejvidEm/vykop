"use client"

import { useState } from "react"
import { validateContactForm, hasErrors, ContactFormData, FormErrors } from "@/lib/forms/validation"

const projectTypes = [
  "Zemné a výkopové práce",
  "Búracie práce",
  "Dovoz a odvoz materiálov",
  "Prípojky na kľúč",
  "Podložie pod dlažbu",
  "Iné",
]

export default function ContactForm() {
  const [form, setForm] = useState<ContactFormData>({
    name: "",
    phone: "",
    email: "",
    location: "",
    projectType: projectTypes[0],
    message: "",
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState("")
  const [company, setCompany] = useState("")

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    if (errors[e.target.name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[e.target.name]
        return next
      })
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const validation = validateContactForm(form)
    if (hasErrors(validation)) {
      setErrors(validation)
      return
    }

    setSubmitting(true)
    setSubmitError("")

    try {
      const response = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, company }),
      })

      if (!response.ok) {
        setSubmitError("Odoslanie sa nepodarilo. Skúste to znova alebo zavolajte na 0917 349 360.")
        return
      }

      setSubmitted(true)
    } catch {
      setSubmitError("Odoslanie sa nepodarilo. Skúste to znova alebo zavolajte na 0917 349 360.")
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col gap-md py-xl">
        <span className="font-label-sm text-label-sm uppercase tracking-widest text-accent">
          Objednávka prijatá
        </span>
        <h3 className="font-h1 text-h1 text-primary">Ďakujeme.</h3>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md">
          Dopyt sme prijali. Ozveme sa vám telefonicky a dohodneme obhliadku aj termín.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="relative flex flex-col gap-md" noValidate>
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="company">Firma</label>
        <input
          id="company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
        <div className="flex flex-col gap-xs">
          <label htmlFor="name" className="font-label-sm text-label-sm uppercase text-on-secondary-container">
            Meno a priezvisko
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="JÁN NOVÁK"
            className="bg-transparent border-b border-outline-variant focus:border-accent focus:outline-none px-0 py-base font-body-md text-body-md text-primary placeholder:text-outline transition-colors"
          />
          {errors.name && (
            <span className="font-label-sm text-label-sm text-error">{errors.name}</span>
          )}
        </div>

        <div className="flex flex-col gap-xs">
          <label htmlFor="phone" className="font-label-sm text-label-sm uppercase text-on-secondary-container">
            Telefón
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="0917 349 360"
            className="bg-transparent border-b border-outline-variant focus:border-accent focus:outline-none px-0 py-base font-body-md text-body-md text-primary placeholder:text-outline transition-colors"
          />
          {errors.phone && (
            <span className="font-label-sm text-label-sm text-error">{errors.phone}</span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
        <div className="flex flex-col gap-xs">
          <label htmlFor="email" className="font-label-sm text-label-sm uppercase text-on-secondary-container">
            E-mail (nepovinné)
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="JAN@EMAIL.SK"
            className="bg-transparent border-b border-outline-variant focus:border-accent focus:outline-none px-0 py-base font-body-md text-body-md text-primary placeholder:text-outline transition-colors"
          />
          {errors.email && (
            <span className="font-label-sm text-label-sm text-error">{errors.email}</span>
          )}
        </div>

        <div className="flex flex-col gap-xs">
          <label htmlFor="location" className="font-label-sm text-label-sm uppercase text-on-secondary-container">
            Lokalita
          </label>
          <input
            id="location"
            name="location"
            type="text"
            value={form.location}
            onChange={handleChange}
            placeholder="OBEC / ADRESA POZEMKU"
            className="bg-transparent border-b border-outline-variant focus:border-accent focus:outline-none px-0 py-base font-body-md text-body-md text-primary placeholder:text-outline transition-colors"
          />
          {errors.location && (
            <span className="font-label-sm text-label-sm text-error">{errors.location}</span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-xs">
        <label htmlFor="projectType" className="font-label-sm text-label-sm uppercase text-on-secondary-container">
          Typ práce
        </label>
        <select
          id="projectType"
          name="projectType"
          value={form.projectType}
          onChange={handleChange}
          className="bg-transparent border-b border-outline-variant focus:border-accent focus:outline-none px-0 py-base font-body-md text-body-md text-primary appearance-none transition-colors"
        >
          {projectTypes.map((type) => (
            <option key={type} value={type}>
              {type.toUpperCase()}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-xs">
        <label htmlFor="message" className="font-label-sm text-label-sm uppercase text-on-secondary-container">
          Popis práce
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          placeholder="NAPR. VÝKOP ZÁKLADOV, PRÍSTUP PRE BAGER, PRIBLIŽNÝ ROZSAH..."
          className="bg-transparent border-b border-outline-variant focus:border-accent focus:outline-none px-0 py-base font-body-md text-body-md text-primary placeholder:text-outline transition-colors resize-none"
        />
        {errors.message && (
          <span className="font-label-sm text-label-sm text-error">{errors.message}</span>
        )}
      </div>

      {submitError && (
        <p className="font-body-md text-body-md text-error">{submitError}</p>
      )}

      <div className="pt-md">
        <button
          type="submit"
          disabled={submitting}
          className="w-full md:w-auto bg-primary text-on-primary px-md py-sm font-label-sm text-label-sm uppercase tracking-widest hover:bg-accent hover:text-on-accent transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {submitting ? "Odosielam..." : "Odoslať objednávku"}
        </button>
      </div>
    </form>
  )
}
