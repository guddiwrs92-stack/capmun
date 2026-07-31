import React, { useState } from 'react';
import { Committee } from '../types/mun';
import { Globe, Shield, HeartPulse, Users, Newspaper, ArrowRight, Check } from 'lucide-react';
import { CommitteeDetailModal } from './CommitteeDetailModal';

interface CommitteesSectionProps {
  committees: Committee[];
  onRegisterCommittee: (committeeCode: string) => void;
  isDarkMode: boolean;
}

export const CommitteesSection: React.FC<CommitteesSectionProps> = ({
  committees,
  onRegisterCommittee,
  isDarkMode
}) => {
  const [selectedCommittee, setSelectedCommittee] = useState<Committee | null>(null);

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Globe': return <Globe className="w-7 h-7 text-[#D6B36A]" />;
      case 'Shield': return <Shield className="w-7 h-7 text-[#D6B36A]" />;
      case 'HeartPulse': return <HeartPulse className="w-7 h-7 text-[#D6B36A]" />;
      case 'Users': return <Users className="w-7 h-7 text-[#D6B36A]" />;
      case 'Newspaper': return <Newspaper className="w-7 h-7 text-[#D6B36A]" />;
      default: return <Globe className="w-7 h-7 text-[#D6B36A]" />;
    }
  };

  return (
    <section id="committees" className={`py-24 relative ${isDarkMode ? 'bg-[#071426]' : 'bg-slate-50 text-slate-900 border-b border-slate-200'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-[#D6B36A] uppercase mb-2 block">
            DIPLOMATIC FORUMS
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-extrabold tracking-tight mb-4">
            Choose Your Forum. Make Your Voice Heard.
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            Explore our meticulously designed committees, offering realistic parliamentary simulations ranging from global security to international press journalism.
          </p>
        </div>

        {/* Committees Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {committees.map((comm) => (
            <div
              key={comm.id}
              className={`rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 border group ${
                isDarkMode
                  ? 'glass-card hover:border-[#1677FF]/60 hover:shadow-2xl hover:shadow-[#1677FF]/15'
                  : 'bg-white hover:border-slate-300 hover:shadow-xl border-slate-200'
              }`}
            >
              <div>
                {/* Top Badge & Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-[#1677FF]/10 border border-[#4DA3FF]/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {renderIcon(comm.icon)}
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#D6B36A]/10 text-[#D6B36A] text-[11px] font-bold uppercase tracking-wider border border-[#D6B36A]/20">
                    {comm.level}
                  </span>
                </div>

                <span className="text-xs font-bold tracking-widest text-[#4DA3FF] uppercase mb-1 block">
                  {comm.code}
                </span>

                <h3 className="text-xl font-serif font-bold mb-3 text-white">
                  {comm.name}
                </h3>

                <p className={`text-xs sm:text-sm leading-relaxed mb-6 line-clamp-2 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  {comm.description}
                </p>

                {/* Agenda Banner */}
                <div className="p-4 rounded-xl bg-[#0B1F3A]/80 border border-white/5 mb-6">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#D6B36A] block mb-1">
                    AGENDA
                  </span>
                  <p className="text-xs font-medium text-slate-200 line-clamp-2">
                    {comm.agenda}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => setSelectedCommittee(comm)}
                className="w-full py-3 px-4 rounded-xl bg-slate-800/80 hover:bg-[#1677FF] text-slate-200 hover:text-white text-xs font-semibold tracking-wider uppercase transition-colors flex items-center justify-center space-x-2 border border-slate-700 hover:border-[#1677FF]"
              >
                <span>VIEW COMMITTEE DETAILS</span>
                <ArrowRight className="w-4 h-4 text-[#D6B36A]" />
              </button>
            </div>
          ))}
        </div>

      </div>

      {/* Committee Detail Modal */}
      <CommitteeDetailModal
        committee={selectedCommittee}
        onClose={() => setSelectedCommittee(null)}
        onRegister={onRegisterCommittee}
        isDarkMode={isDarkMode}
      />
    </section>
  );
};
