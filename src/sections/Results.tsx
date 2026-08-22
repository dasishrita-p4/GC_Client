import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionTitle } from '../components/SectionTitle';

// Note: These are dummy values and must be replaced with verified results before production.
const achievements = [
  { name: "Rahul S.", exam: "JEE Main", score: "98.2 %ile", color: "text-blue-400", bg: "bg-blue-400/10" },
  { name: "Sneha P.", exam: "NEET", score: "645 Marks", color: "text-green-400", bg: "bg-green-400/10" },
  { name: "Amit K.", exam: "CHSE Odisha", score: "94%", color: "text-orange-400", bg: "bg-orange-400/10" },
  { name: "Priya M.", exam: "CBSE 10th", score: "96.5%", color: "text-purple-400", bg: "bg-purple-400/10" },
];

export const Results = () => {
  const { t } = useLanguage();

  return (
    <section id="results" className="py-16 sm:py-20 md:py-24 relative overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[800px] h-[300px] sm:h-[400px] bg-accent-500/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle title={t('results', 'heading') as string} />
        
        {/* Highlight Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16">
          {[
            { label: "Board Success Rate", value: "95%+" },
            { label: "Students Improving", value: "92%" },
            { label: "Competitive Selections", value: "100+" },
            { label: "Students Mentored", value: "500+" }
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="text-center p-3 sm:p-4 rounded-xl bg-white/[0.02] border border-white/5"
            >
              <div className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 mb-1 sm:mb-2">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm md:text-base text-primary-300 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Student Achievement Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className="glass-card p-5 sm:p-6 relative overflow-hidden text-center border border-white/10 flex flex-col items-center justify-between"
            >
              <div className={`absolute -top-10 -right-10 w-24 h-24 rounded-full blur-xl ${item.bg}`} />
              
              <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto bg-primary-800 rounded-full mb-3.5 border-2 border-white/15 flex items-center justify-center overflow-hidden shadow-inner">
                <img 
                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${item.name}`} 
                  alt={item.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              
              <div>
                <h4 className="text-base sm:text-lg font-bold text-white mb-1">{item.name}</h4>
                <div className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-2.5 ${item.bg} ${item.color} border border-white/5`}>
                  {item.exam}
                </div>
              </div>
              
              <div className="text-xl sm:text-2xl font-extrabold text-gradient">{item.score}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
