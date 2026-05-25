import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Calendar, Clock, Info, Zap, Flame, Target } from 'lucide-react';

// Extended Schedule Data for the full page
const timetableData = [
  { id: 1, package: "X-Force (6 Days)", trainer: "Alex Mercer", timing: "MIX", start: "20 Oct", end: "15 Nov", days: { Mon: "07:30 - 08:30 PM", Tue: "07:30 - 08:30 PM", Wed: "07:30 - 08:30 PM", Thu: "07:30 - 08:30 PM", Fri: "07:30 - 08:30 PM", Sat: "09:00 - 10:00 AM" } },
  { id: 2, package: "MMA Combat", trainer: "Marcus Wright", timing: "MIX", start: "13 Apr", end: "8 May", days: { Mon: "05:00 - 06:00 PM", Wed: "05:00 - 06:00 PM", Fri: "05:00 - 06:00 PM" } },
  { id: 3, package: "Yoga Masterclass", trainer: "Elena Rostova", timing: "LADIES", start: "27 Apr", end: "22 May", days: { Mon: "03:00 - 04:00 PM", Wed: "03:00 - 04:00 PM", Fri: "03:00 - 04:00 PM" } },
  { id: 4, package: "Zumba Fitness", trainer: "Rabia Khan", timing: "LADIES", start: "02 May", end: "02 June", days: { Sat: "01:30 - 03:30 PM", Sun: "01:30 - 03:30 PM" } },
  { id: 5, package: "Iron Power (4 Days)", trainer: "Alex Mercer", timing: "MIX", start: "20 Oct", end: "15 Nov", days: { Mon: "07:30 - 08:30 PM", Wed: "07:30 - 08:30 PM", Thu: "07:30 - 08:30 PM", Fri: "07:30 - 08:30 PM" } },
  { id: 6, package: "The Power Hour", trainer: "Madiha", timing: "LADIES", start: "27 Apr", end: "21 May", days: { Mon: "11:00 - 12:00 PM", Tue: "11:00 - 12:00 PM", Thu: "11:00 - 12:00 PM" } },
];

const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const tableRowVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0 }
};

const Timetable = () => {
  return (
    <div className="bg-white dark:bg-[#050505] transition-colors duration-500">
      
      {/* 1. Sub-Hero Section */}
      <section className="relative w-full h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2000" 
            className="w-full h-full object-cover opacity-20 dark:opacity-40 grayscale"
            alt="Timetable bg"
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
            <span className="text-sm font-black tracking-[0.4em] uppercase text-red-600">Plan Your Grind</span>
            <div className="w-12 h-1 bg-red-600"></div>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-gray-900 dark:text-white leading-none"
          >
            TRAINING <span className="text-red-600">TIMETABLE</span>
          </motion.h1>
          <p className="mt-6 text-gray-500 dark:text-gray-400 font-bold uppercase tracking-widest text-xs max-w-xl mx-auto">
            Sync your schedule with Elite Fitness. Real-time class updates for 2026.
          </p>
        </div>
      </section>

      {/* 2. Legend / Info Bar (Fills the gap) */}
      <div className="max-w-[1400px] mx-auto px-6 -mt-12 relative z-20">
        <div className="p-6 bg-white dark:bg-[#0a0a0a] border border-black/5 dark:border-white/10 rounded-3xl shadow-2xl backdrop-blur-xl flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-600"></div>
              <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Mix / General</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-pink-500"></div>
              <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Ladies Only</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-red-600">
            <Info size={16} />
            <span className="text-[10px] font-bold uppercase tracking-widest">Hover on timings for workout focus</span>
          </div>
        </div>
      </div>

      {/* 3. Main Timetable Section */}
      <section className="relative w-full py-24 px-6">
        <div className="max-w-[1400px] mx-auto overflow-hidden">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="w-full bg-black/[0.02] dark:bg-white/[0.02] backdrop-blur-2xl border border-black/10 dark:border-white/10 rounded-[2.5rem] shadow-2xl overflow-x-auto custom-scrollbar"
          >
            <table className="w-full border-collapse text-left min-w-[1100px]">
              <thead>
                <tr className="border-b-2 border-red-600/50 bg-black/[0.03] dark:bg-white/[0.03]">
                  <th className="p-6 text-xs font-black uppercase tracking-widest text-red-600">Package</th>
                  <th className="p-6 text-xs font-black uppercase tracking-widest text-red-600">Timing</th>
                  <th className="p-6 text-xs font-black uppercase tracking-widest text-red-600">Duration</th>
                  {daysOfWeek.map(day => (
                    <th key={day} className="p-6 text-xs font-black uppercase tracking-widest text-gray-500 dark:text-gray-400 text-center">{day}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {timetableData.map((row) => (
                  <motion.tr 
                    key={row.id} 
                    variants={tableRowVariants}
                    className="border-b border-black/5 dark:border-white/5 hover:bg-black/[0.03] dark:hover:bg-white/[0.05] transition-colors group"
                  >
                    <td className="p-6">
                      <div className="flex flex-col">
                        <span className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-tight">{row.package}</span>
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{row.trainer}</span>
                      </div>
                    </td>
                    <td className="p-6">
                      <span className={`text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-tighter ${
                        row.timing === 'LADIES' ? 'bg-pink-500/10 text-pink-500 border border-pink-500/20' : 'bg-red-600/10 text-red-600 border border-red-600/20'
                      }`}>
                        {row.timing}
                      </span>
                    </td>
                    <td className="p-6">
                      <div className="flex flex-col">
                        <span className="text-[10px] font-black text-gray-900 dark:text-white">{row.start}</span>
                        <div className="w-4 h-[1px] bg-red-600 my-1"></div>
                        <span className="text-[10px] font-black text-gray-400">{row.end}</span>
                      </div>
                    </td>
                    {daysOfWeek.map(day => {
                      const session = row.days[day as keyof typeof row.days];
                      return (
                        <td key={day} className="p-6 text-center">
                          {session ? (
                            <div className="inline-flex flex-col items-center group/session relative">
                              <span className="text-[11px] font-black text-gray-900 dark:text-white tracking-tighter group-hover:text-red-600 transition-colors">
                                {session.split('-')[0]}
                              </span>
                              <span className="text-[9px] font-bold text-gray-500">
                                {session.split('-')[1]}
                              </span>
                              {/* Tooltip on hover */}
                              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max px-3 py-1.5 bg-red-600 text-white text-[9px] font-black uppercase rounded opacity-0 group-hover/session:opacity-100 transition-opacity pointer-events-none shadow-xl z-50">
                                Intensified Training
                                <div className="absolute top-full left-1/2 -translate-x-1/2 border-[4px] border-transparent border-t-red-600"></div>
                              </div>
                            </div>
                          ) : (
                            <span className="text-gray-200 dark:text-gray-800/50 font-black">/</span>
                          )}
                        </td>
                      );
                    })}
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* 4. Bottom Info: Quick CTA */}
      <div className="max-w-[1400px] mx-auto px-6 pb-24 text-center">
         <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           className="bg-red-600 p-8 rounded-[2rem] flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-red-600/20"
         >
            <div className="text-left">
               <h4 className="text-2xl font-black text-white uppercase tracking-tight">Ready to start your journey?</h4>
               <p className="text-white/80 text-sm font-medium">Select your preferred slot and join the elite roster today.</p>
            </div>
            <button className="bg-white text-black px-10 py-4 font-black uppercase text-xs tracking-[0.2em] hover:bg-black hover:text-white transition-all shadow-xl">
               Book My Spot Now
            </button>
         </motion.div>
      </div>

    </div>
  );
};

export default Timetable;