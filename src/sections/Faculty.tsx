import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionTitle } from '../components/SectionTitle';
import { facultyData } from '../data/faculty';
import { Link, Mail } from 'lucide-react';

export const Faculty = () => {
  const { t } = useLanguage();

  return (
    <section id="faculty" className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <SectionTitle title={t('faculty', 'heading') as string} />
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {facultyData.map((faculty, index) => (
            <motion.div
              key={faculty.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass-card overflow-hidden group"
            >
              <div className="relative h-80 overflow-hidden">
                <div className="absolute inset-0 bg-primary-950/20 group-hover:bg-transparent transition-colors z-10" />
                <img 
                  src={faculty.image} 
                  alt={faculty.name} 
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Subject Badge */}
                <div className="absolute top-4 left-4 z-20">
                  <span className="px-3 py-1 bg-black/50 backdrop-blur-md border border-white/10 rounded-full text-xs font-semibold text-white">
                    {faculty.subject}
                  </span>
                </div>
                
                {/* Social Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary-950 via-primary-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 flex items-end justify-center pb-6 gap-4">
                  <a href="#" className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-cyan-500 hover:text-primary-950 transition-colors">
                    <Link className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-cyan-500 hover:text-primary-950 transition-colors">
                    <Link className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-cyan-500 hover:text-primary-950 transition-colors">
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </div>
              
              <div className="p-6 relative z-30 bg-primary-950/80 backdrop-blur-md border-t border-white/5">
                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">{faculty.name}</h3>
                <p className="text-sm text-accent-400 font-medium mb-3">{faculty.title}</p>
                
                <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-white/10 text-sm">
                  <div className="flex justify-between">
                    <span className="text-primary-300">Experience:</span>
                    <span className="text-white font-medium">{faculty.experience}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-primary-300">Expertise:</span>
                    <span className="text-white font-medium text-right w-2/3">{faculty.specialization}</span>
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
