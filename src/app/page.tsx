import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingCTAs from "@/components/layout/FloatingCTAs";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import AboutDoctor from "@/components/sections/AboutDoctor";
import Treatments from "@/components/sections/Treatments";
import Gallery from "@/components/sections/Gallery";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import ContactAppointment from "@/components/sections/ContactAppointment";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        <Hero />
        <TrustBar />
        <AboutDoctor />
        <Treatments />
        <Gallery />
        <Testimonials />
        <FAQ />
        <ContactAppointment />
      </main>

      <Footer />
      <FloatingCTAs />
    </div>
  );
}
