import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionTitle } from '../components/SectionTitle';
import { Atom, FlaskConical, Sigma, Dna, Terminal } from 'lucide-react';

const subjects = [
  {
    name: "Physics",
    icon: Atom,
    topics: "Mechanics, Thermodynamics, Electromagnetism, Optics",
    color: "from-blue-500 to-cyan-400"
  },
  {
    name: "Chemistry",
    icon: FlaskConical,
    topics: "Organic, Inorganic, Physical Chemistry",
    color: "from-purple-500 to-pink-500"
  },
  {
    name: "Mathematics",
    icon: Sigma,
    topics: "Algebra, Calculus, Geometry, Trigonometry",
    color: "from-yellow-400 to-orange-500"
  },
  {
    name: "Biology",
    icon: Dna,
    topics: "Cell Biology, Genetics, Human Physiology",
    color: "from-green-400 to-emerald-500"
  },
  {
    name: "Information Technology",
    icon: Terminal,
    topics: "Programming, Computer Fundamentals, Digital Skills",
    color: "from-indigo-500 to-blue-500"
  }
];

export const Subjects = () => {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-primary-950 relative overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] opacity-30" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <SectionTitle title={t('subjects', 'heading') as string} />
        
        <div className="flex flex-wrap justify-center gap-6">
          {subjects.map((subject, index) => {
            const Icon = subject.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -10 }}
                className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] glass-card p-6 relative overflow-hidden group"
              >
                <div className={`absolute -right-10 -top-10 w-40 h-40 bg-gradient-to-br ${subject.color} opacity-10 rounded-full blur-2xl group-hover:opacity-30 transition-opacity`} />
                
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 bg-gradient-to-br ${subject.color} shadow-lg relative z-10`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-2 relative z-10">{subject.name}</h3>
                <p className="text-primary-200 text-sm leading-relaxed relative z-10">
                  {subject.topics}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
