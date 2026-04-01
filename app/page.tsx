'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { ScrollVelocity } from '@/components/ui/ScrollVelocity';
import LoadingScreen from '@/components/LoadingScreen';

export default function Home() {
  const [loadingDone, setLoadingDone] = useState(false);

  useEffect(() => {
    // Coordinate main page fade-in with the loading duration
    // (Duration=2.5s + 0.7s delay + part of 0.8s fade)
    const timeout = setTimeout(() => {
      setLoadingDone(true);
    }, 3200); // 2.5s count + 0.7s hold = 3.2s
    return () => clearTimeout(timeout);
  }, []);

  return (
    <>
      <LoadingScreen />
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loadingDone ? 1 : 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <Navbar />
        <main className="max-w-7xl mx-auto px-6 pt-32 pb-20 space-y-32 relative z-10 overflow-hidden md:overflow-visible">
          <Hero />
        </main>

        {/* ScrollVelocity — immediately after Hero section, full-width */}
        <div className="w-full py-16 overflow-hidden">
          <ScrollVelocity
            texts={[
              "FRONTEND WEB DEVELOPER UI/UX ENTHUSIAST PROBLEM SOLVER CREATIVE CODER ",
              "FRONTEND WEB DEVELOPER UI/UX ENTHUSIAST PROBLEM SOLVER CREATIVE CODER ",
            ]}
            velocity={60}
            damping={50}
            stiffness={200}
            className="text-slate-800/50 dark:text-slate-400/40 font-bold tracking-wide"
            parallaxClassName=""
            scrollerClassName=""
          />
        </div>

        <main className="max-w-7xl mx-auto px-6 pb-20 space-y-32 relative z-10 overflow-hidden md:overflow-visible">
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
      </motion.div>
    </>
  );
}
