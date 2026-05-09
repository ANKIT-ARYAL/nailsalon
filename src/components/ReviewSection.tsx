
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const REVIEWS = [
  {
    name: 'Maha Devi Rana Magar',
    comment: 'I am very happy that I joined Kashvi Nails. The teachers are very professional and patient. They explain each step properly and give personal attention to every student. The environment is clean and positive.',
    rating: 5
  },
  {
    name: 'Deepika Magar',
    comment: 'Amazing experience! The staff was friendly, and my pink nails look clean, classy, and gorgeous. Super satisfied with the result—the color came out exactly how I wanted.',
    rating: 5
  },
  {
    name: 'Om Rana',
    comment: 'Absolutely loved the nail service. The work was clean, detailed, and long-lasting. Super friendly environment and very professional. Highly recommended!',
    rating: 5
  },
];

export default function ReviewSection() {
  return (
    <section id="reviews" className="py-28 bg-[#F6F1EB] relative overflow-hidden">

      {/* background shape */}
      <div className="absolute right-[-120px] top-[10%] w-[350px] h-[350px] bg-[#EADFD5] rounded-full opacity-70" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">

        {/* HEADER */}
        <div className="grid md:grid-cols-12 gap-10 mb-24 items-end">

          <div className="md:col-span-7">
            <span className="text-[10px] uppercase tracking-[0.6em] text-[#5A3E2B]/40 block mb-6">
              Student & Client Voices
            </span>

            <h2 className="text-5xl md:text-7xl font-serif leading-[1] text-[#3D2B1F]">
              Kind <br />
              <span className="italic text-[#B08968]">
                Expressions.
              </span>
            </h2>
          </div>

          <div className="md:col-span-5 text-right hidden md:block">
            <p className="text-sm text-[#3D2B1F]/60 max-w-sm ml-auto leading-relaxed">
              Real experiences from students and clients who trusted our craft.
              No filters. No exaggeration.
            </p>
          </div>
        </div>

        {/* TESTIMONIAL LAYOUT (broken grid on purpose) */}
        <div className="grid md:grid-cols-12 gap-6">

          {REVIEWS.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className={`
                relative bg-[#EADFD5] p-8 group
                ${idx === 0 ? "md:col-span-7" : ""}
                ${idx === 1 ? "md:col-span-5" : ""}
                ${idx === 2 ? "md:col-span-4" : ""}
                ${idx === 3 ? "md:col-span-4" : ""}
                ${idx === 4 ? "md:col-span-4" : ""}
                ${idx === 5 ? "md:col-span-12" : ""}
              `}
            >

              {/* Quote icon */}
              <Quote className="text-[#B08968]/30 mb-6" size={32} strokeWidth={1} />

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={10}
                    fill="#3D2B1F"
                    className="opacity-20 group-hover:opacity-50 transition"
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-[#3D2B1F] font-serif italic text-lg leading-[1.7] mb-8">
                “{review.comment}”
              </p>

              {/* Footer */}
              <div className="flex items-center gap-4">
                <div className="w-10 h-[1px] bg-[#B08968]/40 group-hover:w-16 transition-all duration-500" />
                <h4 className="text-[10px] uppercase tracking-[0.4em] text-[#3D2B1F]/60">
                  {review.name}
                </h4>
              </div>

            </motion.div>
          ))}

        </div>

        {/* FOOTER SIGNATURE */}
        <div className="mt-28 flex justify-center items-center gap-8">
          <div className="w-16 h-[1px] bg-[#3D2B1F]/20" />
          <p className="text-[10px] uppercase tracking-[0.7em] text-[#3D2B1F]/40 italic">
            Kashvi Nails • Lalitpur
          </p>
          <div className="w-16 h-[1px] bg-[#3D2B1F]/20" />
        </div>

      </div>
    </section>
  );
}