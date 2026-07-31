import React from 'react';
import { ConferenceConfig } from '../types/mun';
import { Quote } from 'lucide-react';

interface SecretaryGeneralMessageProps {
  config: ConferenceConfig;
  isDarkMode: boolean;
}

export const SecretaryGeneralMessage: React.FC<SecretaryGeneralMessageProps> = ({ config, isDarkMode }) => {
  return (
    <section className={`py-24 relative overflow-hidden ${
      isDarkMode ? 'bg-[#0B1F3A]/40' : 'bg-slate-100/80 border-y border-slate-200 text-slate-900'
    }`}>
      {/* Decorative background watermark */}
      <div className="absolute right-10 bottom-0 opacity-5 pointer-events-none font-serif text-9xl text-[#D6B36A]">
        UN
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-bold tracking-widest text-[#D6B36A] uppercase mb-2 block">
            LEADERSHIP ADDRESS
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-extrabold tracking-tight">
            A Message From The Secretary-General
          </h2>
        </div>

        <div className={`rounded-3xl p-8 sm:p-12 relative ${
          isDarkMode
            ? 'glass-panel border border-white/10 shadow-2xl'
            : 'bg-white border border-slate-200 shadow-xl'
        }`}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Secretary-General Portrait */}
            <div className="md:col-span-4 flex flex-col items-center text-center">
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full overflow-hidden border-2 border-[#D6B36A] shadow-2xl gold-glow mb-4">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
                  alt={config.secretaryGeneralName}
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="font-serif font-bold text-lg text-[#D6B36A]">
                {config.secretaryGeneralName}
              </h3>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Secretary-General
              </p>
              <p className="text-[11px] text-[#4DA3FF] mt-1 font-semibold">
                {config.shortName}
              </p>
            </div>

            {/* Letter Content */}
            <div className="md:col-span-8 flex flex-col justify-between">
              <Quote className="w-10 h-10 text-[#D6B36A]/40 mb-4" />

              <div className={`space-y-4 text-sm sm:text-base leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                <p className="font-semibold text-[#D6B36A]">
                  Dear Delegates,
                </p>
                <p>
                  Welcome to {config.eventTitle}.
                </p>
                <p>
                  As you prepare to enter the committee room, remember that diplomacy begins with listening. Every argument has a perspective behind it, every crisis demands thoughtful action, and every solution begins with a conversation.
                </p>
                <p>
                  We invite you to question, negotiate, collaborate and lead.
                </p>
                <p>
                  The world may be simulated inside our committee rooms, but the skills you develop here are very real.
                </p>
                <p className="font-serif italic font-semibold text-lg text-white">
                  Welcome to {config.shortName}. Let the dialogue begin.
                </p>
              </div>

              {/* Signature Block */}
              <div className="mt-8 pt-6 border-t border-slate-800/60 flex items-center justify-between">
                <div>
                  <span className="font-serif font-bold text-xl block text-[#D6B36A]">
                    {config.secretaryGeneralName}
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    Secretary-General, {config.shortName}
                  </span>
                </div>

                <div className="px-4 py-1.5 rounded-full bg-[#1677FF]/10 border border-[#1677FF]/30 text-[10px] font-bold tracking-widest text-[#4DA3FF] uppercase">
                  OFFICIAL ADDRESS
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
