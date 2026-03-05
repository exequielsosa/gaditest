import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Section,
  Text,
} from "@react-email/components"
import { BRAND_COLORS, WEBSITE_URL } from "@/lib/constants"

export type ContactEmailProps = {
  nombre: string
  apellido: string
  email: string
  ocupacion: "estudiante" | "recibido"
  progresoCarrera?: string
  tituloRecibido?: string
  cursoADT: "si" | "no"
  disponibilidad: string
  zona: string
}

const styles = {
  body: {
    backgroundColor: "#f5f5f5",
    fontFamily:
      "'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
    margin: 0,
    padding: 0,
  },
  container: {
    margin: "40px auto",
    padding: "0 20px",
    maxWidth: "600px",
  },
  main: {
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 4px 24px rgba(78, 49, 85, 0.08)",
  },
  header: {
    background: `linear-gradient(135deg, ${BRAND_COLORS.primary} 0%, ${BRAND_COLORS.secondary} 100%)`,
    padding: "48px 32px",
    textAlign: "center" as const,
  },
  logo: {
    fontSize: "13px",
    fontWeight: 600,
    letterSpacing: "2px",
    textTransform: "uppercase" as const,
    color: "#ffffff",
    opacity: 0.9,
    margin: "0 0 12px 0",
  },
  heading: {
    fontSize: "28px",
    fontWeight: 700,
    color: "#ffffff",
    margin: "0",
    lineHeight: "1.3",
  },
  content: {
    padding: "40px 32px",
  },
  intro: {
    fontSize: "16px",
    lineHeight: "1.6",
    color: "#666666",
    margin: "0 0 32px 0",
    textAlign: "center" as const,
  },
  fieldContainer: {
    marginBottom: "24px",
    padding: "20px",
    backgroundColor: "#fafafa",
    borderRadius: "12px",
    borderLeft: `4px solid ${BRAND_COLORS.sage}`,
  },
  label: {
    fontSize: "11px",
    fontWeight: 600,
    textTransform: "uppercase" as const,
    letterSpacing: "0.8px",
    color: BRAND_COLORS.secondary,
    margin: "0 0 6px 0",
    display: "block",
  },
  value: {
    fontSize: "16px",
    fontWeight: 500,
    color: BRAND_COLORS.primary,
    margin: "0",
    lineHeight: "1.5",
  },
  emailLink: {
    color: BRAND_COLORS.sage,
    textDecoration: "none",
    fontWeight: 600,
  },
  divider: {
    borderColor: "#eeeeee",
    margin: "32px 0",
  },
  footer: {
    backgroundColor: "#fafafa",
    padding: "32px",
    textAlign: "center" as const,
    borderTop: "1px solid #eeeeee",
  },
  footerText: {
    fontSize: "14px",
    lineHeight: "1.6",
    color: "#888888",
    margin: "0",
  },
  footerLink: {
    color: BRAND_COLORS.primary,
    textDecoration: "none",
    fontWeight: 600,
  },
  badge: {
    display: "inline-block",
    padding: "6px 12px",
    backgroundColor: BRAND_COLORS.sage,
    color: "#ffffff",
    fontSize: "12px",
    fontWeight: 600,
    borderRadius: "6px",
    marginTop: "8px",
  },
}

export default function ContactEmail({
  nombre,
  apellido,
  email,
  ocupacion,
  progresoCarrera,
  tituloRecibido,
  cursoADT,
  disponibilidad,
  zona,
}: ContactEmailProps) {
  return (
    <Html>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <Preview>
        Nuevo contacto profesional de {nombre} {apellido}
      </Preview>
      <Body style={styles.body}>
        <Container style={styles.container}>
          <Section style={styles.main}>
            {/* Header */}
            <Section style={styles.header}>
              <Text style={styles.logo}>Equipo GADI</Text>
              <Heading as="h1" style={styles.heading}>
                ✨ Nuevo Contacto Profesional
              </Heading>
            </Section>

            {/* Content */}
            <Section style={styles.content}>
              <Text style={styles.intro}>
                Un profesional ha completado el formulario de contacto y está
                interesado en unirse al equipo.
              </Text>

              {/* Nombre y Apellido */}
              <div style={styles.fieldContainer}>
                <Text style={styles.label}>Nombre Completo</Text>
                <Text style={styles.value}>
                  {nombre} {apellido}
                </Text>
              </div>

              {/* Email */}
              <div style={styles.fieldContainer}>
                <Text style={styles.label}>Email de Contacto</Text>
                <Link href={`mailto:${email}`} style={styles.emailLink}>
                  {email}
                </Link>
              </div>

              {/* Ocupación */}
              <div style={styles.fieldContainer}>
                <Text style={styles.label}>Ocupación Actual</Text>
                <Text style={styles.value}>
                  {ocupacion === "estudiante" ? "Estudiante" : "Recibido"}
                </Text>
              </div>

              {/* Progreso de Carrera o Título Recibido */}
              {ocupacion === "estudiante" && progresoCarrera && (
                <div style={styles.fieldContainer}>
                  <Text style={styles.label}>Progreso de la Carrera</Text>
                  <Text style={styles.value}>
                    {progresoCarrera === "mas-del-70"
                      ? "Más del 70% de la carrera"
                      : "Menos del 70% de la carrera"}
                  </Text>
                </div>
              )}

              {ocupacion === "recibido" && tituloRecibido && (
                <div style={styles.fieldContainer}>
                  <Text style={styles.label}>Título Recibido</Text>
                  <Text style={styles.value}>{tituloRecibido}</Text>
                </div>
              )}

              {/* Curso ADT */}
              <div style={styles.fieldContainer}>
                <Text style={styles.label}>Curso ADT</Text>
                <Text style={styles.value}>
                  {cursoADT === "si" ? "Sí" : "No"}
                </Text>
              </div>

              {/* Disponibilidad */}
              <div style={styles.fieldContainer}>
                <Text style={styles.label}>Disponibilidad</Text>
                <Text style={styles.value}>{disponibilidad}</Text>
              </div>

              {/* Zona */}
              <div style={styles.fieldContainer}>
                <Text style={styles.label}>Zona de Preferencia</Text>
                <Text style={styles.value}>{zona}</Text>
              </div>

              <Hr style={styles.divider} />

              <Text
                style={{ ...styles.footerText, textAlign: "center" as const }}
              >
                <strong>Próximos pasos:</strong>
                <br />
                Respondé directamente al correo del profesional para iniciar la
                conversación.
              </Text>
            </Section>

            {/* Footer */}
            <Section style={styles.footer}>
              <Text style={styles.footerText}>
                Este correo fue enviado desde{" "}
                <Link href={WEBSITE_URL} style={styles.footerLink}>
                  {WEBSITE_URL}
                </Link>
              </Text>
            </Section>
          </Section>
        </Container>
      </Body>
    </Html>
  )
}
