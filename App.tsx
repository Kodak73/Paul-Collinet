import React, { useRef } from 'react';
import Hero from './components/Hero';
import Showreel from './components/Showreel';
import Gallery from './components/Gallery';

const App: React.FC = () => {
  const showreelRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  const scrollToShowreel = () => {
    showreelRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToGallery = () => {
    galleryRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="w-full relative">
      <Hero scrollToNext={scrollToShowreel} />
      <div ref={showreelRef}>
        <Showreel scrollToNext={scrollToGallery} />
      </div>
      <div ref={galleryRef}>
        <Gallery />
      </div>
      
      <footer className="w-full bg-slate-900 py-12 text-center text-slate-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Paul Collinet. Tous droits réservés.</p>
        <p className="mt-2 text-xs opacity-50">Design & Development Portfolio</p>
      </footer>
    </main>
  );
};

export default App;