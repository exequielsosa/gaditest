"use client"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { PhoneCallIcon, ScrollIcon, UserIcon } from "@phosphor-icons/react"
import Link from "next/link"

export function StepsSection() {
  const steps = [
    {
      title: "Contactanos",
      icon: PhoneCallIcon,
      description:
        "Escribinos por WhatsApp al 11 2988 8921, contanos qué prestación estás buscando y qué obra social o prepaga tenés.",
      color: "#dacade",
    },
    {
      title: "Requisitos y documentación",
      icon: ScrollIcon,
      description:
        "Envianos una foto de la orden médica y la historia clínica. Contanos tu disponibilidad horaria para agendar una entrevista de admisión para que nos conozcamos.",
      color: "#c7afcd",
    },
    {
      title: "Admisión",
      icon: UserIcon,
      description:
        "Después de la entrevista de admisión, te enviaremos la documentación necesaria para presentar ante la obra social o prepaga. La autorización puede llevar unos días, nosotros acompañamos este proceso.",
      color: "#b494bc",
    },
  ]

  return (
    <section id="steps" className="py-16 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-2xl md:text-4xl font-bold text-center mb-12 text-[#b695c0]">
          Tres simples pasos para solicitar
          <br />
          una integración escolar:
        </h2>

        <div className="grid lg:grid-cols-3 mb-12 lg:items-stretch place-items-center lg:gap-0 gap-4">
          {steps.map((step, index) => (
            <div
              key={index}
              className={cn("w-full flex items-center lg:ml-[24px]")}
            >
              <div
                className="flex-1 rounded-2xl p-8 text-center min-h-[400px] flex flex-col items-center justify-center"
                style={{ backgroundColor: step.color }}
              >
                <h3 className="text-xl font-semibold mb-6 text-gray-800">
                  {step.title}
                </h3>
                <step.icon
                  className="w-20 h-20 mb-6 text-white"
                  strokeWidth={1.5}
                />
                <p className="text-sm text-gray-800 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {index < steps.length && (
                <div
                  className={cn(
                    "hidden lg:block w-12 h-1 bg-[#b695c0] shrink-0 rounded-full",
                    {
                      "opacity-0": index === steps.length - 1,
                    }
                  )}
                />
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center">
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
      </div>
    </section>
  )
}
