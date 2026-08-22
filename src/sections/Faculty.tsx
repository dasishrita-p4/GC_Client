import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionTitle } from '../components/SectionTitle';
import { facultyData } from '../data/faculty';
import { GraduationCap } from 'lucide-react';

export const Faculty = () => {
  const { t } = useLanguage();

  return (
    <section id="faculty" className="py-16 sm:py-20 md:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle title={t('faculty', 'heading') as string} />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {facultyData.map((faculty, index) => (
            <motion.div
              key={faculty.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass-card overflow-hidden group border border-white/10 flex flex-col justify-between"
            >
              <div className="relative h-64 sm:h-72 md:h-80 overflow-hidden bg-primary-950">
                <div className="absolute inset-0 bg-primary-950/20 group-hover:bg-transparent transition-colors z-10" />
                <img 
                  src={faculty.image} 
                  alt={faculty.name} 
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                
                {/* Subject Badge */}
                <div className="absolute top-3.5 left-3.5 z-20">
                  <span className="px-3 py-1 bg-black/60 backdrop-blur-md border border-white/15 rounded-full text-xs font-bold text-cyan-300 shadow-md">
                    {faculty.subject}
                  </span>
                </div>
              </div>
              
              <div className="p-5 sm:p-6 relative z-30 bg-primary-950/90 backdrop-blur-md border-t border-white/5 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
                    {faculty.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-accent-400 font-medium mb-3 flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 shrink-0" />
                    <span>{faculty.title}</span>
                  </p>
                </div>
                
                <div className="flex flex-col gap-2 mt-2 pt-3 border-t border-white/10 text-xs sm:text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-primary-300">Experience:</span>
                    <span className="text-white font-medium">{faculty.experience}</span>
                  </div>
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-primary-300 shrink-0">Specialization:</span>
                    <span className="text-white font-medium text-right line-clamp-2">{faculty.specialization}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
