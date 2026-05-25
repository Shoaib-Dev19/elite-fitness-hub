import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section className="relative w-full bg-white dark:bg-[#050505] py-24 md:py-32 overflow-hidden font-sans text-gray-900 dark:text-white transition-colors duration-500">
      
      {/* Decorative Background Elements - Adjusted for Light/Dark */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-red-600/5 dark:from-red-900/10 to-transparent pointer-events-none z-0"></div>
      <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] bg-red-600/10 dark:bg-red-600/5 blur-[120px] rounded-full pointer-events-none z-0"></div>

      <div className="max-w-[1536px] mx-auto px-8 md:px-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Side: Image Grid & Floating Stats */}
          <div className="relative w-full h-[500px] md:h-[600px]">
            
            {/* Main Back Image */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="absolute top-0 left-0 w-3/4 h-[80%] rounded-2xl overflow-hidden border border-black/5 dark:border-white/10 shadow-2xl"
            >
              <div className="absolute inset-0 bg-black/20 dark:bg-black/40 z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80" 
                alt="Gym Facility" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </motion.div>

            {/* Front Overlapping Image */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute bottom-0 right-0 w-[60%] h-[60%] rounded-2xl overflow-hidden border-8 border-white dark:border-[#050505] shadow-2xl z-20"
            >
              <img 
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80" 
                alt="Personal Training" 
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Floating Glassmorphic Badge */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute top-1/4 -right-4 md:-right-8 z-30 bg-white/60 dark:bg-white/10 backdrop-blur-xl border border-white/20 dark:border-white/10 p-5 rounded-2xl shadow-2xl flex items-center gap-4"
            >
              <div className="text-red-600 font-black text-4xl">10+</div>
              <div className="text-xs font-bold uppercase tracking-widest text-gray-700 dark:text-gray-300 leading-tight">
                Years of <br /> Experience
              </div>
            </motion.div>
          </div>

          {/* Right Side: Text Content */}
          <div className="flex flex-col justify-center">
            
            {/* Section Subtitle */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="w-12 h-1.5 bg-red-600 rounded-full"></div>
              <span className="text-sm font-black tracking-[0.3em] uppercase text-red-600">
                Know About Us
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-6xl font-black uppercase leading-[1.1] tracking-tighter mb-8 text-gray-900 dark:text-white"
            >
              WE PUSH YOU TO YOUR <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-900">
                ABSOLUTE LIMITS
              </span>
            </motion.h2>

            {/* Description */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-10 max-w-2xl font-medium"
            >
              Elite Fitness isn't just a gym; it's a forging ground for champions. 
              We provide state-of-the-art equipment, world-class trainers, and an 
              unbreakable community to help you shatter your goals and build the 
              physique you've always wanted.
            </motion.p>

            {/* Key Features List */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12"
            >
              {[
                'Professional Certified Trainers',
                'Modern & Advanced Equipment',
                'Customized Nutrition Plans',
                '24/7 Access for Members'
              ].map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-red-600/10 dark:bg-red-600/20 flex items-center justify-center border border-red-600/30 flex-shrink-0">
                    <svg className="w-3 h-3 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-xs font-black text-gray-800 dark:text-gray-200 uppercase tracking-widest">
                    {feature}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <button className="relative overflow-hidden group bg-transparent border border-black/10 dark:border-white/20 px-10 py-4 rounded-none font-black uppercase text-xs tracking-[0.2em] transition-all hover:border-red-600 shadow-2xl">
                <span className="relative z-10 text-gray-900 dark:text-white group-hover:text-white transition-colors duration-300">
                  Discover More
                </span>
                <div className="absolute inset-0 bg-red-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out z-0"></div>
              </button>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;