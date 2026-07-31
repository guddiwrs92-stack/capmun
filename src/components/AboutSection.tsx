import React from 'react';
import { ConferenceConfig } from '../types/mun';
import { Award, Globe2, Building2, Users } from 'lucide-react';

interface AboutSectionProps {
  config: ConferenceConfig;
  isDarkMode: boolean;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ config, isDarkMode }) => {
  const statCards = [
    { label: 'Delegates', value: config.stats.delegates, icon: Users, color: 'text-blue-400' },
    { label: 'Schools', value: config.stats.schools, icon: Building2, color: 'text-amber-400' },
    { label: 'Committees', value: config.stats.committees, icon: Award, color: 'text-indigo-400' },
    { label: 'Countries Represented', value: config.stats.countries, icon: Globe2, color: 'text-sky-400' },
  ];

  return (
    <section id="about" className={`py-24 relative ${isDarkMode ? 'bg-[#071426]' : 'bg-white text-slate-900'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Editorial Diplomacy Visual */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl group">
              <img
                src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80"
                alt="Model United Nations Assembly Hall"
                className="w-full h-[450px] sm:h-[520px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071426] via-transparent to-transparent opacity-80" />

              {/* Inset Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl glass-panel border border-white/15 backdrop-blur-md">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-3 h-3 rounded-full bg-[#D6B36A] animate-ping" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#D6B36A]">
                    HOSTED IN JODHPUR, RAJASTHAN
                  </span>
                </div>
                <p className="text-sm font-serif italic text-slate-200">
                  Orchids Central School of Excellence • Empowering the Next Generation of Global Statespeople.
                </p>
              </div>
            </div>

            {/* Floating Decorative Gold Box */}
            <div className="absolute -top-6 -left-6 hidden sm:flex items-center justify-center p-6 rounded-2xl bg-[#0B1F3A] border border-[#D6B36A]/40 shadow-2xl gold-glow">
              <div className="text-center">
                <span className="block text-2xl font-serif font-bold text-[#D6B36A]">2026</span>
                <span className="text-[10px] font-bold uppercase text-slate-300">EDITION</span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Text & Stats */}
          <div>
            <span className="text-xs font-bold tracking-widest text-[#D6B36A] uppercase mb-3 block">
              ABOUT THE CONFERENCE
            </span>

            <h2 className="text-3xl sm:text-5xl font-serif font-extrabold tracking-tight leading-tight mb-6">
              More Than a Conference.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1677FF] to-[#D6B36A]">
                A Journey Into Diplomacy.
              </span>
            </h2>

            <p className={`text-base sm:text-lg leading-relaxed mb-8 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              {config.shortName} brings together young minds to step into the shoes of diplomats, policymakers and global leaders. Through structured debate, negotiation and collaboration, delegates explore complex international issues while developing skills that extend far beyond the conference room.
            </p>

            {/* Statistics Section */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-800/40">
              {statCards.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className={`p-4 rounded-2xl ${
                      isDarkMode ? 'bg-[#0B1F3A]/60 border border-white/5' : 'bg-slate-50 border border-slate-200'
                    }`}
                  >
                    <Icon className={`w-5 h-5 mb-2 ${stat.color}`} />
                    <span className="block text-2xl sm:text-3xl font-serif font-bold text-[#D6B36A]">
                      {stat.value}
                    </span>
                    <span className={`text-xs font-medium ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                      {stat.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
