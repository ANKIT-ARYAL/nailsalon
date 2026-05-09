import React from 'react';
import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';
import { cn } from '../lib/utils';

const galleryItems = [
  { 
    id: 1, 
    title: 'Precision Sculpting', 
    category: 'Master Class', 
    image: 'https://m.media-amazon.com/images/I/619a+5CEwVL._AC_UF350,350_QL80_.jpg' 
  },
  { 
    id: 2, 
    title: 'Minimalist Ivory', 
    category: 'High Fashion', 
    image: 'https://www.instyle.com/thmb/0-9OODxQxAJEwiQ9HvHoU29uMFs=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/winterwhite-2329d07b2f834cb8ac1c085958d38808.jpg' 
  },
  { 
    id: 3, 
    title: 'Chrome Artistry', 
    category: 'Technique', 
    image: 'https://images.unsplash.com/photo-1604654894611-6973b376cbde?q=80&w=1200&auto=format&fit=crop' 
  },
  { 
    id: 4, 
    title: 'Bridal Perfection', 
    category: 'Wedding', 
    image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?q=80&w=1200&auto=format&fit=crop' 
  },
  { 
    id: 5, 
    title: 'Editorial Mauve', 
    category: 'Artistry', 
    image: 'https://www.byrdie.com/thmb/3t9HTgJd-TTV5Y5Wwee-1t0m8bA=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/goodasgold-35f63c7d0628482eb061da36a1267de9.png' 
  },
  { 
    id: 6, 
    title: 'Luxe Onyx', 
    category: 'Salon Ready', 
    image: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?q=80&w=1200&auto=format&fit=crop' 
  },
];

export default function Gallery() {
  return (
    <section id="portfolio" className="py-24 bg-[#F6F1EB] relative overflow-hidden">
      {/* subtle background shape */}
      <div className="absolute top-[-100px] right-[-100px] w-[400px] h-[400px] bg-[#EADFD5] rounded-full opacity-60" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* HEADER */}
        <div className="grid md:grid-cols-2 gap-12 items-end mb-28">
          
          <div>
            <span className="text-[10px] uppercase tracking-[0.6em] text-[#5A3E2B]/40 block mb-6">
              Gallery Showcase
            </span>

            <h2 className="text-5xl md:text-7xl font-serif leading-[1] text-[#3D2B1F]">
              The Art of the <br />
              <span className="italic text-[#B08968]">Canvas</span>
            </h2>
          </div>

          <div className="flex md:justify-end">
            <a 
              href="https://www.instagram.com/nailcanvasthenailschool/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full border border-[#3D2B1F]/20 flex items-center justify-center transition-all duration-300 group-hover:bg-[#B08968] group-hover:border-[#B08968]">
                <Instagram size={14} className="transition-colors group-hover:text-white" />
              </div>

              <span className="text-[10px] uppercase tracking-[0.4em] text-[#3D2B1F]">
                Live Showcase
              </span>
            </a>
          </div>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {galleryItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.08 }}
              className={cn(
                "group relative overflow-hidden bg-[#EADFD5]",
                "shadow-sm hover:shadow-xl transition-all duration-500",
                idx === 0 ? "md:col-span-7 aspect-[16/10]" : 
                idx === 1 ? "md:col-span-5 aspect-[4/5]" :
                idx === 2 ? "md:col-span-4 aspect-square" :
                idx === 3 ? "md:col-span-4 aspect-square -mt-12" :
                idx === 4 ? "md:col-span-4 aspect-square" :
                "md:col-span-12 h-[350px]"
              )}
            >
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-105"
              />

              {/* overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#3D2B1F]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />

              {/* caption */}
              <div className="absolute bottom-0 p-6 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <p className="text-[9px] uppercase tracking-[0.4em] text-white/70 mb-2">
                  {item.category}
                </p>
                <h4 className="text-xl font-serif italic text-white">
                  {item.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>

        {/* FOOTER */}
        <div className="mt-24 flex justify-center">
          <div className="flex items-center gap-8">
            <div className="w-16 h-[1px] bg-[#3D2B1F]/20" />
            <p className="text-[10px] uppercase tracking-[0.6em] text-[#3D2B1F]/40 italic">
              Cultivating Professional Artistry
            </p>
            <div className="w-16 h-[1px] bg-[#3D2B1F]/20" />
          </div>
        </div>
      </div>
    </section>
  );
}