import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const trainersData = [
  {
    id: "01",
    name: "ALEX MERCER",
    firstName: "ALEX",
    specialty: "STRENGTH & CONDITIONING",
    experience: "12+ Years",
    certification: "ISSA Master Trainer",
    description: "Alex specializes in heavy lifting and core strength. With over a decade of experience in powerlifting, he designs customized programs that push your physical boundaries and build raw, unstoppable power.",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1200&auto=format&fit=crop",
    thumb: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: "02",
    name: "SARAH CONNOR",
    firstName: "SARAH",
    specialty: "CROSSFIT & ENDURANCE",
    experience: "8 Years",
    certification: "CrossFit Level 2",
    description: "Sarah brings high-intensity interval training to the next level. Her crossfit routines are specifically designed to torch calories, improve cardiovascular health, and build unbreakable endurance.",
    image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1200&auto=format&fit=crop",
    thumb: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: "03",
    name: "MARCUS WRIGHT",
    firstName: "MARCUS",
    specialty: "BODYBUILDING EXPERT",
    experience: "15 Years",
    certification: "IFBB Pro Coach",
    description: "Focused on hypertrophy and perfect aesthetics, Marcus helps you sculpt the ideal physique. His science-backed nutrition advice and precision training methods guarantee maximum muscle growth.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop",
    thumb: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: "04",
    name: "ELENA ROSTOVA",
    firstName: "ELENA",
    specialty: "YOGA & MOBILITY",
    experience: "10 Years",
    certification: "RYT 500 Yoga Alliance",
    description: "Elena believes true strength requires flexibility. Her advanced mobility flows and yoga sessions prevent injuries, drastically improve recovery times, and create a deep mind-muscle connection.",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1200&auto=format&fit=crop",
    thumb: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=200&auto=format&fit=crop"
  }
];

const Trainers = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % trainersData.length);
    }, 20000); 
    return () => clearInterval(interval);
  }, [currentIndex]);

  const activeTrainer = trainersData[currentIndex];

  return (
    <section className="relative w-full min-h-screen bg-white dark:bg-[#050505] overflow-hidden font-sans text-gray-900 dark:text-white flex items-center py-20 transition-colors duration-500">
      
      {/* Background Ambience - Light/Dark Adaptive */}
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-red-600/5 dark:bg-red-600/10 blur-[150px] rounded-full pointer-events-none z-0"></div>
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-red-900/5 dark:bg-red-900/10 blur-[150px] rounded-full pointer-events-none z-0"></div>

      <div className="relative z-10 max-w-[1536px] w-full mx-auto px-6 md:px-16">
        
        {/* Section Header */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-12 h-[2px] bg-red-600"></div>
            <span className="text-sm font-bold tracking-[0.3em] uppercase text-red-600">
              Elite Roster
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-none text-gray-900 dark:text-white">
            MEET OUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-900">TRAINERS</span>
          </h2>
        </div>

        {/* 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* ================= LEFT SIDE: Trainer Profile ================= */}
          <div className="flex flex-col relative z-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="w-full"
              >
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-wider text-gray-900 dark:text-white mb-2">
                  {activeTrainer.name}
                </h3>
                <h4 className="inline-block px-4 py-1.5 bg-red-600/10 dark:bg-red-600/20 border border-red-600/50 text-red-600 dark:text-red-500 font-bold uppercase tracking-[0.15em] text-xs md:text-sm mb-8 rounded-full">
                  {activeTrainer.specialty}
                </h4>

                <div className="grid grid-cols-2 gap-6 mb-8 border-y border-gray-200 dark:border-white/10 py-6 transition-colors">
                  <div>
                    <span className="block text-gray-500 dark:text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">Experience</span>
                    <span className="text-xl font-black text-gray-900 dark:text-white">{activeTrainer.experience}</span>
                  </div>
                  <div>
                    <span className="block text-gray-500 dark:text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">Certification</span>
                    <span className="text-xl font-black text-gray-900 dark:text-white">{activeTrainer.certification}</span>
                  </div>
                </div>

                <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base leading-relaxed mb-10 font-medium max-w-lg transition-colors">
                  {activeTrainer.description}
                </p>

                <div className="flex flex-wrap items-center gap-6 mb-12">
                  <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3.5 rounded-full font-bold uppercase text-xs tracking-widest transition-all shadow-xl shadow-red-600/20 hover:-translate-y-1">
                    Book Session
                  </button>
                  <div className="flex items-center gap-4">
                    {['fb', 'ig', 'tw'].map((social, i) => (
                      <a key={i} href="#" className="w-10 h-10 rounded-full border border-gray-200 dark:border-white/20 flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-gray-600 dark:text-white">
                        <span className="text-xs font-bold uppercase">{social}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-auto pt-6">
              <span className="block text-gray-400 dark:text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-4">
                Select Trainer
              </span>
              <div className="flex items-center gap-4">
                {trainersData.map((trainer, idx) => (
                  <div
                    key={trainer.id}
                    onClick={() => setCurrentIndex(idx)}
                    className={`relative w-16 h-16 md:w-20 md:h-20 rounded-full cursor-pointer overflow-hidden border-2 transition-all duration-300 ${
                      idx === currentIndex ? 'border-red-600 scale-110 shadow-lg shadow-red-600/30' : 'border-gray-200 dark:border-white/10 opacity-50 hover:opacity-100'
                    }`}
                  >
                    <img src={trainer.thumb} alt={trainer.name} className="w-full h-full object-cover" />
                    {idx === currentIndex && (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, ease: "linear", repeat: Infinity }}
                        className="absolute inset-0 border-[3px] border-transparent border-t-red-600 dark:border-t-white rounded-full opacity-50"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ================= RIGHT SIDE: Trainer Full Image ================= */}
          <div className="relative h-[500px] lg:h-[700px] w-full rounded-[2rem] overflow-hidden border border-gray-100 dark:border-white/10 shadow-2xl bg-gray-50 dark:bg-[#111] group transition-colors">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0 w-full h-full"
              >
                {/* Adaptive Gradients to blend with theme */}
                <div className="absolute inset-0 bg-gradient-to-r from-white dark:from-[#050505] via-transparent to-transparent z-10 opacity-40 dark:opacity-60"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#050505] via-transparent to-transparent z-10 opacity-60 dark:opacity-80"></div>
                
                <img 
                  src={activeTrainer.image} 
                  alt={activeTrainer.name}
                  className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-1000"
                />

                {/* Background Name Outline - Opacity adjusted for themes */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 opacity-[0.05] dark:opacity-[0.03] pointer-events-none w-full text-center">
                  <span className="text-[120px] md:text-[200px] font-black uppercase leading-none text-black dark:text-white whitespace-nowrap overflow-hidden">
                    {activeTrainer.firstName}
                  </span>
                </div>
                
                <div className="absolute top-8 right-8 z-30 bg-white/60 dark:bg-black/50 backdrop-blur-md border border-gray-200 dark:border-white/10 px-4 py-2 rounded-full">
                  <span className="text-red-600 dark:text-red-500 font-black italic tracking-widest transition-colors">
                    {activeTrainer.id} <span className="text-gray-400 dark:text-white/30">/ 04</span>
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Trainers;