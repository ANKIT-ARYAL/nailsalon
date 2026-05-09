'use client';

import { motion, useScroll, useSpring } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import BookingPortal from './components/BookingPortal';
import ReviewSection from './components/ReviewSection';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import AboutSection from './components/About';
import Services from './components/Services';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="bg-[#FFFDFB] text-[#3D2B1F] antialiased">
      {/* Elegant Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-brand-rose origin-left z-50" style={{ scaleX }} />
      
      <Header />
      
      <main className="space-y-24 pb-24">
        <section id="hero">
          <Hero />
        </section>   
        <Services />     
        <section id="gallery">
          <Gallery />
        </section>
        <AboutSection />
          <BookingPortal />             
        <ReviewSection />
      </main>

      <Footer />
    </div>
  );
}