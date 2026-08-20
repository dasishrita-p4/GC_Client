import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Globe, Link, MessageCircle } from 'lucide-react';

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-black pt-20 pb-10 border-t border-white/10 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-primary-600/10 rounded-t-[100%] blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center shadow-lg">
                <span className="text-sm font-bold text-white">GC</span>
              </div>
              <h3 className="text-xl font-bold text-white leading-tight">Ganita Chatasali</h3>
            </div>
            <p className="text-primary-200 text-sm leading-relaxed max-w-xs">
              {t('footer', 'description')}
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-primary-200 hover:bg-cyan-500 hover:text-white transition-colors">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-primary-200 hover:bg-cyan-500 hover:text-white transition-colors">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-primary-200 hover:bg-cyan-500 hover:text-white transition-colors">
                <Globe className="w-5 h-5" />
              </a>
              <a href="https://wa.me/91798430977" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-primary-200 hover:bg-cyan-500 hover:text-white transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">{t('footer', 'quickLinks')}</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#home" className="text-primary-200 hover:text-cyan-400 transition-colors">Home</a></li>
              <li><a href="#about" className="text-primary-200 hover:text-cyan-400 transition-colors">About Us</a></li>
              <li><a href="#courses" className="text-primary-200 hover:text-cyan-400 transition-colors">Courses</a></li>
              <li><a href="#faculty" className="text-primary-200 hover:text-cyan-400 transition-colors">Faculty</a></li>
              <li><a href="#results" className="text-primary-200 hover:text-cyan-400 transition-colors">Results</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">{t('footer', 'courses')}</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="text-primary-200 hover:text-cyan-400 transition-colors">Foundation (Class 5-8)</a></li>
              <li><a href="#" className="text-primary-200 hover:text-cyan-400 transition-colors">Class 9 & 10</a></li>
              <li><a href="#" className="text-primary-200 hover:text-cyan-400 transition-colors">+2 Science</a></li>
              <li><a href="#" className="text-primary-200 hover:text-cyan-400 transition-colors">JEE / NEET</a></li>
              <li><a href="#" className="text-primary-200 hover:text-cyan-400 transition-colors">Graduate Mathematics</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">{t('footer', 'contact')}</h4>
            <ul className="space-y-4 text-sm">
              <li className="text-primary-200 leading-relaxed">{t('footer', 'address')}</li>
              <li><a href="tel:+91798430977" className="text-cyan-400 hover:text-white transition-colors">{t('footer', 'phone')}</a></li>
              <li><a href="mailto:info@ganitachatasali.com" className="text-primary-200 hover:text-cyan-400 transition-colors">{t('footer', 'email')}</a></li>
            </ul>
          </div>
          
        </div>
        
        <div className="pt-8 border-t border-white/10 text-center flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-primary-300 text-xs">
            {t('footer', 'rights')}
          </p>
          <div className="flex items-center gap-4 text-xs text-primary-400">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span>|</span>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
