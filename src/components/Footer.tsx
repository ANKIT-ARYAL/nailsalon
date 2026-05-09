import React from 'react';
import { Instagram, MapPin, Phone, Facebook, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="pt-28 pb-14 bg-[#F6F1EB] relative overflow-hidden">

      {/* subtle background shape */}
      <div className="absolute bottom-[-120px] right-[-120px] w-[300px] h-[300px] bg-[#EADFD5] rounded-full opacity-70" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 pb-20">

          {/* BRAND (make it dominant) */}
          <div className="lg:col-span-6">
            <h2 className="text-6xl font-serif leading-[0.9] text-[#3D2B1F]">
              Kashvi <br />
              <span className="italic text-[#B08968]">Nails</span>
            </h2>

            <p className="mt-8 text-[#5A3E2B]/80 text-sm leading-relaxed max-w-md">
              A studio where precision meets restraint. We don’t rush beauty — we refine it until it feels right.
            </p>

            {/* socials */}
            <div className="flex gap-5 mt-10">
              <a className="w-11 h-11 rounded-full border border-[#3D2B1F]/20 flex items-center justify-center text-[#3D2B1F]/60 hover:bg-[#3D2B1F] hover:text-white transition">
                <Instagram size={15} />
              </a>

              <a className="w-11 h-11 rounded-full border border-[#3D2B1F]/20 flex items-center justify-center text-[#3D2B1F]/60 hover:bg-[#3D2B1F] hover:text-white transition">
                <Facebook size={15} />
              </a>
            </div>
          </div>

          {/* CONTACT */}
          <div className="lg:col-span-3">
            <h4 className="text-[10px] uppercase tracking-[0.6em] text-[#5A3E2B]/40 mb-8">
              Studio
            </h4>

            <div className="space-y-6 text-[#5A3E2B]/80 text-sm">
              <div className="flex gap-3">
                <MapPin size={14} className="mt-1 text-[#B08968]" />
                <p>Sanepa, Lalitpur<br />Nepal</p>
              </div>

              <div className="flex gap-3">
                <Phone size={14} className="text-[#B08968]" />
                <p className="tracking-wide">+977 9714040818</p>
              </div>
            </div>
          </div>

          {/* HOURS (less important visually) */}
          <div className="lg:col-span-3 opacity-80">
            <h4 className="text-[10px] uppercase tracking-[0.6em] text-[#5A3E2B]/40 mb-8">
              Hours
            </h4>

            <p className="text-sm text-[#5A3E2B]/80">
              Mon — Sun <br />
              <span className="italic font-serif">10:00 — 19:00</span>
            </p>
          </div>

        </div>

        {/* DIVIDER (softer, not harsh) */}
        <div className="h-[1px] bg-gradient-to-r from-transparent via-[#3D2B1F]/10 to-transparent" />

        {/* BOTTOM */}
        <div className="pt-10 flex flex-col md:flex-row justify-between items-center gap-6">

          <p className="text-[10px] uppercase tracking-[0.5em] text-[#3D2B1F]/30">
            © {new Date().getFullYear()} Kashvi Nails • Lalitpur
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-[#3D2B1F]/50 hover:text-[#B08968] transition"
          >
            Back to Top
            <span className="w-8 h-8 rounded-full border border-[#3D2B1F]/10 flex items-center justify-center">
              <ArrowUp size={12} />
            </span>
          </button>

        </div>

      </div>
    </footer>
  );
}