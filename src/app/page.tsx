import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import Hero from "@/components/home/Hero"
import ImpactCounters from "@/components/home/ImpactCounters"
import About from "@/components/home/About"
import Programs from "@/components/home/Programs"
import Donations from "@/components/home/Donations"
import MediaCenter from "@/components/home/MediaCenter"
import Testimonials from "@/components/home/Testimonials"

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-transparent selection:bg-primary/25">
      <Header />

      <main className="overflow-hidden">
        <Hero />
        <ImpactCounters />
        <About />
        <Programs />
        <Donations />
        <MediaCenter />
        <Testimonials />
      </main>

      <Footer />
    </div>
  )
}
