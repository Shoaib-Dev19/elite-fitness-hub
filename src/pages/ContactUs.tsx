import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, Phone, MapPin, Send, User, 
  BookOpen, CheckCircle, Clock, Building2 
} from 'lucide-react';
import type { Variants } from 'framer-motion';

// Branches Data
const branches = [
  {
    name: "HYDERABAD MAIN",
    address: "Latifabad Unit 7, Near Board Office, Hyderabad",
    phone: "+92 22 1234567",
    hours: "07:00 AM - 11:00 PM",
    facilities: ["Elite Gym", "MMA Cage", "Yoga Studio", "VIP Lounge"]
  },
  {
    name: "QASIMABAD WING",
    address: "Main Wadhu Wah Road, Qasimabad, Hyderabad",
    phone: "+92 22 7654321",
    hours: "06:00 AM - 10:00 PM",
    facilities: ["Crossfit Arena", "Swimming Pool", "Cardio Zone"]
  },
  {
    name: "SADDAR ELITE",
    address: "Cantonment Area, Near Saddar Market, Hyderabad",
    phone: "+92 22 9988776",
    hours: "08:00 AM - 12:00 AM",
    facilities: ["Powerlifting Rack", "Sauna", "Juice Bar"]
  }
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const ContactUs = () => {
  const [activeForm, setActiveForm] = useState<'contact' | 'admission'>('contact');

  return (
    <div className="bg-white dark:bg-[#050505] transition-colors duration-500">
      
      {/* 1. Sub-Hero Section */}
      <section className="relative w-full h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="" 
            className="w-full h-full object-cover opacity-20 dark:opacity-40 grayscale"
            alt="Contact bg"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#050505] via-transparent to-transparent"></div>
        </div>
        <div className="relative z-10 text-center px-6">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-1 bg-red-600"></div>
            <span className="text-sm font-black tracking-[0.4em] uppercase text-red-600">Get In Touch</span>
            <div className="w-12 h-1 bg-red-600"></div>
          </motion.div>
          <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-gray-900 dark:text-white leading-none">
            CONTACT <span className="text-red-600">ELITE</span>
          </h1>
        </div>
      </section>

      {/* 2. Main Content: Branches & Forms */}
      <section className="max-w-[1400px] mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* LEFT: Detailed Branches List (Spans 5 cols) */}
          <div className="lg:col-span-5 space-y-12">
            <div>
              <h2 className="text-3xl font-black uppercase text-gray-900 dark:text-white mb-8 border-l-4 border-red-600 pl-6">
                OUR <span className="text-red-600">BRANCHES</span>
              </h2>
              <div className="space-y-6">
                {branches.map((branch, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ x: 10 }}
                    className="p-8 bg-black/[0.02] dark:bg-white/[0.02] border border-black/10 dark:border-white/10 rounded-[2rem] shadow-xl group transition-all"
                  >
                    <h3 className="text-xl font-black text-red-600 mb-4 flex items-center gap-3">
                      <Building2 size={20} /> {branch.name}
                    </h3>
                    <div className="space-y-3 text-sm font-medium text-gray-600 dark:text-gray-400">
                      <p className="flex items-start gap-3"><MapPin size={16} className="text-red-600 shrink-0" /> {branch.address}</p>
                      <p className="flex items-center gap-3"><Phone size={16} className="text-red-600 shrink-0" /> {branch.phone}</p>
                      <p className="flex items-center gap-3"><Clock size={16} className="text-red-600 shrink-0" /> {branch.hours}</p>
                    </div>
                    <div className="mt-6 pt-6 border-t border-black/5 dark:border-white/5 flex flex-wrap gap-2">
                      {branch.facilities.map((f, idx) => (
                        <span key={idx} className="text-[9px] font-black uppercase tracking-tighter bg-red-600/10 text-red-600 px-3 py-1 rounded-full">
                          {f}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Tabbed Forms (Spans 7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-[#0a0a0a] border border-black/10 dark:border-white/10 rounded-[3rem] shadow-2xl p-8 md:p-12">
              
              {/* Form Switcher */}
              <div className="flex bg-black/5 dark:bg-black/40 p-2 rounded-2xl mb-12 max-w-md mx-auto lg:mx-0">
                <button 
                  onClick={() => setActiveForm('contact')}
                  className={`flex-1 py-3 rounded-xl font-black uppercase text-xs tracking-widest transition-all ${activeForm === 'contact' ? 'bg-red-600 text-white shadow-lg' : 'text-gray-500'}`}
                >
                  Contact Us
                </button>
                <button 
                  onClick={() => setActiveForm('admission')}
                  className={`flex-1 py-3 rounded-xl font-black uppercase text-xs tracking-widest transition-all ${activeForm === 'admission' ? 'bg-red-600 text-white shadow-lg' : 'text-gray-500'}`}
                >
                  Admission
                </button>
              </div>

              <AnimatePresence mode="wait">
                {activeForm === 'contact' ? (
                  <motion.form 
                    key="contact" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-4">Full Name</label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 text-red-600" size={18} />
                          <input type="text" placeholder="SHOBI DEVELOPER" className="w-full bg-black/5 dark:bg-white/[0.03] border border-black/10 dark:border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:outline-none focus:border-red-600 transition-colors" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-4">Email Address</label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-red-600" size={18} />
                          <input type="email" placeholder="INFO@ELITE.COM" className="w-full bg-black/5 dark:bg-white/[0.03] border border-black/10 dark:border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:outline-none focus:border-red-600 transition-colors" />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-4">Message</label>
                      <textarea rows={5} placeholder="TELL US ANYTHING..." className="w-full bg-black/5 dark:bg-white/[0.03] border border-black/10 dark:border-white/10 rounded-3xl py-4 px-6 text-sm font-bold focus:outline-none focus:border-red-600 transition-colors resize-none"></textarea>
                    </div>
                    <button className="w-full bg-red-600 text-white py-5 rounded-2xl font-black uppercase text-xs tracking-[0.3em] shadow-xl shadow-red-600/20 hover:bg-black dark:hover:bg-white dark:hover:text-black transition-all flex items-center justify-center gap-3 group">
                      Send Message <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </button>
                  </motion.form>
                ) : (
                  <motion.form 
                    key="admission" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="p-6 bg-red-600/10 border border-red-600/20 rounded-2xl mb-8">
                      <p className="text-xs font-bold text-red-600 flex items-center gap-2"><CheckCircle size={14}/> Secure your slot in the next intake cycle (June 2026).</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <input type="text" placeholder="FULL NAME" className="w-full bg-black/5 dark:bg-white/[0.03] border border-black/10 dark:border-white/10 rounded-2xl py-4 px-6 text-sm font-bold focus:outline-none focus:border-red-600 transition-colors" />
                      <input type="tel" placeholder="PHONE NUMBER" className="w-full bg-black/5 dark:bg-white/[0.03] border border-black/10 dark:border-white/10 rounded-2xl py-4 px-6 text-sm font-bold focus:outline-none focus:border-red-600 transition-colors" />
                    </div>
                    <select className="w-full bg-black/5 dark:bg-white/[0.03] border border-black/10 dark:border-white/10 rounded-2xl py-4 px-6 text-sm font-black uppercase text-gray-500 focus:outline-none focus:border-red-600 appearance-none">
                      <option>SELECT PROGRAM</option>
                      <option>X-FORCE CERTIFICATION</option>
                      <option>MMA COMBAT TRAINING</option>
                      <option>YOGA MASTERCLASS</option>
                    </select>
                    <select className="w-full bg-black/5 dark:bg-white/[0.03] border border-black/10 dark:border-white/10 rounded-2xl py-4 px-6 text-sm font-black uppercase text-gray-500 focus:outline-none focus:border-red-600 appearance-none">
                      <option>SELECT PREFERRED BRANCH</option>
                      <option>HYDERABAD MAIN</option>
                      <option>QASIMABAD WING</option>
                      <option>SADDAR ELITE</option>
                    </select>
                    <button className="w-full bg-red-600 text-white py-5 rounded-2xl font-black uppercase text-xs tracking-[0.3em] shadow-xl shadow-red-600/20 hover:bg-black dark:hover:bg-white dark:hover:text-black transition-all flex items-center justify-center gap-3 group">
                      Apply For Admission <BookOpen size={16} />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Detailed Map Accent */}
      <section className="w-full h-[400px] grayscale hover:grayscale-0 transition-all duration-1000 border-y border-black/10 dark:border-white/10">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57591.73703577749!2d68.32688849405624!3d25.388554907106437!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x394c70f6d444f3c3%3A0xc513ee110ca67340!2sLatifabad%2C%20Hyderabad%2C%20Sindh%2C%20Pakistan!5e0!3m2!1sen!2s!4v1715360000000!5m2!1sen!2s" 
          width="100%" height="100%" style={{ border: 0 }} allowFullScreen={true} loading="lazy"
        ></iframe>
      </section>

    </div>
  );
};

export default ContactUs;