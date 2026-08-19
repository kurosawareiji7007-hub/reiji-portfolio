import { About } from "@/components/About";
import { AreasOfInterest } from "@/components/AreasOfInterest";
import { Collaboration } from "@/components/Collaboration";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { EngineeringPhilosophy } from "@/components/EngineeringPhilosophy";
import { Experience } from "@/components/Experience";
import { Expertise } from "@/components/Expertise";
import { FeaturedProject } from "@/components/FeaturedProject";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { PageBackdrop } from "@/components/PageBackdrop";
import { Strengths } from "@/components/Strengths";
import { TechStack } from "@/components/TechStack";

export default function Home() {
  return (
    <div id="top" className="relative flex min-h-full flex-1 flex-col">
      <PageBackdrop />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Expertise />
        <TechStack />
        <FeaturedProject />
        <Experience />
        <EngineeringPhilosophy />
        <Strengths />
        <AreasOfInterest />
        <Education />
        <Collaboration />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
