import React from 'react';
import { motion } from 'framer-motion';

export default function AboutSection() {
  return (
    <section id="about" className="py-28 bg-[#F6F1EB] relative overflow-hidden">

      {/* background shape */}
      <div className="absolute left-[-120px] top-[20%] w-[300px] h-[300px] bg-[#EADFD5] rounded-full opacity-70" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">

        {/* TOP ROW */}
        <div className="grid md:grid-cols-12 gap-12 items-start mb-20">
          
          {/* label */}
          <div className="md:col-span-2">
            <span className="text-[10px] uppercase tracking-[0.6em] text-[#5A3E2B]/40 block">
              About
            </span>
          </div>

          {/* heading */}
          <div className="md:col-span-10">
            <h2 className="text-5xl md:text-7xl font-serif leading-[1.05] text-[#3D2B1F] max-w-4xl">
              Precision. Detail. <br />
              <span className="italic text-[#B08968]">
                And a Standard You Can Feel.
              </span>
            </h2>
          </div>
        </div>

        {/* CONTENT */}
        <div className="grid md:grid-cols-12 gap-10">

          {/* LEFT TEXT BLOCK */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="md:col-span-5 bg-[#EADFD5] p-8 lg:p-10"
          >
            <p className="text-[#3D2B1F] leading-[1.8] text-lg">
              Kashvi Nails was built with one focus — doing things properly.
              Not rushed, not careless, and definitely not average.
            </p>

            <p className="text-[#3D2B1F]/80 leading-[1.8] text-lg mt-6">
              Every service is done with attention to detail, ensuring results
              that not only look good but last.
            </p>
          </motion.div>

          {/* RIGHT TEXT */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="md:col-span-7 md:pl-10 flex flex-col justify-center"
          >
            <p className="text-lg text-[#3D2B1F]/80 leading-[1.8]">
              We don’t treat nails like a quick job. It’s a craft. 
              And if it’s not clean, precise, and refined — it’s not done.
            </p>

            <p className="text-lg text-[#3D2B1F]/80 leading-[1.8] mt-6">
              Alongside services, we train students with the same level of discipline 
              and standards. No shortcuts, no half-learning — just real skills.
            </p>

            <p className="text-lg text-[#3D2B1F]/80 leading-[1.8] mt-6">
              The goal is simple: when someone walks out, they should feel the difference immediately.
            </p>
          </motion.div>

        </div>

        {/* FOOTER */}
        <div className="mt-28 flex justify-center items-center gap-8">
          <div className="w-16 h-[1px] bg-[#3D2B1F]/20" />
          <p className="text-[10px] uppercase tracking-[0.7em] text-[#3D2B1F]/40 italic">
            Lalitpur • Nepal
          </p>
          <div className="w-16 h-[1px] bg-[#3D2B1F]/20" />
        </div>

      </div>
    </section>
  );
}