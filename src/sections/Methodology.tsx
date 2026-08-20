import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionTitle } from '../components/SectionTitle';

const steps = [
  { num: "01", title: "Concept", desc: "Building strong foundation" },
  { num: "02", title: "Explanation", desc: "Detailed subject clarity" },
  { num: "03", title: "Practice", desc: "Extensive problem solving" },
  { num: "04", title: "Assessment", desc: "Weekly mock tests" },
  { num: "05", title: "Analysis", desc: "Performance tracking" },
  { num: "06", title: "Improvement", desc: "Targeted mentoring" },
];

export const Methodology = () => {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-primary-900/20 relative">
      <div className="container mx-auto px-4 md:px-6">
        <SectionTitle title={t('methodology', 'heading') as string} />
        
        <div className="relative mt-16 max-w-5xl mx-auto">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent -translate-y-1/2" />
          
          {/* Connecting Line (Mobile) */}
          <div className="md:hidden absolute top-0 bottom-0 left-8 w-0.5 bg-gradient-to-b from-transparent via-cyan-500/50 to-transparent" />

          <div className="grid grid-cols-1 md:grid-cols-6 gap-8 md:gap-4 relative z-10 pl-16 md:pl-0">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className={`relative flex flex-col items-start md:items-center text-left md:text-center ${index % 2 === 0 ? 'md:-mt-12' : 'md:mt-12'}`}
              >
                {/* Node */}
                <div className="absolute left-[-3.5rem] md:static w-14 h-14 rounded-full glass flex items-center justify-center text-cyan-400 font-bold text-lg mb-4 border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                  {step.num}
                </div>
                
                <h4 className="text-white font-bold mb-1">{step.title}</h4>
                <p className="text-xs text-primary-300">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
