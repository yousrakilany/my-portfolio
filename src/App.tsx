import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Journey } from './components/Journey';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { HowIThink } from './components/HowIThink';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--ml-cloud)] text-[var(--ml-midnight)]">
        {/* Top Scroll Progress Indicator */}
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[var(--ml-plum)] via-[var(--ml-muted)] to-[var(--ml-soft)] origin-left z-50"
        />

        <Navbar />

        <main>
          <Hero />
          <About />
          <Journey />
          <Projects />
          <Skills />
          <HowIThink />
          <Certifications />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
