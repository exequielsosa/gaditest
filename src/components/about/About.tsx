import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-[#B695C0] py-16 px-6 md:px-12 lg:px-20 scroll-m-14"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Left side - Text content */}
          <div className="flex-1 text-white space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-balance">
              Quiénes somos
            </h2>

            <div className="space-y-4 text-base md:text-lg leading-relaxed">
              <p className="text-white text-base md:text-lg">
                Acompañamos a niños, niñas y adolescentes en su proceso de
                integración escolar guiando a cada familia a encontrar el mejor
                camino de aprendizaje y bienestar. Además, contamos con
                tratamientos de psicología, psicopedagogía, psicomotricidad,
                taller de habilidades sociales y orientación a familias.
              </p>
            </div>

            <Link href="https://wa.me/5491123989221">
              <Button
                variant="secondary"
                className="w-36 bg-[#4dc247] text-white hover:bg-[#4dc247]/90 rounded-xl text-base py-6 font-medium gap-3"
              >
                Hablemos
                <svg
                  className="size-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </Button>
            </Link>
          </div>

          {/* Right side - Abstract overlapping shapes */}
          <div className="flex-1 relative min-h-[500px] w-full">
            <div className="relative w-full h-full">
              {/* Central shape - Large vertical with rounded arch top */}
              <div className="absolute top-8 left-1/2 -translate-x-1/2 w-48 h-80 md:w-64 md:h-96 bg-gray-200 rounded-t-[120px] rounded-b-xl z-20 overflow-hidden">
                <div className="relative w-full h-full">
                  <Image
                    src="/about/about3.png"
                    alt="About"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Left overlapping shape - Smaller rectangle behind central */}
              <div className="absolute top-16 left-8 md:left-16 w-32 h-56 md:w-44 md:h-72 bg-gray-200 rounded-lg z-10 overflow-hidden">
                <div className="relative w-full h-full">
                  <Image
                    src="/about/about1.png"
                    alt="About"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Bottom right overlapping shape - Rectangle behind central */}
              <div className="absolute top-56 right-8 md:right-16 w-36 h-48 md:w-52 md:h-64 bg-gray-200 rounded-lg z-10 overflow-hidden">
                <div className="relative w-full h-full">
                  <Image
                    src="/about/about1.png"
                    alt="About"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
