import React from 'react';
import { StudioSection } from '../types';
import { ArrowUp } from 'lucide-react';

interface FooterProps {
  onSelectSection: (section: StudioSection) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectSection }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-zinc-900 text-zinc-300 text-sm font-sans-body relative overflow-hidden border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-12">
          {/* Col 1: Studio Identity */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="https://www.cmadigital.art/assets/CMAdigital_logo.webp"
                alt="CMA Digital Art Studio Logo"
                referrerPolicy="no-referrer"
                className="h-10 w-auto object-contain bg-white/10 p-1.5 rounded-sm"
              />
              <span className="font-playfair font-bold text-2xl tracking-wider text-white">
                cmadigital<span className="text-zinc-400">.art</span>
              </span>
            </div>
            <p className="text-zinc-400 font-serif-editorial text-base italic leading-relaxed max-w-md">
              <a href="https://www.cmabiz.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-amber-400 font-semibold underline not-italic transition-colors">Centric Marque Arts</a> — Experiential &amp; Spatial Digital Art Studio creating projection mapping, 3D forced-perspective animations, and cultural pavilions.
            </p>
            <div className="font-mono text-xs text-zinc-400 space-y-1">
              <div>FOUNDER: <span className="text-white font-semibold">Seema Hameed</span></div>
              <div>PRINCIPAL: <span className="text-white font-semibold">Murtaza Ali</span></div>
              <div>PRINCIPAL SITE: <a href="https://www.cmabiz.com" target="_blank" rel="noopener noreferrer" className="text-white font-semibold underline hover:text-amber-400 transition-colors">www.cmabiz.com</a></div>
              <div>INQUIRIES: <a href="mailto:contact@cmadigital.art" className="text-zinc-300 hover:text-white underline transition-colors">contact@cmadigital.art</a></div>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-6 space-y-4">
            <h4 className="font-mono text-xs text-zinc-400 font-bold uppercase tracking-widest border-b border-zinc-800 pb-2">
              NAVIGATION
            </h4>
            <ul className="grid grid-cols-2 gap-3 font-sans-body text-xs uppercase tracking-wider font-semibold">
              <li>
                <button
                  onClick={() => { onSelectSection('works'); scrollToTop(); }}
                  className="hover:text-white transition-colors text-zinc-400"
                >
                  Featured Works
                </button>
              </li>
              <li>
                <button
                  onClick={() => { onSelectSection('experiments'); scrollToTop(); }}
                  className="hover:text-white transition-colors text-zinc-400"
                >
                  Experiments
                </button>
              </li>
              <li>
                <button
                  onClick={() => { onSelectSection('artist'); scrollToTop(); }}
                  className="hover:text-white transition-colors text-zinc-400"
                >
                  Artist (Murtaza Ali)
                </button>
              </li>
              <li>
                <button
                  onClick={() => { onSelectSection('about-contact'); scrollToTop(); }}
                  className="hover:text-white transition-colors text-zinc-400"
                >
                  About &amp; Contact
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright & scroll-top bar */}
        <div className="pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4 font-mono text-xs text-zinc-400">
          <div>
            &copy; {new Date().getFullYear()} CENTRIC MARQUE ARTS (<a href="https://www.cmabiz.com" target="_blank" rel="noopener noreferrer" className="hover:underline text-zinc-300 font-semibold">www.cmabiz.com</a>). ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-6">
            <span>EDITORIAL ART MAGAZINE ESTHETIC</span>
            <button
              onClick={scrollToTop}
              className="p-2.5 bg-zinc-800 border border-zinc-700 text-white hover:bg-zinc-700 transition-colors flex items-center gap-1.5 rounded-sm"
            >
              <span className="text-[10px] font-bold">TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};


