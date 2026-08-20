import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Sandeep Das",
    role: "JEE Aspirant",
    type: "Student",
    content: "The teachers focus on understanding concepts rather than simply completing the syllabus. The doubt-clearing sessions are incredibly helpful.",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200&h=200",
    rating: 5
  },
  {
    id: 2,
    name: "Ramesh Patnaik",
    role: "Parent of Class 10 Student",
    type: "Parent",
    content: "The weekly tests helped me understand exactly where my child needed to improve. The faculty are approachable and provide excellent academic guidance.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200",
    rating: 5
  },
  {
    id: 3,
    name: "Smriti Mohanty",
    role: "+2 Science",
    type: "Student",
    content: "Ganita Chatasali changed my perspective on Physics. The visual learning approach and digital resources made complex topics so easy to grasp.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200&h=200",
    rating: 5
  }
];

export const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 bg-primary-900/20 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">What Our Community Says</h2>
            <p className="text-primary-200">Real feedback from our students and parents.</p>
          </div>

          <div className="relative glass-card p-8 md:p-12 rounded-3xl">
            <Quote className="absolute top-8 left-8 w-16 h-16 text-white/5" />
            
            <div className="overflow-hidden relative min-h-[250px] md:min-h-[200px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col items-center text-center relative z-10"
                >
                  <div className="flex gap-1 mb-6">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-accent-500 fill-accent-500" />
                    ))}
                  </div>
                  
                  <p className="text-lg md:text-2xl text-white font-medium leading-relaxed mb-8 italic">
                    "{testimonials[currentIndex].content}"
                  </p>
                  
                  <div className="flex items-center gap-4">
                    <img 
                      src={testimonials[currentIndex].image} 
                      alt={testimonials[currentIndex].name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-cyan-500"
                    />
                    <div className="text-left">
                      <h4 className="text-white font-bold">{testimonials[currentIndex].name}</h4>
                      <p className="text-xs text-primary-300">
                        {testimonials[currentIndex].role} • <span className="text-cyan-400">{testimonials[currentIndex].type}</span>
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="flex justify-center gap-4 mt-8">
              <button 
                onClick={prev}
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={next}
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
