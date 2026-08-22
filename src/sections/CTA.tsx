import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/Button';
import { Phone, CheckCircle2, Send } from 'lucide-react';

export const CTA = () => {
  const { t } = useLanguage();
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    // Mock API call
    setTimeout(() => {
      setFormState('success');
    }, 1200);
  };

  return (
    <section id="enroll" className="py-16 sm:py-20 md:py-24 relative overflow-hidden">
      {/* Animated Glowing Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900 to-primary-950">
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.2),rgba(255,255,255,0))] opacity-40" />
        <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-b from-cyan-500/15 to-purple-500/15 rounded-full blur-[140px] animate-[spin_60s_linear_infinite]" />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 text-center lg:text-left"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-5 sm:mb-6 tracking-tight">
              <span className="text-gradient">{t('cta', 'heading')}</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-primary-200 mb-8 sm:mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              {t('cta', 'text')}
            </p>
            
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 justify-center lg:justify-start">
              <Button href="#enroll-form" size="lg" className="shadow-[0_0_20px_rgba(99,102,241,0.4)]">
                <span>{t('navbar', 'enrollNow')}</span>
                <Send className="w-4 h-4 shrink-0" />
              </Button>
              <Button href="tel:+91798430977" variant="secondary" size="lg">
                <Phone className="w-5 h-5 text-cyan-400 shrink-0" />
                <span>+91 79843 0977</span>
              </Button>
            </div>
          </motion.div>

          {/* Right Admission Form */}
          <motion.div
            id="enroll-form"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 glass-card p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl border border-white/15 shadow-2xl bg-primary-950/80 backdrop-blur-xl"
          >
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 text-center">Admission Enquiry</h3>
            <p className="text-xs sm:text-sm text-primary-300 text-center mb-6">Fill in details to receive a callback from our counsellors</p>
            
            {formState === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-10 text-center"
              >
                <CheckCircle2 className="w-14 h-14 text-green-400 mb-3" />
                <h4 className="text-xl sm:text-2xl font-bold text-white mb-1.5">Thank You!</h4>
                <p className="text-sm sm:text-base text-primary-200 max-w-sm">Our academic counsellor will contact you shortly with course details.</p>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="mt-6"
                  onClick={() => setFormState('idle')}
                >
                  Submit Another Enquiry
                </Button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs text-primary-200 font-medium ml-1">Student Name *</label>
                    <input required type="text" className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-base text-white placeholder:text-primary-400/50 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors" placeholder="Full Name" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-primary-200 font-medium ml-1">Parent Name</label>
                    <input type="text" className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-base text-white placeholder:text-primary-400/50 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors" placeholder="Guardian Name" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs text-primary-200 font-medium ml-1">Phone Number *</label>
                    <input required type="tel" className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-base text-white placeholder:text-primary-400/50 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors" placeholder="+91 XXXXX XXXXX" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-primary-200 font-medium ml-1">Email</label>
                    <input type="email" className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-base text-white placeholder:text-primary-400/50 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors" placeholder="name@example.com" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs text-primary-200 font-medium ml-1">Class *</label>
                    <select required defaultValue="" className="w-full bg-primary-900/90 border border-white/10 rounded-xl px-4 py-3 text-base text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors cursor-pointer">
                      <option value="" disabled>Select Class</option>
                      <option value="9">Class 9</option>
                      <option value="10">Class 10</option>
                      <option value="11">Class 11 (+2 1st Yr)</option>
                      <option value="12">Class 12 (+2 2nd Yr)</option>
                      <option value="graduate">Graduate Mathematics</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-primary-200 font-medium ml-1">Course Interest</label>
                    <select defaultValue="" className="w-full bg-primary-900/90 border border-white/10 rounded-xl px-4 py-3 text-base text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors cursor-pointer">
                      <option value="" disabled>Select Course Focus</option>
                      <option value="board">CHSE / CBSE Board Exam</option>
                      <option value="jee">JEE Main & Advanced</option>
                      <option value="neet">NEET Medical</option>
                      <option value="foundation">Integrated Foundation</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-primary-200 font-medium ml-1">Message (Optional)</label>
                  <textarea rows={3} className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-base text-white placeholder:text-primary-400/50 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors resize-none" placeholder="Any specific questions or subject requirements?" />
                </div>

                <Button type="submit" size="md" className="w-full mt-2" disabled={formState === 'submitting'}>
                  {formState === 'submitting' ? 'Submitting Enquiry...' : 'Submit Enquiry'}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
