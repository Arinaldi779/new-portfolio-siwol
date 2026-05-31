import Hero from './Hero';
import Console from './Console';
import Projects from './Projects';
import Contact from './Contact';

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <section id="hero" className="w-full min-h-screen">
        <Hero />
      </section>
      
      <section id="console" className="w-full min-h-screen pt-24 border-t border-primary/30 mt-12 bg-background relative z-10">
        <Console />
      </section>
      
      <section id="projects" className="w-full min-h-screen pt-24 border-t border-primary/30 mt-12 bg-background relative z-10">
        <Projects />
      </section>
      
      <section id="contact" className="w-full min-h-screen pt-24 border-t border-primary/30 mt-12 bg-background relative z-10">
        <Contact />
      </section>
    </div>
  );
}
