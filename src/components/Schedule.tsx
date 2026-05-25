import { motion } from 'framer-motion';

// Schedule Data integrated with our Trainers
const scheduleData = [
  {
    package: "Strength with Alex",
    timing: "MIX",
    startDate: "01-06-2026",
    endDate: "30-06-2026",
    days: {
      Monday: { time: "05:00 pm - 06:00 pm", workout: "Chest & Triceps (Push Day)" },
      Tuesday: null,
      Wednesday: { time: "05:00 pm - 06:00 pm", workout: "Back & Biceps (Pull Day)" },
      Thursday: null,
      Friday: { time: "05:00 pm - 06:00 pm", workout: "Heavy Squats (Leg Day)" },
      Saturday: null,
      Sunday: null,
    }
  },
  {
    package: "Crossfit with Sarah",
    timing: "LADIES",
    startDate: "05-06-2026",
    endDate: "05-07-2026",
    days: {
      Monday: null,
      Tuesday: { time: "10:00 am - 11:00 am", workout: "HIIT & Cardio Blast" },
      Wednesday: null,
      Thursday: { time: "10:00 am - 11:00 am", workout: "Core & Agility" },
      Friday: null,
      Saturday: { time: "10:00 am - 11:00 am", workout: "Full Body Endurance" },
      Sunday: null,
    }
  },
  {
    package: "Bodybuilding with Marcus",
    timing: "MIX",
    startDate: "10-06-2026",
    endDate: "10-07-2026",
    days: {
      Monday: { time: "07:00 pm - 08:30 pm", workout: "Shoulders & Traps" },
      Tuesday: { time: "07:00 pm - 08:30 pm", workout: "Back & Calves" },
      Wednesday: null,
      Thursday: { time: "07:00 pm - 08:30 pm", workout: "Arms Hypertrophy" },
      Friday: null,
      Saturday: { time: "07:00 pm - 08:30 pm", workout: "Quads & Hamstrings" },
      Sunday: null,
    }
  },
  {
    package: "Yoga with Elena",
    timing: "LADIES",
    startDate: "15-06-2026",
    endDate: "15-07-2026",
    days: {
      Monday: { time: "08:00 am - 09:00 am", workout: "Vinyasa Flow" },
      Tuesday: null,
      Wednesday: { time: "08:00 am - 09:00 am", workout: "Mobility & Stretching" },
      Thursday: null,
      Friday: { time: "08:00 am - 09:00 am", workout: "Mindfulness & Core" },
      Saturday: null,
      Sunday: null,
    }
  }
];

const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const Schedule = () => {
  return (
    <section className="relative w-full bg-white dark:bg-[#050505] py-24 overflow-hidden font-sans text-gray-900 dark:text-white transition-colors duration-500">
      
      {/* Background Glowing Orbs - Adjusted for Light/Dark */}
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-red-600/5 dark:bg-red-600/10 blur-[150px] rounded-full pointer-events-none z-0"></div>
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-red-900/5 dark:bg-red-900/10 blur-[150px] rounded-full pointer-events-none z-0"></div>

      <div className="relative z-10 max-w-[1536px] w-full mx-auto px-6 md:px-16">
        
        {/* Section Header */}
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
              Weekly Timetable
            </span>
            <div className="w-12 h-[2px] bg-red-600"></div>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-5xl font-black uppercase tracking-tight text-gray-900 dark:text-white"
          >
            TRAINING <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-800">SCHEDULE</span>
          </motion.h2>
        </div>

        {/* Glassmorphism Table Container - Adaptive background and border */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full bg-black/[0.03] dark:bg-white/[0.03] backdrop-blur-xl border border-black/10 dark:border-white/10 rounded-3xl p-6 md:p-10 shadow-2xl overflow-x-auto custom-scrollbar transition-colors"
        >
          <table className="w-full text-left border-collapse min-w-[1200px]">
            
            {/* Table Header */}
            <thead>
              <tr className="border-b-2 border-red-600/50">
                <th className="py-5 px-4 text-sm font-black uppercase tracking-widest text-red-600 dark:text-red-500">Package</th>
                <th className="py-5 px-4 text-sm font-black uppercase tracking-widest text-red-600 dark:text-red-500">Timing</th>
                <th className="py-5 px-4 text-sm font-black uppercase tracking-widest text-red-600 dark:text-red-500">Start Date</th>
                <th className="py-5 px-4 text-sm font-black uppercase tracking-widest text-red-600 dark:text-red-500">End Date</th>
                {daysOfWeek.map(day => (
                  <th key={day} className="py-5 px-4 text-sm font-black uppercase tracking-widest text-gray-500 dark:text-gray-300">
                    {day}
                  </th>
                ))}
              </tr>
            </thead>

            {/* Table Body */}
            <tbody>
              {scheduleData.map((row, rowIndex) => (
                <motion.tr 
                  key={rowIndex}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: rowIndex * 0.1 }}
                  className="border-b border-black/5 dark:border-white/5 hover:bg-black/5 dark:hover:bg-white/5 transition-colors group/row"
                >
                  
                  <td className="py-6 px-4">
                    <span className="font-bold text-gray-900 dark:text-white tracking-wide">{row.package}</span>
                  </td>
                  <td className="py-6 px-4">
                    <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest ${row.timing === 'LADIES' ? 'bg-pink-600/20 text-pink-600 border border-pink-600/30' : 'bg-red-600/20 text-red-600 border border-red-600/30'}`}>
                      {row.timing}
                    </span>
                  </td>
                  <td className="py-6 px-4 text-sm text-gray-500 dark:text-gray-400 font-medium">{row.startDate}</td>
                  <td className="py-6 px-4 text-sm text-gray-500 dark:text-gray-400 font-medium">{row.endDate}</td>

                  {daysOfWeek.map((day) => {
                    const dayData = row.days[day as keyof typeof row.days];
                    
                    return (
                      <td key={day} className="py-6 px-4 relative group cursor-pointer">
                        {dayData ? (
                          <div className="flex flex-col items-start justify-center">
                            <span className="text-sm font-bold text-gray-800 dark:text-gray-200 group-hover:text-red-600 transition-colors">
                              {dayData.time.split('-')[0].trim()}
                            </span>
                            <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">
                              to {dayData.time.split('-')[1].trim()}
                            </span>

                            {/* Animated Tooltip - Adaptive Colors */}
                            <div className="absolute bottom-[80%] left-1/2 -translate-x-1/2 mb-3 w-max px-5 py-3 bg-white dark:bg-[#111111] border border-red-600/50 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none shadow-2xl z-50 translate-y-4 group-hover:translate-y-0 flex flex-col items-center">
                              <span className="text-red-600 dark:text-red-500 text-[10px] font-black uppercase tracking-[0.2em] mb-1">
                                Today's Focus
                              </span>
                              <span className="text-gray-900 dark:text-white text-sm font-bold capitalize tracking-wide">
                                {dayData.workout}
                              </span>
                              <div className="absolute top-full left-1/2 -translate-x-1/2 border-[6px] border-transparent border-t-red-600/50"></div>
                            </div>
                          </div>
                        ) : (
                          <span className="text-gray-300 dark:text-gray-700/50 font-bold">-</span>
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
  );
};

export default Schedule;