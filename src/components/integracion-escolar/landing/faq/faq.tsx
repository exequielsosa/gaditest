import Image from "next/image"

const FaqSection = () => {
  return (
    <section className="py-16 md:py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-medium mb-12">
          Preguntas frecuentes
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left Column - FAQ Items */}
          <div className="space-y-8">
            {/* FAQ 1 */}
            <div className="space-y-2">
              <h3 className="text-lg font-semibold">
                ¿Cuánto tarda el proceso?
              </h3>
              <p className="text-black/80 text-sm leading-relaxed">
                Agendamos la primera entrevista lo antes posible y, a la
                brevedad, contarás con toda la documentación para presentar a la
                obra social.
              </p>
            </div>

            {/* FAQ 2 */}
            <div className="space-y-2">
              <h3 className="text-lg font-semibold">
                ¿Cómo trabajan con la escuela?
              </h3>
              <p className="text-black/80 text-sm leading-relaxed">
                Coordinamos reuniones y seguimiento con la institución
                educativa, las familias y el equipo terapéutico para garantizar
                un trabajo verdaderamente interdisciplinario.
              </p>
            </div>

            {/* FAQ 3 */}
            <div className="space-y-2">
              <h3 className="text-lg font-semibold">
                ¿Qué pasa si no estoy conforme con el profesional asignado?
              </h3>
              <p className="text-black/80 text-sm leading-relaxed">
                Lo primero es comunicárselo a la coordinadora asignada; si es
                necesario, asignamos otro perfil más adecuado.
              </p>
            </div>

            {/* FAQ 4 */}
            <div className="space-y-2">
              <h3 className="text-lg font-semibold">
                ¿Con qué zonas trabajan?
              </h3>
              <p className="text-black/80 text-sm leading-relaxed">
                Abarcamos Capital Federal y Gran Buenos Aires
              </p>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="relative">
            <div className="relative aspect-4/3 rounded-3xl overflow-hidden shadow-xl">
              <Image
                src="/faq-integracion.jpg"
                alt="Profesionales de GADI en consulta con familia"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FaqSection
