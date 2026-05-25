import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const coursesData = [
  {
    id: 1,
    title: "X-FORCE CERTIFICATION",
    subtitle: "Advanced Module 1",
    level: "Advanced",
    type: "MIX",
    price: "Rs. 20,000/-",
    director: "WASIF MUHAMMAD",
    schedule: "SAT: 3:30 PM - 5:00 PM | SUN: 3:00 PM - 6:00 PM",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200"
  },
  {
    id: 2,
    title: "YOGA MASTERCLASS",
    subtitle: "Flexibility & Peace",
    level: "Basic",
    type: "LADIES",
    price: "Rs. 13,000/-",
    director: "FARISA",
    schedule: "MON-WED-FRI: 8:00 AM - 9:00 AM",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1200"
  },
  {
    id: 3,
    title: "MMA TRAINING",
    subtitle: "Combat & Defense",
    level: "Intermediate",
    type: "MIX",
    price: "Rs. 15,000/-",
    director: "ASAD KHAN",
    schedule: "TUE-THU: 7:00 PM - 8:30 PM",
    image: "https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=1200"
  },
  {
    id: 4,
    title: "ZUMBA FITNESS",
    subtitle: "Cardio Dance",
    level: "Basic",
    type: "LADIES",
    price: "Rs. 10,000/-",
    director: "RABIA",
    schedule: "SAT-SUN: 5:00 PM - 6:00 PM",
    image: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=1200"
  },
  {
    id: 5,
    title: "SPINNING REVOLUTION",
    subtitle: "High Intensity Cycling",
    level: "Intermediate",
    type: "LADIES",
    price: "Rs. 18,000/-",
    director: "ELIZA REED",
    schedule: "MON-FRI: 6:00 PM - 7:00 PM",
    image: "https://images.unsplash.com/photo-1534367598111-e0895d45ada3?q=80&w=1200"
  },
  {
    id: 6,
    title: "PILATES FOUNDATION",
    subtitle: "Core & Posture",
    level: "Basic",
    type: "LADIES",
    price: "Rs. 12,000/-",
    director: "CHLOE CHEN",
    schedule: "TUE-THU: 9:00 AM - 10:00 AM",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1200"
  }
];

const Courses = () => {
  const [activeId, setActiveId] = useState(1);
  const activeCourse = coursesData.find(c => c.id === activeId) || coursesData[0];

  return (
    <section className="relative w-full h-screen bg-white dark:bg-[#050505] text-gray-900 dark:text-white font-sans overflow-hidden transition-colors duration-500">
      <div className="max-w-[1920px] mx-auto h-full px-6 md:px-12 py-10 flex flex-col">
        
        {/* Header */}
        <div className="flex justify-between items-end mb-8 shrink-0">
          <div>
            <span className="text-red-600 font-bold uppercase tracking-widest text-sm">Level Up</span>
            <h2 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter text-gray-900 dark:text-white">SPECIAL <span className="text-red-600">COURSES</span></h2>
          </div>
          <div className="text-right pb-2">
            <span className="text-gray-500 font-bold uppercase text-xs tracking-widest">ALL PROGRAMS / {coursesData.length} AVAILABLE</span>
          </div>
        </div>

        {/* Content Grid */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-0">
          
          {/* Left Banner */}
          <div className="lg:col-span-8 relative rounded-3xl overflow-hidden border border-black/5 dark:border-white/10 shadow-2xl bg-gray-100 dark:bg-black group">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeId}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                {/* Adaptive Image Opacity */}
                <img src={activeCourse.image} alt={activeCourse.title} className="w-full h-full object-cover opacity-40 dark:opacity-60 transition-opacity duration-500" />
                
                {/* Adaptive Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 dark:from-black dark:via-black/20 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-white/60 dark:from-black/60 via-transparent to-transparent" />
                
                <div className="absolute bottom-0 left-0 p-10 lg:p-16 w-full lg:w-2/3">
                  <div className="inline-block px-4 py-1 bg-red-600 text-white text-[10px] font-black uppercase rounded-full mb-4">
                    ● {activeCourse.level}
                  </div>
                  <h3 className="text-5xl lg:text-7xl font-black uppercase leading-none mb-4 text-gray-900 dark:text-white">{activeCourse.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 font-bold text-lg mb-8 uppercase tracking-widest transition-colors">{activeCourse.subtitle}</p>
                  
                  {/* Glass Panel Details */}
                  <div className="grid grid-cols-2 gap-8 bg-black/5 dark:bg-white/5 backdrop-blur-md border border-black/10 dark:border-white/10 p-6 rounded-2xl">
                    <div>
                      <span className="block text-gray-500 dark:text-gray-500 text-[10px] font-black uppercase mb-1">Start / End</span>
                      <span className="text-sm font-bold text-gray-900 dark:text-white">1st DEC - 31st DEC</span>
                    </div>
                    <div>
                      <span className="block text-gray-500 dark:text-gray-500 text-[10px] font-black uppercase mb-1">Director</span>
                      <span className="text-sm font-bold text-red-600 uppercase">{activeCourse.director}</span>
                    </div>
                    <div className="col-span-2 border-t border-black/5 dark:border-white/10 pt-4">
                      <span className="block text-gray-500 dark:text-gray-500 text-[10px] font-black uppercase mb-1">Schedule</span>
                      <span className="text-sm font-bold text-gray-900 dark:text-white">{activeCourse.schedule}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Scrollable List */}
          <div className="lg:col-span-4 flex flex-col min-h-0 h-full">
            <div className="overflow-y-auto pr-2 custom-scrollbar flex flex-col gap-4">
              {coursesData.map((course) => (
                <motion.div
                  key={course.id}
                  onClick={() => setActiveId(course.id)}
                  whileHover={{ x: -5 }}
                  className={`relative flex items-center gap-4 p-4 rounded-2xl cursor-pointer border-2 transition-all duration-300 ${
                    activeId === course.id 
                    ? 'bg-red-600/10 border-red-600/50 shadow-lg shadow-red-600/20' 
                    : 'bg-black/5 dark:bg-white/5 border-black/5 dark:border-white/5 hover:border-black/20 dark:hover:border-white/20'
                  }`}
                >
                  <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-black/5 dark:border-white/10">
                    <img src={course.image} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ${
                        course.level === 'Advanced' ? 'bg-red-600 text-white' : 
                        course.level === 'Intermediate' ? 'bg-orange-500 text-white' : 'bg-green-600 text-white'
                      }`}>
                        {course.level}
                      </span>
                      <span className="text-gray-900 dark:text-white font-black text-sm transition-colors">{course.price}</span>
                    </div>
                    <h4 className="font-black text-gray-900 dark:text-white text-sm uppercase tracking-tight truncate transition-colors">{course.title}</h4>
                    <p className="text-gray-500 text-[10px] font-bold uppercase tracking-tighter">BY {course.director}</p>
                  </div>
                  {activeId === course.id && (
                    <motion.div layoutId="activeBar" className="absolute left-[-2px] w-1.5 h-1/2 bg-red-600 rounded-r-full shadow-glow" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Courses;