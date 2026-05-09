import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#F6F1EB]">

      {/* Grain */}
      <div className="absolute inset-0 z-20 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* IMAGE */}
      <div className="absolute right-0 top-0 w-full  h-full">
        <img 
          src="/hero.png"
          alt="Nail Studio"
          className="w-full h-full object-cover object-center brightness-[0.9]"
        />

        {/* Soft fade */}
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[#F6F1EB]/20 to-[#F6F1EB]" />
      </div>

      {/* CONTENT */}
      <div className="relative z-30 max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <div className="max-w-2xl">

          {/* Label */}
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="block text-[10px] uppercase tracking-[0.6em] text-[#B08968] mb-6"
          >
            
          </motion.span>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif text-[#5A3E2B] leading-[1.05]"
          >
            Nails Design <br />
            <span className="text-[#B08968]">Studio</span>
          </motion.h1>

          {/* Decorative Block (THIS is what you were missing) */}
          <div className="mt-10 bg-[#EADFD5] px-8 py-6 max-w-md shadow-sm">
            <p className="text-[#5A3E2B] text-lg leading-relaxed">
              For all your hands and feet — we create clean, refined, long-lasting results.
            </p>
          </div>

          {/* CTA */}
          <div className="mt-10 flex gap-6 items-center">
            <a 
              href="#book"
              className="bg-[#5A3E2B] text-white px-8 py-4 text-[11px] uppercase tracking-[0.3em] hover:scale-110 transition-all"
            >
              Book Now
            </a>

            <a 
              href="#services"
              className="text-[11px] uppercase tracking-[0.4em] text-[#5A3E2B] border-b border-[#5A3E2B] hover:scale-110 transition-all"
            >
              Services
            </a>
          </div>

        </div>
      </div>

      {/* SHAPE ELEMENT (this adds that premium feel) */}
      <div className="hidden lg:block absolute bottom-[-120px] left-[20%] w-[300px] h-[300px] bg-[#C58C6D] rounded-full opacity-80" />

    </section>
  );
}