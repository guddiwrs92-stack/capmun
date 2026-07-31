import React from 'react';
import { ConferenceConfig } from '../types/mun';
import { Globe, Instagram, Mail, ArrowUp } from 'lucide-react';

interface FooterProps {
  config: ConferenceConfig;
  onOpenOrganizerControls: () => void;
}

export const Footer: React.FC<FooterProps> = ({ config, onOpenOrganizerControls }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Committees', href: '#committees' },
    { label: 'Registration', href: '#registration' },
    { label: 'Resources', href: '#resources' },
    { label: 'Team', href: '#secretariat' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-[#050E1A] text-white pt-16 pb-12 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1677FF] to-[#0B1F3A] border border-[#4DA3FF]/40 flex items-center justify-center text-[#D6B36A]">
                <Globe className="w-5 h-5 text-[#D6B36A]" />
              </div>
              <span className="font-serif font-extrabold text-2xl tracking-wide text-white">
                {config.shortName}
              </span>
            </div>

            <p className="text-sm font-serif italic text-[#D6B36A]">
              "Think. Debate. Diplomacy."
            </p>

            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Official Model United Nations conference organized by {config.schoolName} in {config.city}, {config.state}, India.
            </p>

            {/* Social Icons */}
            <div className="flex items-center space-x-3 pt-2">
              <a
                href={`mailto:${config.email}`}
                aria-label="Email Secretariat"
                className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white hover:bg-[#1677FF] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Instagram"
                className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white hover:bg-rose-600 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#D6B36A]">
              QUICK NAVIGATION
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs text-slate-300 font-semibold">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="hover:text-[#4DA3FF] transition-colors py-1"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Event Metadata & Admin Link */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#D6B36A]">
              CONFERENCE LOCATION
            </h4>
            <div className="text-xs text-slate-300 space-y-1">
              <p className="font-bold text-white">{config.venue}</p>
              <p>{config.city}, {config.state}, India</p>
              <p className="text-[#D6B36A] mt-2 font-semibold">{config.date}</p>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenOrganizerControls}
                className="text-[11px] text-slate-400 hover:text-[#4DA3FF] underline flex items-center space-x-1"
              >
                <span>Organizer Controls (Edit Placeholders)</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>
            © 2026 {config.schoolName} MUN. All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center space-x-2 text-slate-400 hover:text-[#D6B36A] transition-colors"
          >
            <span className="uppercase tracking-widest text-[10px]">BACK TO TOP</span>
            <div className="w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center">
              <ArrowUp className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>

      </div>
    </footer>
  );
};
