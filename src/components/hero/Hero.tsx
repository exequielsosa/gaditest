"use client"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"
import { useRef } from "react"

export function HeroSection() {
  const pluginMobile = useRef(
    Autoplay({ delay: 4000, stopOnInteraction: false })
  )
  const pluginDesktop = useRef(
    Autoplay({ delay: 4000, stopOnInteraction: false })
  )

  // Placeholder images for the carousel
  const carouselImages = [
    "/hero/banner_home1.jpg",
    "/hero/banner_home2.jpg",
    "/hero/banner_home3.jpg",
  ]

  const caorouselImagesMobile = [
    "/hero/banner1_home_celu.jpg",
    "/hero/banner2_home_celu.jpg",
    "/hero/banner3_home_celu.jpg",
  ]

  return (
    <section id="hero" className="relative h-screen overflow-hidden">
      {/* Background Carousel - Mobile/Tablet (visible up to md inclusive) */}
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        plugins={[pluginMobile.current]}
        className="absolute inset-0 lg:hidden"
      >
        <CarouselContent>
          {caorouselImagesMobile.map((image, index) => (
            <CarouselItem key={index}>
              <div className="relative h-screen w-full">
                <img
                  src={image || "/placeholder.svg"}
                  alt={`Slide ${index + 1}`}
                  className="h-full w-full object-cover"
                />
                {/* Gray overlay for better text readability */}
                <div className="absolute inset-0 bg-black/30" />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      {/* Background Carousel - Desktop (visible from lg) */}
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        plugins={[pluginDesktop.current]}
        className="absolute inset-0 hidden lg:block"
      >
        <CarouselContent>
          {carouselImages.map((image, index) => (
            <CarouselItem key={index}>
              <div className="relative h-screen w-full">
                <img
                  src={image || "/placeholder.svg"}
                  alt={`Slide ${index + 1}`}
                  className="h-full w-full object-cover"
                />
                {/* Gray overlay for better text readability */}
                <div className="absolute inset-0 bg-black/30" />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      {/* Content Overlay */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <h1 className="mb-6 max-w-4xl text-3xl font-bold leading-tight text-white md:text-5xl lg:text-7xl">
          Acompañamos el desarrollo y
          <br />
          bienestar de niños, niñas y adolescentes
        </h1>
        <p className="max-w-2xl text-base text-white md:text-xl">
          Un equipo que trabaja con tu hijo/a, su escuela y
          <br />
          tu familia para acompañarlos en su aprendizaje y bienestar.
        </p>
      </div>
    </section>
  )
}
