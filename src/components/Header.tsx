import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Home, GraduationCap, Image, Send } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const controlNavbar = () => {
      const currentScrollY = window.scrollY;

      setIsScrolled(currentScrollY > 50);

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', controlNavbar);
    return () => window.removeEventListener('scroll', controlNavbar);
  }, [lastScrollY]);

  const navItems = [
    { name: 'About', href: '#about', icon: GraduationCap },
    { name: 'Services', href: '#services', icon: Image },
    { name: 'Book Now', href: '#book', primary: true, icon: Send },
  ];

  return (
    <>
      {/* DESKTOP */}
      <header
        className={cn(
          "fixed top-0 left-0 w-full z-[100] transition-all duration-500 hidden md:block",
          isScrolled
            ? "bg-[#F6F1EB]/90 backdrop-blur-md py-4"
            : "bg-transparent py-8"
        )}
      >
        <div className="max-w-7xl mx-auto px-12 flex justify-between items-center">

          {/* Logo */}
          <a href="#" className="flex flex-col leading-none group">
            <img src='/logo.jpg' alt='Kashvi Nails Logo' className="w-auto h-32 object-cover mb-1 rounded-full" />
            
          </a>

          {/* Nav */}
          <nav className="flex items-center gap-12">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={cn(
                  " ml-10 text-[13px] uppercase tracking-[0.3em] transition-all",
                  item.primary
                    ? "border border-[#5A3E2B] px-6 py-3 text-white bg-[#62381c] hover:scale-110 transition-all"
                    : "text-[#562200e0] hover:text-[#5A3E2B] hover:scale-110"
                )}
              >
                {item.name}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* MOBILE TOP */}
      <motion.div
        animate={{ y: isVisible ? 0 : -100 }}
        transition={{ duration: 0.4 }}
        className="fixed top-0 left-0 w-full p-5 z-[100] md:hidden bg-[#F6F1EB]/80 backdrop-blur-sm"
      >
        <h1 className="text-xl font-serif text-[#5A3E2B]">
          Kashvi <span className="text-[#B08968]">Nails</span>
        </h1>
      </motion.div>

      {/* MOBILE DOCK */}
      <motion.nav
        animate={{ y: isVisible || isOpen ? 0 : 120 }}
        transition={{ duration: 0.4 }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] max-w-[420px] z-[100] md:hidden"
      >
        <div className="bg-[#5A3E2B] rounded-full px-2 py-2 shadow-xl flex justify-between items-center">

          <a href="#home" className="p-4 text-white/60 hover:text-white">
            <Home size={20} />
          </a>

          {navItems.filter(i => !i.primary).map((item) => (
            <a key={item.name} href={item.href} className="p-4 text-white/60 hover:text-white">
              <item.icon size={20} />
            </a>
          ))}

          {/* CTA */}
          <a
            href="#book"
            className="bg-white text-[#5A3E2B] p-4 rounded-full"
          >
            <Send size={20} />
          </a>

          <button onClick={() => setIsOpen(!isOpen)} className="p-4 text-white/60">
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      {/* FULLSCREEN MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#F6F1EB] z-[90] flex flex-col justify-center items-center md:hidden"
          >
            <div className="flex flex-col gap-10 text-center">
              {navItems.map((item, i) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="text-4xl font-serif text-[#5A3E2B]"
                >
                  {item.name}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}