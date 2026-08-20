import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/Button';
import { Phone, ArrowRight, Atom, BrainCircuit } from 'lucide-react';
import dashLogo from '../assets/dashLogo.webp';

export const Hero = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary-600/20 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[100px] mix-blend-screen" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-6">
              <span className="flex h-2 w-2 rounded-full bg-accent-500 animate-pulse" />
              <span className="text-xs font-semibold tracking-wider text-primary-100">{t('hero', 'badge')}</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight mb-6">
              <span className="block text-white">{t('hero', 'heading').toString().split(' ').slice(0, -1).join(' ')}</span>
              <span className="text-gradient block mt-2">{t('hero', 'heading').toString().split(' ').slice(-1).join(' ')}</span>
            </h1>
            
            <p className="text-lg md:text-xl text-primary-200 mb-8 leading-relaxed max-w-xl">
              {t('hero', 'subheading')}
            </p>
            
            <div className="flex flex-wrap items-center gap-4">
              <Button size="lg" asChild className="group">
                <a href="#courses">
                  {t('hero', 'exploreBtn')}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button variant="secondary" size="lg" asChild>
                <a href="tel:+91798430977">
                  <Phone className="mr-2 w-5 h-5" />
                  {t('hero', 'callUs')}
                </a>
              </Button>
            </div>
          </motion.div>

          {/* Visual Elements */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative lg:h-[600px] flex items-center justify-center hidden md:flex"
          >
            {/* Glowing Orb */}
            <div className="absolute w-[400px] h-[400px] rounded-full border border-white/10 bg-gradient-to-tr from-primary-900/50 to-primary-600/20 backdrop-blur-3xl animate-[spin_60s_linear_infinite]" />
            
            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-10 right-10 glass-card p-4 rounded-xl flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                <Atom className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">5+ Expert Subjects</p>
                <p className="text-xs text-primary-300">In-depth Learning</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [10, -10, 10] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-20 left-0 glass-card p-4 rounded-xl flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-accent-500/20 flex items-center justify-center text-accent-500">
                <BrainCircuit className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">JEE • NEET • CHSE</p>
                <p className="text-xs text-primary-300">Competitive Edge</p>
              </div>
            </motion.div>

            {/* Central Visual Image Placeholder */}
            <div className="relative w-[350px] h-[450px] rounded-2xl overflow-hidden glass p-2 shadow-2xl shadow-primary-500/20 transform rotate-2 hover:rotate-0 transition-transform duration-500">
              <div className="absolute inset-0 bg-gradient-to-t from-primary-950 to-transparent z-10" />
              <img 
                src={dashLogo} 
                alt="Science Education" 
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            
          </motion.div>
        </div>
      </div>
    </section>
  );
};
