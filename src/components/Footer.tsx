import React from 'react';
import { motion } from 'framer-motion';

const quickLinks = ['Home', 'About Us', 'Services', 'Our Trainers', 'Timetable', 'Pricing'];
const programs = ['X-Force Certification', 'Yoga Masterclass', 'MMA Combat Training', 'Zumba Fitness', 'Spinning Revolution'];

const Footer = () => {
  return (
    <footer className="relative w-full bg-white dark:bg-[#050505] pt-24 pb-8 overflow-hidden font-sans text-gray-900 dark:text-white border-t border-black/5 dark:border-white/5 transition-colors duration-500">
      
      {/* Background Ambience Glow - Adjusted for themes */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-red-600/5 dark:bg-red-600/10 blur-[150px] rounded-[100%] pointer-events-none z-0"></div>

      <div className="relative z-10 max-w-[1536px] w-full mx-auto px-6 md:px-12 lg:px-20">
        
        {/* ================= TOP: 4-Column Grid ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* Column 1: Brand & Socials */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <div className="flex items-center gap-3 mb-6 cursor-pointer group">
              <svg width="32" height="20" viewBox="0 0 64 32" fill="currentColor" className="text-red-600 group-hover:text-gray-900 dark:group-hover:text-white transition-colors duration-300">
                <path d="M12 8h8v16h-8V8zm32 0h8v16h-8V8zM4 12h4v8H4v-8zm48 0h4v8h-4v-8zM24 14h16v4H24v-4z" />
                <circle cx="32" cy="16" r="6" />
              </svg>
              <span className="text-2xl font-black tracking-widest uppercase text-gray-900 dark:text-white group-hover:text-red-600 transition-colors duration-300">
                Elite Fitness
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-sm font-medium leading-relaxed mb-8 max-w-sm transition-colors">
              Push your limits, break your boundaries, and forge a new you. Elite Fitness is more than a gym; it's a lifestyle and a community of relentless individuals.
            </p>
            
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {['fb', 'ig', 'tw', 'yt'].map((social, idx) => (
                <a 
                  key={idx} 
                  href="#" 
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 hover:bg-red-600 hover:border-red-600 transition-all duration-300 group"
                  aria-label={social}
                >
                  <span className="text-xs font-black uppercase text-gray-500 dark:text-gray-400 group-hover:text-white transition-colors">{social}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-gray-900 dark:text-white font-black uppercase tracking-widest text-sm mb-6 border-l-2 border-red-600 pl-3 transition-colors">
              Explore
            </h4>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-white text-sm font-medium transition-all duration-300 flex items-center gap-2 group">
                    <span className="w-0 h-[1px] bg-red-600 group-hover:w-3 transition-all duration-300"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Programs */}
          <div className="lg:col-span-3">
            <h4 className="text-gray-900 dark:text-white font-black uppercase tracking-widest text-sm mb-6 border-l-2 border-red-600 pl-3 transition-colors">
              Programs
            </h4>
            <ul className="flex flex-col gap-3">
              {programs.map((program, idx) => (
                <li key={idx}>
                  <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-white text-sm font-medium transition-all duration-300 flex items-center gap-2 group">
                    <span className="w-0 h-[1px] bg-red-600 group-hover:w-3 transition-all duration-300"></span>
                    {program}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter & Contact */}
          <div className="lg:col-span-3">
            <h4 className="text-gray-900 dark:text-white font-black uppercase tracking-widest text-sm mb-6 border-l-2 border-red-600 pl-3 transition-colors">
              Stay Updated
            </h4>
            <p className="text-gray-600 dark:text-gray-400 text-sm font-medium leading-relaxed mb-4 transition-colors">
              Subscribe to our newsletter for the latest workout tips, diet plans, and exclusive gym offers.
            </p>
            
            <form className="relative flex items-center w-full mb-8" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="ENTER EMAIL ADDRESS" 
                className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl py-3 pl-4 pr-12 text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:border-red-600 transition-all"
                required
              />
              <button 
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                </svg>
              </button>
            </form>

            <div className="flex flex-col gap-2 text-sm font-medium text-gray-600 dark:text-gray-400 transition-colors">
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4 text-red-600 dark:text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                Latifabad Unit 7, Hyderabad, Sindh
              </span>
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4 text-red-600 dark:text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                info@elitefitness.com
              </span>
            </div>
          </div>

        </div>

        {/* ================= BOTTOM: Copyright Bar ================= */}
        <div className="pt-8 border-t border-black/5 dark:border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 transition-colors">
          <p className="text-gray-500 text-[11px] font-bold tracking-widest uppercase">
            © 2026 Elite Fitness. Built with Intensity. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-500 hover:text-red-600 dark:hover:text-white text-[11px] font-bold tracking-widest uppercase transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-500 hover:text-red-600 dark:hover:text-white text-[11px] font-bold tracking-widest uppercase transition-colors">
              Terms of Service
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;