import React from 'react';
import { Project } from '../types';
import { X, ArrowRight, ArrowLeft } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
  allProjects: Project[];
  onInquireProject: (projectName: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onSelectProject,
  allProjects,
  onInquireProject,
}) => {
  if (!project) return null;

  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const prevProject = allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

  // Combine thumbnail and gallery images to create a full image selection
  const allImages = Array.from(new Set([project.thumbnail, ...(project.gallery || [])]));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-8 bg-zinc-900/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-6xl bg-white text-zinc-900 my-auto shadow-2xl rounded-sm overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Minimal Header Bar */}
        <div className="flex justify-between items-center px-6 py-4 bg-zinc-50/80 font-mono text-xs flex-shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-zinc-900 font-bold uppercase">{project.title}</span>
            <span className="text-zinc-300">•</span>
            <span className="text-zinc-500">{project.location}{project.year ? ` (${project.year})` : ''}</span>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200 rounded-sm transition-colors flex items-center gap-1 font-mono text-xs font-bold"
          >
            <span>CLOSE</span>
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Scrollable Image Gallery Showcase */}
        <div className="p-6 md:p-10 space-y-10 overflow-y-auto flex-1">
          {/* Header Title & Role Subtitle */}
          <div className="space-y-4 max-w-4xl">
            {project.role && (
              <div className="inline-block px-3 py-1 bg-zinc-900 text-white font-mono text-[11px] font-bold uppercase tracking-wider rounded-sm shadow-xs">
                {project.role}
              </div>
            )}
            
            <h1 className="font-playfair font-bold text-3xl md:text-5xl text-zinc-900 tracking-tight leading-tight">
              {project.title}
            </h1>
            
            <p className="font-serif-editorial text-xl md:text-2xl italic text-zinc-600">
              {project.subtitle}
            </p>

            <div className="text-zinc-800 font-sans-body text-base md:text-lg leading-relaxed pt-2 border-l-2 border-zinc-900 pl-4 bg-zinc-50/60 py-3 rounded-r-sm">
              <span className="font-bold text-zinc-900 block mb-1 font-mono text-xs uppercase tracking-wider text-zinc-500">
                EXHIBITION NARRATIVE
              </span>
              {project.brief}
            </div>

            {project.concept && (
              <div className="text-zinc-600 font-sans-body text-sm md:text-base leading-relaxed pt-1">
                <span className="font-bold text-zinc-900 block mb-1 font-mono text-xs uppercase tracking-wider text-zinc-400">
                  CONCEPT &amp; SPATIAL EXECUTION
                </span>
                {project.concept}
              </div>
            )}

            {project.quote && (
              <blockquote className="font-serif-editorial italic text-lg md:text-xl text-zinc-800 border-l-2 border-amber-600/60 pl-4 py-2 bg-amber-50/40 rounded-r-sm">
                {project.quote}
              </blockquote>
            )}
          </div>

          {/* Project Technical Specifications */}
          {project.specs && (
            <div className="bg-zinc-50 p-6 rounded-sm border border-zinc-100 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 font-mono text-xs">
              <div>
                <span className="text-zinc-400 block text-[10px] uppercase font-semibold">{project.year ? 'LOCATION & YEAR' : 'LOCATION'}</span>
                <span className="font-bold text-zinc-900">{project.location}{project.year ? ` (${project.year})` : ''}</span>
              </div>
              <div>
                <span className="text-zinc-400 block text-[10px] uppercase font-semibold">CLIENT / COMMISSIONER</span>
                <span className="font-bold text-zinc-900">{project.client}</span>
              </div>
              <div>
                <span className="text-zinc-400 block text-[10px] uppercase font-semibold">TECHNOLOGY &amp; HARDWARE</span>
                <span className="font-bold text-zinc-900">{project.specs.technology}</span>
              </div>
              <div>
                <span className="text-zinc-400 block text-[10px] uppercase font-semibold">SOFTWARE PIPELINE</span>
                <span className="font-bold text-zinc-900">{project.specs.softwareStack}</span>
              </div>
            </div>
          )}

          {/* Asymmetrical Visual Image Selection Grid */}
          <div className="space-y-8">
            <div className="font-mono text-xs text-zinc-400 uppercase tracking-widest font-semibold">
              IMAGE SELECTION &amp; EXHIBITION PERSPECTIVES
            </div>

            <div className="grid grid-cols-12 gap-6 items-start">
              {allImages.map((imgUrl, idx) => {
                // Non-symmetrical image span variations
                const spanClass =
                  idx % 3 === 0
                    ? 'col-span-12'
                    : idx % 3 === 1
                    ? 'col-span-12 md:col-span-7'
                    : 'col-span-12 md:col-span-5 md:mt-6';

                return (
                  <div
                    key={idx}
                    className={`${spanClass} relative group rounded-sm overflow-hidden bg-zinc-100 shadow-sm`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${project.title} selection ${idx + 1}`}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = project.thumbnail;
                      }}
                      className="w-full h-auto max-h-[70vh] object-cover group-hover:scale-102 transition-transform duration-500"
                    />
                    <div className="absolute bottom-3 left-3 bg-black/75 text-white font-mono text-[10px] px-2.5 py-1 rounded-sm uppercase tracking-wider backdrop-blur-xs">
                      PLATE 0{idx + 1} / {project.category}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Inquire Banner */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-zinc-100">
            <div className="font-mono text-xs text-zinc-500">
              COMMISSION ARCHIVE • {project.client}
            </div>
            <button
              onClick={() => {
                onClose();
                onInquireProject(project.title);
              }}
              className="px-6 py-3 bg-zinc-900 text-white font-sans-body font-bold text-xs uppercase tracking-wider hover:bg-zinc-800 transition-colors flex items-center gap-2 rounded-sm shadow-sm"
            >
              <span>INQUIRE ABOUT THIS WORK</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Minimal Bottom Pagination Bar */}
        <div className="flex justify-between items-center px-6 py-3 bg-zinc-50/80 font-mono text-xs flex-shrink-0">
          <button
            onClick={() => onSelectProject(prevProject)}
            className="flex items-center gap-2 text-zinc-600 hover:text-zinc-900 transition-colors font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>PREV</span>
          </button>

          <span className="text-zinc-400 font-mono text-[11px]">
            {currentIndex + 1} OF {allProjects.length}
          </span>

          <button
            onClick={() => onSelectProject(nextProject)}
            className="flex items-center gap-2 text-zinc-600 hover:text-zinc-900 transition-colors font-semibold"
          >
            <span>NEXT</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};


