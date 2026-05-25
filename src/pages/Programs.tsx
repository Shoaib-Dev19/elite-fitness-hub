import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Clock, User, CreditCard, ShieldCheck, ChevronDown, 
  ArrowRight, Star, Target, Zap, Award 
} from 'lucide-react';
import type { Variants } from 'framer-motion';

// Expanded Courses Data
const coursesData = [
  {
    id: "01",
    title: "X-FORCE CERTIFICATION",
    level: "Advanced",
    trainer: "Alex Mercer",
    duration: "12 Weeks",
    monthlyFee: "Rs. 20,000/-",
    regFee: "Rs. 5,000/-",
    prerequisite: "Strength Foundation (L1)",
    tags: ["Powerlifting", "Hypertrophy", "Elite"],
    description: "A high-intensity program focusing on explosive compound movements and progressive overload logic. Designed for those who want to shatter their current lifting records.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800"
  },
  {
    id: "02",
    title: "MMA COMBAT TRAINING",
    level: "Intermediate",
    trainer: "Marcus Wright",
    duration: "Ongoing",
    monthlyFee: "Rs. 15,000/-",
    regFee: "Rs. 3,500/-",
    prerequisite: "Cardio Screening Cert",
    tags: ["Tactical", "Grappling", "Conditioning"],
    description: "Master the art of combat with professional-grade tactical drills. From striking to ground defense, this course builds the ultimate fighter's physique and mindset.",
    image: "https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=800"
  },
  {
    id: "03",
    title: "YOGA MASTERCLASS",
    level: "Basic",
    trainer: "Elena Rostova",
    duration: "12 Weeks",
    monthlyFee: "Rs. 13,000/-",
    regFee: "Rs. 2,000/-",
    prerequisite: "None (Open)",
    tags: ["Mobility", "Mindset", "Flow"],
    description: "A holistic approach to mobility that bridges the gap between muscular tension and athletic fluidity. Perfect for improving recovery and mind-muscle connection.",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800"
  }
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

const Programs = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="bg-white dark:bg-[#050505] transition-colors duration-500">
      
      {/* 1. Sub-Hero Section (Page fills up from here) */}
      <section className="relative w-full h-[60vh] flex items-center justify-center overflow-hidden border-b border-black/5 dark:border-white/5">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2000" 
            className="w-full h-full object-cover opacity-20 dark:opacity-40 grayscale"
            alt="Hero bg"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#050505] via-transparent to-transparent"></div>
        </div>

        <div className="relative z-10 text-center px-6">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <div className="w-12 h-1 bg-red-600"></div>
            <span className="text-sm font-black tracking-[0.4em] uppercase text-red-600">Level Up Your Game</span>
            <div className="w-12 h-1 bg-red-600"></div>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-gray-900 dark:text-white leading-none"
          >
            ELITE <span className="text-red-600">TRACKS</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-6 text-gray-500 dark:text-gray-400 font-bold uppercase tracking-widest text-sm max-w-xl mx-auto"
          >
            From tactical combat to structural strength. Choose your discipline and shatter your limits.
          </motion.p>
        </div>
      </section>

      {/* 2. Stats/Benefits Bar (Fills the 'empty' space) */}
      <div className="max-w-[1200px] mx-auto px-6 -mt-12 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-8 bg-white dark:bg-[#0a0a0a] border border-black/5 dark:border-white/10 rounded-3xl shadow-2xl backdrop-blur-xl">
          {[
            { icon: Target, label: "Specialized", value: "08+" },
            { icon: Zap, label: "Intensity", value: "100%" },
            { icon: User, label: "Master Trainers", value: "12" },
            { icon: Award, label: "Success Rate", value: "98%" },
          ].map((stat, i) => (
            <div key={i} className="text-center md:border-r last:border-0 border-black/5 dark:border-white/5">
              <stat.icon size={24} className="mx-auto mb-2 text-red-600" />
              <p className="text-2xl font-black text-gray-900 dark:text-white">{stat.value}</p>
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Main Content Section */}
      <section className="relative w-full py-24 px-6 overflow-hidden">
        {/* Background Ambience */}
        <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-red-600/5 dark:bg-red-600/10 blur-[150px] rounded-full pointer-events-none z-0"></div>

        <div className="relative z-10 max-w-[1200px] mx-auto">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            {coursesData.map((course) => (
              <motion.div 
                key={course.id}
                variants={cardVariants}
                className={`group relative overflow-hidden border transition-all duration-500 rounded-[2.5rem] ${
                  expandedId === course.id 
                  ? 'bg-gray-50 dark:bg-white/[0.04] border-red-600/50 shadow-2xl' 
                  : 'bg-white dark:bg-white/[0.02] border-black/10 dark:border-white/10 hover:border-red-600/40'
                }`}
              >
                {/* Main Card */}
                <div 
                  onClick={() => setExpandedId(expandedId === course.id ? null : course.id)}
                  className="flex flex-col lg:flex-row items-center gap-8 p-8 lg:p-10 cursor-pointer"
                >
                  {/* Thumbnail with Level Badge */}
                  <div className="relative w-full lg:w-48 h-48 rounded-[2rem] overflow-hidden shrink-0 shadow-lg border border-black/5 dark:border-white/5">
                    <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-4 left-4 bg-red-600 text-white text-[9px] font-black uppercase px-3 py-1 rounded-full shadow-lg">
                      {course.level}
                    </div>
                  </div>

                  {/* Title & Tags */}
                  <div className="flex-1 text-center lg:text-left">
                    <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-4">
                      {course.tags.map((tag, idx) => (
                        <span key={idx} className="text-[9px] font-black uppercase tracking-widest text-gray-400 border border-black/10 dark:border-white/10 px-3 py-1 rounded-lg">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-gray-900 dark:text-white transition-colors">
                      {course.title}
                    </h3>
                  </div>

                  {/* Pricing Preview */}
                  <div className="hidden lg:block text-right px-8 border-r border-black/5 dark:border-white/10">
                    <p className="text-[10px] font-black uppercase tracking-widest text-red-600 mb-1">Starts From</p>
                    <p className="text-2xl font-black text-gray-900 dark:text-white">{course.monthlyFee}</p>
                  </div>

                  {/* Toggle Button */}
                  <motion.div 
                    animate={{ rotate: expandedId === course.id ? 180 : 0 }}
                    className={`w-14 h-14 rounded-full flex items-center justify-center border transition-all ${
                      expandedId === course.id ? 'bg-red-600 border-red-600 text-white' : 'bg-black/5 dark:bg-white/5 border-black/10 dark:border-white/10 text-gray-500'
                    }`}
                  >
                    <ChevronDown size={24} />
                  </motion.div>
                </div>

                {/* Details Section */}
                <AnimatePresence>
                  {expandedId === course.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden border-t border-black/5 dark:border-white/10 bg-black/[0.01] dark:bg-black/[0.2]"
                    >
                      <div className="p-8 lg:p-12">
                        {/* Info Grid */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                          {[
                            { icon: Clock, label: "Duration", val: course.duration },
                            { icon: User, label: "Lead Trainer", val: course.trainer },
                            { icon: CreditCard, label: "Subscription", val: course.monthlyFee, sub: `Reg: ${course.regFee}` },
                            { icon: ShieldCheck, label: "Prerequisite", val: course.prerequisite, color: "text-red-600" },
                          ].map((info, i) => (
                            <div key={i} className="space-y-2">
                              <div className="flex items-center gap-2 text-gray-400">
                                <info.icon size={16} />
                                <span className="text-[10px] font-black uppercase tracking-[0.2em]">{info.label}</span>
                              </div>
                              <p className={`text-lg font-black uppercase ${info.color || 'text-gray-900 dark:text-white'}`}>
                                {info.val}
                              </p>
                              {info.sub && <p className="text-xs text-gray-500 font-bold">{info.sub}</p>}
                            </div>
                          ))}
                        </div>

                        {/* Description & Action */}
                        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 bg-white dark:bg-[#0a0a0a] p-10 rounded-[2rem] border border-black/5 dark:border-white/5 shadow-xl">
                          <div className="max-w-2xl text-center lg:text-left">
                            <h4 className="text-xs font-black uppercase tracking-[0.3em] mb-4 text-red-600">Course Brief</h4>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-medium text-lg italic">
                              "{course.description}"
                            </p>
                          </div>
                          <button className="group relative whitespace-nowrap bg-red-600 text-white px-12 py-5 font-black uppercase text-xs tracking-[0.2em] transition-all overflow-hidden shadow-2xl shadow-red-600/30">
                            <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                            <span className="relative z-10 flex items-center gap-3">
                              Apply Now <ArrowRight size={16} />
                            </span>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Programs;