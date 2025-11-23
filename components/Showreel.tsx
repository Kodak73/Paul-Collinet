import React from 'react';
import { ArrowDown, Play } from 'lucide-react';
import { SHOWREEL_URL } from '../constants';

interface ShowreelProps {
  scrollToNext: () => void;
}

const Showreel: React.FC<ShowreelProps> = ({ scrollToNext }) => {
  return (
    <section className="relative w-full h-screen bg-slate-950 flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <video 
          className="w-full h-full object-cover opacity-80"
          autoPlay 
          muted 
          loop 
          playsInline
        >
          <source src={SHOWREEL_URL} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-slate-900/20" />
      </div>

      <div className="z-10 flex flex-col items-center justify-center h-full w-full px-4 text-center">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 md:p-12 rounded-2xl shadow-2xl relative group cursor-pointer transition-transform hover:scale-105 duration-500">
          <h2 className="text-white text-4xl md:text-6xl font-bold tracking-tight mb-2">Showreel 2024</h2>
          <p className="text-brand-200 text-lg tracking-widest uppercase">Cinematography & Direction</p>
          
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-20 h-20 bg-brand-500/80 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(56,189,248,0.8)] backdrop-blur-sm">
                <Play className="w-8 h-8 text-white fill-white ml-1" />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 z-20 w-full flex justify-center">
        <button 
          onClick={scrollToNext}
          className="p-4 rounded-full border border-white/30 bg-black/20 backdrop-blur-md text-white hover:bg-brand-500/20 hover:border-brand-400 transition-all duration-300 animate-float"
        >
           <ArrowDown className="w-6 h-6" />
        </button>
      </div>
    </section>
  );
};

export default Showreel;