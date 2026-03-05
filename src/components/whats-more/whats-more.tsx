import { cn } from "@/lib/utils"

export function WhatMore() {
  const services = [
    // Row 1
    {
      title: "Entrevista de admisión inicial con la familia",
      description:
        "Conocemos tus necesidades específicas y expectativas para diseñar el mejor plan de acompañamiento.",
      color: "#e6c8ce", // soft pink
    },
    {
      title: "Búsqueda y selección de perfiles de profesional de aula",
      description:
        "Llegamos al profesional más adecuado según las características del estudiante y el contexto escolar.",
      color: "#93c6d5", // light blue
    },
    {
      title:
        "Vínculo inicial entre la familia, el estudiante y el profesional de apoyo",
      description:
        "Facilitamos el primer encuentro para establecer confianza y alinear objetivos desde el inicio.",
      color: "#a3b8a9", // sage green
    },
    // Row 2
    {
      title: "Gestión y preparación de la documentación pertinente",
      description:
        "Nos encargamos de todo lo administrativo necesario para el ingreso del profesional a la institución educativa.",
      color: "#93c6d5", // light blue
    },
    {
      title: "Supervisión del profesional de apoyo",
      description:
        "Realizamos seguimiento continuo para asegurar la calidad del servicio y el bienestar del estudiante.",
      color: "#a3b8a9", // sage green
    },
    {
      title: "Contacto fluido con las escuelas, familia y profesionales",
      description:
        "Mantenemos comunicación constante con todos los actores para garantizar un trabajo articulado y efectivo.",
      color: "#e6c8ce", // soft pink
    },
  ]

  return (
    <section id="services-section" className="py-16 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#b695c0] text-balance">
          Un servicio integral para acompañar a los estudiantes y sus familias
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-6 rounded-xl"
              style={{ backgroundColor: service.color }}
            >
              <h3
                className={cn("font-semibold text-lg mb-3", {
                  "text-[#4E3155]": service.color === "#e6c8ce",
                  "text-[#113540]": service.color === "#93c6d5",
                  "text-[#192C1F]": service.color === "#a3b8a9",
                })}
              >
                {service.title}
              </h3>
              <p
                className={cn("text-sm leading-relaxed", {
                  "text-[#4E3155]": service.color === "#e6c8ce",
                  "text-[#113540]": service.color === "#93c6d5",
                  "text-[#192C1F]": service.color === "#a3b8a9",
                })}
              >
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
