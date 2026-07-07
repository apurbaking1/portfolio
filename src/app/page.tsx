import { LoadingScreen } from "@/components/effects/LoadingScreen";
import { CustomCursor } from "@/components/effects/CustomCursor";
import { ParticleBackground } from "@/components/effects/ParticleBackground";
import { FloatingElements } from "@/components/effects/FloatingElements";
import { PageTransition } from "@/components/effects/PageTransition";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Stats } from "@/components/sections/Stats";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Achievements } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <CustomCursor />
      <ParticleBackground />
      <FloatingElements />

      <div className="noise relative z-10">
        <Navbar />
        <PageTransition>
          <main>
            <Hero />
            <About />
            <Stats />
            <Skills />
            <Experience />
            <Achievements />
            <Contact />
          </main>
        </PageTransition>
        <Footer />
      </div>
    </>
  );
}