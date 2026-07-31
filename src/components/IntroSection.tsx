import React from 'react';
import { MessageSquare, Users2, Compass } from 'lucide-react';

interface IntroSectionProps {
  isDarkMode: boolean;
}

export const IntroSection: React.FC<IntroSectionProps> = ({ isDarkMode }) => {
  const features = [
    {
      title: 'DEBATE',
      subtitle: 'Challenge ideas. Defend perspectives. Speak with purpose.',
      description: 'Engage in structured parliamentary discourse, articulating policy positions with precision, eloquence, and evidence.',
      icon: MessageSquare,
      color: 'from-blue-500/20 to-indigo-500/10'
    },
    {
      title: 'DIPLOMACY',
      subtitle: 'Negotiate, collaborate and find common ground.',
      description: 'Master the art of unmoderated caucus, draft consensus resolutions, and build bilateral alliances across ideological divides.',
      icon: Users2,
      color: 'from-amber-500/20 to-yellow-500/10'
    },
    {
      title: 'LEADERSHIP',
      subtitle: 'Develop the confidence to influence conversations and create change.',
      description: 'Transform critical thinking into decisive global action, gaining lifelong communication skills and authoritative poise.',
      icon: Compass,
      color: 'from-sky-500/20 to-blue-500/10'
    }
  ];

  return (
    <section id="intro" className={`py-20 relative transition-colors ${
      isDarkMode ? 'bg-[#0B1F3A]/60 text-white' : 'bg-slate-50 text-slate-900 border-y border-slate-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-[#D6B36A] uppercase mb-2 block">
            THE MUN ESSENCE
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-extrabold tracking-tight mb-6">
            One World. Many Voices. One Platform.
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            Model United Nations is more than debate. It is an opportunity to understand the world through different perspectives, question ideas, negotiate solutions and develop the confidence to lead.
          </p>
        </div>

        {/* 3 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={`p-8 rounded-3xl transition-all duration-300 hover:-translate-y-2 relative group overflow-hidden ${
                  isDarkMode
                    ? 'glass-card hover:border-[#1677FF]/50 hover:shadow-2xl hover:shadow-[#1677FF]/10'
                    : 'glass-card-light hover:border-slate-300 hover:shadow-xl'
                }`}
              >
                {/* Subtle top accent gradient */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.color}`} />

                <div className="w-14 h-14 rounded-2xl bg-[#1677FF]/10 border border-[#4DA3FF]/30 flex items-center justify-center text-[#4DA3FF] mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7 text-[#D6B36A]" />
                </div>

                <h3 className="text-xl font-serif font-bold tracking-wider mb-2 text-[#D6B36A]">
                  {feature.title}
                </h3>

                <p className={`font-semibold text-sm mb-3 ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
                  {feature.subtitle}
                </p>

                <p className={`text-xs sm:text-sm leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
