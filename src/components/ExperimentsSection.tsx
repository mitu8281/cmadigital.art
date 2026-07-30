import React from 'react';
import { StudioSection } from '../types';
import { EXPERIMENTS } from '../data/experiments';

interface ExperimentsSectionProps {
  onNavigateSection: (section: StudioSection) => void;
}

export const ExperimentsSection: React.FC<ExperimentsSectionProps> = ({ onNavigateSection }) => {
  // Non-symmetrical layout grid spans
  const gridClasses = [
    'col-span-12 md:col-span-7',
    'col-span-12 md:col-span-5',
    'col-span-12 md:col-span-4',
    'col-span-12 md:col-span-8',
    'col-span-12 md:col-span-6',
    'col-span-12 md:col-span-6',
  ];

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
            A curated visual feed of ongoing research, generative studies, and light installations from the CMA Digital studio. Arranged as a studio spatial archive.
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
                className={`${gridSpan} bg-white rounded-sm shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col justify-between`}
              >
                {/* News Item Image */}
                <div className={`relative w-full ${exp.aspectRatio || 'aspect-[16/10]'} bg-zinc-100 overflow-hidden`}>
                  <img 
                    src={exp.image} 
                    alt={exp.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-zinc-900/90 text-white px-2.5 py-1 text-[10px] font-mono tracking-wider font-semibold rounded-sm uppercase">
                    {exp.category}
                  </div>
                </div>

                {/* Minimal Text Under Image */}
                <div className="p-6 space-y-2 bg-white">
                  <div className="text-[11px] font-mono text-zinc-400 uppercase">
                    {exp.date}
                  </div>

                  <h2 className="font-playfair text-xl font-bold text-zinc-900 leading-snug">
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
    </div>
  );
};


