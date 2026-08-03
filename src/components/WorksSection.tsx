import React from 'react';
import { Project, StudioSection } from '../types';
import { PROJECTS, CLIENT_LOGOS } from '../data/projects';
import { Eye, ArrowRight } from 'lucide-react';

interface WorksSectionProps {
  onSelectProject: (project: Project) => void;
  onNavigateSection: (section: StudioSection) => void;
}

export const WorksSection: React.FC<WorksSectionProps> = ({
  onSelectProject,
  onNavigateSection,
}) => {
  const featuredProject = PROJECTS.find((p) => p.id === 'royal-opera-house-multiverse') || PROJECTS[0];
  const gridProjects = PROJECTS.filter((p) => p.id !== featuredProject.id);

  return (
    <div className="bg-white min-h-screen text-zinc-900 pb-24">
      {/* Hero Section - Minimal without visual lines */}
      <section className="bg-zinc-50/50 pt-8 pb-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Main Hero Statement - Full Width Background Image with Text Overlay */}
          <div 
            onClick={() => onSelectProject(featuredProject)}
            className="relative w-full min-h-[480px] lg:min-h-[520px] rounded-sm overflow-hidden shadow-md group cursor-pointer flex flex-col justify-end p-6 sm:p-8 md:p-12 text-white"
          >
            {/* Background Image */}
            <img
              src={featuredProject.thumbnail}
              alt={featuredProject.title}
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = featuredProject.thumbnail;
              }}
              className="absolute inset-0 w-full h-full object-cover object-bottom group-hover:scale-105 transition-transform duration-700"
            />

            {/* Dark Gradient Overlay for Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/65 via-zinc-950/20 to-transparent group-hover:from-zinc-950/75 transition-colors duration-500" />

            {/* Content Sitting On Top of Image */}
            <div className="relative z-10 space-y-6 max-w-3xl">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-white text-zinc-900 text-[10px] font-mono font-bold uppercase tracking-wider rounded-sm shadow-sm">
                    FEATURED EXHIBITION
                  </span>
                  <span className="text-zinc-300 font-mono text-xs">• CMA DIGITAL ART</span>
                </div>

                <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
                  {featuredProject.title}: <br />
                  <span className="font-serif-editorial italic font-normal text-zinc-200 text-2xl md:text-3xl">
                    {featuredProject.subtitle}
                  </span>
                </h1>

                <p className="font-sans-body text-zinc-200 text-sm md:text-base leading-relaxed max-w-2xl drop-shadow-sm line-clamp-2">
                  {featuredProject.brief}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectProject(featuredProject);
                  }}
                  className="px-6 py-3 bg-white text-zinc-900 font-sans-body font-bold text-xs uppercase tracking-wider hover:bg-zinc-200 transition-colors flex items-center gap-2 rounded-sm shadow-md"
                >
                  <span>VIEW FULL GALLERY</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="text-xs font-mono text-zinc-300 bg-black/40 backdrop-blur-xs px-3 py-2 rounded-sm">
                  <span className="text-white font-semibold">{featuredProject.location}</span>{featuredProject.year ? ` | ${featuredProject.year}` : ''}
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Gallery Grid Section - Non-Symmetrical Artistic Layout */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pt-12">
        <div className="flex justify-between items-center pb-6 mb-8">
          <h2 className="font-playfair text-2xl md:text-3xl font-bold text-zinc-900">
            Featured Works <span className="font-serif-editorial italic text-zinc-500 font-normal">/ Studio Catalogue</span>
          </h2>
          <span className="font-mono text-xs text-zinc-500 uppercase">
            {gridProjects.length} Selected Projects
          </span>
        </div>

        {/* Asymmetrical Grid Statement */}
        <div className="grid grid-cols-12 gap-8 items-start">
          {gridProjects.map((project, idx) => {
            // Artistic non-symmetrical grid span patterns
            const spans = [
              'col-span-12 md:col-span-8',
              'col-span-12 md:col-span-4 md:mt-12',
              'col-span-12 md:col-span-5',
              'col-span-12 md:col-span-7 md:-mt-6',
              'col-span-12 md:col-span-7',
              'col-span-12 md:col-span-5 md:mt-8',
            ];
            const currentSpan = spans[idx % spans.length];

            return (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                className={`${currentSpan} group cursor-pointer bg-white transition-all duration-300 rounded-sm flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-md`}
              >
                {/* Visual Image */}
                <div className="relative aspect-[16/10] bg-zinc-100 overflow-hidden rounded-t-sm">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = project.thumbnail;
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Category Badge */}
                  <div className="absolute top-3 left-3 bg-zinc-900/90 text-white font-mono text-[10px] px-2.5 py-1 rounded-sm uppercase tracking-wider">
                    {project.category}
                  </div>

                  <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-zinc-900 text-white px-3 py-1.5 font-sans-body text-xs font-bold flex items-center gap-1 rounded-sm shadow-md">
                    <span>EXPAND</span>
                    <Eye className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Editorial Content */}
                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between bg-white">
                  <div>
                    <div className="text-xs font-mono text-zinc-400 mb-1">
                      {project.location}{project.year ? ` • ${project.year}` : ''}
                    </div>
                    {project.role && (
                      <div className="text-[11px] font-mono font-bold text-zinc-800 uppercase tracking-wide mb-1.5 line-clamp-1">
                        {project.role}
                      </div>
                    )}
                    <h3 className="font-playfair font-bold text-xl md:text-2xl text-zinc-900 group-hover:text-zinc-600 transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="font-sans-body text-zinc-500 text-xs italic mt-1">
                      {project.subtitle}
                    </p>
                    <p className="text-zinc-600 font-sans-body text-xs leading-relaxed mt-2.5 line-clamp-2">
                      {project.brief}
                    </p>
                  </div>

                  <div className="pt-4 font-sans-body text-xs flex justify-between items-center">
                    <span className="text-zinc-400 font-mono text-[11px]">{project.client}</span>
                    <span className="text-zinc-900 font-bold group-hover:underline flex items-center gap-1 transition-colors">
                      VIEW PROJECT &rarr;
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Museum Exhibitors Marquee without border lines */}
      <section className="bg-zinc-50/70 py-12 px-4 md:px-8 mt-16">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="font-mono text-[11px] text-zinc-400 tracking-widest uppercase text-center font-semibold">
            COMMISSIONERS &amp; INSTITUTIONS
          </div>
          <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4 font-playfair font-bold text-sm md:text-base text-zinc-700">
            {CLIENT_LOGOS.map((logo, idx) => (
              <div key={idx} className="flex items-center gap-2 hover:text-zinc-900 transition-colors cursor-default">
                <span>{logo.name}</span>
                <span className="text-[11px] font-mono font-medium text-zinc-400 bg-zinc-100 border border-zinc-200 px-1.5 py-0.5 rounded-xs">
                  {logo.year}
                </span>
                {idx < CLIENT_LOGOS.length - 1 && (
                  <span className="text-zinc-300 ml-2">•</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commission Callout */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pt-16">
        <div className="bg-zinc-900 text-white p-8 md:p-12 rounded-sm shadow-xl flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-3 max-w-xl">
            <a
              href="https://www.cmabiz.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-zinc-400 hover:text-white transition-colors uppercase tracking-widest font-bold underline inline-block"
            >
              CENTRIC MARQUE ARTS &rarr;
            </a>
            <h2 className="font-playfair text-3xl md:text-4xl font-bold leading-tight">
              Inquire for <span className="italic font-serif-editorial text-zinc-300">Spatial Commissions</span>
            </h2>
            <p className="font-sans-body text-zinc-300 text-sm leading-relaxed">
              We create custom spatial media installations, projection mapping, and experiential environments for museum, cultural, and commercial spaces.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => onNavigateSection('about-contact')}
              className="px-6 py-3.5 bg-white text-zinc-900 font-sans-body font-bold text-xs uppercase tracking-wider hover:bg-zinc-200 transition-colors rounded-sm shadow-md whitespace-nowrap"
            >
              CONTACT STUDIO
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};


