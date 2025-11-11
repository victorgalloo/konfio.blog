import Navigation from '@/components/Navigation'
import IndustryHero from '@/components/IndustryHero'
import IndustryBenefits from '@/components/Benefits'
import IndustryTestimonial from '@/components/Testimonial'
import IndustryStats from '@/components/IndustryStats'
import IndustrySolutions from '@/components/IndustrySolutions'
import IndustryFAQ from '@/components/IndustryFAQ'
import IndustryResources from '@/components/IndustryResources'
import Footer from '@/components/Footer'
import FloatingHelpCTA from '@/components/FloatingHelpCTA'
import { construccionIndustry } from '@/lib/industries'

export default function ConstruccionPage() {
  const { hero, benefits, testimonial, stats, solutions, faq, resources } = construccionIndustry

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <FloatingHelpCTA />
      <main className="flex-grow">
        <IndustryHero {...hero} />
        {stats ? <IndustryStats {...stats} /> : null}
        {solutions ? <IndustrySolutions {...solutions} /> : null}
        <IndustryBenefits {...benefits} />
        <IndustryTestimonial {...testimonial} />
        {faq ? <IndustryFAQ {...faq} /> : null}
        {resources ? <IndustryResources {...resources} /> : null}
      </main>
      <Footer />
    </div>
  )
}






