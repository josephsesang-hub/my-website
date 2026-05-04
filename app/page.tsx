import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { AriseSection } from "@/components/arise-section"
import { AchievementsSection } from "@/components/achievements-section"
import { NewsSection } from "@/components/news-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function GovernorLandingPage() {
  return (
    <main>
      <Header />
      <HeroSection />
      <AboutSection />
      <AriseSection />
      <AchievementsSection />
      <NewsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
