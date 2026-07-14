import { LoadingScreen } from '@/components/loading-screen'
import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { WhyChoose } from '@/components/why-choose'
import { Trainers } from '@/components/trainers'
import { Membership } from '@/components/membership'
import { Programs } from '@/components/programs'
import { Transformations } from '@/components/transformations'
import { Testimonials } from '@/components/testimonials'
import { Faq } from '@/components/faq'
import { Contact } from '@/components/contact'
import { Newsletter } from '@/components/newsletter'
import { Footer } from '@/components/footer'
import { BackToTop } from '@/components/back-to-top'

export default function Page() {
  return (
    <>
      <LoadingScreen />
      <Navbar />
      <main>
        <Hero />
        <WhyChoose />
        <Trainers />
        <Membership />
        <Programs />
        <Transformations />
        <Testimonials />
        <Faq />
        <Contact />
        <Newsletter />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
