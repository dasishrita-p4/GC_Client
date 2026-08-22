import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionTitle } from '../components/SectionTitle';
import { Atom, FlaskConical, Sigma, Dna, Terminal } from 'lucide-react';

const subjects = [
  {
    name: "Physics",
    icon: Atom,
    topics: "Mechanics, Thermodynamics, Electromagnetism, Modern Physics & Optics",
    color: "from-blue-500 to-cyan-400"
  },
  {
    name: "Chemistry",
    icon: FlaskConical,
    topics: "Organic, Inorganic, Physical Chemistry & Practical Laboratory Concepts",
    color: "from-purple-500 to-pink-500"
  },
  {
    name: "Mathematics",
    icon: Sigma,
    topics: "Algebra, Calculus, Coordinate Geometry, Vectors & Trigonometry",
    color: "from-yellow-400 to-orange-500"
  },
  {
    name: "Biology",
    icon: Dna,
    topics: "Cell Biology, Genetics, Human Physiology, Botany & Zoology",
    color: "from-green-400 to-emerald-500"
  },
  {
    name: "Information Technology",
    icon: Terminal,
    topics: "Programming Fundamentals, Python/C++, Data Structures & Logic",
    color: "from-indigo-500 to-blue-500"
  }
];

export const Subjects = () => {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-primary-950 relative overflow-hidden">
      {/* Grid Background Texture */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] opacity-30 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle title={t('subjects', 'heading') as string} />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {subjects.map((subject, index) => {
            const Icon = subject.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                whileHover={{ y: -6 }}
                className="glass-card p-6 sm:p-7 relative overflow-hidden group border border-white/10 flex flex-col justify-between"
              >
                <div className={`absolute -right-10 -top-10 w-40 h-40 bg-gradient-to-br ${subject.color} opacity-10 rounded-full blur-2xl group-hover:opacity-30 transition-opacity`} />
                
                <div>
                  <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center mb-5 sm:mb-6 bg-gradient-to-br ${subject.color} shadow-lg relative z-10`}>
                    <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                  </div>
                  
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2.5 relative z-10 group-hover:text-cyan-300 transition-colors">
                    {subject.name}
                  </h3>
                  
                  <p className="text-primary-200 text-xs sm:text-sm leading-relaxed relative z-10">
                    {subject.topics}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
