import React from 'react';
import { UserCheck, Sparkles, MessageSquare, Handshake, ShieldAlert, Award, FileText } from 'lucide-react';

interface ExperienceSectionProps {
  isDarkMode: boolean;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ isDarkMode }) => {
  const journeySteps = [
    { title: 'Registration', desc: 'Kit collection & credential verification', icon: UserCheck },
    { title: 'Opening Ceremony', desc: 'Keynote addresses & diplomatic parade', icon: Sparkles },
    { title: 'Committee Sessions', desc: 'Roll call, agenda setting & GSL debate', icon: MessageSquare },
    { title: 'Caucuses', desc: 'Moderated discourse & unmod negotiations', icon: Handshake },
    { title: 'Drafting Resolutions', desc: 'Bloc alignment & working paper drafting', icon: FileText },
    { title: 'Crisis / Debates', desc: 'Surprise geopolitical crisis response', icon: ShieldAlert },
    { title: 'Awards Ceremony', desc: 'Recognizing diplomatic excellence', icon: Award },
  ];

  return (
    <section className={`py-24 relative overflow-hidden ${
      isDarkMode ? 'bg-[#0B1F3A]/60' : 'bg-slate-100 text-slate-900 border-y border-slate-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-[#D6B36A] uppercase mb-2 block">
            CONFERENCE IMMERSION
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-extrabold tracking-tight mb-4">
            Step Into The World Of Diplomacy
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            Experience the complete architectural flow of an elite MUN conference, from credentialing to final gavel.
          </p>
        </div>

        {/* Horizontal Experience Timeline */}
        <div className="relative">
          {/* Connecting Line behind items */}
          <div className="hidden lg:block absolute top-1/2 left-8 right-8 h-1 bg-gradient-to-r from-[#1677FF] via-[#D6B36A] to-[#1677FF] -translate-y-1/2 opacity-30 z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4 relative z-10">
            {journeySteps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className={`p-5 rounded-2xl border text-center flex flex-col items-center justify-between transition-all duration-300 hover:scale-105 ${
                    isDarkMode
                      ? 'glass-panel border-white/10 hover:border-[#1677FF]'
                      : 'bg-white border-slate-200 hover:border-slate-300 shadow-md'
                  }`}
                >
                  <div className="w-10 h-10 rounded-full bg-[#1677FF]/20 border border-[#4DA3FF]/40 flex items-center justify-center text-[#D6B36A] mb-3">
                    <Icon className="w-5 h-5" />
                  </div>

                  <div>
                    <span className="text-[10px] font-bold text-[#D6B36A] tracking-wider uppercase block mb-1">
                      STAGE 0{idx + 1}
                    </span>
                    <h4 className="font-serif font-bold text-xs text-white mb-1">
                      {step.title}
                    </h4>
                    <p className="text-[10px] text-slate-400 leading-tight">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
