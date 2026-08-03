import React, { useState } from 'react';
import { StudioSection } from '../types';
import { Mail, Globe, Send, CheckCircle2, User } from 'lucide-react';

interface AboutSectionProps {
  onNavigateSection: (section: StudioSection) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onNavigateSection }) => {
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const subject = encodeURIComponent(`Commission Inquiry - ${formData.name} (${formData.organization || 'Individual'})`);
    const body = encodeURIComponent(
      `CMA DIGITAL ART STUDIO - INQUIRY\n\n` +
      `Name: ${formData.name}\n` +
      `Organization: ${formData.organization}\n` +
      `Email Address: ${formData.email}\n\n` +
      `Message / Brief:\n${formData.message}`
    );

    // Open user's email client addressed directly to contact@cmadigital.art
    window.location.href = `mailto:contact@cmadigital.art?subject=${subject}&body=${body}`;
  };

  return (
    <div className="bg-white min-h-screen text-zinc-900 pb-24">
      {/* Header - Minimal without lines */}
      <div className="bg-zinc-50/50 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-widest text-zinc-500 uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-800"></span>
            <span>STUDIO PROFILE &amp; CONTACT</span>
          </div>

          <h1 className="font-playfair text-4xl sm:text-6xl md:text-7xl font-bold text-zinc-900 tracking-tight leading-tight max-w-5xl">
            About &amp; Contact: <br />
            <span className="font-serif-editorial italic text-zinc-600 font-normal text-2xl sm:text-4xl">
              Centric Marque Arts (CMA Digital)
            </span>
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-12 space-y-16">
        
        {/* Studio Manifesto & Overview */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pb-12">
          <div className="lg:col-span-7 space-y-6 text-zinc-700 text-base md:text-lg leading-relaxed font-sans-body">
            <div className="flex items-center gap-4">
              <img
                src="https://www.cmadigital.art/assets/CMAdigital_logo.webp"
                alt="Centric Marque Arts Logo"
                referrerPolicy="no-referrer"
                className="h-12 w-auto object-contain rounded-sm"
              />
              <h2 className="font-playfair text-3xl font-bold text-zinc-900">
                Studio Vision
              </h2>
            </div>
            <p>
              <strong>Centric Marque Arts (CMA Digital)</strong> is an international experiential design studio and creative agency operating at the intersection of spatial art, projection mapping, 3D forced-perspective animation, and immersive cultural environments.
            </p>
            <p>
              We collaborate with museum institutions, international bienniales, government organizations, and commercial leaders to craft unforgettable visual experiences—from the Royal Opera House in London to Venice Biennale pavilions and regional tourism expositions.
            </p>
          </div>

          <div className="lg:col-span-5 bg-zinc-50 p-8 rounded-sm shadow-sm space-y-4 font-mono text-xs">
            <h3 className="text-zinc-900 font-bold uppercase tracking-wider text-xs pb-3">
              QUICK STUDIO STATS
            </h3>
            <ul className="space-y-3 font-sans-body text-zinc-600 text-xs">
              <li className="flex justify-between pb-2">
                <span className="font-bold text-zinc-900">Established:</span>
                <span>2015</span>
              </li>
              <li className="flex justify-between pb-2">
                <span className="font-bold text-zinc-900">Founder &amp; Managing Director:</span>
                <span className="font-semibold text-zinc-900">Seema Hameed</span>
              </li>
              <li className="flex justify-between pb-2">
                <span className="font-bold text-zinc-900">Principal / Spatial Artist:</span>
                <span className="font-semibold text-zinc-900">Murtaza Ali</span>
              </li>
              <li className="flex justify-between pb-2">
                <span className="font-bold text-zinc-900">Principal Site:</span>
                <a href="https://www.cmabiz.com" target="_blank" rel="noopener noreferrer" className="font-mono text-zinc-900 font-bold hover:underline">www.cmabiz.com</a>
              </li>
              <li className="flex justify-between">
                <span className="font-bold text-zinc-900">Studio Domain:</span>
                <span className="font-mono text-zinc-900">cmadigital.art</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Founder & Principal Leadership Cards */}
        <section className="space-y-8 pb-16">
          <div>
            <span className="font-mono text-xs text-zinc-500 font-bold uppercase tracking-widest">
              STUDIO LEADERSHIP
            </span>
            <h2 className="font-playfair text-3xl font-bold text-zinc-900 mt-1">
              Founders &amp; Key Visionaries
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Founder: Seema Hameed */}
            <article className="bg-zinc-50/80 rounded-sm p-6 shadow-sm flex flex-col md:flex-row gap-6 items-center">
              <div className="w-32 h-40 bg-zinc-100 rounded-sm overflow-hidden flex-shrink-0">
                <img
                  src="https://www.cmadigital.art/assets/artist/Seema_Hameed_founder.webp"
                  alt="Seema Hameed Founder"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="space-y-2 font-sans-body">
                <div className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
                  FOUNDER &amp; MANAGING DIRECTOR
                </div>
                <h3 className="font-playfair font-bold text-2xl text-zinc-900">
                  Seema Hameed
                </h3>
                <p className="text-zinc-600 text-xs leading-relaxed">
                  Founder of Centric Marque Arts, Seema Hameed oversees studio strategy, executive curation, and international partnership pipelines across museum and commercial sectors.
                </p>
              </div>
            </article>

            {/* Principal Artist: Murtaza Ali */}
            <article className="bg-zinc-50/80 rounded-sm p-6 shadow-sm flex flex-col md:flex-row gap-6 items-center">
              <div className="w-32 h-40 bg-zinc-100 rounded-sm overflow-hidden flex-shrink-0">
                <img
                  src="https://www.cmadigital.art/assets/artist/Murtaza_Ali_Artist.webp"
                  alt="Murtaza Ali Principal Artist"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="space-y-2 font-sans-body">
                <div className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
                  PRINCIPAL / MULTIDISCIPLINARY ARTIST
                </div>
                <h3 className="font-playfair font-bold text-2xl text-zinc-900">
                  Murtaza Ali
                </h3>
                <p className="text-zinc-600 text-xs leading-relaxed">
                  Filmmaker, producer, and spatial artist with over two decades of experience in projection design, Royal Opera House debuts, and Biennale productions.
                </p>
                <button
                  onClick={() => onNavigateSection('artist')}
                  className="font-mono text-xs font-bold text-zinc-900 hover:underline pt-1 inline-block"
                >
                  READ FULL BIOGRAPHY &rarr;
                </button>
              </div>
            </article>
          </div>
        </section>

        {/* Contact Form & Direct Channels */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Inquiry Form */}
          <div className="lg:col-span-7 bg-white p-6 md:p-10 shadow-sm rounded-sm">
            <h2 className="font-playfair text-2xl font-bold text-zinc-900 mb-6">
              Commission Inquiry Form
            </h2>

            {submitted ? (
              <div className="p-8 bg-zinc-50 space-y-4 text-center font-mono rounded-sm">
                <CheckCircle2 className="w-10 h-10 text-zinc-900 mx-auto" />
                <h3 className="font-playfair font-bold text-2xl text-zinc-900">INQUIRY RECEIVED</h3>
                <p className="text-zinc-600 text-xs font-sans-body">
                  Thank you for contacting Centric Marque Arts. Founder Seema Hameed and the studio management team will get back to you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2 bg-zinc-900 text-white font-sans-body text-xs uppercase tracking-wider rounded-sm hover:bg-zinc-700 transition-colors"
                >
                  SEND ANOTHER MESSAGE
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 font-sans-body text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-zinc-700 block font-mono font-semibold uppercase text-[11px]">NAME *</label>
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-zinc-50 p-3 text-zinc-900 focus:bg-white focus:outline-none rounded-sm transition-colors text-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-zinc-700 block font-mono font-semibold uppercase text-[11px]">ORGANIZATION / MUSEUM</label>
                    <input
                      type="text"
                      placeholder="Company or Institution"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      className="w-full bg-zinc-50 p-3 text-zinc-900 focus:bg-white focus:outline-none rounded-sm transition-colors text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-zinc-700 block font-mono font-semibold uppercase text-[11px]">EMAIL ADDRESS *</label>
                  <input
                    type="email"
                    required
                    placeholder="name@organization.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-zinc-50 p-3 text-zinc-900 focus:bg-white focus:outline-none rounded-sm transition-colors text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-zinc-700 block font-mono font-semibold uppercase text-[11px]">MESSAGE / COMMISSION BRIEF *</label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Describe your project, timeline, location, or inquiry details..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-zinc-50 p-3 text-zinc-900 focus:bg-white focus:outline-none font-sans-body text-sm rounded-sm transition-colors"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-zinc-900 text-white font-sans-body font-bold text-xs uppercase tracking-wider hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2 rounded-sm shadow-md"
                >
                  <span>SEND INQUIRY</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-6 font-mono text-xs">
            <div className="bg-zinc-50 p-6 shadow-sm rounded-sm space-y-4">
              <h3 className="text-zinc-900 font-bold uppercase tracking-wider text-xs pb-3">
                DIRECT CONTACT CHANNELS
              </h3>

              <div className="space-y-3 font-sans-body">
                <a href="mailto:contact@cmadigital.art" className="flex items-center gap-3 text-zinc-800 p-3 bg-white rounded-sm hover:bg-zinc-100 transition-colors">
                  <Mail className="w-4 h-4 text-zinc-800" />
                  <div>
                    <div className="text-[10px] text-zinc-500 font-semibold font-mono">INQUIRIES</div>
                    <div className="text-zinc-900 font-bold underline">contact@cmadigital.art</div>
                  </div>
                </a>

                <a href="https://www.cmabiz.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-zinc-800 p-3 bg-white rounded-sm hover:bg-zinc-100 transition-colors">
                  <Globe className="w-4 h-4 text-zinc-800" />
                  <div>
                    <div className="text-[10px] text-zinc-500 font-semibold font-mono">PRINCIPAL SITE</div>
                    <div className="text-zinc-900 font-bold underline">www.cmabiz.com</div>
                  </div>
                </a>
              </div>
            </div>

            <div className="bg-zinc-900 text-white p-6 rounded-sm space-y-2">
              <a href="https://www.cmabiz.com" target="_blank" rel="noopener noreferrer" className="font-playfair font-bold text-lg hover:text-amber-400 transition-colors inline-block underline">Centric Marque Arts &rarr;</a>
              <p className="font-sans-body text-xs text-zinc-300 leading-relaxed">
                Experiential &amp; Spatial Digital Art Studio. Available worldwide for museum commissions, public architecture projections, and cultural installations. Principal site: <a href="https://www.cmabiz.com" target="_blank" rel="noopener noreferrer" className="text-white font-mono underline hover:text-amber-400">www.cmabiz.com</a>.
              </p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};


