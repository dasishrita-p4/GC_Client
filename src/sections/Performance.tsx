import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionTitle } from '../components/SectionTitle';
import { LineChart, Activity, Users, FileText } from 'lucide-react';

export const Performance = () => {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-20 md:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle 
          title={t('performance', 'heading') as string}
          subtitle={t('performance', 'subtitle') as string}
        />
        
        <div className="max-w-5xl mx-auto mt-8 sm:mt-12 glass-card p-5 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-primary-950/70 border border-white/15 shadow-2xl">
          {/* Mock Dashboard Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 sm:mb-8 border-b border-white/10 pb-5 sm:pb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-white font-bold text-base sm:text-lg">Performance Analytics</h4>
                <p className="text-xs text-primary-300">Live Mock Test & Assessment Trends</p>
              </div>
            </div>
            <div className="px-3 py-1 bg-green-500/20 text-green-400 text-xs font-bold rounded-full border border-green-500/30 flex items-center gap-1.5 self-start sm:self-auto">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span>Live Updates</span>
            </div>
          </div>
          
          {/* Dashboard Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
            {[
              { icon: FileText, label: "Weekly Tests", value: "12+", color: "text-blue-400" },
              { icon: LineChart, label: "Avg. Growth", value: "32%", color: "text-green-400" },
              { icon: Users, label: "Students", value: "500+", color: "text-purple-400" },
              { icon: FileText, label: "Mock Papers", value: "150+", color: "text-orange-400" },
            ].map((stat, i) => (
              <div key={i} className="glass p-3 sm:p-4 rounded-xl flex flex-col items-center justify-center text-center group hover:bg-white/10 transition-colors border border-white/5">
                <stat.icon className={`w-5 h-5 sm:w-6 sm:h-6 mb-1.5 sm:mb-2 ${stat.color}`} />
                <span className="text-xl sm:text-2xl font-extrabold text-white mb-0.5">{stat.value}</span>
                <span className="text-[10px] sm:text-xs text-primary-300 uppercase tracking-wider font-medium">{stat.label}</span>
              </div>
            ))}
          </div>

          {/* Graph Visual */}
          <div className="h-44 sm:h-56 md:h-64 w-full bg-black/30 rounded-xl relative overflow-hidden flex items-end p-3 sm:p-4 gap-1.5 sm:gap-2 md:gap-3 border border-white/5">
            {/* Grid lines */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:100%_24px] pointer-events-none" />
            
            {/* Bars */}
            {[40, 55, 48, 65, 58, 75, 70, 85, 82, 95].map((height, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                whileInView={{ height: `${height}%` }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.7, type: 'spring' }}
                className="flex-1 bg-gradient-to-t from-cyan-600 to-cyan-400 rounded-t-sm relative group cursor-pointer"
              >
                {/* Tooltip */}
                <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-white text-primary-950 text-[10px] sm:text-xs font-bold py-0.5 px-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg">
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
