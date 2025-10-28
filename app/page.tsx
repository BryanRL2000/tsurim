import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { AvailabilityCalendarHome } from "@/components/availability-calendar-home"
import { ValueProposition } from "@/components/value-proposition"
import { GuaranteedActivities } from "@/components/guaranteed-activities"
import { FeaturedToursHome } from "@/components/featured-tours-home"
import { TestimonialsHome } from "@/components/testimonials-home"
import { InspirationalBanner } from "@/components/inspirational-banner"
import { WhyChooseUsSection } from "@/components/why-choose-us-section"
import { GallerySection } from "@/components/gallery-section"
import { FeaturedPartnerSection } from "@/components/FeaturedPartnerSection";
import { NewsletterSection } from "@/components/newsletter-section"

import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <AvailabilityCalendarHome />
      <ValueProposition />
      <GuaranteedActivities />
      <FeaturedToursHome />
      <TestimonialsHome />
      <FeaturedPartnerSection /> {/* ← Aquí */}
      <InspirationalBanner />
      <WhyChooseUsSection />
      <GallerySection />
      <NewsletterSection />
      <Footer />
    </main>
  )
}
