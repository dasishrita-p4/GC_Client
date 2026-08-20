import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionTitle } from '../components/SectionTitle';
import { Button } from '../components/Button';
import { courses } from '../data/courses';

export const Courses = () => {
  const { t } = useLanguage();

  return (
    <section id="courses" className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <SectionTitle title={t('courses', 'heading') as string} />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass-card flex flex-col overflow-hidden group"
            >
              <div className="p-6 flex-grow border-b border-white/5 relative">
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary-500/10 rounded-full blur-xl group-hover:bg-primary-500/20 transition-colors" />
                <span className="inline-block px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-semibold text-accent-400 mb-4">
                  {course.target}
                </span>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                  {course.title}
                </h3>
                <p className="text-sm text-primary-200 mb-4 line-clamp-3">
                  {course.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {course.subjects.map((sub, i) => (
                    <span key={i} className="text-[10px] uppercase tracking-wider px-2 py-1 bg-white/5 rounded text-primary-100">
                      {sub}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-4 bg-black/20">
                <Button variant="ghost" className="w-full justify-between text-cyan-400 hover:text-cyan-300">
                  Learn More
                  <span className="text-lg">→</span>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
