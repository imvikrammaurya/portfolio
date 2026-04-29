import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import AIJourney from '@/components/sections/AIJourney';
import Experience from '@/components/sections/Experience';
import Timeline from '@/components/sections/Timeline';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <div className="flex flex-col gap-0 overflow-hidden">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <AIJourney />
      <Experience />
      <Timeline />
      <Contact />
    </div>
  );
}
