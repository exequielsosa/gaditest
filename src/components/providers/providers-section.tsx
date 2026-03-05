import Image from "next/image"

export function ProvidersSection() {
  return (
    <section id="providers" className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#b695c0]">
          Somos prestadoras directas de:
        </h2>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 mb-8">
          <div className="w-64 h-24 relative">
            <Image
              src="/swiss-medical.png"
              alt="Swiss Medical"
              width={318}
              height={153}
              className="object-contain"
            />
          </div>
          <div className="w-64 h-24 relative">
            <Image
              src="/osde.png"
              alt="OSDE"
              width={380}
              height={153}
              className="object-contain"
            />
          </div>
        </div>

        <p className="text-center text-[#b695c0] text-lg p-4">
          *Consultanos por otras prepagas u obras sociales.
        </p>
      </div>
    </section>
  )
}
