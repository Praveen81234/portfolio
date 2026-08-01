"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Layout
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";
import LoadingScreen from "@/components/ui/LoadingScreen";
import CustomCursor from "@/components/layout/CustomCursor";

// Sections — loaded with dynamic imports for code splitting
const Hero = dynamic(() => import("@/components/sections/Hero"), { ssr: false });
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import Certifications from "@/components/sections/Certifications";
const CodingProfiles = dynamic(() => import("@/components/sections/CodingProfiles"), { ssr: false });
import Contact from "@/components/sections/Contact";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <LoadingScreen isLoading={isLoading} />
      <CustomCursor />

      <main className="relative bg-bg-primary min-h-screen overflow-x-hidden">
        <Navbar />

        <Hero />

        <div className="relative z-10">
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Certifications />
          <CodingProfiles />
          <Contact />
        </div>

        <Footer />
        <BackToTop />
      </main>
    </>
  );
}
