import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import WorkGallery from '@/components/WorkGallery'
import { AboutSection, EducationSection, AwardsSection, SkillsSection, PersonalSkillsSection } from '@/components/Sections'
import Contact from '@/components/Contact'
import FadeInSection from '@/components/FadeInSection'
import Intro from '@/components/Intro'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Intro />
      <Navbar />
      <Hero />
      {[AboutSection, EducationSection, WorkGallery, AwardsSection, SkillsSection, PersonalSkillsSection, Contact].map((Bagian, i) => (
        <FadeInSection key={i}>
          <Bagian />
        </FadeInSection>
      ))}
      <footer className="py-8 px-4 text-center border-t border-[var(--card-border)]">
        <p className="text-[var(--muted)] text-sm">© {new Date().getFullYear()} Ns. Nur Zakiah Sujana, S.Kep</p>
      </footer>
    </main>
  )
}
