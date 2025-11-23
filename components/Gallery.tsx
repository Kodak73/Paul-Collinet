import React, { useState } from 'react';
import { Play, Camera, Video } from 'lucide-react';
import { Project, MediaType } from '../types';
import { PROJECTS } from '../constants';
import Modal from './Modal';

const Gallery: React.FC = () => {
  const [filter, setFilter] = useState<MediaType>(MediaType.PHOTO);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredProjects = PROJECTS.filter(p => p.type === filter);

  const openProject = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeProject = () => {
    setIsModalOpen(false);
    // Slight delay to clear project to avoid flicker during fade out
    setTimeout(() => setSelectedProject(null), 300);
  };

  return (
    <section id="gallery" className="min-h-screen bg-slate-50 relative py-20">
      
      {/* Header & Filter Switch */}
      <div className="container mx-auto px-6 mb-16 flex flex-col items-center">
        <h2 className="text-4xl font-light text-slate-800 mb-8 tracking-tight">
          Projets <span className="font-bold text-brand-600">Récents</span>
        </h2>

        {/* Modern Switch Toggle */}
        <div className="relative flex items-center bg-slate-200 p-1 rounded-full shadow-inner w-64 h-14">
          {/* Moving background pill */}
          <div 
            className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white rounded-full shadow-[0_2px_10px_rgba(0,0,0,0.1)] transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              filter === MediaType.VIDEO ? 'left-[calc(50%+2px)]' : 'left-1'
            }`}
          />
          
          <button 
            onClick={() => setFilter(MediaType.PHOTO)}
            className={`flex-1 relative z-10 flex items-center justify-center gap-2 text-sm font-semibold tracking-wider transition-colors duration-300 ${
              filter === MediaType.PHOTO ? 'text-brand-600' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <Camera className="w-4 h-4" />
            PHOTOS
          </button>
          
          <button 
            onClick={() => setFilter(MediaType.VIDEO)}
            className={`flex-1 relative z-10 flex items-center justify-center gap-2 text-sm font-semibold tracking-wider transition-colors duration-300 ${
              filter === MediaType.VIDEO ? 'text-brand-600' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <Video className="w-4 h-4" />
            VIDÉOS
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-0 auto-rows-[400px]">
        {filteredProjects.map((project) => (
          <div 
            key={project.id}
            onClick={() => openProject(project)}
            className="group relative w-full h-full overflow-hidden cursor-pointer bg-slate-900"
          >
            {/* Image */}
            <img 
              src={project.thumbnailUrl} 
              alt={project.title}
              className="w-full h-full object-cover transition-all duration-700 ease-out grayscale group-hover:grayscale-0 group-hover:scale-110 opacity-90 group-hover:opacity-100"
            />

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />

            {/* Content Content */}
            <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
              <h3 className="text-white text-2xl font-bold tracking-tight mb-1 drop-shadow-md">
                {project.title}
              </h3>
              <div className="h-0.5 w-12 bg-brand-400 transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 delay-100" />
            </div>

            {/* Type Indicator Icon */}
            <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
               {project.type === MediaType.VIDEO ? (
                 <Play className="w-4 h-4 text-brand-300 fill-brand-300 ml-0.5" />
               ) : (
                 <Camera className="w-4 h-4 text-brand-300" />
               )}
            </div>
            
            {/* Center Play Icon for Video */}
            {project.type === MediaType.VIDEO && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                <div className="w-16 h-16 rounded-full border-2 border-white/50 flex items-center justify-center backdrop-blur-sm shadow-[0_0_20px_rgba(56,189,248,0.4)]">
                   <Play className="w-6 h-6 text-white fill-white ml-1" />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <Modal 
        project={selectedProject} 
        isOpen={isModalOpen} 
        onClose={closeProject} 
      />
    </section>
  );
};

export default Gallery;