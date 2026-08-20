import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionTitle } from '../components/SectionTitle';
import { Lightbulb, Users, Target, UserCheck, Trophy, Laptop } from 'lucide-react';

const reasons = [
  {
    icon: Lightbulb,
    title: "Concept First",
    description: "Strong focus on understanding concepts rather than memorization.",
    color: "text-yellow-400",
    bg: "bg-yellow-400/10"
  },
  {
    icon: Users,
    title: "Expert Faculty",
    description: "Experienced teachers dedicated to student success.",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10"
  },
  {
    icon: Target,
    title: "Regular Assessments",
    description: "Weekly mock tests and performance tracking.",
    color: "text-purple-400",
    bg: "bg-purple-400/10"
  },
  {
    icon: UserCheck,
    title: "Personal Guidance",
    description: "Individual attention and academic mentoring.",
    color: "text-green-400",
    bg: "bg-green-400/10"
  },
  {
    icon: Trophy,
    title: "Competitive Preparation",
    description: "Focused preparation for JEE, NEET and CHSE Odisha.",
    color: "text-orange-400",
    bg: "bg-orange-400/10"
  },
  {
    icon: Laptop,
    title: "Future Ready Learning",
    description: "Modern teaching methods supported by technology.",
    color: "text-blue-400",
    bg: "bg-blue-400/10"
  }
];

export const WhyChooseUs = () => {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-primary-900/30 relative">
      <div className="container mx-auto px-4 md:px-6">
        <SectionTitle title={t('whyChooseUs', 'heading') as string} />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -5 }}
                className="glass-card p-8 group relative overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 blur-3xl opacity-20 transition-opacity group-hover:opacity-40 rounded-full ${reason.bg}`} />
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${reason.bg} ${reason.color} border border-white/5`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                  {reason.title}
                </h3>
                <p className="text-primary-200">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
