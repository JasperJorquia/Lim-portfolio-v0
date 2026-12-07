import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { ResumeBand } from "@/components/ResumeBand";
import { Skills } from "@/components/Skills";
import { TourSection } from "@/components/TourSection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <TourSection />
        <ResumeBand />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
