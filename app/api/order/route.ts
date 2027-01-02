import { OrderEmail, orderEmailText } from "@/components/email/OrderEmail"
import { validateContactForm, hasErrors, type ContactFormData } from "@/lib/forms/validation"
import { Resend } from "resend"

const TO_EMAIL = "sentelik.miso@gmail.com"
const FROM_EMAIL = "Kopnem ti <onboarding@resend.dev>"

const PROJECT_TYPES = new Set([
  "Zemné a výkopové práce",
  "Búracie práce",
  "Dovoz a odvoz materiálov",
  "Prípojky na kľúč",
  "Podložie pod dlažbu",
  "Iné",
])

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : ""
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>

    if (asString(body.company)) {
      return Response.json({ ok: true })
    }

    const form: ContactFormData = {
      name: asString(body.name).slice(0, 120),
      phone: asString(body.phone).slice(0, 40),
      email: asString(body.email).slice(0, 120),
      location: asString(body.location).slice(0, 160),
      projectType: asString(body.projectType).slice(0, 80),
      message: asString(body.message).slice(0, 4000),
    }

    const errors = validateContactForm(form)
    if (!PROJECT_TYPES.has(form.projectType)) {
      errors.projectType = "Vyberte typ práce"
    }

    if (hasErrors(errors)) {
      return Response.json({ error: "Skontrolujte vyplnené údaje.", fields: errors }, { status: 400 })
    }

    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
      console.error("RESEND_API_KEY is not set")
      return Response.json({ error: "Odoslanie sa nepodarilo. Skúste to znova alebo zavolajte." }, { status: 500 })
    }

    const submittedAt = new Intl.DateTimeFormat("sk-SK", {
      dateStyle: "long",
      timeStyle: "short",
      timeZone: "Europe/Bratislava",
    }).format(new Date())

    const resend = new Resend(apiKey)
    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: [TO_EMAIL],
      replyTo: form.email || undefined,
      subject: `Nový dopyt: ${form.projectType} — ${form.name}`,
      react: OrderEmail({ ...form, submittedAt }),
      text: orderEmailText({ ...form, submittedAt }),
    })

    if (error) {
      console.error("Resend error:", error)
      return Response.json({ error: "Odoslanie sa nepodarilo. Skúste to znova alebo zavolajte." }, { status: 500 })
    }

    return Response.json({ ok: true, id: data?.id })
  } catch (error) {
    console.error("Order API error:", error)
    return Response.json({ error: "Odoslanie sa nepodarilo. Skúste to znova alebo zavolajte." }, { status: 500 })
  }
}
