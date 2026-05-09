import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { CheckCircle2, Loader2, Calendar } from 'lucide-react';

export default function BookingPortal() {
  const [loading, setLoading] = React.useState(false);
  const [success, setSuccess] = React.useState(false);

  const [formData, setFormData] = React.useState({
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    service: 'Classic Manicure',
    date: '',
    time: '10:00'
  });

  const services = [
    'Classic Manicure',
    'Gel Polish Application',
    'Acrylic Extensions',
    'Nail Art (Artisan)',
    'Pedicure Luxe',
    'Bridal Nail Package'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await addDoc(collection(db, 'bookings'), {
        ...formData,
        date: `${formData.date}T${formData.time}:00`,
        status: 'pending',
        createdAt: serverTimestamp()
      });

      setSuccess(true);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="book" className="py-28 bg-[#F6F1EB] relative overflow-hidden">

      {/* background shape */}
      <div className="absolute right-[-120px] top-[20%] w-[350px] h-[350px] bg-[#EADFD5] rounded-full opacity-70" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">

        <div className="grid lg:grid-cols-12 gap-16 items-start">

          {/* LEFT */}
          <div className="lg:col-span-5">

            <span className="text-[10px] uppercase tracking-[0.6em] text-[#5A3E2B]/40">
              Reservations
            </span>

            <h2 className="mt-6 text-5xl md:text-7xl font-serif leading-[1.05] text-[#3D2B1F]">
              Experience <br />
              <span className="text-[#B08968] italic">Artistry</span>
            </h2>

            <p className="mt-8 text-[#5A3E2B]/80 text-lg leading-relaxed max-w-sm">
              A curated space where precision meets quiet luxury. No rush. No noise. Just craft.
            </p>

            {/* image block */}
            <div className="mt-10 relative overflow-hidden aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1560750588-73207b1ef5b8?q=80&w=2000&auto=format&fit=crop"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#F6F1EB]/30" />
            </div>

            <div className="mt-8 flex gap-4 items-start">
              <Calendar size={18} className="text-[#B08968] mt-1" />
              <p className="text-[10px] uppercase tracking-[0.5em] text-[#3D2B1F]/50 leading-relaxed">
                Bookings are confirmed after studio approval
              </p>
            </div>

          </div>

          {/* RIGHT */}
          <div className="lg:col-span-7">

            <div className="bg-[#F6F1EB]/60 backdrop-blur-md border border-[#3D2B1F]/10 p-10 lg:p-16 relative">

              {/* corner detail */}
              <div className="absolute top-0 right-0 w-20 h-20 border-t border-r border-[#B08968]/30" />

              <AnimatePresence mode="wait">
                {success ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="py-20 text-center"
                  >
                    <CheckCircle2 className="mx-auto text-[#B08968] mb-6" size={40} />
                    <h3 className="text-3xl font-serif text-[#3D2B1F] italic">
                      Request received
                    </h3>
                    <p className="mt-3 text-[#5A3E2B]/70">
                      We’ll reach out shortly.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-10">

                    {/* name + phone */}
                    <div className="grid md:grid-cols-2 gap-8">
                      <Input label="Full Name" value={formData.clientName} onChange={(v)=>setFormData({...formData, clientName:v})}/>
                      <Input label="Phone" value={formData.clientPhone} onChange={(v)=>setFormData({...formData, clientPhone:v})}/>
                    </div>

                    {/* service */}
                    <Select label="Service" value={formData.service} onChange={(v)=>setFormData({...formData, service:v})} options={services} />

                    {/* date + time */}
                    <div className="grid md:grid-cols-2 gap-8">
                      <Input label="Date" type="date" value={formData.date} onChange={(v)=>setFormData({...formData, date:v})}/>
                      <Select label="Time" value={formData.time} onChange={(v)=>setFormData({...formData, time:v})} options={['10:00','11:30','13:00','14:30','16:00']} />
                    </div>

                    <button
                      disabled={loading}
                      className="w-full bg-[#3D2B1F] text-white py-5 text-[11px] uppercase tracking-[0.4em] hover:bg-[#B08968] transition flex items-center justify-center gap-3"
                    >
                      {loading ? <Loader2 className="animate-spin" size={18}/> : "Request Session"}
                    </button>

                  </form>
                )}
              </AnimatePresence>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

/* tiny components for cleaner UI */
const Input = ({label, value, onChange, type="text"}) => (
  <div>
    <label className="text-[10px] uppercase tracking-[0.4em] text-[#3D2B1F]/40">
      {label}
    </label>
    <input
      type={type}
      value={value}
      onChange={(e)=>onChange(e.target.value)}
      className="mt-2 w-full bg-transparent border-b border-[#3D2B1F]/20 py-2 text-[#3D2B1F] outline-none focus:border-[#B08968]"
    />
  </div>
);

const Select = ({label, value, onChange, options}) => (
  <div>
    <label className="text-[10px] uppercase tracking-[0.4em] text-[#3D2B1F]/40">
      {label}
    </label>
    <select
      value={value}
      onChange={(e)=>onChange(e.target.value)}
      className="mt-2 w-full bg-transparent border-b border-[#3D2B1F]/20 py-2 text-[#3D2B1F] outline-none focus:border-[#B08968]"
    >
      {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
  </div>
);