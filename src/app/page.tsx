import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import Process from "@/components/home/Process";
import Approach from "@/components/home/Approach";
import Contact from "@/components/home/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Services />
      <Process />
      <Approach />
      <Contact />
      <Footer />
    </main>
  );
}
