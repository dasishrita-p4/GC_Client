import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/Button';
import { Phone, CheckCircle2 } from 'lucide-react';

export const CTA = () => {
  const { t } = useLanguage();
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    // Mock API call
    setTimeout(() => {
      setFormState('success');
    }, 1500);
  };

  return (
    <section id="enroll" className="py-24 relative overflow-hidden">
      {/* Animated Glowing Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900 to-primary-950">
        <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30" />
        <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-b from-cyan-500/20 to-purple-500/20 rounded-full blur-[120px] animate-[spin_60s_linear_infinite]" />
      </div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-center lg:text-left"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-gradient">{t('cta', 'heading')}</span>
            </h2>
            <p className="text-xl text-primary-200 mb-8 max-w-lg mx-auto lg:mx-0">
              {t('cta', 'text')}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <Button size="lg" className="w-full sm:w-auto text-lg shadow-[0_0_20px_rgba(99,102,241,0.4)]">
                {t('navbar', 'enrollNow')}
              </Button>
              <Button variant="secondary" size="lg" className="w-full sm:w-auto text-lg" asChild>
                <a href="tel:+91798430977">
                  <Phone className="mr-2 w-5 h-5" />
                  +91 79843 0977
                </a>
              </Button>
            </div>
          </motion.div>

          {/* Admission Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6 md:p-8"
          >
            <h3 className="text-2xl font-bold text-white mb-6 text-center">Admission Enquiry</h3>
            
            {formState === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <CheckCircle2 className="w-16 h-16 text-green-400 mb-4" />
                <h4 className="text-2xl font-bold text-white mb-2">Thank You!</h4>
                <p className="text-primary-200">Our academic counsellor will contact you soon.</p>
                <Button 
                  variant="outline" 
                  className="mt-8"
                  onClick={() => setFormState('idle')}
                >
                  Submit Another Enquiry
                </Button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs text-primary-200 font-medium ml-1">Student Name *</label>
                    <input required type="text" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors" placeholder="John Doe" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-primary-200 font-medium ml-1">Parent Name</label>
                    <input type="text" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors" placeholder="Jane Doe" />
                  </div>
                </div>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs text-primary-200 font-medium ml-1">Phone Number *</label>
                    <input required type="tel" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors" placeholder="+91 00000 00000" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-primary-200 font-medium ml-1">Email</label>
                    <input type="email" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors" placeholder="john@example.com" />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs text-primary-200 font-medium ml-1">Class *</label>
                    <select required className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors appearance-none">
                      <option value="" disabled selected>Select Class</option>
                      <option value="9">Class 9</option>
                      <option value="10">Class 10</option>
                      <option value="11">Class 11 (+2 1st Yr)</option>
                      <option value="12">Class 12 (+2 2nd Yr)</option>
                      <option value="graduate">Graduate</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-primary-200 font-medium ml-1">Course Interest</label>
                    <select className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors appearance-none">
                      <option value="" disabled selected>Select Course</option>
                      <option value="board">Board Preparation</option>
                      <option value="jee">JEE</option>
                      <option value="neet">NEET</option>
                      <option value="foundation">Foundation</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-primary-200 font-medium ml-1">Message (Optional)</label>
                  <textarea rows={3} className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors resize-none" placeholder="Any specific requirements?" />
                </div>

                <Button type="submit" className="w-full" disabled={formState === 'submitting'}>
                  {formState === 'submitting' ? 'Submitting...' : 'Submit Enquiry'}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
