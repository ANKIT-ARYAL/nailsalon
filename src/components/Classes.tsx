import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';

const COURSES = [
  {
    title: 'Nail Fundamentals',
    price: 'Rs. 25,000',
    description: 'The blueprint for beginners. Hygiene, anatomy, and classic techniques.',
    features: ['Standard Manicure', 'Sanitization', 'Nail Prep']
  },
  {
    title: 'Artisan Professional',
    price: 'Rs. 45,000',
    description: 'Mastering the architecture of Gel and Acrylic extensions.',
    features: ['Gel Systems', 'E-File Mastery', 'Salon Logic'],
    popular: true
  },
  {
    title: 'Creative Master',
    price: 'Rs. 60,000',
    description: 'Avant-garde 3D sculpting and competition-level artistry.',
    features: ['3D Sculpture', 'Portfolio Build', 'High-Fashion']
  }
];

export default function CurriculumSection() {
  return (
    <section id="classes" className="min-h-screen bg-[#FFFDFB] flex flex-col lg:flex-row border-t border-[#3D2B1F]/5 py-5">
      
      {/* Left Side: The "Hook" & Image */}
      <div className="lg:w-1/2 w-full lg:sticky lg:top-0 lg:h-screen p-8 lg:p-20 flex flex-col justify-between bg-[#3D2B1F] text-white">
        <div>
          <span className="text-[10px] uppercase tracking-[0.6em] text-brand-rose font-bold block mb-8">
            Curriculum 2026
          </span>
          <h2 className="text-6xl lg:text-8xl font-serif leading-[0.85] text-white tracking-tighter mb-8">
            Choose Your <br />
            <span className="italic text-brand-rose">Path.</span>
          </h2>
          <p className="text-white/60 font-light max-w-sm leading-relaxed mb-12">
            Every course is designed to take you from a student to a high-earning professional artist.
          </p>
        </div>

        {/* Static Image - No Hover Bullshit */}
        <div className="relative group overflow-hidden rounded-2xl aspect-video lg:aspect-square border border-white/10">
          <img 
            src="/class.jpg"
            alt="Nail Artistry"
            className="w-full h-auto object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
          />          
        </div>
      </div>

      {/* Right Side: The Classes & Form */}
      <div className="lg:w-1/2 w-full p-8 lg:p-20 space-y-20">
        
        {/* Course List */}
        <div className="space-y-6">
          {COURSES.map((course, idx) => (
            <div 
              key={idx}
              className={`p-8 border transition-all duration-500 ${
                course.popular 
                ? 'border-brand-rose bg-[#F8E7E4]/20 shadow-xl' 
                : 'border-[#3D2B1F]/10 hover:border-[#3D2B1F]'
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-serif italic text-[#3D2B1F]">{course.title}</h3>
                <span className="text-xs font-bold text-brand-rose">{course.price}</span>
              </div>
              <p className="text-[#3D2B1F]/60 text-sm mb-6">{course.description}</p>
              <div className="flex flex-wrap gap-4">
                {course.features.map(f => (
                  <div key={f} className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-[#3D2B1F]/40">
                    <CheckCircle2 size={12} className="text-brand-rose" /> {f}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* The Capture Form */}
        <div className="bg-[#3D2B1F] p-10 lg:p-16 text-white rounded-3xl relative overflow-hidden">
          <Sparkles className="absolute top-8 right-8 text-brand-rose/20" size={60} />
          <h3 className="text-3xl font-serif italic mb-8 text-white">Secure Your Spot</h3>
          
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2 ">
                <label className="text-[10px] uppercase tracking-[0.2em] opacity-50">Full Name</label>
                <input type="text" className="bg-white/5 border-b border-white/20 py-3 px-2 outline-none focus:border-brand-rose transition-colors" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-[0.2em] opacity-50">WhatsApp Number</label>
                <input type="tel" className="bg-white/5 border-b border-white/20 py-3 px-2 outline-none focus:border-brand-rose transition-colors" />
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-[0.2em] opacity-50">Interested In</label>
              <select className="bg-white/5 border-b border-white/20 py-3 px-2 outline-none focus:border-brand-rose transition-colors appearance-none cursor-pointer">
                <option className="text-black">Nail Fundamentals</option>
                <option className="text-black">Artisan Professional</option>
                <option className="text-black">Creative Master</option>
              </select>
            </div>

            <button className="w-full bg-[#3D2B1F] border border-white text-white hover:text-black py-5 font-bold text-[11px] uppercase tracking-[0.4em] hover:bg-white transition-all flex items-center justify-center gap-4">
              Submit Application <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}