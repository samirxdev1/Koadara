import Hero from "@/components/home/Hero";
import Capabilities from "@/components/home/Capabilities";
import AgentSpotlight from "@/components/home/AgentSpotlight";
import Work from "@/components/home/Work";
import Studio from "@/components/home/Studio";
import Testimonials from "@/components/home/Testimonials";
import Contact from "@/components/home/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main id="top" className="overflow-x-clip">
      <Hero />
      <Capabilities />
      <AgentSpotlight />
      <Work />
      <Studio />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
