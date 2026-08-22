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
    <section className="py-16 sm:py-20 md:py-24 bg-primary-900/20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle title={t('methodology', 'heading') as string} />
        
        {/* Desktop View (Horizontal Connected Step Chain) */}
        <div className="hidden lg:block relative mt-16 max-w-5xl mx-auto">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent -translate-y-1/2" />
          
          <div className="grid grid-cols-6 gap-4 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className={`relative flex flex-col items-center text-center ${
                  index % 2 === 0 ? '-mt-10' : 'mt-10'
                }`}
              >
                <div className="w-13 h-13 rounded-full glass flex items-center justify-center text-cyan-400 font-bold text-base mb-3 border border-cyan-500/40 shadow-[0_0_15px_rgba(6,182,212,0.25)] bg-primary-950/80">
                  {step.num}
                </div>
                <h4 className="text-white font-bold text-sm mb-1">{step.title}</h4>
                <p className="text-xs text-primary-300 leading-snug">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile & Tablet View (Responsive Clean Grid / Flow) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 lg:hidden mt-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              className="glass-card p-4 sm:p-5 rounded-2xl flex items-center gap-4 border border-white/10"
            >
              <div className="w-11 h-11 rounded-xl glass flex items-center justify-center text-cyan-400 font-extrabold text-base border border-cyan-500/30 bg-primary-950/70 shrink-0 shadow-md">
                {step.num}
              </div>
              <div>
                <h4 className="text-white font-bold text-base mb-0.5">{step.title}</h4>
                <p className="text-xs text-primary-300">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
