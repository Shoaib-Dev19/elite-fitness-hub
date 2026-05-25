import React from 'react';
import { motion } from 'framer-motion';

const servicesData = [
  {
    title: "GROUP CLASSES",
    description: "Our group work-out classes are innovative, full of energy and are designed to give you the best workouts possible.",
    icon: (
      <svg className="w-8 h-8 text-red-600 dark:text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <polyline points="12 6 12 12 16 14"></polyline>
      </svg>
    )
  },
  {
    title: "PERSONAL TRAINING",
    description: "We live to see you succeed so we offer personal training that gives you strength and endurance from the inside out.",
    icon: (
      <svg className="w-8 h-8 text-red-600 dark:text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
      </svg>
    )
  },
  {
    title: "CARDIO & STRENGTH",
    description: "We have all the equipment you need to stretch, jog and run towards your fitness goals.",
    icon: (
      <svg className="w-8 h-8 text-red-600 dark:text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
      </svg>
    )
  },
  {
    title: "TRAINERS WHO CARE",
    description: "Our team of instructors are trained to help you along your fitness journey no matter how much support you need.",
    icon: (
      <svg className="w-8 h-8 text-red-600 dark:text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
        <path d="M2 12h20"></path>
      </svg>
    )
  }
];

const Services = () => {
  return (
    <section className="relative w-full bg-white dark:bg-[#050505] py-24 overflow-hidden font-sans transition-colors duration-500">
      
      {/* Background Glowing Orbs - Faded in Light Mode */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/5 dark:bg-red-600/20 blur-[150px] rounded-full pointer-events-none z-0 transition-all"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-red-900/5 dark:bg-red-900/20 blur-[150px] rounded-full pointer-events-none z-0 transition-all"></div>

      <div className="max-w-[1536px] mx-auto px-8 md:px-16 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <div className="w-8 h-1 bg-red-600 rounded-full"></div>
            <span className="text-sm font-bold tracking-[0.2em] uppercase text-red-600 dark:text-red-500">
              Our Expertise
            </span>
            <div className="w-8 h-1 bg-red-600 rounded-full"></div>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-black uppercase tracking-tight text-gray-900 dark:text-white transition-colors"
          >
            Why Choose Us
          </motion.h2>
        </div>

        {/* Services Grid with Adaptive Glass Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesData.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative p-8 rounded-3xl bg-black/[0.02] dark:bg-white/[0.03] backdrop-blur-xl border border-black/5 dark:border-white/10 group hover:border-red-600/50 transition-all duration-500 overflow-hidden shadow-2xl"
            >
              {/* Hover Gradient Overlay inside Card */}
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 dark:from-red-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"></div>

              <div className="relative z-10 flex flex-col items-center text-center">
                
                {/* Glowing Icon Container - Adaptive for Light/Dark */}
                <div className="w-20 h-20 rounded-full bg-gray-50 dark:bg-[#111111] border border-black/5 dark:border-white/10 flex items-center justify-center mb-8 shadow-lg group-hover:shadow-[0_0_25px_rgba(220,38,38,0.3)] group-hover:border-red-600/50 transition-all duration-500">
                  <div className="group-hover:scale-110 transition-transform duration-500">
                    {service.icon}
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-lg font-black text-gray-900 dark:text-white mb-4 uppercase tracking-widest leading-tight transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed font-medium transition-colors">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;