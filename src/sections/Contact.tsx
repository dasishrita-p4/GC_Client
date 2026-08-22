import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, MessageCircle, ExternalLink } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="contact" className="py-16 sm:py-20 md:py-24 relative bg-primary-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white">
              <span className="text-gradient">Get in Touch</span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-primary-200 mb-8 sm:mb-10 max-w-md leading-relaxed">
              Ready to shape your future in science? Contact us today for admission guidance and batch timings.
            </p>
            
            <div className="space-y-5 sm:space-y-6">
              <div className="flex items-start gap-4 p-4 rounded-xl glass border border-white/5">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 shrink-0">
                  <MapPin className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-base mb-1">Visit Our Campus</h4>
                  <p className="text-xs sm:text-sm text-primary-200 leading-relaxed">
                    Ganita Chatasali<br/>
                    Madhuban, Trisulia, Barang,<br/>
                    Cuttack, Odisha - 754005
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 rounded-xl glass border border-white/5">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 shrink-0">
                  <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-base mb-1">Call Us Directly</h4>
                  <a href="tel:+91798430977" className="text-xs sm:text-sm text-primary-200 hover:text-cyan-400 transition-colors font-medium">
                    +91 79843 0977
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 rounded-xl glass border border-white/5">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-green-500/10 flex items-center justify-center text-green-400 shrink-0">
                  <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-base mb-1">WhatsApp Support</h4>
                  <a 
                    href="https://wa.me/91798430977" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="text-xs sm:text-sm text-green-400 hover:text-green-300 transition-colors inline-flex items-center gap-1 font-medium"
                  >
                    <span>Chat with Academic Counsellor</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 rounded-xl glass border border-white/5">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-400 shrink-0">
                  <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-base mb-1">Email Us</h4>
                  <a href="mailto:info@ganitachatasali.com" className="text-xs sm:text-sm text-primary-200 hover:text-cyan-400 transition-colors">
                    info@ganitachatasali.com
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map Location Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-6 glass-card overflow-hidden min-h-[320px] sm:min-h-[400px] h-full rounded-2xl sm:rounded-3xl relative border border-white/10 flex items-center justify-center p-6"
          >
            <div className="text-center p-6 relative z-10">
              <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto rounded-full bg-cyan-500/10 flex items-center justify-center mb-4 relative shadow-lg">
                <div className="absolute inset-0 rounded-full border border-cyan-500/30 animate-[ping_3s_linear_infinite]" />
                <MapPin className="w-8 h-8 sm:w-10 sm:h-10 text-cyan-400" />
              </div>
              <h4 className="text-lg sm:text-xl font-bold text-white mb-2">Madhuban, Trisulia, Cuttack</h4>
              <p className="text-primary-300 text-xs sm:text-sm max-w-xs mx-auto leading-relaxed mb-6">
                Conveniently located near Trisulia bridge with seamless connectivity for students across Cuttack & Bhubaneswar.
              </p>
              <a 
                href="https://maps.google.com/?q=Trisulia+Cuttack" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold border border-white/20 transition-colors"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-4 h-4 text-cyan-400" />
              </a>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};
