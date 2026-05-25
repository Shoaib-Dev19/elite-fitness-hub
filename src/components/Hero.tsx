import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const words = ["STRONG", "ELITE", "FEARLESS", "UNSTOPPABLE"];

const Hero = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-screen bg-white dark:bg-black overflow-hidden font-sans text-gray-900 dark:text-white transition-colors duration-500">
      
      {/* 1. Background Video - Light mode mein opacity 40% rakhi hai taake nazar aaye */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline 
        className="absolute top-0 left-0 w-full h-full object-cover z-0 opacity-40 dark:opacity-80 transition-opacity duration-500"
      >
        <source src="/src/assets/hero-video.mp4" type="video/mp4" />
      </video>

      {/* 2. Overlays - Inhe light mode mein 'transparent' rakha hai taake video clear dikhe */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/60 via-white/20 to-transparent dark:from-black dark:via-black/60 dark:to-transparent z-10 transition-all duration-500"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-white/10 dark:from-black dark:via-transparent dark:to-black/40 z-10 transition-all duration-500"></div>

      {/* 3. Social Sidebar */}
      <div className="absolute left-10 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-8 text-sm font-bold text-gray-500 dark:text-gray-400">
        {['f', 't', 'G+', 'ig'].map((social, i) => (
          <a key={i} href="#" className="hover:text-red-600 transition-colors hover:scale-110 transform uppercase">{social}</a>
        ))}
        <div className="w-[1px] h-20 bg-gray-300 dark:bg-gray-600/50 mx-auto mt-4"></div>
      </div>

      {/* 4. Main Hero Content */}
      <div className="absolute top-1/2 left-[12%] md:left-[15%] -translate-y-1/2 z-20 max-w-4xl">
        
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-4 mb-4"
        >
          <div className="w-1.5 h-8 bg-red-600 rounded-full shadow-[0_0_15px_rgba(220,38,38,0.4)]"></div>
          <h2 className="text-xl md:text-2xl font-bold tracking-[0.2em] uppercase text-gray-800 dark:text-gray-200">
            Elite Fitness
          </h2>
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
          <span className="text-[60px] md:text-[100px] font-black uppercase leading-[0.85] tracking-tight text-gray-900 dark:text-white transition-colors duration-500">
            BE
          </span>
          <div className="h-[70px] md:h-[110px] overflow-hidden flex items-center">
            <AnimatePresence mode="wait">
              <motion.span
                key={words[index]}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -50, opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="text-[60px] md:text-[100px] font-black uppercase leading-[0.85] tracking-tight text-red-600 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-red-600 dark:to-red-800"
              >
                {words[index]}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl font-bold text-gray-700 dark:text-gray-400 mb-10 max-w-lg transition-colors duration-500"
        >
          Best GYM & Fitness Center to Build Your Health and push your limits.
        </motion.p>

        {/* CTA Button - Glassmorphism in Light Mode */}
        <motion.button 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex items-center justify-between gap-6 pl-6 pr-2 py-2 border border-black/10 dark:border-white/20 bg-white/40 dark:bg-white/5 backdrop-blur-md rounded-full hover:border-red-600 transition-all group shadow-xl shadow-black/5"
        >
          <span className="font-bold text-sm tracking-widest uppercase text-gray-900 dark:text-white">Join us now</span>
          <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-all shadow-lg shadow-red-600/40">
            <svg className="w-4 h-4 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
          </div>
        </motion.button>
      </div>

      {/* 5. Play Button & Indicators */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="absolute bottom-16 right-16 z-30 flex flex-col items-end gap-10"
      >
        <button className="relative w-24 h-24 rounded-full border border-black/10 dark:border-white/20 flex items-center justify-center group transition-all backdrop-blur-sm">
          <div className="absolute inset-0 rounded-full bg-red-600/20 animate-ping"></div>
          <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-xl shadow-red-600/30 z-10">
            <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
          </div>
        </button>

        <div className="flex items-center gap-3">
          <div className="w-10 h-1 bg-red-600 rounded-full shadow-lg shadow-red-600/40"></div>
          {[1, 2, 3].map((_, i) => (
            <div key={i} className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-600 hover:bg-red-600 cursor-pointer transition-colors"></div>
          ))}
        </div>
      </motion.div>

    </section>
  );
};

export default Hero;