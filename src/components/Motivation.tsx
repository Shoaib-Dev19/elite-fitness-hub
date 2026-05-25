import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const quotes = [
  "PAIN IS TEMPORARY, PRIDE IS FOREVER.",
  "LIMITS ARE ONLY TEMPORARY.",
  "YOUR ONLY LIMIT IS YOU.",
  "RISE AND GRIND EVERY DAY.",
  "DON'T STOP WHEN YOU'RE TIRED. STOP WHEN YOU'RE DONE."
];

const Motivation = () => {
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % quotes.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full py-24 min-h-screen flex items-center bg-white dark:bg-[#050505] font-sans overflow-hidden transition-colors duration-500">
      
      {/* 1. Background Image - Adaptive Opacity */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/image.jpg" 
          alt="Motivation Background"
          className="w-full h-full object-cover object-center opacity-30 dark:opacity-50 transition-opacity duration-500" 
        />
        {/* Gradients: Light mode mein white filters, Dark mode mein black filters */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/60 to-transparent dark:from-black/90 dark:via-black/60 dark:to-black/30 transition-all duration-500"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-white/50 dark:from-[#050505] dark:via-transparent dark:to-[#050505]/50 transition-all duration-500"></div>
      </div>

      {/* 2. Main Content Grid */}
      <div className="relative z-10 max-w-[1536px] mx-auto px-8 md:px-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* LEFT SIDE */}
          <div className="flex flex-col items-start text-left">
            
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-4 mb-4"
            >
              <div className="w-12 h-[2px] bg-red-600"></div>
              <span className="text-sm font-bold tracking-[0.3em] uppercase text-red-500 shadow-sm">
                Forging Legends
              </span>
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl md:text-6xl font-black uppercase leading-[1.1] tracking-tight text-gray-900 dark:text-white mb-6 transition-colors duration-500"
            >
              BE STRONG <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-800">
                STAY UNBROKEN
              </span>
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-gray-600 dark:text-gray-300 text-base md:text-lg font-medium leading-relaxed max-w-lg mb-10 transition-colors duration-500"
            >
              Your mind will quit a thousand times before your body does. Embrace the grind. Respect the struggle. Every rep you smash today builds the machine you’ll become tomorrow. Don’t settle for average. Break through.
            </motion.p>

            <motion.button 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-red-600 hover:bg-red-700 text-white px-10 py-4 rounded-full font-bold uppercase text-[13px] tracking-widest transition-all duration-300 shadow-[0_0_20px_rgba(220,38,38,0.3)] hover:shadow-[0_0_30px_rgba(220,38,38,0.5)] hover:-translate-y-1"
            >
              Start Your Transformation
            </motion.button>
          </div>

          {/* RIGHT SIDE: Glass Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center lg:justify-end"
          >
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-red-600/20 blur-[100px] rounded-full pointer-events-none z-0"></div>

            {/* Glass Card - Adjusted for Light/Dark */}
            <div className="relative z-10 w-full max-w-md bg-black/[0.03] dark:bg-white/[0.05] backdrop-blur-xl border border-black/10 dark:border-white/10 rounded-[2rem] p-10 md:p-14 shadow-2xl flex flex-col items-center justify-center min-h-[400px] text-center transition-all duration-500">
              
              <div className="mb-8">
                <svg className="w-10 h-10 text-red-500 opacity-60" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              <div className="h-[120px] flex items-center justify-center w-full">
                <AnimatePresence mode="wait">
                  <motion.h3
                    key={quoteIndex}
                    initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -20, filter: 'blur(4px)' }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="text-2xl md:text-3xl font-black uppercase tracking-wide text-gray-900 dark:text-white leading-tight drop-shadow-md transition-colors duration-500"
                  >
                    {quotes[quoteIndex]}
                  </motion.h3>
                </AnimatePresence>
              </div>

              {/* Slider Dots */}
              <div className="absolute bottom-10 flex gap-2">
                {quotes.map((_, idx) => (
                  <div 
                    key={idx} 
                    className={`h-1.5 rounded-full transition-all duration-500 ${idx === quoteIndex ? 'w-8 bg-red-500' : 'w-2 bg-black/20 dark:bg-white/30'}`}
                  />
                ))}
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Motivation;