import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionTitle } from '../components/SectionTitle';

// Note: These are dummy values and must be replaced with verified results before production.
const achievements = [
  { name: "Rahul S.", exam: "JEE Main", score: "98.2 Percentile", color: "text-blue-400", bg: "bg-blue-400/10" },
  { name: "Sneha P.", exam: "NEET", score: "645 Marks", color: "text-green-400", bg: "bg-green-400/10" },
  { name: "Amit K.", exam: "CHSE Odisha", score: "94%", color: "text-orange-400", bg: "bg-orange-400/10" },
  { name: "Priya M.", exam: "CBSE 10th", score: "96.5%", color: "text-purple-400", bg: "bg-purple-400/10" },
];

export const Results = () => {
  const { t } = useLanguage();

  return (
    <section id="results" className="py-24 relative overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-accent-500/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <SectionTitle title={t('results', 'heading') as string} />
        
        {/* Highlight Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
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
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 mb-2">
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-primary-300 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Student Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass-card p-6 relative overflow-hidden text-center"
            >
              <div className={`absolute -top-10 -right-10 w-24 h-24 rounded-full blur-xl ${item.bg}`} />
              
              <div className="w-16 h-16 mx-auto bg-primary-800 rounded-full mb-4 border-2 border-white/10 flex items-center justify-center overflow-hidden">
                <img 
                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${item.name}`} 
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <h4 className="text-lg font-bold text-white mb-1">{item.name}</h4>
              <div className={`inline-block px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider mb-3 ${item.bg} ${item.color}`}>
                {item.exam}
              </div>
              <div className="text-2xl font-extrabold text-gradient">{item.score}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
