import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Settings, ArrowRight, Globe } from 'lucide-react';
import { ConferenceConfig } from '../types/mun';

interface NavbarProps {
  config: ConferenceConfig;
  onOpenRegistration: () => void;
  onOpenOrganizerControls: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  config,
  onOpenRegistration,
  onOpenOrganizerControls,
  isDarkMode,
  onToggleDarkMode,
  activeSection
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'HOME', href: '#home' },
    { label: 'ABOUT', href: '#about' },
    { label: 'COMMITTEES', href: '#committees' },
    { label: 'SECRETARIAT', href: '#secretariat' },
    { label: 'REGISTRATION', href: '#registration' },
    { label: 'RESOURCES', href: '#resources' },
    { label: 'SCHEDULE', href: '#schedule' },
    { label: 'GALLERY', href: '#gallery' },
    { label: 'SPONSORS', href: '#sponsors' },
    { label: 'FAQ', href: '#faq' },
    { label: 'CONTACT', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? isDarkMode
            ? 'glass-panel py-3 border-b border-white/10 shadow-xl'
            : 'glass-panel-light py-3 border-b border-slate-200 shadow-md'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex items-center space-x-3 group"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1677FF] to-[#0B1F3A] border border-[#4DA3FF]/40 flex items-center justify-center text-[#D6B36A] shadow-md group-hover:scale-105 transition-transform">
            <Globe className="w-5 h-5 text-[#D6B36A]" />
          </div>
          <div className="flex flex-col">
            <span className={`font-serif font-bold text-lg leading-tight tracking-wide ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              {config.shortName}
            </span>
            <span className="text-[10px] tracking-widest text-[#D6B36A] font-semibold uppercase">
              Jodhpur • India
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`px-2.5 py-1.5 text-xs font-semibold tracking-wider transition-colors relative ${
                  isActive
                    ? 'text-[#4DA3FF]'
                    : isDarkMode
                    ? 'text-slate-300 hover:text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-2.5 right-2.5 h-0.5 bg-[#1677FF] rounded-full" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right CTA & Controls */}
        <div className="hidden md:flex items-center space-x-3">
          {/* Dark / Light Mode Toggle */}
          <button
            onClick={onToggleDarkMode}
            aria-label="Toggle Theme"
            className={`p-2 rounded-full border transition-all ${
              isDarkMode
                ? 'bg-slate-800/80 border-slate-700 text-amber-400 hover:bg-slate-700'
                : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'
            }`}
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Organizer Settings Button */}
          <button
            onClick={onOpenOrganizerControls}
            aria-label="Organizer Controls"
            className={`p-2 rounded-full border transition-all ${
              isDarkMode
                ? 'bg-slate-800/80 border-slate-700 text-slate-300 hover:text-white hover:bg-slate-700'
                : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'
            }`}
            title="Edit Conference Placeholders & Settings"
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* Register Button */}
          <button
            onClick={onOpenRegistration}
            className="relative group overflow-hidden px-5 py-2 rounded-full bg-gradient-to-r from-[#1677FF] to-[#0B1F3A] border border-[#4DA3FF]/50 text-white font-semibold text-xs tracking-wider uppercase shadow-lg hover:shadow-[#1677FF]/30 hover:scale-105 transition-all flex items-center space-x-2"
          >
            <span className="relative z-10">REGISTER NOW</span>
            <ArrowRight className="w-3.5 h-3.5 relative z-10 group-hover:translate-x-1 transition-transform text-[#D6B36A]" />
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex md:hidden items-center space-x-2">
          <button
            onClick={onToggleDarkMode}
            aria-label="Toggle Theme"
            className="p-2 rounded-full bg-slate-800/80 border border-slate-700 text-amber-400"
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Navigation"
            className={`p-2 rounded-lg border ${
              isDarkMode
                ? 'bg-slate-800 border-slate-700 text-white'
                : 'bg-slate-100 border-slate-300 text-slate-900'
            }`}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className={`md:hidden px-4 pt-4 pb-6 border-b shadow-2xl transition-all ${
          isDarkMode ? 'bg-[#071426]/95 border-slate-800 text-white' : 'bg-white/95 border-slate-200 text-slate-900'
        }`}>
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-semibold tracking-wider py-1.5 border-b border-slate-800/30 hover:text-[#4DA3FF]"
              >
                {link.label}
              </a>
            ))}

            <div className="pt-2 flex flex-col space-y-2">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenRegistration();
                }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#1677FF] to-[#0B1F3A] text-white font-semibold text-xs tracking-wider uppercase flex items-center justify-center space-x-2 shadow-lg"
              >
                <span>REGISTER NOW</span>
                <ArrowRight className="w-4 h-4 text-[#D6B36A]" />
              </button>

              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenOrganizerControls();
                }}
                className="w-full py-2.5 rounded-xl border border-slate-700 bg-slate-800/50 text-slate-300 text-xs font-semibold flex items-center justify-center space-x-2"
              >
                <Settings className="w-4 h-4" />
                <span>Organizer Controls (Edit Placeholders)</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
