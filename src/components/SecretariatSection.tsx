import React, { useState } from 'react';
import { SecretariatMember } from '../types/mun';
import { Mail, Linkedin } from 'lucide-react';

interface SecretariatSectionProps {
  members: SecretariatMember[];
  isDarkMode: boolean;
}

export const SecretariatSection: React.FC<SecretariatSectionProps> = ({ members, isDarkMode }) => {
  const [filterCategory, setFilterCategory] = useState<'all' | 'secretariat' | 'executive' | 'organising'>('all');

  const filteredMembers = filterCategory === 'all'
    ? members
    : members.filter((m) => m.category === filterCategory);

  return (
    <section id="secretariat" className={`py-24 relative ${isDarkMode ? 'bg-[#0B1F3A]/60' : 'bg-slate-100 text-slate-900 border-b border-slate-200'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold tracking-widest text-[#D6B36A] uppercase mb-2 block">
            CONFERENCE LEADERSHIP
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-extrabold tracking-tight mb-4">
            Meet The Minds Behind The Conference
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            Our dedicated team of student leaders, executive board chairs, and organising committee members.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {[
            { id: 'all', label: 'ALL MEMBERS' },
            { id: 'secretariat', label: 'SECRETARIAT' },
            { id: 'executive', label: 'EXECUTIVE BOARD' },
            { id: 'organising', label: 'ORGANISING COMMITTEE' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilterCategory(cat.id as any)}
              className={`px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all border ${
                filterCategory === cat.id
                  ? 'bg-[#1677FF] border-[#4DA3FF] text-white shadow-lg'
                  : 'bg-slate-800/40 border-slate-700 text-slate-400 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Members Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMembers.map((m) => (
            <div
              key={m.id}
              className={`rounded-3xl p-6 text-center border transition-all duration-300 hover:-translate-y-2 group ${
                isDarkMode ? 'glass-card hover:border-[#1677FF]/60 hover:shadow-2xl' : 'bg-white border-slate-200 shadow-md'
              }`}
            >
              {/* Circular Portrait */}
              <div className="relative w-36 h-36 rounded-full overflow-hidden mx-auto mb-6 border-2 border-[#D6B36A] shadow-xl group-hover:scale-105 transition-transform">
                <img
                  src={m.image}
                  alt={m.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <span className="px-3 py-1 rounded-full bg-[#1677FF]/20 text-[#4DA3FF] text-[10px] font-bold uppercase tracking-wider mb-2 inline-block">
                {m.category}
              </span>

              <h3 className="text-lg font-serif font-bold text-white mb-1">
                {m.name}
              </h3>

              <p className="text-xs font-bold text-[#D6B36A] mb-3 uppercase tracking-wider">
                {m.role}
              </p>

              <p className={`text-xs leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                {m.bio}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
