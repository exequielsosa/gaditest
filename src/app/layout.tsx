import type { Metadata, Viewport } from "next"
import { Poppins } from "next/font/google"
import "./globals.css"
import { Navbar } from "@/components/navbar/Navbar"
import { Footer } from "@/components/footer/Footer"
import MediaButtons from "@/components/media-buttons/media-buttons"
import { TagManagerProvider } from "@/context/TagManager"
import { WEBSITE_URL } from "@/lib/constants"

export const metadata: Metadata = {
  metadataBase: new URL(WEBSITE_URL),
  title: {
    default: "Equipo Gadi — Servicio de Apoyo a la Inclusión Escolar (SAIE)",
    template: "%s | Equipo Gadi",
  },
  description:
    "Equipo interdisciplinario de salud que acompaña a niños, niñas y adolescentes en su integración educativa. Psicología, psicopedagogía y psicomotricidad. Evaluación y tratamiento, acompañamiento a familias y escuelas (SAIE).",
  keywords: [
    "Equipo Gadi",
    "SAIE",
    "inclusión escolar",
    "apoyo a la inclusión escolar",
    "integración educativa",
    "psicología",
    "psicopedagogía",
    "psicomotricidad",
    "evaluación",
    "tratamiento",
    "acompañamiento a familias",
  ],
  applicationName: "Equipo Gadi",
  authors: [{ name: "Equipo Gadi" }],
  creator: "Equipo Gadi",
  publisher: "Equipo Gadi",
  category: "Salud y Educación",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Equipo Gadi — Servicio de Apoyo a la Inclusión Escolar (SAIE)",
    description:
      "Equipo interdisciplinario de salud que acompaña la integración educativa con psicología, psicopedagogía y psicomotricidad.",
    url: "/",
    siteName: "Equipo Gadi",
    locale: "es_AR",
    type: "website",
    images: [
      {
        url: "/globe.svg",
        width: 1200,
        height: 630,
        alt: "Equipo Gadi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Equipo Gadi — Apoyo a la Inclusión Escolar (SAIE)",
    description:
      "Equipo interdisciplinario de salud para la integración educativa: psicología, psicopedagogía y psicomotricidad.",
    images: ["/globe.svg"],
    creator: "@equipogadi",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: [
    {
      rel: "icon",
      type: "image/png",
      url: "/favicon.png",
    },
  ],
  other: {
    "facebook-domain-verification": "mj5t2jkl9ktdvuq0ij4lieabr82g4u",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${poppins.className} antialiased`}>
        <TagManagerProvider>
          <Navbar />
          {children}
          <MediaButtons />
          <Footer />
        </TagManagerProvider>
      </body>
    </html>
  )
}
