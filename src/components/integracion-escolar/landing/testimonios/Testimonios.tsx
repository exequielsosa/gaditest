import React from "react"

const Testimonios = () => {
  return (
    <section className="py-16 md:py-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <h2 className="text-3xl md:text-4xl font-normal mb-12">
          Familias que ya dieron el paso
        </h2>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Testimonial 1 - Familia de Santi */}
          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow border-l-[6px] border-l-[#4E3155]">
            <blockquote className="space-y-4">
              <p className="text-lg leading-relaxed">
                "Después de meses de frustración, mi hijo volvió a disfrutar de
                ir al colegio. El acompañamiento de GADI fue un antes y un
                después."
              </p>
              <footer className="text-sm text-muted-foreground">
                — Familia de Santi (8 años)
              </footer>
            </blockquote>
          </div>

          {/* Testimonial 2 - Familia de Belén */}
          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow border-l-[6px] border-l-[#4E3155]">
            <blockquote className="space-y-4">
              <p className="text-lg leading-relaxed">
                "Nos ayudaron con todo el papeleo y en menos de dos semanas ya
                estaba el apoyo en el aula."
              </p>
              <footer className="text-sm text-muted-foreground">
                — Familia de Belén (11 años)
              </footer>
            </blockquote>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-12">
          <video
            src="/video-gadi.mp4"
            loop
            controls
            muted
            className="w-full h-full object-cover rounded-2xl aspect-video"
          />
        </div>
      </div>
    </section>
  )
}

export default Testimonios
