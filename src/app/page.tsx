import Hero from "@/components/home/Hero";
import Proof from "@/components/home/Proof";
import Services from "@/components/home/Services";
import AgentBand from "@/components/home/AgentBand";
import Work from "@/components/home/Work";
import Metrics from "@/components/home/Metrics";
import Testimonial from "@/components/home/Testimonial";
import Contact from "@/components/home/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main id="top" className="overflow-x-clip">
      <Hero />
      <Proof />
      <Services />
      <AgentBand />
      <Work />
      <Metrics />
      <Testimonial />
      <Contact />
      <Footer />
    </main>
  );
}
