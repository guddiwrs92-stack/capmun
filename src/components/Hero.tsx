import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, ArrowRight, ChevronDown, Sparkles } from 'lucide-react';
import { ConferenceConfig } from '../types/mun';
import { GlobeCanvas } from './GlobeCanvas';

interface HeroProps {
  config: ConferenceConfig;
  onOpenRegistration: () => void;
  isDarkMode: boolean;
}

export const Hero: React.FC<HeroProps> = ({ config, onOpenRegistration, isDarkMode }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isLive: false
  });

  useEffect(() => {
    const calculateTime = () => {
      const target = new Date(config.targetCountdownDate).getTime();
      const now = new Date().getTime();
      const difference = target - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isLive: true });
      } else {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        setTimeLeft({ days, hours, minutes, seconds, isLive: false });
      }
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [config.targetCountdownDate]);

  return (
    <section id="home" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden">
      {/* Interactive 3D Canvas Globe Background */}
      <GlobeCanvas />

      {/* Decorative gradient radial overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#071426]/60 via-transparent to-[#071426] pointer-events-none z-10" />

      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center">
        {/* Eyebrow */}
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#1677FF]/10 border border-[#4DA3FF]/30 backdrop-blur-md mb-6 animate-pulse">
          <Sparkles className="w-3.5 h-3.5 text-[#D6B36A]" />
          <span className="text-[11px] sm:text-xs font-bold tracking-widest text-[#D6B36A] uppercase">
            ORCHIDS CENTRAL SCHOOL OF EXCELLENCE PRESENTS
          </span>
        </div>

        {/* Main Editorial Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-extrabold tracking-tight text-white mb-4 leading-none">
          MODEL UNITED NATIONS <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4DA3FF] via-white to-[#D6B36A]">2026</span>
        </h1>

        <p className="text-xl sm:text-3xl font-serif italic text-slate-300 font-normal mb-4">
          "Where Voices Shape the World."
        </p>

        {/* Subtitle */}
        <div className="max-w-2xl mx-auto mb-8">
          <p className="text-base sm:text-lg font-medium text-[#4DA3FF] mb-2">
            Debate ideas. Challenge perspectives. Build diplomacy.
          </p>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Step into the world of international diplomacy and experience the power of dialogue, leadership and collaboration at {config.shortName}.
          </p>
        </div>

        {/* Location & Date Badge */}
        <div className="inline-flex flex-wrap items-center justify-center gap-3 sm:gap-6 px-6 py-2.5 rounded-2xl glass-panel border border-white/10 mb-10 text-xs sm:text-sm font-semibold text-slate-200">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-[#D6B36A]" />
            <span className="text-[#D6B36A]">{config.date}</span>
          </div>
          <span className="text-slate-600 hidden sm:inline">•</span>
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-[#4DA3FF]" />
            <span>{config.venue}</span>
          </div>
          <span className="text-slate-600 hidden sm:inline">•</span>
          <div className="uppercase tracking-wider font-bold text-slate-300">
            {config.city}, {config.state}
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14 w-full max-w-md">
          <button
            onClick={onOpenRegistration}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-[#1677FF] to-[#0B1F3A] border border-[#4DA3FF]/50 text-white font-bold text-xs sm:text-sm tracking-wider uppercase shadow-xl hover:shadow-[#1677FF]/40 hover:scale-105 transition-all flex items-center justify-center space-x-3 group"
          >
            <span>REGISTER NOW</span>
            <ArrowRight className="w-4 h-4 text-[#D6B36A] group-hover:translate-x-1 transition-transform" />
          </button>

          <a
            href="#about"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full glass-card hover:bg-white/10 border border-white/15 text-slate-200 font-semibold text-xs sm:text-sm tracking-wider uppercase transition-all flex items-center justify-center space-x-2"
          >
            <span>EXPLORE THE CONFERENCE</span>
          </a>
        </div>

        {/* Live Countdown Timer */}
        <div className="w-full max-w-xl glass-panel p-6 rounded-3xl border border-white/10 gold-glow">
          <p className="text-xs font-bold tracking-widest uppercase text-[#D6B36A] mb-4">
            {timeLeft.isLive ? 'THE CONFERENCE IS LIVE NOW' : 'CONFERENCE BEGINS IN'}
          </p>

          {timeLeft.isLive ? (
            <div className="text-2xl font-serif font-bold text-[#4DA3FF] animate-pulse">
              DELEGATE SESSIONS ARE NOW IN SESSION!
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-2 sm:gap-4 text-center">
              <div className="bg-[#0B1F3A]/80 p-3 sm:p-4 rounded-2xl border border-white/5">
                <span className="block text-2xl sm:text-4xl font-serif font-bold text-white">
                  {String(timeLeft.days).padStart(2, '0')}
                </span>
                <span className="text-[10px] sm:text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  DAYS
                </span>
              </div>

              <div className="bg-[#0B1F3A]/80 p-3 sm:p-4 rounded-2xl border border-white/5">
                <span className="block text-2xl sm:text-4xl font-serif font-bold text-white">
                  {String(timeLeft.hours).padStart(2, '0')}
                </span>
                <span className="text-[10px] sm:text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  HOURS
                </span>
              </div>

              <div className="bg-[#0B1F3A]/80 p-3 sm:p-4 rounded-2xl border border-white/5">
                <span className="block text-2xl sm:text-4xl font-serif font-bold text-white">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </span>
                <span className="text-[10px] sm:text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  MINUTES
                </span>
              </div>

              <div className="bg-[#0B1F3A]/80 p-3 sm:p-4 rounded-2xl border border-white/5">
                <span className="block text-2xl sm:text-4xl font-serif font-bold text-[#D6B36A]">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </span>
                <span className="text-[10px] sm:text-xs font-semibold text-[#D6B36A] uppercase tracking-wider">
                  SECONDS
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Scroll Indicator */}
        <a
          href="#intro"
          className="mt-12 text-slate-400 hover:text-white transition-colors flex flex-col items-center space-y-1 group"
        >
          <span className="text-[10px] uppercase tracking-widest text-slate-400">SCROLL TO DISCOVER</span>
          <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform text-[#1677FF]" />
        </a>
      </div>
    </section>
  );
};
