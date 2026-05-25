import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

const openingHours = [
  { day: "Monday", time: "07:00 AM - 11:00 PM" },
  { day: "Tuesday", time: "07:00 AM - 11:00 PM" },
  { day: "Wednesday", time: "07:00 AM - 11:00 PM" },
  { day: "Thursday", time: "07:00 AM - 11:00 PM" },
  { day: "Friday", time: "07:00 AM - 11:00 PM" },
  { day: "Saturday", time: "07:00 AM - 09:30 PM" },
  { day: "Sunday", time: "Closed", isClosed: true },
];

// Staggered Animation variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const rowVariants: Variants = {
  hidden: { opacity: 0, x: 20 },
  show: { opacity: 1, x: 0, transition: { duration: 0.4 } }
};

const LocationHours = () => {
  return (
    <section className="relative w-full bg-white dark:bg-[#050505] py-24 overflow-hidden font-sans text-gray-900 dark:text-white transition-colors duration-500">
      
      {/* Background Ambience / Glows - Adjusted for themes */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-red-600/5 dark:bg-red-600/10 blur-[150px] rounded-full pointer-events-none z-0 -translate-y-1/2 transition-opacity"></div>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-red-900/5 dark:bg-red-900/10 blur-[150px] rounded-full pointer-events-none z-0 transition-opacity"></div>

      <div className="relative z-10 max-w-[1536px] w-full mx-auto px-6 md:px-12 lg:px-20">
        
        {/* ================= TOP: Section Header ================= */}
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <div className="w-12 h-[2px] bg-red-600"></div>
            <span className="text-sm font-bold tracking-[0.3em] uppercase text-red-600 dark:text-red-500">
              Find Us
            </span>
            <div className="w-12 h-[2px] bg-red-600"></div>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight text-gray-900 dark:text-white transition-colors"
          >
            LOCATION & <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-800">HOURS</span>
          </motion.h2>
        </div>

        {/* ================= BOTTOM: 2-Column Grid ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* LEFT SIDE: Modern Interactive Map */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 relative w-full h-[400px] lg:h-full min-h-[450px] rounded-3xl overflow-hidden border border-black/5 dark:border-white/10 shadow-2xl group bg-gray-100 dark:bg-[#0a0a0a] transition-colors"
          >
            {/* Map Overlay - Adaptive for Light/Dark */}
            <div className="absolute inset-0 bg-white/40 dark:bg-[#050505]/40 mix-blend-color z-10 pointer-events-none group-hover:opacity-0 transition-opacity duration-700"></div>
            
            {/* Embedded Google Map */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57591.73703577749!2d68.32688849405624!3d25.388554907106437!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x394c70f6d444f3c3%3A0xc513ee110ca67340!2sLatifabad%2C%20Hyderabad%2C%20Sindh%2C%20Pakistan!5e0!3m2!1sen!2s!4v1715360000000!5m2!1sen!2s" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale-[80%] opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 ease-in-out"
            ></iframe>

            {/* Floating Address Card - Glassmorphism update */}
            <div className="absolute bottom-6 left-6 right-6 lg:right-auto z-20 bg-white/80 dark:bg-black/80 backdrop-blur-md border border-black/10 dark:border-white/10 p-5 rounded-2xl flex items-start gap-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 shadow-xl">
              <div className="bg-red-600/20 p-3 rounded-full text-red-600 dark:text-red-500 shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
              </div>
              <div>
                <h4 className="text-gray-900 dark:text-white font-black uppercase tracking-wider text-sm mb-1 transition-colors">Elite Fitness Gym</h4>
                <p className="text-gray-600 dark:text-gray-400 text-xs font-medium leading-relaxed transition-colors">
                  Latifabad Unit 7, Hyderabad,<br /> Sindh, Pakistan
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Opening Hours Glassmorphism Card */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5 bg-black/[0.02] dark:bg-white/[0.02] backdrop-blur-2xl border border-black/10 dark:border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl flex flex-col transition-colors"
          >
            <div className="flex items-center gap-4 mb-8">
              <svg className="w-8 h-8 text-red-600 dark:text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <h3 className="text-2xl md:text-3xl font-black uppercase tracking-widest text-gray-900 dark:text-white transition-colors">
                Opening Hours
              </h3>
            </div>

            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="flex flex-col gap-2 flex-1 justify-center"
            >
              {openingHours.map((item, index) => (
                <motion.div 
                  key={index}
                  variants={rowVariants}
                  className="flex items-center justify-between py-4 border-b border-black/5 dark:border-white/5 hover:bg-black/[0.03] dark:hover:bg-white/[0.03] px-4 rounded-lg transition-all group"
                >
                  <span className="text-sm md:text-base font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                    {item.day}
                  </span>
                  
                  {item.isClosed ? (
                    <span className="text-sm md:text-base font-black text-red-600 dark:text-red-500 uppercase tracking-widest bg-red-600/10 px-4 py-1 rounded-full border border-red-600/20 transition-colors">
                      {item.time}
                    </span>
                  ) : (
                    <span className="text-sm md:text-base font-bold text-gray-900 dark:text-white tracking-wider transition-colors">
                      {item.time}
                    </span>
                  )}
                </motion.div>
              ))}
            </motion.div>
            
            {/* Quick Contact Accent */}
            <div className="mt-8 pt-8 border-t border-black/10 dark:border-white/10 text-center transition-colors">
              <p className="text-gray-400 dark:text-gray-500 text-xs font-bold uppercase tracking-widest mb-2 transition-colors">Got a question?</p>
              <a href="tel:+923000000000" className="text-xl font-black text-gray-900 dark:text-white hover:text-red-600 dark:hover:text-red-500 transition-colors tracking-widest">
                +92 300 1234567
              </a>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default LocationHours;