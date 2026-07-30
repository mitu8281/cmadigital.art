import React, { useState } from 'react';
import { StudioSection, Project } from './types';
import { PROJECTS } from './data/projects';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WorksSection } from './components/WorksSection';
import { AboutSection } from './components/AboutSection';
import { ArtistSection } from './components/ArtistSection';
import { ExperimentsSection } from './components/ExperimentsSection';
import { ProjectModal } from './components/ProjectModal';

export default function App() {
  const [currentSection, setCurrentSection] = useState<StudioSection>('works');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleSelectSection = (section: StudioSection) => {
    setCurrentSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInquireProject = (_projectName: string) => {
    setCurrentSection('about-contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans-body flex flex-col justify-between selection:bg-zinc-900 selection:text-white">
      {/* Persistent Navigation Header */}
      <Header
        currentSection={currentSection}
        onSelectSection={handleSelectSection}
      />

      {/* Main SPA View Container */}
      <main className="flex-1">
        {currentSection === 'works' && (
          <WorksSection
            onSelectProject={(proj) => setSelectedProject(proj)}
            onNavigateSection={handleSelectSection}
          />
        )}

        {currentSection === 'experiments' && (
          <ExperimentsSection onNavigateSection={handleSelectSection} />
        )}

        {currentSection === 'artist' && (
          <ArtistSection onNavigateSection={handleSelectSection} />
        )}

        {currentSection === 'about-contact' && (
          <AboutSection onNavigateSection={handleSelectSection} />
        )}
      </main>

      {/* Case Study Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(proj) => setSelectedProject(proj)}
        allProjects={PROJECTS}
        onInquireProject={handleInquireProject}
      />

      {/* Persistent Footer */}
      <Footer onSelectSection={handleSelectSection} />
    </div>
  );
}

