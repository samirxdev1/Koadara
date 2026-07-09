import Navbar from "@/components/layout/Navbar";
import TeamHero from "@/components/sections/TeamHero";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Team | Kodeara",
  description: "Meet the tight-knit team of builders, designers, and problem-solvers behind Kodeara.",
};

export default function TeamPage() {
  return (
    <main style={{ background: "#F5F4EF", minHeight: "100vh" }}>
      <Navbar />
      <TeamHero />
      <Footer />
    </main>
  );
}
