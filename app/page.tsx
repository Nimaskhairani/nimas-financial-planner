import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhyMatters from "@/components/WhyMatters";
import HealthCheck from "@/components/HealthCheck";
import HowItWorks from "@/components/HowItWorks";
import Services from "@/components/Services";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhyMatters />
        <HealthCheck />
        <HowItWorks />
        <Services />
        <About />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
