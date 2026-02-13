import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Philosophy } from "@/components/philosophy"
import { ConciergeBanner } from "@/components/concierge-banner"
import { Services } from "@/components/services"
import { About } from "@/components/about"
import { CallToAction } from "@/components/cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Philosophy />
        <ConciergeBanner />
        <Services />
        <About />
        <CallToAction />
      </main>
      <Footer />
    </>
  )
}
