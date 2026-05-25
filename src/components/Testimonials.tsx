import React from 'react';
import { motion } from 'framer-motion';
// Fixed: Using 'import type' for Variants to resolve Vite/TypeScript errors
import type { Variants } from 'framer-motion';

// Mock Testimonial Data
const testimonialsData = [
  {
    id: 1,
    name: "Ahmad Raza",
    role: "Powerlifter",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop",
    review: "The trainers here pushed me beyond what I thought was possible. The equipment is top-notch, and the environment is pure motivation. No excuses, just results.",
    rating: 5
  },
  {
    id: 2,
    name: "Zoya Khan",
    role: "Yoga & Zumba Member",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
    review: "I joined the Yoga and Zumba classes a few months ago. The energy is incredible, the facility is super clean, and the trainers actually care about your daily progress.",
    rating: 5
  },
  {
    id: 3,
    name: "Hassan Ali",
    role: "Crossfit Athlete",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    review: "Elite Fitness isn't just a gym; it's a community of beasts. The X-Force program completely transformed my physique. Best decision I've made for my health.",
    rating: 5
  }
];

// Explicitly typing variants to fix the TS error from your screenshot
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut" } 
  }
};

const Testimonials = () => {
  return (
    <section className="relative w-full py-24 bg-white dark:bg-[#050505] overflow-hidden font-sans text-gray-900 dark:text-white flex flex-col justify-center transition-colors duration-500 min-h-[80vh]">
      
      {/* Background Ambience / Glows - Faded in Light Mode */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/5 dark:bg-red-600/10 blur-[150px] rounded-full pointer-events-none z-0"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-red-900/5 dark:bg-red-900/10 blur-[150px] rounded-full pointer-events-none z-0"></div>

      <div className="relative z-10 max-w-[1536px] w-full mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Header Section */}
        <div className="text-center mb-16 lg:mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <div className="w-12 h-[2px] bg-red-600"></div>
            <span className="text-sm font-bold tracking-[0.3em] uppercase text-red-600 dark:text-red-500">
              Success Stories
            </span>
            <div className="w-12 h-[2px] bg-red-600"></div>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-none text-gray-900 dark:text-white"
          >
            WHAT OUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-800">MEMBERS SAY</span>
          </motion.h2>
        </div>

        {/* Testimonials Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {testimonialsData.map((testimonial) => (
            <motion.div 
              key={testimonial.id}
              variants={cardVariants}
              className="relative group bg-black/[0.02] dark:bg-white/[0.03] backdrop-blur-xl border border-black/10 dark:border-white/10 p-8 lg:p-10 rounded-3xl transition-all duration-300 hover:border-red-600/50 hover:bg-black/[0.04] dark:hover:bg-white/[0.05] hover:-translate-y-2 shadow-2xl"
            >
              
              {/* Large Background Quote Mark */}
              <div className="absolute top-6 right-8 text-8xl font-serif text-black/[0.05] dark:text-white/[0.05] group-hover:text-red-600/10 transition-colors duration-300 pointer-events-none select-none leading-none">
                "
              </div>

              {/* 5 Stars */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-red-600 dark:text-red-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Review Text */}
              <p className="text-gray-700 dark:text-gray-300 text-base lg:text-lg leading-relaxed font-medium mb-10 italic relative z-10 transition-colors">
                "{testimonial.review}"
              </p>

              {/* User Info (Bottom) */}
              <div className="flex items-center gap-4 mt-auto border-t border-black/5 dark:border-white/10 pt-6 transition-colors">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-transparent group-hover:border-red-600 transition-colors duration-300 shrink-0 shadow-lg">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                  />
                </div>
                <div>
                  <h4 className="text-lg font-black text-gray-900 dark:text-white uppercase tracking-wider transition-colors">{testimonial.name}</h4>
                  <span className="text-xs font-bold text-red-600 dark:text-red-500 uppercase tracking-widest">{testimonial.role}</span>
                </div>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Testimonials;