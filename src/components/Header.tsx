import React, { useState, useEffect } from 'react';
import { StudioSection } from '../types';
import { Volume2, VolumeX, Menu, X, ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  currentSection: StudioSection;
  onSelectSection: (section: StudioSection) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentSection, onSelectSection }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAudioActive, setIsAudioActive] = useState(false);
  const [audioContext, setAudioContext] = useState<AudioContext | null>(null);
  const [oscillator, setOscillator] = useState<OscillatorNode | null>(null);
  const [gainNode, setGainNode] = useState<GainNode | null>(null);

  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateClocks = () => {
      const now = new Date();
      const pktOptions: Intl.DateTimeFormatOptions = {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZone: 'Asia/Karachi',
      };
      const ukOptions: Intl.DateTimeFormatOptions = {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZone: 'Europe/London',
      };
      const pktTime = new Intl.DateTimeFormat('en-GB', pktOptions).format(now);
      const ukTime = new Intl.DateTimeFormat('en-GB', ukOptions).format(now);
      setTimeStr(`PKT ${pktTime} PST • UK ${ukTime}`);
    };

    updateClocks();
    const interval = setInterval(updateClocks, 1000);
    return () => clearInterval(interval);
  }, []);

  const toggleAudio = () => {
    if (!isAudioActive) {
      try {
        const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(55, ctx.currentTime);
        gain.gain.setValueAtTime(0.015, ctx.currentTime);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();

        setAudioContext(ctx);
        setOscillator(osc);
        setGainNode(gain);
        setIsAudioActive(true);
      } catch (err) {
        console.log('Audio init error:', err);
      }
    } else {
      if (gainNode && audioContext) {
        gainNode.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.3);
        setTimeout(() => {
          oscillator?.stop();
          audioContext.close();
          setIsAudioActive(false);
        }, 300);
      }
    }
  };

  const navItems: { id: StudioSection; label: string }[] = [
    { id: 'works', label: 'Featured works' },
    { id: 'experiments', label: 'Experiments' },
    { id: 'artist', label: 'Artist' },
    { id: 'about-contact', label: 'About & contact' },
  ];

  const handleNavClick = (section: StudioSection) => {
    onSelectSection(section);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md transition-all">
      {/* Top Banner Status Bar */}
      <div className="bg-zinc-50 px-4 py-2 text-[11px] font-mono uppercase tracking-widest text-zinc-500 flex justify-between items-center overflow-x-auto whitespace-nowrap">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-2 text-zinc-900 font-semibold">
            <img
              src="https://www.cmadigital.art/assets/CMAdigital_logo.webp"
              alt="CMA Digital Logo"
              referrerPolicy="no-referrer"
              className="h-4 w-auto object-contain"
            />
            CMA DIGITAL ART
          </span>
          <span className="text-zinc-300">•</span>
          <a
            href="https://www.cmabiz.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-500 hover:text-zinc-900 transition-colors"
          >
            CENTRIC MARQUE ARTS
          </a>
        </div>
        <div className="flex items-center gap-4 text-zinc-500">
          <span className="font-semibold text-zinc-800">{timeStr}</span>
          <span className="hidden md:inline text-zinc-300">•</span>
          <a
            href="https://www.cmabiz.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline text-zinc-800 font-semibold hover:underline"
          >
            www.cmabiz.com
          </a>
        </div>
      </div>

      {/* Main Minimal Header Row */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-5 flex items-center justify-between">
        {/* Brand / Logo */}
        <button
          onClick={() => handleNavClick('works')}
          className="group flex items-center gap-3 text-left focus:outline-none"
        >
          <img
            src="https://www.cmadigital.art/assets/CMAdigital_logo.webp"
            alt="CMA Digital Art"
            referrerPolicy="no-referrer"
            className="h-10 w-auto object-contain rounded-sm filter drop-shadow-sm group-hover:opacity-90 transition-opacity"
          />
          <div>
            <div className="font-playfair font-bold text-xl tracking-tight text-zinc-900 group-hover:text-zinc-600 transition-colors leading-none">
              CMA DIGITAL ART
            </div>
            <div className="text-[10px] font-mono tracking-wider text-zinc-400 mt-1 uppercase">
              Centric Marque Arts
            </div>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-2 font-sans-body text-xs font-semibold tracking-wider">
          {navItems.map((item) => {
            const isActive = currentSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-4 py-2 uppercase transition-all rounded-sm ${
                  isActive
                    ? 'text-zinc-900 font-bold bg-zinc-100'
                    : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50'
                }`}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {/* Audio Generator */}
          <button
            onClick={toggleAudio}
            title={isAudioActive ? 'Mute Spatial Drone' : 'Activate Ambient Drone'}
            className={`px-3 py-1.5 text-xs font-mono transition-all flex items-center gap-2 rounded-sm ${
              isAudioActive
                ? 'text-zinc-900 bg-zinc-100 font-bold'
                : 'text-zinc-500 hover:text-zinc-900 bg-zinc-50'
            }`}
          >
            {isAudioActive ? (
              <>
                <Volume2 className="w-3.5 h-3.5 animate-pulse text-zinc-900" />
                <span className="hidden sm:inline text-[10px] tracking-widest font-semibold">AUDIO ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 text-zinc-400" />
                <span className="hidden sm:inline text-[10px] tracking-widest text-zinc-500">AMBIENT HUM</span>
              </>
            )}
          </button>

          {/* Direct Contact CTA button */}
          <button
            onClick={() => handleNavClick('about-contact')}
            className="hidden sm:flex items-center gap-1.5 px-4 py-1.5 bg-zinc-900 text-white font-sans-body font-bold text-xs uppercase tracking-wider hover:bg-zinc-800 transition-colors rounded-sm"
          >
            <span>CONTACT</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-zinc-700 hover:text-zinc-900 bg-zinc-50"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white px-6 py-6 font-sans-body space-y-3 shadow-lg">
          <div className="text-[11px] text-zinc-400 font-mono tracking-widest pb-2">
            STUDIO NAVIGATION
          </div>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full text-left py-3 px-4 flex items-center justify-between rounded-sm ${
                currentSection === item.id
                  ? 'text-zinc-900 bg-zinc-100 font-bold'
                  : 'text-zinc-700 hover:text-zinc-900 hover:bg-zinc-50'
              }`}
            >
              <span className="font-playfair font-bold text-base tracking-tight">{item.label}</span>
              {currentSection === item.id && (
                <span className="text-[10px] text-zinc-900 font-mono">[ACTIVE]</span>
              )}
            </button>
          ))}

          <div className="pt-4 flex justify-between items-center text-xs text-zinc-400 font-mono">
            <a href="https://www.cmabiz.com" target="_blank" rel="noopener noreferrer" className="text-zinc-800 font-semibold hover:underline">
              www.cmabiz.com
            </a>
            <a href="https://www.cmabiz.com" target="_blank" rel="noopener noreferrer" className="text-zinc-800 font-bold hover:underline">
              CENTRIC MARQUE ARTS
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

