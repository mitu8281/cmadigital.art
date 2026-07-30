import React from 'react';
import { StudioSection } from '../types';
import { ArrowRight, Camera } from 'lucide-react';

interface ArtistSectionProps {
  onNavigateSection: (section: StudioSection) => void;
}

export const ArtistSection: React.FC<ArtistSectionProps> = ({ onNavigateSection }) => {

  return (
    <div className="bg-white min-h-screen text-zinc-900 pb-24">
      {/* Header - Minimal without lines */}
      <div className="bg-zinc-50/50 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-widest text-zinc-500 uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-800"></span>
            <span>BIOGRAPHY &amp; ARTISTIC RECORD</span>
          </div>

          <h1 className="font-playfair text-4xl sm:text-6xl font-bold text-zinc-900 tracking-tight leading-tight">
            Murtaza Ali <br />
            <span className="font-serif-editorial italic text-zinc-600 font-normal text-2xl sm:text-4xl">
              Filmmaker, Multidisciplinary Artist &amp; Founder of Centric Marque Arts
            </span>
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-12 space-y-16">
        {/* Main Biography Section - Asymmetrical layout */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 items-start">
          {/* Left Column: Portrait & Key Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative aspect-[3/4] bg-zinc-100 rounded-sm shadow-sm overflow-hidden group">
              <img
                src="https://www.cmadigital.art/assets/artist/Murtaza_Ali_Artist.webp"
                alt="Murtaza Ali Principal / Spatial Artist"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>

              <div className="absolute bottom-6 left-6 right-6 space-y-1 font-mono text-xs text-white">
                <div className="text-white font-bold text-base font-playfair">MURTAZA ALI</div>
                <div className="text-zinc-200">PRINCIPAL / MULTIDISCIPLINARY ARTIST</div>
                <div className="text-zinc-400 text-[10px]">FOUNDER OF CENTRIC MARQUE ARTS</div>
              </div>
            </div>

            {/* Speaking & Royal Opera Photos */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <div className="aspect-[4/3] bg-zinc-100 rounded-sm overflow-hidden">
                  <img
                    src="https://www.cmadigital.art/assets/artist/Murtaza_Ali_TedX_LUMS_Artist.webp"
                    alt="TEDx LUMS Speaker"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="font-mono text-[10px] text-zinc-500">TEDx LUMS Speaker on Art &amp; Tech</p>
              </div>

              <div className="space-y-1">
                <div className="aspect-[4/3] bg-zinc-100 rounded-sm overflow-hidden">
                  <img
                    src="https://www.cmadigital.art/assets/artist/Murtaza_Ali_Royal_Opera_House_Artist.webp"
                    alt="Royal Opera House Debut"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="font-mono text-[10px] text-zinc-500">Royal Opera House London Debut</p>
              </div>
            </div>
          </div>

          {/* Right Column: Full Biography Paragraphs */}
          <div className="lg:col-span-7 space-y-8 font-sans-body">
            <div className="space-y-6 text-zinc-700 text-base md:text-lg leading-relaxed">
              <p>
                <strong>Murtaza Ali</strong> is a Pakistani filmmaker, producer, multidisciplinary artist, and founder of <strong>Centric Marque Arts</strong>. With over two decades of experience spanning film, animation, immersive media, and large-scale cultural productions, his work sits at the intersection of art, technology, and storytelling.
              </p>

              <p>
                Originally trained as a software engineer, Ali transitioned into visual effects and digital media, producing and directing projects for international brands including PepsiCo, Samsung, and Total Parco. He made his Royal Ballet debut as Projection Designer for Wayne McGregor's <em>Multiverse</em> during the 2016/17 season at the Royal Opera House in London.
              </p>

              <p>
                Ali has played a key role in Pakistan's contemporary art landscape, contributing to multiple Venice Biennale presentations and producing the inaugural editions of the Lahore Biennale. His work ranges from film and immersive installations to experiential exhibitions and digital environments. He has also spoken on art, technology, and creative production at <strong>TEDx LUMS</strong>.
              </p>

              <p>
                His practice focuses on combining emerging technologies with visual storytelling to create experiences that engage audiences across cultural, commercial, and artistic contexts.
              </p>
            </div>

            {/* Quote Block */}
            <div className="p-8 bg-zinc-50 rounded-r-sm space-y-3 shadow-sm">
              <h3 className="font-mono text-xs text-zinc-500 uppercase tracking-widest font-bold">
                ARTISTIC VISION
              </h3>
              <blockquote className="font-serif-editorial text-xl sm:text-2xl text-zinc-900 italic leading-relaxed">
                &ldquo;Combining emerging technologies with visual storytelling to create experiences that engage audiences across cultural, commercial, and artistic contexts.&rdquo;
              </blockquote>
            </div>
          </div>
        </section>

        {/* Talks, TEDx & Public Keynotes Gallery Section */}
        <section className="pt-8 border-t border-zinc-100 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-zinc-500 uppercase tracking-widest">
                <Camera className="w-4 h-4 text-zinc-800" />
                <span>PUBLIC DISCOURSES &amp; LECTURES</span>
              </div>
              <h2 className="font-playfair text-2xl sm:text-3xl md:text-4xl font-bold text-zinc-900">
                Talks, TEDx &amp; Keynote Addresses
              </h2>
            </div>
            <p className="font-sans-body text-xs md:text-sm text-zinc-500 max-w-md">
              Keynotes, panel discussions, and symposiums on the convergence of digital art, spatial design, software engineering, and cultural heritage.
            </p>
          </div>

          {/* Asymmetrical Photo Grid of Talks & TEDx */}
          <div className="grid grid-cols-12 gap-6 items-start">
            {/* 1. TEDx LUMS Main Photo - Large Span */}
            <div className="col-span-12 md:col-span-7 group relative bg-zinc-100 rounded-sm overflow-hidden shadow-sm">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src="https://www.cmadigital.art/assets/artist/Murtaza_Ali_TedX_LUMS_Artist.webp"
                  alt="TEDx LUMS Keynote Address"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-5 bg-white border-t border-zinc-100 space-y-1">
                <div className="flex justify-between items-center font-mono text-[10px] text-zinc-400">
                  <span className="text-zinc-900 font-bold uppercase">TEDx LUMS KEYNOTE</span>
                  <span>LAHORE, PAKISTAN</span>
                </div>
                <h3 className="font-playfair font-bold text-lg text-zinc-900">
                  Art, Technology &amp; The Future of Spatial Storytelling
                </h3>
                <p className="font-sans-body text-xs text-zinc-600">
                  Exploring how software engineering and generative code expand human expression across public architecture.
                </p>
              </div>
            </div>

            {/* 2. Royal Opera House Panel */}
            <div className="col-span-12 md:col-span-5 md:mt-6 group relative bg-zinc-100 rounded-sm overflow-hidden shadow-sm">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="https://www.cmadigital.art/assets/artist/Murtaza_Ali_Royal_Opera_House_Artist.webp"
                  alt="Royal Opera House Masterclass"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-5 bg-white border-t border-zinc-100 space-y-1">
                <div className="flex justify-between items-center font-mono text-[10px] text-zinc-400">
                  <span className="text-zinc-900 font-bold uppercase">ROYAL OPERA HOUSE SYMPOSIUM</span>
                  <span>LONDON, UK</span>
                </div>
                <h3 className="font-playfair font-bold text-lg text-zinc-900">
                  Projection Design in Contemporary Ballet
                </h3>
                <p className="font-sans-body text-xs text-zinc-600">
                  Addressing international choreographers and media directors during Wayne McGregor&apos;s &ldquo;Multiverse&rdquo; debut.
                </p>
              </div>
            </div>

            {/* 3. Venice Biennale Artist Talk */}
            <div className="col-span-12 md:col-span-4 group relative bg-zinc-100 rounded-sm overflow-hidden shadow-sm">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="https://www.cmadigital.art/assets/artist/Murtaza_Ali_Venice_Biennale_Artist.webp"
                  alt="Venice Biennale Artist Talk"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-5 bg-white border-t border-zinc-100 space-y-1">
                <div className="flex justify-between items-center font-mono text-[10px] text-zinc-400">
                  <span className="text-zinc-900 font-bold uppercase">BIENNALE ARTIST TALK</span>
                  <span>VENICE, ITALY</span>
                </div>
                <h3 className="font-playfair font-bold text-base text-zinc-900">
                  Memory &amp; Urban Migration Cinema
                </h3>
                <p className="font-sans-body text-xs text-zinc-600">
                  Presenting Shergarh / Izmir Town architectural documentary inside historic Venetian dockyards.
                </p>
              </div>
            </div>

            {/* 4. Lahore Biennale Public Forum */}
            <div className="col-span-12 md:col-span-8 md:-mt-4 group relative bg-zinc-100 rounded-sm overflow-hidden shadow-sm">
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src="https://www.cmadigital.art/assets/LB_01_Hero.webp"
                  alt="Lahore Biennale Public Forum"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-5 bg-white border-t border-zinc-100 space-y-1">
                <div className="flex justify-between items-center font-mono text-[10px] text-zinc-400">
                  <span className="text-zinc-900 font-bold uppercase">LAHORE BIENNALE CULTURAL FORUM</span>
                  <span>LAHORE FORT</span>
                </div>
                <h3 className="font-playfair font-bold text-lg text-zinc-900">
                  Preserving Heritage Through Light &amp; Digital Projection
                </h3>
                <p className="font-sans-body text-xs text-zinc-600">
                  Keynote on non-invasive laser mapping technologies over UNESCO red sandstone monuments.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Inquiry CTA */}
          <div className="pt-8 flex justify-center">
            <button
              onClick={() => onNavigateSection('about-contact')}
              className="px-8 py-4 bg-zinc-900 text-white font-sans-body font-bold text-xs uppercase tracking-wider hover:bg-zinc-800 transition-colors flex items-center gap-2 rounded-sm shadow-md"
            >
              <span>KEYNOTE &amp; SPEAKING INQUIRIES</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};


