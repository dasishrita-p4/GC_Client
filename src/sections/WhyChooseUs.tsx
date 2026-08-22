import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionTitle } from '../components/SectionTitle';
import { Lightbulb, Users, Target, UserCheck, Trophy, Laptop } from 'lucide-react';

const reasons = [
  {
    icon: Lightbulb,
    title: "Concept First",
    description: "Strong focus on understanding concepts deeply rather than rote memorization.",
    color: "text-yellow-400",
    bg: "bg-yellow-400/10"
  },
  {
    icon: Users,
    title: "Expert Faculty",
    description: "Experienced teachers dedicated to student academic progress and clarity.",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10"
  },
  {
    icon: Target,
    title: "Regular Assessments",
    description: "Weekly mock tests and performance tracking with detailed analytics.",
    color: "text-purple-400",
    bg: "bg-purple-400/10"
  },
  {
    icon: UserCheck,
    title: "Personal Guidance",
    description: "Individual attention, 1-on-1 doubt clearing, and academic mentoring.",
    color: "text-green-400",
    bg: "bg-green-400/10"
  },
  {
    icon: Trophy,
    title: "Competitive Preparation",
    description: "Focused preparation strategy for JEE, NEET, and CHSE Odisha Board exams.",
    color: "text-orange-400",
    bg: "bg-orange-400/10"
  },
  {
    icon: Laptop,
    title: "Future Ready Learning",
    description: "Modern visual teaching methods supported by technology and digital study modules.",
    color: "text-blue-400",
    bg: "bg-blue-400/10"
  }
];

export const WhyChooseUs = () => {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-primary-900/30 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle title={t('whyChooseUs', 'heading') as string} />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="glass-card p-6 sm:p-8 group relative overflow-hidden flex flex-col justify-between border border-white/10"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 blur-3xl opacity-20 transition-opacity group-hover:opacity-40 rounded-full ${reason.bg}`} />
                <div>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 sm:mb-6 ${reason.bg} ${reason.color} border border-white/5 shadow-md`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2.5 group-hover:text-cyan-300 transition-colors">
                    {reason.title}
                  </h3>
                  <p className="text-sm sm:text-base text-primary-200 leading-relaxed">
                    {reason.description}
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
