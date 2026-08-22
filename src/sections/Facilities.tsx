import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionTitle } from '../components/SectionTitle';

const facilities = [
  {
    title: "Smart Classrooms",
    description: "Technology-enabled learning environment with interactive smart boards & visual aids.",
    image: "https://images.unsplash.com/photo-1544531586-fde5298cdd40?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Digital Learning",
    description: "Modern digital study modules, video lectures, and 3D visual study material.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Science Lab",
    description: "Practical experiments and hands-on conceptual understanding of physics & chemistry.",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Library & Self-Study Space",
    description: "Extensive curated reference materials, peaceful study atmosphere, and doubt counters.",
    image: "https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&q=80&w=800"
  }
];

export const Facilities = () => {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-primary-900/30 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle title={t('facilities', 'heading') as string} />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          {facilities.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="relative h-64 sm:h-72 md:h-80 rounded-2xl overflow-hidden group border border-white/10 shadow-lg"
            >
              <img 
                src={item.image} 
                alt={item.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-950 via-primary-950/60 to-transparent" />
              
              <div className="absolute inset-0 p-5 sm:p-6 md:p-8 flex flex-col justify-end">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-1.5">{item.title}</h3>
                <p className="text-primary-200 text-xs sm:text-sm md:text-base max-w-md transition-all duration-300 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 sm:translate-y-2 sm:group-hover:translate-y-0 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
