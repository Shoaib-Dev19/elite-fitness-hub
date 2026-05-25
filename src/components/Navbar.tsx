import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X, ArrowRight } from 'lucide-react';

const Navbar = ({ toggleTheme, currentTheme }: { toggleTheme?: () => void, currentTheme?: string }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation(); // Current path check karne ke liye

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Saare Pages ke Links yahan hain
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Programs', path: '/programs' },
    { name: 'Timetable', path: '/timetable' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav 
      className={`fixed w-full z-[100] transition-all duration-500 border-b ${
        isScrolled 
          ? 'py-3 bg-white/70 dark:bg-black/60 backdrop-blur-xl border-black/5 dark:border-white/10 shadow-2xl' 
          : 'py-6 bg-transparent border-transparent'
      }`}
    >
      <div className="max-w-[1536px] mx-auto px-6 md:px-12 flex items-center justify-between">
        
        {/* 1. Logo Section - Link to Home */}
        <Link to="/">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-red-600 blur-md opacity-40 group-hover:opacity-80 transition-opacity"></div>
              <svg width="32" height="18" viewBox="0 0 64 32" fill="currentColor" className="text-red-600 relative z-10">
                <path d="M12 8h8v16h-8V8zm32 0h8v16h-8V8zM4 12h4v8H4v-8zm48 0h4v8h-4v-8zM24 14h16v4H24v-4z" />
                <circle cx="32" cy="16" r="6" />
              </svg>
            </div>
            <span className={`text-2xl font-black tracking-tighter uppercase transition-colors duration-500 ${
              currentTheme === 'light' ? 'text-black' : 'text-white'
            }`}>
              Elite<span className="text-red-600">Fitness</span>
            </span>
          </motion.div>
        </Link>

        {/* 2. Desktop Navigation */}
        <div className="hidden lg:flex items-center bg-black/5 dark:bg-white/5 backdrop-blur-md px-8 py-3 rounded-full border border-black/5 dark:border-white/10">
          <ul className="flex items-center gap-10">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link 
                  to={link.path} 
                  className={`text-[11px] font-black uppercase tracking-[0.3em] transition-all hover:text-red-600 relative group ${
                    location.pathname === link.path 
                      ? 'text-red-600' 
                      : currentTheme === 'light' ? 'text-gray-800' : 'text-gray-300'
                  }`}
                >
                  {link.name}
                  <span className={`absolute -bottom-1 left-0 h-[2px] bg-red-600 transition-all group-hover:w-full ${
                    location.pathname === link.path ? 'w-full' : 'w-0'
                  }`}></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* 3. Action Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          
          <button 
            onClick={toggleTheme}
            className={`p-3 rounded-full border transition-all duration-300 ${
              currentTheme === 'light' 
                ? 'bg-gray-100 border-black/10 text-black hover:bg-gray-200' 
                : 'bg-white/5 border-white/10 text-yellow-400 hover:bg-white/10'
            }`}
          >
            {currentTheme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <Link 
            to="/contact" 
            className={`text-[11px] font-black uppercase tracking-widest px-6 py-3 transition-colors ${
              currentTheme === 'light' ? 'text-black hover:text-red-600' : 'text-white hover:text-red-600'
            }`}
          >
            Login
          </Link>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link 
              to="/contact" 
              className="group relative bg-red-600 text-white px-8 py-4 rounded-none overflow-hidden block"
            >
              <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              <span className="relative z-10 text-[11px] font-black uppercase tracking-[0.2em] flex items-center gap-2">
                Join Elite <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </motion.div>
        </div>

        {/* Mobile Toggle Icons */}
        <div className="lg:hidden flex items-center gap-4">
          <button onClick={toggleTheme} className={currentTheme === 'light' ? 'text-black' : 'text-yellow-400'}>
            {currentTheme === 'dark' ? <Sun size={24} /> : <Moon size={24} />}
          </button>
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className={currentTheme === 'light' ? 'text-black' : 'text-white'}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-white dark:bg-black border-b border-black/10 dark:border-white/10 p-8 lg:hidden flex flex-col gap-6 overflow-hidden"
          >
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                onClick={() => setMobileMenuOpen(false)}
                className={`text-2xl font-black uppercase tracking-tighter transition-colors ${
                  location.pathname === link.path ? 'text-red-600' : 'dark:text-white text-black'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <hr className="border-black/10 dark:border-white/10" />
            <div className="flex flex-col gap-4">
               <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="text-lg font-bold uppercase dark:text-white text-black">Login</Link>
               <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="bg-red-600 text-white text-center py-4 font-black uppercase tracking-widest">Join Now</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;