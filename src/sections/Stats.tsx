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
    <section className="relative -mt-16 z-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="glass-card p-8 grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/10">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="text-center px-4"
            >
              <div className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center justify-center">
                <span>{stat.value}</span>
                <span className="text-primary-400">{stat.suffix}</span>
              </div>
              <p className="text-sm md:text-base text-primary-200 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
