import React, { useState, useEffect } from 'react';
import { StudioSection } from '../types';
import { EXPERIMENTS } from '../data/experiments';
import { X, ChevronLeft, ChevronRight, ZoomIn, Maximize2 } from 'lucide-react';

interface ExperimentsSectionProps {
  onNavigateSection: (section: StudioSection) => void;
}

export const ExperimentsSection: React.FC<ExperimentsSectionProps> = ({ onNavigateSection }) => {
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  // Non-symmetrical layout grid spans
  const gridClasses = [
    'col-span-12 md:col-span-7',
    'col-span-12 md:col-span-5',
    'col-span-12 md:col-span-4',
    'col-span-12 md:col-span-8',
    'col-span-12 md:col-span-6',
    'col-span-12 md:col-span-6',
  ];

  // Lock scroll when lightbox is open
  useEffect(() => {
    if (activeImageIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeImageIndex]);

  // Keyboard navigation for gallery
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeImageIndex === null) return;

      if (e.key === 'Escape') {
        setActiveImageIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setActiveImageIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : EXPERIMENTS.length - 1));
      } else if (e.key === 'ArrowRight') {
        setActiveImageIndex((prev) => (prev !== null && prev < EXPERIMENTS.length - 1 ? prev + 1 : 0));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeImageIndex]);

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveImageIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : EXPERIMENTS.length - 1));
  };

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveImageIndex((prev) => (prev !== null && prev < EXPERIMENTS.length - 1 ? prev + 1 : 0));
  };

  const activeExp = activeImageIndex !== null ? EXPERIMENTS[activeImageIndex] : null;

  return (
    <div className="bg-white min-h-screen text-zinc-900 pb-24">
      {/* Editorial Header - Minimal without lines */}
      <div className="bg-zinc-50/50 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-widest text-zinc-500 uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-800"></span>
            <span>R&amp;D LABORATORY &amp; EXPERIMENTAL GALLERY</span>
          </div>
          
          <h1 className="font-playfair text-4xl sm:text-6xl font-bold text-zinc-900 tracking-tight max-w-4xl">
            Experiments: <span className="italic font-serif-editorial text-zinc-600 font-normal">Spatial Studies &amp; Research</span>
          </h1>
          
          <p className="font-sans-body text-zinc-600 max-w-2xl text-base leading-relaxed pt-2">
            A curated visual feed of ongoing research, generative studies, and light installations from the CMA Digital studio. Click any experiment image to open in full resolution.
          </p>
        </div>
      </div>

      {/* Non-symmetrical Art Grid Statement */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-12">
        <div className="grid grid-cols-12 gap-8 items-start">
          {EXPERIMENTS.map((exp, index) => {
            const gridSpan = gridClasses[index % gridClasses.length];
            return (
              <article 
                key={exp.id}
                className={`${gridSpan} bg-white rounded-sm shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col justify-between group cursor-pointer border border-zinc-100`}
                onClick={() => setActiveImageIndex(index)}
              >
                {/* News Item Image with Clickable Lightbox Trigger */}
                <div className={`relative w-full ${exp.aspectRatio || 'aspect-[16/10]'} bg-zinc-900 overflow-hidden`}>
                  <img 
                    src={exp.image} 
                    alt={exp.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-95 group-hover:opacity-100"
                  />
                  <div className="absolute top-3 left-3 bg-zinc-900/90 text-white px-2.5 py-1 text-[10px] font-mono tracking-wider font-semibold rounded-sm uppercase backdrop-blur-xs">
                    {exp.category}
                  </div>

                  {/* Hover Overlay Icon */}
                  <div className="absolute inset-0 bg-zinc-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="px-4 py-2 bg-white/95 text-zinc-900 font-mono text-xs font-bold uppercase tracking-wider rounded-sm shadow-lg flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      <ZoomIn className="w-4 h-4 text-zinc-700" />
                      <span>VIEW FULL IMAGE</span>
                    </div>
                  </div>
                </div>

                {/* Minimal Text Under Image */}
                <div className="p-6 space-y-2 bg-white">
                  <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 uppercase">
                    <span>{exp.date}</span>
                    <span className="text-zinc-400 group-hover:text-zinc-900 transition-colors flex items-center gap-1 font-semibold">
                      <Maximize2 className="w-3 h-3" />
                      <span>EXP-0{index + 1}</span>
                    </span>
                  </div>

                  <h2 className="font-playfair text-xl font-bold text-zinc-900 leading-snug group-hover:text-zinc-700 transition-colors">
                    {exp.title}
                  </h2>

                  <p className="font-sans-body text-zinc-600 text-xs leading-relaxed">
                    {exp.subtitle}
                  </p>

                  <div className="pt-3 flex flex-wrap gap-1.5">
                    {exp.tags.map((tag, idx) => (
                      <span key={idx} className="px-2 py-0.5 bg-zinc-100 text-zinc-600 text-[10px] font-mono rounded-sm">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Studio Curatorial Callout */}
        <div className="mt-16 p-8 bg-zinc-50 rounded-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h3 className="font-playfair font-bold text-2xl text-zinc-900">
              Experimental Laboratory
            </h3>
            <p className="font-sans-body text-zinc-600 text-sm leading-relaxed">
              These studies inform our large-scale museum projections and public installations. For commission inquiries or research collaborations, contact the studio directly.
            </p>
          </div>
          <button 
            onClick={() => onNavigateSection('about-contact')}
            className="px-6 py-3 bg-zinc-900 hover:bg-zinc-800 text-white font-sans-body font-bold text-xs uppercase tracking-wider transition-colors whitespace-nowrap rounded-sm"
          >
            CONTACT STUDIO
          </button>
        </div>
      </div>

      {/* FULL IMAGE LIGHTBOX GALLERY MODAL */}
      {activeExp !== null && activeImageIndex !== null && (
        <div 
          className="fixed inset-0 z-50 bg-zinc-950/95 backdrop-blur-md flex flex-col justify-between select-none animate-in fade-in duration-200"
          onClick={() => setActiveImageIndex(null)}
        >
          {/* Top Control Bar */}
          <div 
            className="flex items-center justify-between px-4 sm:px-8 py-4 bg-zinc-900/80 text-white border-b border-zinc-800/80 z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 font-mono text-xs text-zinc-300">
              <span className="px-2 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-xs uppercase text-[10px] font-bold">
                {activeExp.category}
              </span>
              <span className="hidden sm:inline font-bold text-white">{activeExp.title}</span>
              <span className="hidden md:inline text-zinc-500">• {activeExp.date}</span>
            </div>

            <div className="flex items-center gap-4 font-mono text-xs">
              <span className="text-zinc-400 text-xs">
                {activeImageIndex + 1} / {EXPERIMENTS.length}
              </span>

              {/* Close Button with Cross Icon */}
              <button
                onClick={() => setActiveImageIndex(null)}
                aria-label="Close image gallery"
                className="p-2 bg-zinc-800/90 hover:bg-zinc-100 hover:text-zinc-950 text-zinc-200 rounded-sm transition-all flex items-center gap-2 border border-zinc-700/80 hover:border-white shadow-md cursor-pointer font-mono text-xs font-bold"
              >
                <span className="hidden sm:inline">CLOSE</span>
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Main Full Image View Area with Prev / Next Navigation */}
          <div 
            className="relative flex-1 flex items-center justify-center p-4 sm:p-8 md:p-12 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Prev Arrow Button */}
            <button
              onClick={handlePrev}
              aria-label="Previous image"
              className="absolute left-2 sm:left-6 z-20 p-3 bg-zinc-900/80 hover:bg-white hover:text-zinc-950 text-white rounded-full border border-zinc-700/80 shadow-2xl transition-all cursor-pointer backdrop-blur-xs group"
            >
              <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8 group-hover:-translate-x-0.5 transition-transform" />
            </button>

            {/* Display Image Container */}
            <div className="relative max-w-full max-h-[72vh] md:max-h-[78vh] flex items-center justify-center">
              <img
                src={activeExp.image}
                alt={activeExp.title}
                className="max-h-[72vh] md:max-h-[78vh] max-w-full w-auto h-auto object-contain shadow-2xl rounded-sm border border-zinc-800 select-none transition-all duration-300"
              />
            </div>

            {/* Next Arrow Button */}
            <button
              onClick={handleNext}
              aria-label="Next image"
              className="absolute right-2 sm:right-6 z-20 p-3 bg-zinc-900/80 hover:bg-white hover:text-zinc-950 text-white rounded-full border border-zinc-700/80 shadow-2xl transition-all cursor-pointer backdrop-blur-xs group"
            >
              <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Bottom Bar with Details & Interactive Thumbnail Strip */}
          <div 
            className="bg-zinc-900/90 text-white border-t border-zinc-800/80 p-4 sm:p-6 z-10 flex flex-col md:flex-row items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Description Text */}
            <div className="space-y-1 text-center md:text-left max-w-2xl">
              <h2 className="font-playfair text-lg sm:text-xl font-bold text-white leading-tight">
                {activeExp.title}
              </h2>
              <p className="font-sans-body text-xs sm:text-sm text-zinc-300 font-medium">
                {activeExp.subtitle}
              </p>
              <p className="font-sans-body text-xs text-amber-300/90 italic pt-0.5">
                {activeExp.description}
              </p>
            </div>

            {/* Interactive Gallery Thumbnail Selector Strip */}
            <div className="flex items-center gap-2 overflow-x-auto max-w-full py-1 px-2 no-scrollbar">
              {EXPERIMENTS.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0 rounded-sm overflow-hidden border-2 transition-all cursor-pointer ${
                    idx === activeImageIndex
                      ? 'border-amber-400 scale-105 shadow-md shadow-amber-400/20'
                      : 'border-zinc-800 opacity-50 hover:opacity-100 hover:border-zinc-500'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};



