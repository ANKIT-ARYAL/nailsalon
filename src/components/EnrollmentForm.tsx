import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { ClassTier } from '../types';
import { CheckCircle2, Loader2 } from 'lucide-react';

export default function EnrollmentForm() {
  const [loading, setLoading] = React.useState(false);
  const [success, setSuccess] = React.useState(false);
  const [formData, setFormData] = React.useState({
    studentName: '',
    studentEmail: '',
    studentPhone: '',
    selectedClass: ClassTier.BASIC,
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addDoc(collection(db, 'enrollments'), {
        ...formData,
        status: 'received',
        createdAt: serverTimestamp()
      });
      setSuccess(true);
    } catch (error) {
      console.error("Enrollment error:", error);
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { id: '01', title: 'Intent', desc: 'Digital submission of creative goals' },
    { id: '02', title: 'Portfolio', desc: 'Review of existing artistic works' },
    { id: '03', title: 'Interview', desc: 'Final academy vision alignment' }
  ];

  return (
    <section id="enroll" className="py-16 bg-[#FFFDFB]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          
          {/* Information Side */}
          <div className="lg:col-span-5">
            <span className="text-[10px] uppercase tracking-[0.5em] text-[#3D2B1F]/40 font-bold block mb-6">
              Admissions
            </span>
            <h2 className="text-6xl lg:text-7xl font-serif leading-[0.9] text-[#3D2B1F] mb-12">
              Join the <br />
              <span className="italic text-brand-rose/80">Academy.</span>
            </h2>
            
            <p className="text-[#5C4B40] font-light text-lg leading-relaxed mb-16 max-w-sm">
              Winter intake is now open. We seek individuals with a relentless drive for technical perfection and creative soul.
            </p>

            <div className="space-y-12 relative">
              {/* Vertical Connector Line */}
              <div className="absolute left-[7px] top-2 bottom-2 w-[1px] bg-[#3D2B1F]/10" />
              
              {steps.map((step) => (
                <div key={step.id} className="relative pl-10">
                  <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full bg-[#FFFDFB] border border-brand-rose" />
                  <span className="text-[10px] font-serif italic text-brand-rose/60 block mb-1">{step.id}</span>
                  <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#3D2B1F] mb-1">{step.title}</h4>
                  <p className="text-xs text-[#5C4B40] font-light tracking-wide">{step.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-20 overflow-hidden aspect-square lg:aspect-[4/3] bg-[#F8E7E4]">
              <img 
                src="https://cdn.shopify.com/s/files/1/1520/2544/files/floral-nail-art-on-a-black-background-create-create-create-create-earlier-date-short-nails-art-ideas-abstract-nail-art-ideas-summer-nail-designs-summer-nail-designs-french-tips-short_600x600.jpg?v=1746213529" 
                alt="Detailed nail artistry" 
                className="w-full h-full object-cover grayscale-[20%] hover:scale-105 transition-transform duration-[2s]"
              />
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7 bg-[#F8E7E4]/30 p-10 lg:p-20 border border-[#3D2B1F]/5 relative">
            <div className="absolute top-0 left-0 w-20 h-[1px] bg-brand-rose/30" />
            
            <AnimatePresence mode="wait">
              {success ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center text-center py-24"
                >
                  <div className="w-20 h-20 rounded-full border border-brand-rose flex items-center justify-center mb-8">
                    <CheckCircle2 className="text-brand-rose" size={32} strokeWidth={1} />
                  </div>
                  <h3 className="text-3xl font-serif italic text-[#3D2B1F] mb-4">Application Sent.</h3>
                  <p className="text-[#5C4B40] font-light">The admissions board will review your profile.</p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={handleSubmit}
                  className="space-y-12"
                >
                  <div className="flex flex-col space-y-3">
                    <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#3D2B1F]/40">Applicant Name</label>
                    <input 
                      required
                      type="text"
                      placeholder="Full Name"
                      className="bg-transparent border-b border-[#3D2B1F]/10 py-3 focus:border-brand-rose transition-colors outline-none font-serif italic text-xl"
                      value={formData.studentName}
                      onChange={e => setFormData({...formData, studentName: e.target.value})}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="flex flex-col space-y-3">
                      <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#3D2B1F]/40">Email Address</label>
                      <input 
                        required
                        type="email"
                        placeholder="hello@example.com"
                        className="bg-transparent border-b border-[#3D2B1F]/10 py-3 focus:border-brand-rose transition-colors outline-none text-sm tracking-widest"
                        value={formData.studentEmail}
                        onChange={e => setFormData({...formData, studentEmail: e.target.value})}
                      />
                    </div>
                    <div className="flex flex-col space-y-3">
                      <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#3D2B1F]/40">Phone</label>
                      <input 
                        required
                        type="tel"
                        placeholder="+977"
                        className="bg-transparent border-b border-[#3D2B1F]/10 py-3 focus:border-brand-rose transition-colors outline-none text-sm tracking-widest"
                        value={formData.studentPhone}
                        onChange={e => setFormData({...formData, studentPhone: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col space-y-3">
                    <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#3D2B1F]/40">Course Selection</label>
                    <select 
                      className="bg-transparent border-b border-[#3D2B1F]/10 py-3 focus:border-brand-rose transition-colors outline-none font-serif italic text-xl appearance-none cursor-pointer"
                      value={formData.selectedClass}
                      onChange={e => setFormData({...formData, selectedClass: e.target.value as ClassTier})}
                    >
                      <option value={ClassTier.BASIC}>Fundamental Academy</option>
                      <option value={ClassTier.PROFESSIONAL}>Artisan Specialist</option>
                      <option value={ClassTier.MASTER}>Visionary Master</option>
                    </select>
                  </div>

                  <div className="flex flex-col space-y-3">
                    <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#3D2B1F]/40">Artistic Vision</label>
                    <textarea 
                      rows={2}
                      placeholder="Briefly describe your goals..."
                      className="bg-transparent border-b border-[#3D2B1F]/10 py-3 focus:border-brand-rose transition-colors outline-none font-light italic text-lg resize-none"
                      value={formData.message}
                      onChange={e => setFormData({...formData, message: e.target.value})}
                    />
                  </div>

                  <button 
                    disabled={loading}
                    type="submit"
                    className="w-full bg-[#3D2B1F] text-white py-6 text-[11px] uppercase tracking-[0.4em] font-bold hover:bg-brand-rose transition-all flex items-center justify-center"
                  >
                    {loading ? <Loader2 className="animate-spin" size={20} /> : "Submit Intent"}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}