import Navigation from '@/components/Navigation'
import IndustryHero from '@/components/IndustryHero'
import IndustryBenefits from '@/components/Benefits'
import IndustryTestimonial from '@/components/Testimonial'
import Footer from '@/components/Footer'
import FloatingHelpCTA from '@/components/FloatingHelpCTA'
import { mayoreoIndustry } from '@/lib/industries'

export default function MayoreoPage() {
  const { hero, benefits, testimonial } = mayoreoIndustry

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <FloatingHelpCTA />
      <main className="flex-grow">
        <IndustryHero {...hero} />
        <IndustryBenefits {...benefits} />
        <IndustryTestimonial {...testimonial} />
      </main>
      <Footer />
    </div>
  )
}

