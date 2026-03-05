import Link from "next/link"
import { Button } from "../ui/button"
import Image from "next/image"

export function ProfessionalsSection() {
  return (
    <section className="py-16 px-4 md:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-[#B695C0] mb-12">
          ¿Sos un Profesional?
        </h2>

        {/* Two Column Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* Left Card - Image Placeholder */}
          <div className="relative rounded-2xl h-64 md:h-80 flex items-center justify-center">
            <Image
              src="/profesionales.png"
              alt="profesionales"
              width={440}
              height={440}
              className="h-auto rounded-2xl"
            />
          </div>

          {/* Right Card - Content */}
          <div
            className="rounded-2xl p-8 md:p-10 flex flex-col items-center justify-center text-center border border-[#E8D8C1]"
            style={{ backgroundColor: "#faf7f3" }}
          >
            <h3
              className="text-2xl md:text-3xl font-bold mb-4"
              style={{ color: "#4B373B" }}
            >
              Trabajá con nosotros
            </h3>
            <p
              className="text-sm md:text-base mb-6 leading-relaxed"
              style={{ color: "#4B373B" }}
            >
              Enviá tus datos y nuestro equipo de selección revisará tu perfil
              para evaluar si el mismo se ajusta a nuestra búsqueda
            </p>
            <Link href="/contact">
              <Button
                className="px-8 py-3 rounded-lg font-medium transition-colors"
                style={{ backgroundColor: "#d4c4b8", color: "#4B373B" }}
              >
                Profesionales
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
