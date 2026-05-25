import React from 'react';
import { motion } from 'framer-motion';
// Fixed: Using 'import type' for Variants to prevent Vite SyntaxError
import type { Variants } from 'framer-motion';

// Pricing Data
const pricingData = [
  {
    id: 1,
    duration: "1 MONTH",
    subtitle: "SUBSCRIPTION",
    features: ["Floor Trainer", "Basic workout plan", "Locker Access"],
    singlePrice: "Rs 16,000/-",
    couplePrice: "Rs 30,000/-",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=600&auto=format&fit=crop",
    popular: false
  },
  {
    id: 2,
    duration: "3 MONTHS",
    subtitle: "SUBSCRIPTION",
    features: ["Floor Trainer", "Basic workout plan", "Diet Consultation"],
    singlePrice: "Rs 42,000/-",
    couplePrice: "Rs 78,000/-",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=600&auto=format&fit=crop",
    popular: false
  },
  {
    id: 3,
    duration: "6 MONTHS",
    subtitle: "SUBSCRIPTION",
    features: ["Floor Trainer", "Advanced workout plan", "Full Body Assessment"],
    singlePrice: "Rs 66,000/-",
    couplePrice: "Rs 120,000/-",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop",
    popular: true 
  },
  {
    id: 4,
    duration: "1 YEAR",
    subtitle: "SUBSCRIPTION",
    features: ["Personal Trainer", "Pro workout plan", "VIP Lounge Access"],
    singlePrice: "Rs 120,000/-",
    couplePrice: "Rs 228,000/-",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600&auto=format&fit=crop",
    popular: false
  }
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const Pricing = () => {
  return (
    <section className="relative w-full py-24 md:py-32 bg-white dark:bg-[#050505] overflow-hidden font-sans text-gray-900 dark:text-white transition-colors duration-500">
      
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-red-600/5 dark:bg-red-600/10 blur-[150px] rounded-full pointer-events-none z-0"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-red-900/5 dark:bg-red-900/10 blur-[150px] rounded-full pointer-events-none z-0"></div>

      <div className="relative z-10 max-w-[1920px] w-full mx-auto px-6 md:px-12 lg:px-20 flex flex-col h-full justify-center">
        
        <div className="text-center mb-10 lg:mb-12 shrink-0">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <div className="w-12 h-[2px] bg-red-600"></div>
            <span className="text-sm font-bold tracking-[0.3em] uppercase text-red-600 dark:text-red-500">
              Choose Your Plan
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
            PRICING & <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-800">SUBSCRIPTION</span>
          </motion.h2>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 min-h-0 items-center"
        >
          {pricingData.map((plan) => (
            <motion.div 
              key={plan.id}
              variants={cardVariants}
              className={`group relative flex flex-col h-full max-h-[650px] bg-black/[0.02] dark:bg-white/[0.02] backdrop-blur-xl rounded-2xl overflow-hidden border transition-all duration-300 ${
                plan.popular 
                ? 'border-red-600/50 shadow-[0_10px_40px_rgba(220,38,38,0.15)] lg:scale-105 z-10' 
                : 'border-black/10 dark:border-white/10 hover:border-red-600/50 dark:hover:border-white/30 hover:-translate-y-2'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 z-30 bg-red-600 text-white text-[10px] font-black uppercase tracking-widest py-1.5 px-4 rounded-bl-xl shadow-lg">
                  Most Popular
                </div>
              )}

              <div className="relative h-40 lg:h-[28%] min-h-[140px] w-full overflow-hidden shrink-0">
                <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#0a0a0a] via-transparent to-transparent z-10 opacity-60 dark:opacity-100"></div>
                <img 
                  src={plan.image} 
                  alt={plan.duration} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 scale-100 group-hover:scale-110 transition-all duration-700 ease-in-out"
                />
              </div>

              <div className="flex flex-col flex-1 p-6 bg-white/50 dark:bg-[#0a0a0a] relative z-20 transition-colors">
                <div className="text-center border-b border-black/5 dark:border-white/10 pb-5 mb-5 shrink-0">
                  <h3 className="text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-500 dark:from-white dark:to-gray-400 leading-none mb-2">
                    {plan.duration}
                  </h3>
                  <span className="text-[10px] lg:text-xs font-bold uppercase tracking-[0.2em] text-red-600 dark:text-red-500">
                    {plan.subtitle}
                  </span>
                </div>

                <ul className="flex flex-col gap-3 lg:gap-4 mb-6 flex-1 overflow-y-auto custom-scrollbar">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-xs lg:text-sm font-medium text-gray-700 dark:text-gray-300 transition-colors">
                      <svg className="w-4 h-4 lg:w-5 lg:h-5 text-red-600 dark:text-red-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col gap-2.5 mt-auto shrink-0">
                  <button className="relative w-full flex items-center bg-black/5 dark:bg-white/5 hover:bg-red-600 text-gray-900 dark:text-white border border-black/10 dark:border-white/10 hover:border-red-600 hover:text-white rounded-xl overflow-hidden transition-all duration-300 group/btn">
                    <div className="bg-black/5 dark:bg-white/10 p-3 lg:p-4 flex items-center justify-center border-r border-black/5 dark:border-white/10 group-hover/btn:bg-black/20 transition-colors">
                      <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                      </svg>
                    </div>
                    <div className="flex-1 text-center font-black text-sm lg:text-lg tracking-wide">{plan.singlePrice}</div>
                  </button>

                  <button className="relative w-full flex items-center bg-black/5 dark:bg-white/5 hover:bg-red-600 text-gray-900 dark:text-white border border-black/10 dark:border-white/10 hover:border-red-600 hover:text-white rounded-xl overflow-hidden transition-all duration-300 group/btn">
                    <div className="bg-black/5 dark:bg-white/10 p-3 lg:p-4 flex items-center justify-center border-r border-black/5 dark:border-white/10 group-hover/btn:bg-black/20 transition-colors">
                      <svg className="w-5 h-4 lg:w-6 lg:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                        <circle cx="9" cy="7" r="4"></circle>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                      </svg>
                    </div>
                    <div className="flex-1 text-center font-black text-sm lg:text-lg tracking-wide">{plan.couplePrice}</div>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;