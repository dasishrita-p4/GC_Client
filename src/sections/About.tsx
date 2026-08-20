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
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <SectionTitle 
              title={t('about', 'heading') as string} 
              align="left"
              className="mb-8"
            />
            <h3 className="text-xl md:text-2xl font-medium text-white mb-6">
              {t('about', 'subheading')}
            </h3>
            <p className="text-lg text-primary-200 mb-8 leading-relaxed">
              {t('about', 'content')}
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {Array.isArray(points) && points.map((point, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span className="text-primary-100">{point}</span>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Circular Science Diagram */}
            <div className="aspect-square max-w-md mx-auto relative flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-primary-500/30 animate-[spin_40s_linear_infinite] border-dashed" />
              <div className="absolute inset-4 rounded-full border border-cyan-500/20 animate-[spin_30s_linear_reverse_infinite]" />
              
              <div className="glass-card w-4/5 h-4/5 rounded-full flex flex-col items-center justify-center text-center p-8 shadow-2xl shadow-primary-500/20 relative overflow-hidden">
                 <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 to-purple-600/20 z-0" />
                 <div className="z-10 flex flex-col gap-4">
                    {['LEARN', 'UNDERSTAND', 'PRACTICE', 'TEST', 'ACHIEVE'].map((step, i) => (
                      <div key={step} className="flex flex-col items-center">
                        <span className="text-sm font-bold tracking-widest text-white">{step}</span>
                        {i !== 4 && <div className="w-[1px] h-3 bg-primary-400 my-1" />}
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
