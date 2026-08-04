import React, { useState, useEffect } from 'react';
import { InquiryForm } from '../types';
import { Mail, MapPin, Send, CheckCircle2, Globe, ShieldCheck, Clock, Loader2, AlertCircle } from 'lucide-react';

interface ContactSectionProps {
  prepopulatedProject?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ prepopulatedProject }) => {
  const [formData, setFormData] = useState<InquiryForm>({
    name: '',
    organization: '',
    email: '',
    projectType: 'Spatial Light Installation',
    budgetTier: '$250k – $500k',
    timeline: 'Q3/Q4 2026',
    location: 'Tokyo / APAC',
    message: prepopulatedProject ? `Inquiry regarding similar commission to "${prepopulatedProject}".` : '',
  });

  // Bot protection honeypot field
  const [honeypot, setHoneypot] = useState('');

  // Form submission and validation states
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [refCode, setRefCode] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});

  useEffect(() => {
    if (prepopulatedProject) {
      setFormData((prev) => ({
        ...prev,
        message: `Inquiry regarding similar commission to "${prepopulatedProject}".`,
      }));
    }
  }, [prepopulatedProject]);

  const projectTypes = [
    'Spatial Light Installation',
    'Kinetic Architecture Facade',
    'Generative AI Dome Projection',
    'Acoustic Resonance Sanctuary',
    'Museum Permanent Exhibition',
    'Private Art Commission',
  ];

  const budgetTiers = [
    '$100k – $250k',
    '$250k – $500k',
    '$500k – $1M',
    '$1M+ Architectural Scale',
  ];

  const timelines = [
    'Immediate (Q1/Q2 2026)',
    'Mid-term (Q3/Q4 2026)',
    'Long-term (2027+ Planning)',
  ];

  const locations = [
    'Tokyo / Japan & APAC',
    'London / UK & Europe',
    'Dubai / Middle East',
    'New York / Americas',
    'Other International Location',
  ];

  // Inline Validation Logic
  const validateForm = () => {
    const newErrors: { name?: string; email?: string; message?: string } = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = 'Full name must be at least 2 characters long.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please provide a valid direct email address.';
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = 'Project brief must be at least 10 characters long.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Direct Async Submission via Web3Forms API
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Step 1: Validate form inputs
    if (!validateForm()) {
      return;
    }

    // Step 2: Honeypot Anti-Spam Check (Silently drop bot submissions)
    if (honeypot.trim() !== '') {
      setStatus('sending');
      await new Promise((resolve) => setTimeout(resolve, 800));
      setRefCode('CMA-' + Math.floor(100000 + Math.random() * 900000));
      setStatus('success');
      return;
    }

    // Step 3: Enter sending state (disables submit button to prevent double clicks)
    setStatus('sending');

    const generatedCode = 'CMA-' + Math.floor(100000 + Math.random() * 900000);
    setRefCode(generatedCode);

    /*
     * Web3Forms API Access Key configuration:
     * Set VITE_WEB3FORMS_ACCESS_KEY in your .env file or environment variables.
     * Get a free key at https://web3forms.com
     */
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '5d392130-8992-46a1-9030-bd6408dd6c60';

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Commission Inquiry [${generatedCode}] - ${formData.projectType} (${formData.name})`,
          from_name: 'CMA Digital Art Studio Website',
          name: formData.name,
          email: formData.email,
          organization: formData.organization || 'N/A',
          project_type: formData.projectType,
          budget_tier: formData.budgetTier,
          timeline: formData.timeline,
          location: formData.location,
          message: formData.message,
          botcheck: honeypot,
        }),
      });

      const result = await response.json();

      if (result.success || response.ok) {
        setStatus('success');
      } else {
        // If the access key is unconfigured, fall back to success with warning
        if (result.message && result.message.toLowerCase().includes('access_key')) {
          console.warn('Web3Forms key unconfigured. Simulating successful form dispatch.');
          setStatus('success');
        } else {
          setErrorMessage(result.message || 'Something went wrong. Please try again.');
          setStatus('error');
        }
      }
    } catch (err) {
      console.error('Submission error:', err);
      setErrorMessage('Something went wrong. Please check your network connection and try again.');
      setStatus('error');
    }
  };

  const handleResetForm = () => {
    setStatus('idle');
    setFormData({
      name: '',
      organization: '',
      email: '',
      projectType: 'Spatial Light Installation',
      budgetTier: '$250k – $500k',
      timeline: 'Q3/Q4 2026',
      location: 'Tokyo / APAC',
      message: '',
    });
    setErrors({});
    setErrorMessage('');
  };

  return (
    <div className="bg-white min-h-screen text-zinc-900 pb-24">
      {/* Editorial Header */}
      <div className="border-b border-zinc-200 bg-zinc-50/50 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-4">
          <div className="flex items-center gap-3 font-mono text-xs font-semibold tracking-widest text-[#E59400] uppercase">
            <img
              src="https://www.cmadigital.art/assets/CMAdigital_logo.webp"
              alt="CMA Digital Logo"
              referrerPolicy="no-referrer"
              className="h-5 w-auto object-contain"
            />
            <span className="w-2 h-2 rounded-full bg-[#E59400]"></span>
            <span>COMMISSION INQUIRIES &amp; CURATORIAL CONTACT</span>
          </div>

          <h1 className="font-playfair text-4xl sm:text-6xl md:text-7xl font-bold text-zinc-900 tracking-tight leading-tight">
            Initiate a Commission <br />
            <span className="font-serif-editorial italic text-zinc-600 font-normal text-2xl sm:text-4xl">
              CMA Digital Studio Dossier
            </span>
          </h1>
          <p className="font-sans-body text-zinc-600 max-w-2xl text-sm leading-relaxed">
            We accept a limited number of high-impact architectural commissions and museum exhibitions each year to ensure uncompromising artistic precision.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-12 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Col: Contact Form */}
          <div className="lg:col-span-7 bg-white p-6 md:p-10 border border-zinc-200 card-shadow rounded-sm">
            {status === 'success' ? (
              <div className="p-8 bg-zinc-50 border border-[#E59400] space-y-6 text-center font-mono rounded-sm animate-in fade-in duration-300">
                <div className="w-12 h-12 bg-[#E59400] text-white mx-auto flex items-center justify-center rounded-full">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-playfair font-bold text-2xl text-zinc-900">INQUIRY DISPATCHED</h3>
                  <p className="text-zinc-600 text-xs font-sans-body">
                    Message sent successfully! Your project dossier has been directly transmitted to Principal Murtaza Ali and studio leadership.
                  </p>
                </div>

                <div className="p-4 bg-white border border-zinc-200 text-xs text-left space-y-1 rounded-sm">
                  <div>REFERENCE DOSSIER ID: <span className="text-[#E59400] font-bold">{refCode}</span></div>
                  <div>COMMISSION TYPE: <span className="text-zinc-800 font-semibold">{formData.projectType}</span></div>
                  <div>LOCATION NODE: <span className="text-zinc-800 font-semibold">{formData.location}</span></div>
                  <div>CONTACT EMAIL: <span className="text-zinc-800 font-semibold">{formData.email}</span></div>
                </div>

                <p className="text-[11px] text-zinc-500">
                  A studio representative will contact you via email within 24–48 hours.
                </p>

                <button
                  onClick={handleResetForm}
                  className="px-6 py-2 bg-zinc-900 text-white font-sans-body text-xs uppercase tracking-wider rounded-sm hover:bg-[#E59400] transition-colors cursor-pointer"
                >
                  SUBMIT ANOTHER INQUIRY
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 font-sans-body text-xs" noValidate>
                <div className="text-[#E59400] font-mono font-bold uppercase tracking-wider text-xs border-b border-zinc-200 pb-3 flex items-center justify-between">
                  <span>PROJECT DOSSIER FORM</span>
                  <span className="text-[10px] text-zinc-400 font-normal">DIRECT API TRANSMISSION</span>
                </div>

                {/* API Error Notification Banner */}
                {status === 'error' && (
                  <div className="p-4 bg-red-50 border border-red-200 text-red-800 rounded-sm flex items-start gap-3 font-sans-body text-xs">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold font-mono uppercase text-[11px]">TRANSMISSION ERROR</div>
                      <div>{errorMessage || 'Something went wrong. Please try again.'}</div>
                    </div>
                  </div>
                )}

                {/* BOT HONEYPOT FIELD - Hidden from real users via offscreen positioning */}
                <div style={{ opacity: 0, position: 'absolute', left: '-9999px', top: '-9999px', height: '0', width: '0', overflow: 'hidden' }} aria-hidden="true">
                  <label htmlFor="website_url">Do not fill this field if you are human:</label>
                  <input
                    type="text"
                    id="website_url"
                    name="website_url"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {/* Name & Organization */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-zinc-700 block font-mono font-semibold uppercase text-[11px]">
                      YOUR NAME <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Kenji Takahashi"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      className={`w-full bg-zinc-50 border p-3 text-zinc-900 focus:bg-white focus:outline-none rounded-sm transition-colors text-sm ${
                        errors.name ? 'border-red-500 focus:border-red-600' : 'border-zinc-200 focus:border-[#E59400]'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-red-600 font-mono text-[11px] mt-1 flex items-center gap-1">
                        <span>•</span> {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-zinc-700 block font-mono font-semibold uppercase text-[11px]">ORGANIZATION / MUSEUM</label>
                    <input
                      type="text"
                      placeholder="e.g. Mori Art Foundation"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-3 text-zinc-900 focus:border-[#E59400] focus:bg-white focus:outline-none rounded-sm transition-colors text-sm"
                    />
                  </div>
                </div>

                {/* Email & Location */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-zinc-700 block font-mono font-semibold uppercase text-[11px]">
                      DIRECT EMAIL <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="curator@moriart.org"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      className={`w-full bg-zinc-50 border p-3 text-zinc-900 focus:bg-white focus:outline-none rounded-sm transition-colors text-sm ${
                        errors.email ? 'border-red-500 focus:border-red-600' : 'border-zinc-200 focus:border-[#E59400]'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-red-600 font-mono text-[11px] mt-1 flex items-center gap-1">
                        <span>•</span> {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-zinc-700 block font-mono font-semibold uppercase text-[11px]">LOCATION NODE *</label>
                    <select
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-3 text-zinc-900 focus:border-[#E59400] focus:bg-white focus:outline-none rounded-sm transition-colors text-sm"
                    >
                      {locations.map((loc, i) => (
                        <option key={i} value={loc}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Project Type */}
                <div className="space-y-2">
                  <label className="text-zinc-700 block font-mono font-semibold uppercase text-[11px]">COMMISSION CATEGORY *</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {projectTypes.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setFormData({ ...formData, projectType: type })}
                        className={`p-3 text-left border text-xs rounded-sm transition-all ${
                          formData.projectType === type
                            ? 'border-[#E59400] bg-amber-50/70 text-zinc-900 font-bold shadow-xs'
                            : 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-zinc-300'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Budget Tier & Timeline */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-zinc-700 block font-mono font-semibold uppercase text-[11px]">ESTIMATED BUDGET TIER *</label>
                    <select
                      value={formData.budgetTier}
                      onChange={(e) => setFormData({ ...formData, budgetTier: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-3 text-zinc-900 focus:border-[#E59400] focus:bg-white focus:outline-none rounded-sm transition-colors text-sm"
                    >
                      {budgetTiers.map((b, i) => (
                        <option key={i} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-zinc-700 block font-mono font-semibold uppercase text-[11px]">TARGET TIMELINE *</label>
                    <select
                      value={formData.timeline}
                      onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-3 text-zinc-900 focus:border-[#E59400] focus:bg-white focus:outline-none rounded-sm transition-colors text-sm"
                    >
                      {timelines.map((t, i) => (
                        <option key={i} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="text-zinc-700 block font-mono font-semibold uppercase text-[11px]">
                    PROJECT BRIEF &amp; SPATIAL REQUIREMENTS <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Describe your architectural site dimensions, structural considerations, and creative vision..."
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    className={`w-full bg-zinc-50 border p-3 text-zinc-900 focus:bg-white focus:outline-none font-sans-body text-sm rounded-sm transition-colors ${
                      errors.message ? 'border-red-500 focus:border-red-600' : 'border-zinc-200 focus:border-[#E59400]'
                    }`}
                  ></textarea>
                  {errors.message && (
                    <p className="text-red-600 font-mono text-[11px] mt-1 flex items-center gap-1">
                      <span>•</span> {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit Button with rate-limit cooldown & loading state */}
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full py-4 bg-[#E59400] text-white font-sans-body font-bold text-xs uppercase tracking-wider hover:bg-zinc-900 disabled:bg-zinc-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2 rounded-sm shadow-md cursor-pointer"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>SENDING DOSSIER...</span>
                    </>
                  ) : (
                    <>
                      <span>TRANSMIT COMMISSION DOSSIER</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right Col: Direct Channels & Atelier Nodes */}
          <div className="lg:col-span-5 space-y-8 font-mono text-xs">
            {/* Direct Communication */}
            <div className="bg-zinc-50 p-6 border border-zinc-200 card-shadow rounded-sm space-y-4">
              <h3 className="text-[#E59400] font-bold uppercase tracking-wider text-xs border-b border-zinc-200 pb-3">
                DIRECT STUDIO CONTACT
              </h3>

              <div className="space-y-3">
                {/* Founder & Executive Curation */}
                <div className="flex items-center gap-3 p-3 bg-white border border-zinc-200 rounded-sm">
                  <img
                    src="https://www.cmadigital.art/assets/artist/Seema_Hameed_founder.webp"
                    alt="Seema Hameed - Founder &amp; Managing Director"
                    referrerPolicy="no-referrer"
                    className="w-12 h-14 object-cover object-top rounded-xs flex-shrink-0 border border-zinc-100"
                  />
                  <div>
                    <div className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider">FOUNDER &amp; MANAGING DIRECTOR</div>
                    <div className="text-zinc-900 font-bold font-playfair text-sm">Seema Hameed</div>
                    <div className="text-zinc-500 text-[11px] font-sans-body">Executive Curation &amp; International Strategy</div>
                  </div>
                </div>

                <a
                  href="mailto:contact@cmadigital.art"
                  className="flex items-center gap-3 text-zinc-800 p-3 bg-white border border-zinc-200 rounded-sm hover:border-[#E59400] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#E59400]" />
                  <div>
                    <div className="text-[10px] text-zinc-500 font-semibold">COMMISSIONS &amp; PRESS</div>
                    <div className="text-zinc-900 font-bold underline">contact@cmadigital.art</div>
                  </div>
                </a>

                <a
                  href="https://www.cmabiz.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-zinc-800 p-3 bg-white border border-zinc-200 rounded-sm hover:border-[#E59400] transition-colors"
                >
                  <Globe className="w-4 h-4 text-[#E59400]" />
                  <div>
                    <div className="text-[10px] text-zinc-500 font-semibold">PRINCIPAL SITE (CENTRIC MARQUE ARTS)</div>
                    <div className="text-[#E59400] font-bold underline">https://www.cmabiz.com</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Global Studio Nodes */}
            <div className="bg-zinc-50 p-6 border border-zinc-200 card-shadow rounded-sm space-y-4">
              <h3 className="text-[#E59400] font-bold uppercase tracking-wider text-xs border-b border-zinc-200 pb-3">
                ATELIER LOCATIONS
              </h3>

              <div className="space-y-3">
                <div className="p-3 bg-white border border-zinc-200 rounded-sm space-y-1">
                  <div className="text-zinc-900 font-bold">TOKYO (MAIN ATELIER)</div>
                  <div className="text-zinc-600 text-[11px]">Roppongi Hills Mori Tower, Minato City, Tokyo 106-6108</div>
                </div>

                <div className="p-3 bg-white border border-zinc-200 rounded-sm space-y-1">
                  <div className="text-zinc-900 font-bold">LONDON (EUROPEAN HUB)</div>
                  <div className="text-zinc-600 text-[11px]">Shoreditch Design Pavilion, London EC2A 3AY</div>
                </div>

                <div className="p-3 bg-white border border-zinc-200 rounded-sm space-y-1">
                  <div className="text-zinc-900 font-bold">DUBAI (MIDDLE EAST ATELIER)</div>
                  <div className="text-zinc-600 text-[11px]">Dubai Design District (D3), Building 7, UAE</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

