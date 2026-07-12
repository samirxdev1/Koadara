"use client";

import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import WhySection from "@/components/sections/WhySection";
import ContactSection from "@/components/sections/ContactSection";
import TestimonialSection from "@/components/sections/TestimonialSection";
import Footer from "@/components/layout/Footer";

import CardSection from "@/components/ui/CardSection";
import SectionDivider from "@/components/ui/SectionDivider";

export default function Home() {
  return (
    <main style={{ background: "#F5F4EF" }}>
      <HeroSection />

      <CardSection index={2} bgColor="#F5F4EF">
        <ServicesSection />
      </CardSection>
      <SectionDivider />

      <CardSection index={3} bgColor="#0d0f12">
        <ProjectsSection />
      </CardSection>
      <SectionDivider />

      <CardSection index={4} bgColor="#F5F4EF">
        <WhySection />
      </CardSection>
      <SectionDivider />

      <CardSection index={5} bgColor="#F5F4EF">
        <ContactSection />
      </CardSection>
      <SectionDivider />

      <CardSection index={6} bgColor="#F5F4EF">
        <TestimonialSection />
      </CardSection>

      <Footer />
    </main>
  );
}
