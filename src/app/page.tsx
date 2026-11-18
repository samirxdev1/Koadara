import Hero from "@/components/home/Hero";
import Proof from "@/components/home/Proof";
import Services from "@/components/home/Services";
import Work from "@/components/home/Work";
import Contact from "@/components/home/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main id="top" className="overflow-x-clip">
      <Hero />
      <Proof />
      <Services />
      <Work />
      <Contact />
      <Footer />
    </main>
  );
}
