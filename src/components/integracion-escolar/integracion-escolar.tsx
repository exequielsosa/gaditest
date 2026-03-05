import Image from "next/image"
import { Button } from "../ui/button"
import Link from "next/link"

export function IntegrationCardSection() {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 rounded-3xl overflow-hidden shadow-lg">
          {/* Left side - Text content with blue background */}
          <div className="bg-[#93c6d5] p-12 py-16 flex flex-col justify-between">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">
                Integración Escolar
              </h2>
              <p className="text-white text-sm md:text-base leading-relaxed max-w-md">
                El SAIE (Servicio de apoyo a la integración escolar) es un
                dispositivo que promociona la autonomía de cada niño/a o
                adolescente y la inclusión social en las instituciones
                educativas junto con el andamiaje del profesional de apoyo,
                brindando como posibilidad que todo estudiante con discapacidad
                pertenece como sujeto de derecho.
              </p>
            </div>
            <Link href="/integracion-escolar">
              <Button
                variant="secondary"
                className="mt-8 h-12 bg-white text-[#93c6d5] px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors w-fit"
              >
                Conocé más →
              </Button>
            </Link>
          </div>

          {/* Right side - Image placeholder */}
          <div className="bg-gray-300 min-h-[400px] flex items-center justify-center relative">
            <Image
              src="/banner-integracion.jpg"
              alt="Integración Escolar"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
