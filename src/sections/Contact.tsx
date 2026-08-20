import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const Contact = () => {
  return (
    <section id="contact" className="py-24 relative bg-primary-950">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">Get in Touch</h2>
            <p className="text-primary-200 mb-12 max-w-md">
              Ready to shape your future? Contact us today for admission enquiries and career guidance.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Visit Us</h4>
                  <p className="text-primary-200">Ganita Chatasali<br/>Madhuban, Trisulia, Barang,<br/>Cuttack, Odisha</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Call Us</h4>
                  <a href="tel:+91798430977" className="text-primary-200 hover:text-cyan-400 transition-colors">+91 79843 0977</a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center text-green-400 shrink-0">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">WhatsApp</h4>
                  <a href="https://wa.me/91798430977" target="_blank" rel="noreferrer" className="text-primary-200 hover:text-cyan-400 transition-colors">Chat with our counsellor</a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-400 shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Email Us</h4>
                  <a href="mailto:info@ganitachatasali.com" className="text-primary-200 hover:text-cyan-400 transition-colors">info@ganitachatasali.com</a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card overflow-hidden h-[400px] lg:h-auto rounded-3xl relative"
          >
            {/* Interactive Map Visual Placeholder */}
            <div className="absolute inset-0 bg-primary-900 flex items-center justify-center">
              <div className="text-center p-6">
                <div className="w-24 h-24 mx-auto rounded-full bg-cyan-500/10 flex items-center justify-center mb-4 relative">
                  <div className="absolute inset-0 rounded-full border border-cyan-500/30 animate-[ping_3s_linear_infinite]" />
                  <MapPin className="w-10 h-10 text-cyan-400" />
                </div>
                <h4 className="text-xl font-bold text-white mb-2">Madhuban, Trisulia, Cuttack</h4>
                <p className="text-primary-300 text-sm max-w-[200px] mx-auto">Interactive map embed placeholder. Add actual Google Maps iframe here.</p>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};
