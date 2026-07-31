import React from 'react';
import { ConferenceConfig, RegistrationType } from '../types/mun';
import { User, Newspaper, Building, ArrowRight, Calendar, CreditCard, Clock, Check } from 'lucide-react';

interface RegistrationSectionProps {
  config: ConferenceConfig;
  onOpenRegistration: (type: RegistrationType) => void;
  isDarkMode: boolean;
}

export const RegistrationSection: React.FC<RegistrationSectionProps> = ({
  config,
  onOpenRegistration,
  isDarkMode
}) => {
  const cards = [
    {
      type: 'delegate' as RegistrationType,
      title: 'DELEGATE',
      description: 'Represent a country and debate global issues in your preferred committee.',
      icon: User,
      buttonText: 'REGISTER AS DELEGATE',
      accentColor: 'from-[#1677FF] to-[#0B1F3A]'
    },
    {
      type: 'press' as RegistrationType,
      title: 'INTERNATIONAL PRESS',
      description: 'Report, interview delegates, take photos and document the conference.',
      icon: Newspaper,
      buttonText: 'REGISTER AS PRESS',
      accentColor: 'from-amber-600 to-[#0B1F3A]'
    },
    {
      type: 'school' as RegistrationType,
      title: 'SCHOOL DELEGATION',
      description: 'Bring your delegation to OCSE MUN with priority country assignments.',
      icon: Building,
      buttonText: 'REGISTER SCHOOL DELEGATION',
      accentColor: 'from-sky-600 to-[#0B1F3A]'
    }
  ];

  const steps = [
    { step: '01', title: 'Choose Category', desc: 'Delegate, Press, or Delegation' },
    { step: '02', title: 'Fill Registration Form', desc: 'Preferences & Personal Details' },
    { step: '03', title: 'Fee Payment', desc: 'Secure UPI / Banking Transfer' },
    { step: '04', title: 'Instant Confirmation', desc: 'Receive Reference Code' },
    { step: '05', title: 'Receive Allocation', desc: 'Country & Dossier Released' },
  ];

  return (
    <section id="registration" className={`py-24 relative ${isDarkMode ? 'bg-[#0B1F3A]/80' : 'bg-slate-100/90 text-slate-900 border-y border-slate-200'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-[#D6B36A] uppercase mb-2 block">
            DELEGATE PORTAL
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-extrabold tracking-tight mb-4">
            Your Seat at the Table Awaits.
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            Choose your role and begin your journey into diplomacy.
          </p>
        </div>

        {/* 3 Registration Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.type}
                className={`rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 border relative overflow-hidden group ${
                  isDarkMode
                    ? 'glass-card hover:border-[#1677FF]/60 hover:shadow-2xl'
                    : 'bg-white hover:border-slate-300 hover:shadow-xl border-slate-200'
                }`}
              >
                <div>
                  <div className="w-16 h-16 rounded-2xl bg-[#1677FF]/10 border border-[#4DA3FF]/30 flex items-center justify-center text-[#D6B36A] mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-8 h-8 text-[#D6B36A]" />
                  </div>

                  <h3 className="text-2xl font-serif font-bold mb-3 text-white">
                    {card.title}
                  </h3>

                  <p className={`text-xs sm:text-sm leading-relaxed mb-8 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                    {card.description}
                  </p>
                </div>

                <button
                  onClick={() => onOpenRegistration(card.type)}
                  className={`w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r ${card.accentColor} border border-[#4DA3FF]/40 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg hover:shadow-2xl transition-all group-hover:scale-[1.02]`}
                >
                  <span>{card.buttonText}</span>
                  <ArrowRight className="w-4 h-4 text-[#D6B36A]" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Fee & Deadline Key Information Bar */}
        <div className={`p-6 sm:p-8 rounded-3xl border mb-20 ${
          isDarkMode ? 'glass-panel border-white/10' : 'bg-white border-slate-200 shadow-md'
        }`}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-[#1677FF]/10 flex items-center justify-center text-[#D6B36A]">
                <CreditCard className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                  REGISTRATION FEE
                </span>
                <span className="text-lg font-serif font-bold text-[#D6B36A]">
                  {config.registrationFee}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-[#1677FF]/10 flex items-center justify-center text-[#4DA3FF]">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                  EARLY BIRD DEADLINE
                </span>
                <span className="text-sm font-semibold text-slate-200">
                  {config.deadlines.earlyBird}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-[#1677FF]/10 flex items-center justify-center text-amber-400">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                  REGULAR DEADLINE
                </span>
                <span className="text-sm font-semibold text-slate-200">
                  {config.deadlines.regular}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-[#1677FF]/10 flex items-center justify-center text-emerald-400">
                <Check className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                  ACCEPTED PAYMENT
                </span>
                <span className="text-xs font-semibold text-slate-200">
                  UPI, GPay, NetBanking
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Section 13: Visual Registration Timeline Flow */}
        <div className="text-center mb-8">
          <span className="text-xs font-bold tracking-widest text-[#D6B36A] uppercase mb-2 block">
            THE REGISTRATION JOURNEY
          </span>
          <h3 className="text-2xl sm:text-3xl font-serif font-bold">
            5 Simple Steps to Your Allocation
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 relative">
          {steps.map((st, index) => (
            <div
              key={st.step}
              className={`p-5 rounded-2xl border text-center relative ${
                isDarkMode ? 'bg-[#071426]/80 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <span className="text-2xl font-serif font-bold text-[#D6B36A] block mb-2">
                {st.step}
              </span>
              <h4 className="font-bold text-xs uppercase tracking-wider text-white mb-1">
                {st.title}
              </h4>
              <p className="text-[11px] text-slate-400">
                {st.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
