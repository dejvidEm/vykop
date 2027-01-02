import * as React from "react"

export interface OrderEmailProps {
  name: string
  phone: string
  email: string
  location: string
  projectType: string
  message: string
  submittedAt: string
}

const rowLabel: React.CSSProperties = {
  width: "148px",
  padding: "12px 0",
  borderBottom: "1px solid #ece8e7",
  color: "#626363",
  fontSize: "12px",
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  verticalAlign: "top",
}

const rowValue: React.CSSProperties = {
  padding: "12px 0",
  borderBottom: "1px solid #ece8e7",
  color: "#1c1b1b",
  fontSize: "16px",
  lineHeight: "24px",
  verticalAlign: "top",
}

export function OrderEmail({
  name,
  phone,
  email,
  location,
  projectType,
  message,
  submittedAt,
}: OrderEmailProps) {
  const phoneHref = `tel:${phone.replace(/[^\d+]/g, "")}`

  return (
    <div
      style={{
        margin: 0,
        padding: "32px 16px",
        backgroundColor: "#f4f1f0",
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          backgroundColor: "#ffffff",
          border: "1px solid #e5e2e1",
        }}
      >
        <div style={{ backgroundColor: "#111111", padding: "28px 32px" }}>
          <p
            style={{
              margin: "0 0 8px",
              color: "#4FAEBD",
              fontSize: "12px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
            }}
          >
            Kopnem ti
          </p>
          <h1
            style={{
              margin: 0,
              color: "#ffffff",
              fontSize: "26px",
              lineHeight: "32px",
              fontWeight: 700,
            }}
          >
            Nový dopyt z webu
          </h1>
          <p style={{ margin: "10px 0 0", color: "#d0d0d0", fontSize: "14px" }}>
            {projectType}
          </p>
        </div>

        <div style={{ padding: "8px 32px 28px" }}>
          <table
            role="presentation"
            width="100%"
            cellPadding={0}
            cellSpacing={0}
            style={{ borderCollapse: "collapse" }}
          >
            <tbody>
              <tr>
                <td style={rowLabel}>Meno</td>
                <td style={rowValue}>{name}</td>
              </tr>
              <tr>
                <td style={rowLabel}>Telefón</td>
                <td style={rowValue}>
                  <a href={phoneHref} style={{ color: "#1c1b1b", textDecoration: "none" }}>
                    {phone}
                  </a>
                </td>
              </tr>
              <tr>
                <td style={rowLabel}>E-mail</td>
                <td style={rowValue}>
                  {email ? (
                    <a href={`mailto:${email}`} style={{ color: "#1c1b1b" }}>
                      {email}
                    </a>
                  ) : (
                    "Neuvedený"
                  )}
                </td>
              </tr>
              <tr>
                <td style={rowLabel}>Lokalita</td>
                <td style={rowValue}>{location}</td>
              </tr>
              <tr>
                <td style={rowLabel}>Typ práce</td>
                <td style={rowValue}>{projectType}</td>
              </tr>
            </tbody>
          </table>

          <p
            style={{
              margin: "24px 0 8px",
              color: "#626363",
              fontSize: "12px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Popis práce
          </p>
          <div
            style={{
              backgroundColor: "#f7f3f2",
              borderLeft: "3px solid #4FAEBD",
              padding: "16px 18px",
              color: "#1c1b1b",
              fontSize: "16px",
              lineHeight: "24px",
              whiteSpace: "pre-wrap",
            }}
          >
            {message}
          </div>

          <p style={{ margin: "24px 0 0", color: "#747878", fontSize: "12px", lineHeight: "18px" }}>
            Odoslané {submittedAt} z objednávkového formulára Kopnem ti.
          </p>
        </div>
      </div>
    </div>
  )
}

export function orderEmailText({
  name,
  phone,
  email,
  location,
  projectType,
  message,
  submittedAt,
}: OrderEmailProps): string {
  return [
    "Nový dopyt z webu Kopnem ti",
    "",
    `Meno: ${name}`,
    `Telefón: ${phone}`,
    `E-mail: ${email || "Neuvedený"}`,
    `Lokalita: ${location}`,
    `Typ práce: ${projectType}`,
    "",
    "Popis práce:",
    message,
    "",
    `Odoslané ${submittedAt}`,
  ].join("\n")
}
