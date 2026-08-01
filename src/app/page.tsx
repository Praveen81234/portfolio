import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ClientShell from '@/components/layout/ClientShell';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Experience from '@/components/sections/Experience';
import Education from '@/components/sections/Education';
import Certifications from '@/components/sections/Certifications';
import CodingProfiles from '@/components/sections/CodingProfiles';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <>
      <ClientShell />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <CodingProfiles />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
