import React from 'react';
import { motion } from 'framer-motion';

const services = [
  {
    title: 'Acrylic Set',
    price: '$25',
    desc: 'Strong, sculpted extensions with clean finish and durability.'
  },
  {
    title: 'Gel Nails',
    price: '$30',
    desc: 'Smooth, natural look with long-lasting glossy finish.'
  },
  {
    title: 'Nail Art',
    price: '$20',
    desc: 'Custom designs crafted with precision and creativity.'
  },
  {
    title: 'Pedicure',
    price: '$35',
    desc: 'Relaxing care with refined detailing for feet health and beauty.'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-28 bg-[#F6F1EB] relative overflow-hidden">

      {/* soft background shape */}
      <div className="absolute right-[-120px] top-[10%] w-[350px] h-[350px] bg-[#EADFD5] rounded-full opacity-70" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">

        {/* HEADER */}
        <div className="mb-20 max-w-2xl">
          <span className="text-[10px] uppercase tracking-[0.6em] text-[#5A3E2B]/40 block mb-6">
            Services
          </span>

          <h2 className="text-5xl md:text-7xl font-serif leading-[1.05] text-[#3D2B1F]">
            Nail Studio <br />
            <span className="italic text-[#B08968]">Offerings</span>
          </h2>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-12 gap-6">

          {services.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className={`
                bg-[#EADFD5] p-8 group relative overflow-hidden
                md:col-span-6
                ${idx === 0 ? 'md:-mt-6' : ''}
                ${idx === 3 ? 'md:col-span-12' : ''}
              `}
            >
              {/* subtle hover shift */}
              <div className="absolute inset-0 bg-[#D9C4B6] opacity-0 group-hover:opacity-100 transition" />

              <div className="relative z-10 flex justify-between items-start mb-6">
                <h3 className="text-2xl font-serif text-[#3D2B1F]">
                  {item.title}
                </h3>
                <span className="text-sm text-[#5A3E2B] font-semibold">
                  {item.price}
                </span>
              </div>

              <p className="text-[#3D2B1F]/80 leading-[1.7] relative z-10">
                {item.desc}
              </p>

              {/* small accent line */}
              <div className="mt-8 w-10 h-[1px] bg-[#3D2B1F]/20 group-hover:w-20 transition-all duration-500" />
            </motion.div>
          ))}

        </div>

        {/* bottom note */}
        <div className="mt-24 flex justify-center">
          <p className="text-[10px] uppercase tracking-[0.7em] text-[#3D2B1F]/40 italic">
            Crafted with precision • Not rushed, never average
          </p>
        </div>

      </div>
    </section>
  );
}