import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/Button';
import { Phone, ArrowRight, Atom, BrainCircuit } from 'lucide-react';
import dashLogo from '../assets/dashLogo.webp';

export const Hero = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative min-h-[calc(100vh-2rem)] flex items-center pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 md:pb-24 overflow-hidden">
      {/* Ambient Background Lights */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-1/4 w-[350px] sm:w-[600px] lg:w-[800px] h-[350px] sm:h-[600px] lg:h-[800px] bg-primary-600/20 rounded-full blur-[100px] sm:blur-[140px] mix-blend-screen" />
        <div className="absolute bottom-0 left-10 w-[300px] sm:w-[500px] lg:w-[600px] h-[300px] sm:h-[500px] lg:h-[600px] bg-purple-600/20 rounded-full blur-[90px] sm:blur-[120px] mix-blend-screen" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.15),rgba(255,255,255,0))]" />
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Text Content (Col 1 to 7 on lg) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 flex flex-col items-start text-left max-w-2xl lg:max-w-none"
          >
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-6 shadow-inner">
              <span className="flex h-2.5 w-2.5 rounded-full bg-accent-500 animate-pulse shrink-0" />
              <span className="text-xs sm:text-sm font-semibold tracking-wider text-primary-100 uppercase">
                {t('hero', 'badge')}
              </span>
            </div>
            
            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.15] mb-6">
              <span className="block text-white">
                {t('hero', 'heading').toString().split(' ').slice(0, -1).join(' ')}
              </span>
              <span className="text-gradient block mt-1">
                {t('hero', 'heading').toString().split(' ').slice(-1).join(' ')}
              </span>
            </h1>
            
            {/* Subheading */}
            <p className="text-base sm:text-lg md:text-xl text-primary-200 mb-8 sm:mb-10 leading-relaxed max-w-xl">
              {t('hero', 'subheading')}
            </p>
            
            {/* Actions Buttons Row */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 w-full sm:w-auto">
              <Button href="#courses" size="lg" className="group">
                <span>{t('hero', 'exploreBtn')}</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform shrink-0" />
              </Button>
              <Button href="tel:+91798430977" variant="secondary" size="lg">
                <Phone className="w-5 h-5 text-cyan-400 shrink-0" />
                <span>{t('hero', 'callUs')}</span>
              </Button>
            </div>
          </motion.div>

          {/* Right Visual Poster & Floating Badges (Col 8 to 12 on lg) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="lg:col-span-5 relative flex items-center justify-center mt-6 lg:mt-0"
          >
            {/* Glowing Orb Background */}
            <div className="absolute w-[280px] sm:w-[380px] lg:w-[420px] h-[280px] sm:h-[380px] lg:h-[420px] rounded-full border border-white/10 bg-gradient-to-tr from-primary-900/60 to-primary-600/30 backdrop-blur-3xl animate-[spin_60s_linear_infinite]" />
            
            {/* Top Floating Badge */}
            <motion.div 
              animate={{ y: [-8, 8, -8] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
              className="absolute -top-4 sm:top-4 right-0 sm:right-2 z-20 glass-card p-3 sm:p-4 rounded-xl flex items-center gap-3 shadow-xl border border-white/15"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
                <Atom className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold text-white leading-tight">5+ Expert Subjects</p>
                <p className="text-[10px] sm:text-xs text-primary-300">In-depth Learning</p>
              </div>
            </motion.div>

            {/* Bottom Floating Badge */}
            <motion.div 
              animate={{ y: [8, -8, 8] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-4 sm:bottom-6 left-0 sm:left-2 z-20 glass-card p-3 sm:p-4 rounded-xl flex items-center gap-3 shadow-xl border border-white/15"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-accent-500/20 flex items-center justify-center text-accent-400 shrink-0">
                <BrainCircuit className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold text-white leading-tight">JEE • NEET • CHSE</p>
                <p className="text-[10px] sm:text-xs text-primary-300">Competitive Edge</p>
              </div>
            </motion.div>

            {/* Central Poster Card */}
            <div className="relative w-[280px] sm:w-[330px] lg:w-[350px] aspect-[3/4] rounded-2xl overflow-hidden glass p-2 shadow-2xl shadow-primary-500/25 transform sm:rotate-1 hover:rotate-0 transition-transform duration-500 z-10">
              <div className="absolute inset-0 bg-gradient-to-t from-primary-950/90 via-transparent to-transparent z-10 pointer-events-none" />
              <img 
                src={dashLogo} 
                alt="Ganita Chatasali Science Coaching" 
                className="w-full h-full object-cover rounded-xl"
                loading="eager"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
