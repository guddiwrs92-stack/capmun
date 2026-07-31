import React from 'react';
import { Sponsor } from '../types/mun';
import { Handshake } from 'lucide-react';

interface SponsorsSectionProps {
  sponsors: Sponsor[];
  onOpenContact: () => void;
  isDarkMode: boolean;
}

export const SponsorsSection: React.FC<SponsorsSectionProps> = ({ sponsors, onOpenContact, isDarkMode }) => {
  return (
    <section id="sponsors" className={`py-24 relative ${isDarkMode ? 'bg-[#0B1F3A]/40' : 'bg-slate-100 text-slate-900 border-b border-slate-200'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-[#D6B36A] uppercase mb-2 block">
            CORPORATE & INSTITUTIONAL ALLIANCES
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-extrabold tracking-tight mb-4">
            In Partnership With
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            Supported by leading organizations committed to youth empowerment, international leadership, and educational excellence.
          </p>
        </div>

        {/* Sponsor Grid */}
        <div className="space-y-12">
          
          {/* Confirmed / Gold Partners */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#D6B36A] text-center mb-6">
              GOLD PARTNER
            </h3>
            <div className="flex flex-wrap items-center justify-center gap-6">
              {sponsors.filter((s) => s.tier === 'gold').map((sp) => (
                <div
                  key={sp.id}
                  className={`p-8 rounded-3xl border text-center transition-all hover:scale-105 min-w-[240px] ${
                    isDarkMode ? 'glass-panel border-white/10 gold-glow' : 'bg-white border-slate-200 shadow-md'
                  }`}
                >
                  <span className="text-xl sm:text-2xl font-serif font-extrabold tracking-widest text-[#D6B36A] block">
                    {sp.logoText}
                  </span>
                  {sp.confirmed && (
                    <span className="mt-2 inline-block px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
                      CONFIRMED SPONSOR
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Other Tiers */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 text-center mb-6">
              TITLE & ASSOCIATE PARTNER SLOTS AVAILABLE
            </h3>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {sponsors.filter((s) => s.tier !== 'gold').map((sp) => (
                <div
                  key={sp.id}
                  className="px-6 py-4 rounded-2xl border border-dashed border-slate-700 bg-slate-900/40 text-slate-400 text-xs font-bold tracking-wider uppercase"
                >
                  {sp.logoText}
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Become a Sponsor CTA */}
        <div className="mt-16 text-center">
          <button
            onClick={onOpenContact}
            className="px-8 py-3.5 rounded-full bg-slate-800 hover:bg-[#1677FF] border border-slate-700 hover:border-[#4DA3FF] text-slate-200 hover:text-white text-xs font-bold tracking-wider uppercase transition-all inline-flex items-center space-x-2"
          >
            <Handshake className="w-4 h-4 text-[#D6B36A]" />
            <span>BECOME A SPONSOR OR PARTNER</span>
          </button>
        </div>

      </div>
    </section>
  );
};
