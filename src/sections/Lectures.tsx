import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionTitle } from '../components/SectionTitle';
import { lecturesData, type VideoLecture } from '../data/lectures';
import { Play, Clock, User, X, ExternalLink } from 'lucide-react';
import { Button } from '../components/Button';

const YouTubeIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

export const Lectures = () => {
  const { t } = useLanguage();
  const [activeSubject, setActiveSubject] = useState<string>('All');
  const [selectedLecture, setSelectedLecture] = useState<VideoLecture | null>(null);

  const subjects = ['All', 'Physics', 'Chemistry', 'Biology', 'IT', 'Orientation'];

  const filteredLectures = activeSubject === 'All'
    ? lecturesData
    : lecturesData.filter(lec => lec.subject === activeSubject);

  return (
    <section id="lectures" className="py-16 sm:py-20 md:py-24 relative overflow-hidden bg-primary-900/20">
      {/* Background glow */}
      <div className="absolute top-1/2 left-10 -translate-y-1/2 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle 
          title={t('lectures', 'heading') as string || "Video Lectures & Demo Classes"} 
          subtitle={t('lectures', 'subtitle') as string || "Watch recorded lectures, concept breakdowns, and problem-solving sessions by our experienced faculty."}
        />

        {/* Subject Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8 sm:mb-12">
          {subjects.map((sub) => (
            <button
              key={sub}
              onClick={() => setActiveSubject(sub)}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeSubject === sub
                  ? 'bg-cyan-500 text-primary-950 shadow-lg shadow-cyan-500/30 border border-cyan-400 font-bold'
                  : 'bg-white/5 text-primary-200 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              {sub}
            </button>
          ))}
        </div>

        {/* Lectures Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLectures.map((lecture, index) => (
            <motion.div
              key={lecture.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className="glass-card overflow-hidden group border border-white/10 hover:border-cyan-500/40 transition-all flex flex-col justify-between rounded-2xl"
            >
              <div>
                {/* Thumbnail with Play Overlay */}
                <div 
                  className="relative aspect-video overflow-hidden bg-black/40 cursor-pointer"
                  onClick={() => setSelectedLecture(lecture)}
                >
                  <img 
                    src={lecture.thumbnail} 
                    alt={lecture.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-950 via-primary-950/30 to-transparent" />
                  
                  {/* Big Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:bg-red-500 transition-all duration-300 border border-white/20">
                      <Play className="w-6 h-6 fill-white ml-0.5" />
                    </div>
                  </div>

                  {/* Duration & Subject Badge */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="px-2.5 py-1 bg-black/70 backdrop-blur-md rounded-md text-[10px] sm:text-xs font-bold text-cyan-300 border border-white/10">
                      {lecture.subject}
                    </span>
                  </div>

                  <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1 bg-black/80 backdrop-blur-md rounded text-[10px] sm:text-xs font-semibold text-white">
                    <Clock className="w-3.5 h-3.5 text-accent-400" />
                    <span>{lecture.duration}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-xs text-primary-300 mb-2">
                    <User className="w-3.5 h-3.5 text-cyan-400" />
                    <span className="font-medium text-white">{lecture.faculty}</span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white mb-2 leading-snug group-hover:text-cyan-300 transition-colors">
                    {lecture.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-primary-200 line-clamp-2 leading-relaxed">
                    {lecture.description}
                  </p>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="p-4 bg-black/30 border-t border-white/5 flex items-center justify-between gap-3">
                <button
                  onClick={() => setSelectedLecture(lecture)}
                  className="text-xs sm:text-sm font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-cyan-400" />
                  <span>Watch Demo</span>
                </button>

                <a
                  href={lecture.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs sm:text-sm font-medium text-primary-200 hover:text-red-400 flex items-center gap-1.5 transition-colors"
                >
                  <YouTubeIcon className="w-4 h-4 text-red-500" />
                  <span>YouTube</span>
                  <ExternalLink className="w-3 h-3 text-primary-400" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Explore More on YouTube Banner */}
        <div className="mt-12 sm:mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-5 sm:p-6 rounded-2xl glass-card border border-white/10 max-w-2xl mx-auto shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-red-600/20 flex items-center justify-center text-red-500 shrink-0">
              <YouTubeIcon className="w-7 h-7" />
            </div>
            <div className="text-center sm:text-left">
              <h4 className="text-base sm:text-lg font-bold text-white">Subscribe to Ganita Chatasali YouTube Channel</h4>
              <p className="text-xs sm:text-sm text-primary-200">Get daily concept videos, exam analysis, and strategy sessions.</p>
            </div>
            <Button
              href="https://www.youtube.com/@GanitaChatasali"
              target="_blank"
              rel="noreferrer"
              size="sm"
              className="bg-red-600 hover:bg-red-500 text-white shadow-red-600/30 shrink-0 mt-2 sm:mt-0"
            >
              <YouTubeIcon className="w-4 h-4 text-white" />
              <span>Visit Channel</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Video Modal Player */}
      <AnimatePresence>
        {selectedLecture && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedLecture(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedLecture(null)}
              className="absolute top-4 sm:top-6 right-4 sm:right-6 w-10 sm:w-12 h-10 sm:h-12 rounded-full glass flex items-center justify-center text-white hover:bg-white/20 transition-colors z-50 cursor-pointer border border-white/15"
              aria-label="Close video player"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full glass-card rounded-2xl overflow-hidden border border-white/15 flex flex-col shadow-2xl"
            >
              {/* Video Frame */}
              <div className="relative aspect-video bg-black flex items-center justify-center">
                {selectedLecture.localVideoUrl ? (
                  <video
                    src={selectedLecture.localVideoUrl}
                    controls
                    autoPlay
                    className="w-full h-full object-contain"
                  >
                    Your browser does not support HTML video.
                  </video>
                ) : selectedLecture.youtubeEmbedUrl ? (
                  <iframe
                    src={`${selectedLecture.youtubeEmbedUrl}?autoplay=1&rel=0`}
                    title={selectedLecture.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center p-8 text-center">
                    <YouTubeIcon className="w-16 h-16 text-red-500 mb-3" />
                    <h4 className="text-xl font-bold text-white mb-2">Watch on YouTube</h4>
                    <p className="text-sm text-primary-200 mb-6">Click below to open this lecture on YouTube.</p>
                    <Button href={selectedLecture.youtubeUrl} target="_blank" rel="noreferrer" size="md">
                      <span>Open in YouTube</span>
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </div>

              {/* Video Info Header */}
              <div className="p-5 sm:p-6 bg-primary-950/95 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="px-2.5 py-0.5 bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 rounded text-xs font-semibold">
                      {selectedLecture.subject}
                    </span>
                    <span className="text-xs text-primary-300">Instructor: <strong className="text-white">{selectedLecture.faculty}</strong></span>
                  </div>
                  <h4 className="text-lg sm:text-xl font-bold text-white">{selectedLecture.title}</h4>
                  <p className="text-xs sm:text-sm text-primary-200 mt-1">{selectedLecture.description}</p>
                </div>

                <Button
                  href={selectedLecture.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  variant="outline"
                  size="sm"
                  className="shrink-0"
                >
                  <YouTubeIcon className="w-4 h-4 text-red-500" />
                  <span>Open on YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
