import Image from "next/image"

export function ServicesGrid() {
  const services = [
    {
      title: "Estimulación Temprana",
      color: "#e6c8ce",
      textColor: "#41000D",
      span: "lg:col-span-2",
      image: "/parallax-services/estimulacion-temprana.png",
    },
    {
      title: "Taller de habilidades Sociales",
      color: "#b494bc",
      textColor: "#3C004B",
      span: "lg:col-span-2",
      image: "/parallax-services/taller-social.png",
    },
    {
      title: "Psicomotricidad",
      color: "#a3b8a9",
      textColor: "#00350F",
      span: "lg:col-span-2",
      image: "/parallax-services/psicomotricidad.png",
    },
    {
      title: "Psicopedagogía",
      color: "#93c6d5",
      textColor: "#003646",
      span: "lg:col-span-3",
      image: "/parallax-services/psicopedagogia.png",
    },
    {
      title: "Psicología",
      color: "#e6c8ce",
      textColor: "#32000A",
      span: "lg:col-span-3",
      image: "/parallax-services/psicologia.png",
    },
  ]

  return (
    <section id="services" className="py-20 px-4 md:px-8 bg-white scroll-m-14">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h3 className="text-[#93c6d5] font-medium text-lg mb-2">
            Nuestros servicios
          </h3>
          <h2 className="text-[#b494bc] text-4xl md:text-5xl font-bold">
            ¿Qué hacemos?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className={`flex flex-col rounded-2xl overflow-hidden h-[400px] shadow-sm ${service.span}`}
            >
              {/* Image Placeholder */}
              <div className="flex-1 bg-gray-200 w-full relative">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Title Bar */}
              <div
                className="py-4 px-6 flex items-center justify-center text-center h-20"
                style={{ backgroundColor: service.color }}
              >
                <h3
                  className="font-medium text-lg md:text-xl"
                  style={{ color: service.textColor }}
                >
                  {service.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
