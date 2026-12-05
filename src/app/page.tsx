import Loader from '@/components/layout/Loader';
import CursorGlow from '@/components/layout/CursorGlow';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/hero/Hero';
import About from '@/components/sections/About';
import Education from '@/components/sections/Education';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Experience from '@/components/sections/Experience';
import Beyond from '@/components/sections/Beyond';
import Contact from '@/components/sections/Contact';

export default function Page() {
  return (
    <>
      <Loader />
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Experience />
        <Beyond />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
