import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Globe, MessageCircle } from 'lucide-react';
import logoImg from '../assets/Gallary/logo.jpeg';

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-black/80 pt-16 sm:pt-20 pb-10 border-t border-white/10 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] sm:w-[800px] h-[250px] sm:h-[300px] bg-primary-600/10 rounded-t-[100%] blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12 mb-12 sm:mb-16">
          
          <div className="space-y-4 sm:space-y-6">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl overflow-hidden bg-primary-900 border border-white/20 flex items-center justify-center shadow-lg shadow-primary-500/20 shrink-0">
                <img 
                  src={logoImg} 
                  alt="Ganita Chatasali Logo" 
                  className="w-full h-full object-contain p-0.5"
                />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white leading-tight">Ganita Chatasali</h3>
                <p className="text-[10px] text-primary-300 uppercase tracking-wider font-semibold">+2 Science Coaching</p>
              </div>
            </div>
            <p className="text-primary-200 text-xs sm:text-sm leading-relaxed max-w-xs">
              {t('footer', 'description')}
            </p>
            <div className="flex gap-3">
              <a href="https://wa.me/91798430977" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-primary-200 hover:bg-green-600 hover:text-white transition-colors border border-white/5" title="WhatsApp">
                <MessageCircle className="w-4 h-4" />
              </a>
              <a href="https://www.youtube.com/@GanitaChatasali" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-primary-200 hover:bg-red-600 hover:text-white transition-colors border border-white/5" title="YouTube Channel">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-red-500">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
              <a href="#contact" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-primary-200 hover:bg-cyan-500 hover:text-white transition-colors border border-white/5" title="Website">
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4 sm:mb-6 uppercase tracking-wider text-xs sm:text-sm">{t('footer', 'quickLinks')}</h4>
            <ul className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm">
              <li><a href="#home" className="text-primary-200 hover:text-cyan-400 transition-colors">Home</a></li>
              <li><a href="#about" className="text-primary-200 hover:text-cyan-400 transition-colors">About Us</a></li>
              <li><a href="#courses" className="text-primary-200 hover:text-cyan-400 transition-colors">Courses</a></li>
              <li><a href="#faculty" className="text-primary-200 hover:text-cyan-400 transition-colors">Faculty</a></li>
              <li><a href="#lectures" className="text-primary-200 hover:text-cyan-400 transition-colors">Video Lectures</a></li>
              <li><a href="#gallery" className="text-primary-200 hover:text-cyan-400 transition-colors">Photo Gallery</a></li>
              <li><a href="#results" className="text-primary-200 hover:text-cyan-400 transition-colors">Results</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4 sm:mb-6 uppercase tracking-wider text-xs sm:text-sm">{t('footer', 'courses')}</h4>
            <ul className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm">
              <li><a href="#courses" className="text-primary-200 hover:text-cyan-400 transition-colors">Foundation (Class 9 & 10)</a></li>
              <li><a href="#courses" className="text-primary-200 hover:text-cyan-400 transition-colors">+2 Science (CHSE Odisha)</a></li>
              <li><a href="#courses" className="text-primary-200 hover:text-cyan-400 transition-colors">JEE Main & Advanced</a></li>
              <li><a href="#courses" className="text-primary-200 hover:text-cyan-400 transition-colors">NEET Medical Prep</a></li>
              <li><a href="#courses" className="text-primary-200 hover:text-cyan-400 transition-colors">Graduate Mathematics</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4 sm:mb-6 uppercase tracking-wider text-xs sm:text-sm">{t('footer', 'contact')}</h4>
            <ul className="space-y-3 sm:space-y-4 text-xs sm:text-sm">
              <li className="text-primary-200 leading-relaxed">{t('footer', 'address')}</li>
              <li><a href="tel:+91798430977" className="text-cyan-400 hover:text-white transition-colors font-medium">{t('footer', 'phone')}</a></li>
              <li><a href="mailto:info@ganitachatasali.com" className="text-primary-200 hover:text-cyan-400 transition-colors">{t('footer', 'email')}</a></li>
            </ul>
          </div>
          
        </div>
        
        <div className="pt-6 sm:pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-primary-300 text-xs">
            {t('footer', 'rights')}
          </p>
          <div className="flex items-center gap-4 text-xs text-primary-400">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
