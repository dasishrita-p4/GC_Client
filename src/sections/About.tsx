import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionTitle } from '../components/SectionTitle';
import { CheckCircle2 } from 'lucide-react';

export const About = () => {
  const { t } = useLanguage();
  
  // @ts-ignore
  const points: string[] = t('about', 'points') || [];

  return (
    <section id="about" className="py-16 sm:py-20 md:py-24 relative overflow-hidden">
      {/* Background soft glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Text & Points */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <SectionTitle 
              title={t('about', 'heading') as string} 
              align="left"
              className="mb-6 sm:mb-8"
            />
            <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-white mb-4 sm:mb-6 leading-snug">
              {t('about', 'subheading')}
            </h3>
            <p className="text-base sm:text-lg text-primary-200 mb-8 leading-relaxed">
              {t('about', 'content')}
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              {Array.isArray(points) && points.map((point, index) => (
                <div key={index} className="flex items-start gap-3 p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-primary-100 font-medium leading-snug">{point}</span>
                </div>
              ))}
            </div>
          </motion.div>
          
          {/* Right Circular Visual Journey */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative flex items-center justify-center pt-4 lg:pt-0"
          >
            {/* Circular Science Diagram */}
            <div className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 relative flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-primary-500/30 animate-[spin_40s_linear_infinite] border-dashed" />
              <div className="absolute inset-3 sm:inset-4 rounded-full border border-cyan-500/20 animate-[spin_30s_linear_reverse_infinite]" />
              
              <div className="glass-card w-4/5 h-4/5 rounded-full flex flex-col items-center justify-center text-center p-6 sm:p-8 shadow-2xl shadow-primary-500/20 relative overflow-hidden border border-white/15">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 to-purple-600/20 z-0" />
                <div className="z-10 flex flex-col gap-2 sm:gap-3">
                  {['LEARN', 'UNDERSTAND', 'PRACTICE', 'TEST', 'ACHIEVE'].map((step, i) => (
                    <div key={step} className="flex flex-col items-center">
                      <span className="text-xs sm:text-sm font-bold tracking-widest text-white">{step}</span>
                      {i !== 4 && <div className="w-[1px] h-2 sm:h-3 bg-primary-400 my-0.5" />}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
