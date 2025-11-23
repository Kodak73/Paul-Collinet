import React from 'react';
import { ArrowDown } from 'lucide-react';

interface HeroProps {
  scrollToNext: () => void;
}

const Hero: React.FC<HeroProps> = ({ scrollToNext }) => {
  return (
    <section className="relative h-screen w-full flex flex-col justify-center items-center bg-gradient-to-br from-slate-50 via-brand-50 to-slate-100 overflow-hidden">
      {/* Decorative background blurs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-200/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-200/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="z-10 text-center space-y-6 px-4">
        <h1 className="text-6xl md:text-8xl font-light tracking-tighter text-slate-900 drop-shadow-sm">
          Paul <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-cyan-400">Collinet</span>
        </h1>
        <p className="text-xl md:text-2xl font-light text-slate-600 uppercase tracking-widest">
          Bienvenue dans mon portfolio
        </p>
      </div>

      <div className="absolute bottom-12 z-10">
        <button 
          onClick={scrollToNext}
          className="group flex flex-col items-center gap-2 transition-all duration-300 hover:text-brand-600 cursor-pointer"
          aria-label="Scroll down"
        >
          <span className="text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Découvrir
          </span>
          <div className="p-4 rounded-full border border-brand-200 bg-white/50 backdrop-blur-sm shadow-[0_0_15px_rgba(56,189,248,0.3)] hover:shadow-[0_0_25px_rgba(56,189,248,0.6)] transition-all duration-300 animate-float">
            <ArrowDown className="w-6 h-6 text-brand-600" />
          </div>
        </button>
      </div>
    </section>
  );
};

export default Hero;