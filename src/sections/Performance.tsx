import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionTitle } from '../components/SectionTitle';
import { LineChart, Activity, Users, FileText } from 'lucide-react';

export const Performance = () => {
  const { t } = useLanguage();

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <SectionTitle 
          title={t('performance', 'heading') as string}
          subtitle={t('performance', 'subtitle') as string}
        />
        
        <div className="max-w-5xl mx-auto mt-12 glass-card p-6 md:p-10 rounded-3xl bg-primary-950/60">
          {/* Mock Dashboard Header */}
          <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-white font-bold">Performance Analytics</h4>
                <p className="text-xs text-primary-300">Live Mock Test Data</p>
              </div>
            </div>
            <div className="px-3 py-1 bg-green-500/20 text-green-400 text-xs font-bold rounded-full border border-green-500/30">
              Live Updates
            </div>
          </div>
          
          {/* Dashboard Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { icon: FileText, label: "Weekly Tests", value: "12", color: "text-blue-400" },
              { icon: LineChart, label: "Avg. Improvement", value: "32%", color: "text-green-400" },
              { icon: Users, label: "Students Appeared", value: "480+", color: "text-purple-400" },
              { icon: FileText, label: "Tests Conducted", value: "150+", color: "text-orange-400" },
            ].map((stat, i) => (
              <div key={i} className="glass p-4 rounded-xl flex flex-col items-center justify-center text-center group hover:bg-white/10 transition-colors">
                <stat.icon className={`w-6 h-6 mb-2 ${stat.color}`} />
                <span className="text-2xl font-bold text-white mb-1">{stat.value}</span>
                <span className="text-xs text-primary-300 uppercase tracking-wider">{stat.label}</span>
              </div>
            ))}
          </div>

          {/* Fake Graph */}
          <div className="h-48 md:h-64 w-full bg-black/20 rounded-xl relative overflow-hidden flex items-end p-4 gap-2 border border-white/5">
            {/* Grid lines */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:100%_20px]" />
            
            {/* Bars */}
            {[40, 55, 48, 65, 58, 75, 70, 85, 82, 95].map((height, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                whileInView={{ height: `${height}%` }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8, type: 'spring' }}
                className="flex-1 bg-gradient-to-t from-cyan-600 to-cyan-400 rounded-t-sm relative group"
              >
                {/* Tooltip */}
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-primary-950 text-xs font-bold py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                  {height}%
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
