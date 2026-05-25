import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
// Fixed: Added 'Target' and removed unused icons to clear warnings
import { Check, HelpCircle, ArrowRight, Zap, Target, Crown, Shield } from 'lucide-react';

const pricingPlans = [
  {
    id: 1,
    title: "1 MONTH",
    subtitle: "BASIC ACCESS",
    single: "16,000",
    couple: "30,000",
    features: ["Standard Gym Access", "Floor Trainer Support", "Locker Room Access", "1 Fitness Assessment"],
    popular: false,
    icon: Zap
  },
  {
    id: 2,
    title: "3 MONTHS",
    subtitle: "COMMITMENT PLAN",
    single: "42,000",
    couple: "78,000",
    features: ["All Basic Features", "Personalized Workout Plan", "Nutrition Guide", "2 Guest Passes"],
    popular: false,
    icon: Target
  },
  {
    id: 3,
    title: "6 MONTHS",
    subtitle: "TRANSFORMATION",
    single: "66,000",
    couple: "120,000",
    features: ["Everything in 3 Months", "Advanced Body Stats", "Supplement Consulting", "1 Free PT Session", "Priority Support"],
    popular: true,
    icon: Crown
  },
  {
    id: 4,
    title: "1 YEAR",
    subtitle: "ELITE LIFESTYLE",
    single: "120,000",
    couple: "228,000",
    features: ["Full VIP Access", "3 PT Sessions Included", "Unlimited Guest Passes", "VIP Lounge Access", "Free Gym Apparel"],
    popular: false,
    icon: Shield
  }
];

const faqs = [
  { q: "Registration fee kitni hai?", a: "Standard registration fee Rs. 5,000 hai jo har naye member ko pay karni hoti hai." },
  { q: "Kya main membership freeze kar sakta hoon?", a: "Ji haan, 6 mahine aur 1 saal wale plans par aap 15-30 days tak membership freeze kar sakte hain." },
  { q: "Couple plan mein kon shamil ho sakta hai?", a: "Couple plan friends, siblings ya partners ke liye available hai." },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const PricingPage = () => {
  const [activeTab, setActiveTab] = useState<'single' | 'couple'>('single');

  return (
    <div className="bg-white dark:bg-[#050505] transition-colors duration-500">
      
      {/* 1. Sub-Hero Section */}
      <section className="relative w-full h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2000" 
            className="w-full h-full object-cover opacity-20 dark:opacity-40 grayscale"
            alt="Pricing bg"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#050505] via-transparent to-transparent"></div>
        </div>

        <div className="relative z-10 text-center px-6">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-1 bg-red-600"></div>
            <span className="text-sm font-black tracking-[0.4em] uppercase text-red-600">Invest in Yourself</span>
            <div className="w-12 h-1 bg-red-600"></div>
          </motion.div>
          <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-gray-900 dark:text-white leading-none">
            MEMBERSHIP <span className="text-red-600">PLANS</span>
          </h1>
          <p className="mt-6 text-gray-500 dark:text-gray-400 font-bold uppercase tracking-widest text-xs max-w-xl mx-auto">
            Transparent pricing for elite performance. No hidden costs. Just pure intensity.
          </p>
        </div>
      </section>

      {/* 2. Switcher Section */}
      <div className="max-w-[1400px] mx-auto px-6 -mt-10 relative z-20">
        <div className="flex justify-center">
          <div className="p-2 bg-white dark:bg-[#0a0a0a] border border-black/5 dark:border-white/10 rounded-2xl shadow-2xl backdrop-blur-xl flex gap-2">
            <button 
              onClick={() => setActiveTab('single')}
              className={`px-8 py-3 rounded-xl font-black uppercase text-xs tracking-widest transition-all ${activeTab === 'single' ? 'bg-red-600 text-white' : 'text-gray-500'}`}
            >
              Single
            </button>
            <button 
              onClick={() => setActiveTab('couple')}
              className={`px-8 py-3 rounded-xl font-black uppercase text-xs tracking-widest transition-all ${activeTab === 'couple' ? 'bg-red-600 text-white' : 'text-gray-500'}`}
            >
              Couple
            </button>
          </div>
        </div>
      </div>

      {/* 3. Detailed Cards Grid */}
      <section className="relative w-full py-24 px-6">
        <div className="max-w-[1400px] mx-auto">
          <motion.div variants={containerVariants} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pricingPlans.map((plan) => (
              <motion.div 
                key={plan.id}
                variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                className={`relative flex flex-col p-8 rounded-[2.5rem] border transition-all duration-500 ${plan.popular ? 'bg-gray-50 dark:bg-white/[0.04] border-red-600/50 shadow-2xl scale-105 z-10' : 'bg-white dark:bg-white/[0.02] border-black/10 dark:border-white/10'}`}
              >
                {plan.popular && (
                  <div className="absolute top-6 right-6 bg-red-600 text-white text-[9px] font-black uppercase px-4 py-1.5 rounded-full shadow-lg">Most Popular</div>
                )}
                
                <div className="mb-8">
                  <plan.icon size={32} className="text-red-600 mb-4" />
                  <h3 className="text-2xl font-black uppercase text-gray-900 dark:text-white">{plan.title}</h3>
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{plan.subtitle}</span>
                </div>

                <div className="mb-10">
                  <div className="flex items-baseline gap-1">
                    <span className="text-sm font-black text-red-600">RS</span>
                    <span className="text-5xl font-black text-gray-900 dark:text-white">
                      {activeTab === 'single' ? plan.single : plan.couple}
                    </span>
                    <span className="text-xs font-bold text-gray-400">/-</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-12 flex-1">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm font-medium text-gray-600 dark:text-gray-400">
                      <Check size={16} className="text-red-600 shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-4 rounded-2xl font-black uppercase text-xs tracking-widest transition-all ${plan.popular ? 'bg-red-600 text-white shadow-xl shadow-red-600/30 hover:bg-black dark:hover:bg-white dark:hover:text-black' : 'bg-black/5 dark:bg-white/10 text-gray-900 dark:text-white hover:bg-red-600 hover:text-white'}`}>
                  Join This Plan
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. FAQ Section */}
      <section className="w-full py-24 bg-black/[0.02] dark:bg-black/20">
        <div className="max-w-[800px] mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black uppercase text-gray-900 dark:text-white transition-colors">Frequently Asked <span className="text-red-600">Questions</span></h2>
          </div>
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <div key={i} className="p-6 bg-white dark:bg-white/[0.02] border border-black/5 dark:border-white/10 rounded-2xl">
                <h4 className="text-sm font-black uppercase tracking-tight text-gray-900 dark:text-white mb-3 flex items-center gap-3">
                  <HelpCircle size={18} className="text-red-600" /> {faq.q}
                </h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Final CTA */}
      <section className="py-32 px-6 text-center">
        <div className="max-w-[1200px] mx-auto bg-red-600 p-16 rounded-[3rem] shadow-2xl shadow-red-600/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-[80px] rounded-full"></div>
          <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-8 relative z-10">Still Unsure About <br />The Best Plan?</h2>
          <button className="bg-white text-black px-12 py-5 rounded-full font-black uppercase text-sm tracking-widest hover:scale-105 transition-all relative z-10 flex items-center gap-3 mx-auto">
            Book Free Consultation <ArrowRight size={20} />
          </button>
        </div>
      </section>

    </div>
  );
};

export default PricingPage;