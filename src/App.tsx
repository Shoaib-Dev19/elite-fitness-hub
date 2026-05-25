import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Home Page Sections
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Motivation from './components/Motivation';
import Trainers from './components/Trainers';
import Schedule from './components/Schedule';
import Courses from './components/Courses';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import LocationHours from './components/LocationHours';

// Dedicated Pages
import Programs from './pages/Programs';
import Timetable from './pages/Timetable';
import PricingPage from './pages/PricingPage';
import ContactUs from './pages/ContactUs';

// Utility: Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Landing Page Layout
const Home = () => (
  <div className="relative z-10">
    <Hero />
    <About />
    <Services />
    <Motivation />
    <Trainers />
    <Schedule />
    <Courses />
    <Pricing />
    <Testimonials />
    <LocationHours />
  </div>
);

function App() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <Router>
      <ScrollToTop />
      
      <main className="min-h-screen bg-white dark:bg-[#050505] text-gray-900 dark:text-white font-sans overflow-x-hidden transition-colors duration-500">
        
        <Navbar toggleTheme={toggleTheme} currentTheme={theme} />
        
        <Routes>
          {/* Main Website Route */}
          <Route path="/" element={<Home />} />
          
          {/* Programs Page */}
          <Route path="/programs" element={<Programs />} />
          
          {/* Timetable Page */}
          <Route path="/timetable" element={<Timetable />} />
          
          {/* Pricing Page - Path fixed to '/pricing' to match Navbar */}
          <Route path="/pricing" element={<PricingPage />} />
        
          {/* Contact Page */}
          <Route path="/contact" element={<ContactUs />} />

          {/* Catch-all Route: Agar user galat URL likhe toh Home par bhej de */}
          <Route path="*" element={<Home />} />
        </Routes>

        <Footer />
      </main>
    </Router>
  );
}

export default App;