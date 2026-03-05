import { HeroSection } from "@/components/hero/Hero"
import { AboutSection } from "@/components/about/About"
import { ProvidersSection } from "@/components/providers/providers-section"
import { WhatMore } from "@/components/whats-more/whats-more"
import { SpaceSection } from "@/components/space/Space"
import { StepsSection } from "@/components/steps/steps-section"
import { ServicesGrid } from "@/components/services/Services"
import { WhyUsSection } from "@/components/why-us/why-us"
import { IntegrationCardSection } from "@/components/integracion-escolar/integracion-escolar"
import { ProfessionalsSection } from "@/components/professionals/Professionals"

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <IntegrationCardSection />
      <SpaceSection />
      <ServicesGrid />
      <WhyUsSection />
      <StepsSection />
      <WhatMore />
      <ProvidersSection />
      <ProfessionalsSection />
    </>
  )
}
