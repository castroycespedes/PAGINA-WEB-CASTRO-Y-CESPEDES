import Head from "next/head";
import { BenefitsSection } from "@/components/BenefitsSection";
import { ContactSection } from "@/components/ContactSection";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Hero } from "@/components/Hero";
import { MissionVisionSection } from "@/components/MissionVisionSection";
import { Navbar } from "@/components/Navbar";
import { ProcessSection } from "@/components/ProcessSection";
import { ProjectsCarousel } from "@/components/ProjectsCarousel";
import { ServicesSection } from "@/components/ServicesSection";

export default function Home() {
  return (
    <>
      <Head>
        <title>Castro & Céspedes Development | Software empresarial a medida</title>
        <meta name="description" content="Desarrollo de software empresarial, POS, construcción, integraciones y automatización para negocios en Colombia y Latinoamérica." />
        <meta property="og:title" content="Castro & Céspedes Development" />
        <meta property="og:description" content="Soluciones tecnológicas modernas para pequeñas y medianas empresas." />
        <meta property="og:image" content="/img/logo-castro-cespedes.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Navbar />
      <main>
        <Hero />
        <MissionVisionSection />
        <ServicesSection />
        <ProcessSection />
        <ProjectsCarousel />
        <BenefitsSection />
        <ContactSection />
      </main>
      <FloatingWhatsApp />
    </>
  );
}
