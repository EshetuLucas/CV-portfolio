/**
 * Root page — assembles all portfolio sections.
 * Client components are individually marked "use client".
 * Server-renders everything possible for fast initial paint.
 */

import dynamic from "next/dynamic";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Testimonials from "@/components/sections/Testimonials";
import Skills from "@/components/sections/Skills";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

// Lazy load the cursor glow and loader (non-critical, client-only)
const LoadingScreen = dynamic(
  () => import("@/components/ui/LoadingScreen"),
  { ssr: false }
);
const CursorGlow = dynamic(
  () => import("@/components/ui/CursorGlow"),
  { ssr: false }
);

export default function Home() {
  return (
    <>
      {/* Intro animation */}
      <LoadingScreen />

      {/* Cursor-tracking glow blob */}
      <CursorGlow />

      {/* Sticky navigation */}
      <Navbar />

      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Testimonials />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
