import FaqSection from "@/components/integracion-escolar/landing/faq/faq"
import { IntegracionEscolarHero } from "@/components/integracion-escolar/landing/hero/Hero"
import MoreInfo from "@/components/integracion-escolar/landing/more-info/more-info"
import Requierements from "@/components/integracion-escolar/landing/requierements/Requierements"
import { Steps } from "@/components/integracion-escolar/landing/steps/Steps"
import Testimonios from "@/components/integracion-escolar/landing/testimonios/Testimonios"
import { WhyUsSection } from "@/components/why-us/why-us"

export default function IntegracionEscolarPage() {
  return (
    <>
      <IntegracionEscolarHero />
      <MoreInfo />
      <Steps />
      <Requierements />
      <Testimonios />
      <WhyUsSection />
      <FaqSection />
    </>
  )
}
