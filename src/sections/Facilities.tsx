import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionTitle } from '../components/SectionTitle';

const facilities = [
  {
    title: "Smart Classrooms",
    description: "Technology-enabled learning environment with interactive panels.",
    image: "https://images.unsplash.com/photo-1544531586-fde5298cdd40?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Digital Learning",
    description: "Modern digital resources and 3D visual study material.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Science Lab",
    description: "Practical and visual understanding of scientific concepts.",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Library & Study Space",
    description: "Extensive reference materials and peaceful examination resources.",
    image: "https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&q=80&w=800"
  }
];

export const Facilities = () => {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-primary-900/30 relative">
      <div className="container mx-auto px-4 md:px-6">
        <SectionTitle title={t('facilities', 'heading') as string} />
        
        <div className="grid md:grid-cols-2 gap-6">
          {facilities.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="relative h-64 md:h-80 rounded-2xl overflow-hidden group"
            >
              <img 
                src={item.image} 
                alt={item.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-950 via-primary-950/50 to-transparent" />
              
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-primary-200 text-sm md:text-base max-w-md transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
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
