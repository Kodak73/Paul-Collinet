import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Project, MediaType } from '../types';

interface ModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

const Modal: React.FC<ModalProps> = ({ project, isOpen, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setCurrentIndex(0);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !project) return null;

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev === project.mediaUrls.length - 1 ? 0 : prev + 1));
    setTimeout(() => setIsAnimating(false), 500);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev === 0 ? project.mediaUrls.length - 1 : prev - 1));
    setTimeout(() => setIsAnimating(false), 500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/90 backdrop-blur-xl transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Content Container */}
      <div className="relative z-10 w-full h-full max-w-7xl mx-auto flex flex-col justify-center items-center p-4 md:p-8">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-20 p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-all duration-300"
        >
          <X className="w-8 h-8 md:w-10 md:h-10" />
        </button>

        {/* Media Container */}
        <div className="w-full h-full flex items-center justify-center relative">
          
          {project.type === MediaType.PHOTO ? (
            <>
              {/* Photo Carousel */}
              <div className="relative w-full h-full max-h-[85vh] flex items-center justify-center overflow-hidden">
                <img 
                  key={currentIndex}
                  src={project.mediaUrls[currentIndex]} 
                  alt={`${project.title} - ${currentIndex + 1}`}
                  className="max-w-full max-h-full object-contain shadow-2xl animate-[fadeIn_0.5s_ease-out]"
                />
              </div>

              {/* Navigation Arrows (Only if multiple photos) */}
              {project.mediaUrls.length > 1 && (
                <>
                  <button 
                    onClick={prevSlide}
                    className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 p-3 text-white/50 hover:text-brand-400 hover:bg-white/5 rounded-full transition-all duration-300"
                  >
                    <ChevronLeft className="w-8 h-8 md:w-12 md:h-12" />
                  </button>
                  <button 
                    onClick={nextSlide}
                    className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 p-3 text-white/50 hover:text-brand-400 hover:bg-white/5 rounded-full transition-all duration-300"
                  >
                    <ChevronRight className="w-8 h-8 md:w-12 md:h-12" />
                  </button>
                </>
              )}
              
              {/* Counter */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/60 text-sm font-medium tracking-widest bg-black/30 px-4 py-1 rounded-full backdrop-blur-sm">
                {currentIndex + 1} / {project.mediaUrls.length}
              </div>
            </>
          ) : (
            /* Video Player */
            <div className="w-full max-w-5xl aspect-video bg-black shadow-[0_0_50px_rgba(56,189,248,0.2)] rounded-lg overflow-hidden">
              <video 
                src={project.mediaUrls[0]} 
                controls 
                autoPlay 
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>

        {/* Project Title (Overlay at bottom) */}
        <div className="absolute bottom-8 left-8 md:left-12 z-20 pointer-events-none">
          <h3 className="text-3xl md:text-5xl font-bold text-white tracking-tighter drop-shadow-lg">
            {project.title}
          </h3>
          <p className="text-brand-300 font-mono mt-1 opacity-80 uppercase text-sm tracking-wider">
            {project.type === MediaType.VIDEO ? 'Vidéo Production' : 'Série Photographique'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Modal;