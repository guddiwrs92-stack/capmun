import React from 'react';
import { Trophy, Award, Medal, Crown, Star } from 'lucide-react';

interface AwardsSectionProps {
  isDarkMode: boolean;
}

export const AwardsSection: React.FC<AwardsSectionProps> = ({ isDarkMode }) => {
  const awardsList = [
    {
      title: 'BEST DELEGATE',
      icon: Trophy,
      badge: '🏆 TOP HONOR',
      desc: 'Awarded to the outstanding delegate demonstrating exceptional policy research, diplomacy, and resolution authorship in each committee.'
    },
    {
      title: 'HIGH COMMENDATION',
      icon: Crown,
      badge: '🥇 RUNNER UP',
      desc: 'Recognizing delegates who exhibited rigorous parliamentary debate, coalition leading, and strategic negotiation skills.'
    },
    {
      title: 'SPECIAL MENTION',
      icon: Medal,
      badge: '🥈 DIPLOMATIC MERIT',
      desc: 'Conferred upon delegates demonstrating noteworthy speeches, constructive compromise, and active caucus engagement.'
    },
    {
      title: 'VERBAL MENTION',
      icon: Star,
      badge: '🎖 HONORABLE COMMENDATION',
      desc: 'Special commendation from the Executive Board for commendable committee contributions and research accuracy.'
    },
    {
      title: 'BEST DELEGATION',
      icon: Award,
      badge: '🏆 OUTSTANDING SCHOOL',
      desc: 'Awarded to the school delegation achieving the highest cumulative score across all committee proceedings.'
    }
  ];

  return (
    <section className={`py-24 relative ${isDarkMode ? 'bg-[#071426]' : 'bg-white text-slate-900 border-b border-slate-200'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-[#D6B36A] uppercase mb-2 block">
            DIPLOMATIC RECOGNITION
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-extrabold tracking-tight mb-4">
            The Floor Is Yours. The Recognition Is Yours.
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            Compete for prestigious awards crafted to celebrate research excellence, persuasive rhetoric, and consensus building.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {awardsList.map((awd) => {
            const Icon = awd.icon;
            return (
              <div
                key={awd.title}
                className={`p-8 rounded-3xl border transition-all duration-300 hover:-translate-y-2 relative group overflow-hidden ${
                  isDarkMode ? 'glass-card hover:border-[#D6B36A]/50 gold-glow' : 'bg-slate-50 border-slate-200 shadow-lg'
                }`}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-[#D6B36A]/10 border border-[#D6B36A]/40 flex items-center justify-center text-[#D6B36A] group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#D6B36A]/20 text-[#D6B36A] text-[10px] font-bold uppercase tracking-wider">
                    {awd.badge}
                  </span>
                </div>

                <h3 className="text-xl font-serif font-bold text-white mb-3">
                  {awd.title}
                </h3>

                <p className={`text-xs sm:text-sm leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  {awd.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
