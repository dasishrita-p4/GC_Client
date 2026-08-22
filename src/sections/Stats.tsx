import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { label: 'Core Subjects', value: '5+', suffix: '' },
  { label: 'Students Guided', value: '500', suffix: '+' },
  { label: 'Mock Tests/Year', value: '150', suffix: '+' },
  { label: 'Success Rate', value: '95', suffix: '%' },
];

export const Stats = () => {
  return (
    <section className="relative mt-6 sm:-mt-8 md:-mt-12 lg:-mt-14 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card p-5 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl border border-white/15 bg-primary-950/80 backdrop-blur-xl shadow-2xl shadow-black/40">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="text-center p-3 sm:p-4 rounded-xl bg-white/[0.03] border border-white/5 hover:border-cyan-500/30 transition-colors"
              >
                <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-1.5 flex items-center justify-center tracking-tight">
                  <span className="text-gradient">{stat.value}</span>
                  <span className="text-cyan-400">{stat.suffix}</span>
                </div>
                <p className="text-xs sm:text-sm md:text-base text-primary-200 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
