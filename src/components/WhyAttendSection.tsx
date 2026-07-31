import React from 'react';
import { Sparkles, Globe, ShieldCheck, Users, Compass, Trophy } from 'lucide-react';

interface WhyAttendSectionProps {
  isDarkMode: boolean;
}

export const WhyAttendSection: React.FC<WhyAttendSectionProps> = ({ isDarkMode }) => {
  const benefits = [
    {
      num: '01',
      title: 'Build Confidence',
      description: 'Develop the ability to speak clearly, persuasively, and confidently before international forums.',
      icon: Sparkles
    },
    {
      num: '02',
      title: 'Think Globally',
      description: 'Understand complex geopolitical, humanitarian, and environmental issues from diverse perspectives.',
      icon: Globe
    },
    {
      num: '03',
      title: 'Master Diplomacy',
      description: 'Learn subtle negotiation tactics, strategic compromise, and resolution drafting.',
      icon: ShieldCheck
    },
    {
      num: '04',
      title: 'Meet Like-Minded Students',
      description: 'Connect and build lifelong friendships with ambitious, high-achieving delegates across India.',
      icon: Users
    },
    {
      num: '05',
      title: 'Develop Leadership',
      description: 'Gain practical experience in committee caucus leading, bloc formation, and executive decision-making.',
      icon: Compass
    },
    {
      num: '06',
      title: 'Create Memories',
      description: 'Experience two thrilling days of intense debate, competitive crisis sessions, and unforgettable moments.',
      icon: Trophy
    }
  ];

  return (
    <section className={`py-24 relative ${isDarkMode ? 'bg-[#071426]' : 'bg-white text-slate-900 border-b border-slate-200'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-[#D6B36A] uppercase mb-2 block">
            TRANSFORMATIVE IMPACT
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-extrabold tracking-tight mb-4">
            Why OCSE MUN?
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            Explore six compelling reasons why joining OCSE MUN 2026 is an indispensable step in your leadership journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.num}
                className={`p-8 rounded-3xl border transition-all duration-300 hover:-translate-y-2 group ${
                  isDarkMode
                    ? 'glass-card hover:border-[#1677FF]/50 hover:shadow-2xl'
                    : 'bg-slate-50 hover:border-slate-300 hover:shadow-xl border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="text-3xl font-serif font-extrabold text-[#D6B36A]">
                    {benefit.num}
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-[#1677FF]/10 border border-[#4DA3FF]/30 flex items-center justify-center text-[#4DA3FF] group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-[#D6B36A]" />
                  </div>
                </div>

                <h3 className="text-xl font-serif font-bold mb-3 text-white">
                  {benefit.title}
                </h3>

                <p className={`text-xs sm:text-sm leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
