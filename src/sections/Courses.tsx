import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionTitle } from '../components/SectionTitle';
import { Button } from '../components/Button';
import { courses } from '../data/courses';
import { ArrowRight } from 'lucide-react';

export const Courses = () => {
  const { t } = useLanguage();

  return (
    <section id="courses" className="py-16 sm:py-20 md:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle title={t('courses', 'heading') as string} />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className="glass-card flex flex-col justify-between overflow-hidden group border border-white/10 hover:border-cyan-500/40 transition-all"
            >
              <div className="p-5 sm:p-6 flex-grow border-b border-white/5 relative">
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary-500/10 rounded-full blur-xl group-hover:bg-primary-500/20 transition-colors" />
                
                <span className="inline-block px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-semibold text-accent-400 mb-3.5 shadow-sm">
                  {course.target}
                </span>
                
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2.5 group-hover:text-cyan-300 transition-colors leading-snug">
                  {course.title}
                </h3>
                
                <p className="text-xs sm:text-sm text-primary-200 mb-4 line-clamp-3 leading-relaxed">
                  {course.description}
                </p>
                
                <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
                  {course.subjects.map((sub, i) => (
                    <span key={i} className="text-[10px] uppercase tracking-wider px-2 py-0.5 bg-white/5 border border-white/5 rounded text-primary-100 font-medium">
                      {sub}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-3.5 sm:p-4 bg-black/20">
                <Button href="#enroll" variant="ghost" size="sm" className="w-full justify-between text-cyan-400 hover:text-cyan-300 text-xs sm:text-sm">
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
