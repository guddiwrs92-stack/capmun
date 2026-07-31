import React, { useState, useEffect } from 'react';
import { ConferenceConfig } from '../types/mun';
import { Globe, Instagram, Mail, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import { GlobeCanvas } from './GlobeCanvas';

interface ComingSoonViewProps {
  config: ConferenceConfig;
  onDisableComingSoon: () => void;
  isDarkMode: boolean;
}

export const ComingSoonView: React.FC<ComingSoonViewProps> = ({
  config,
  onDisableComingSoon,
  isDarkMode
}) => {
  const [notifyEmail, setNotifyEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTime = () => {
      const target = new Date(config.targetCountdownDate).getTime();
      const now = new Date().getTime();
      const difference = target - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        setTimeLeft({ days, hours, minutes, seconds });
      }
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [config.targetCountdownDate]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
  };

  return (
    <div className="min-h-screen bg-[#071426] text-white relative flex flex-col justify-between overflow-hidden">
      {/* 3D Canvas Globe Background */}
      <GlobeCanvas />

      {/* Top Header */}
      <header className="relative z-20 max-w-7xl mx-auto px-6 py-6 w-full flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1677FF] to-[#0B1F3A] border border-[#4DA3FF]/40 flex items-center justify-center text-[#D6B36A]">
            <Globe className="w-5 h-5 text-[#D6B36A]" />
          </div>
          <span className="font-serif font-bold text-lg">{config.shortName}</span>
        </div>

        <button
          onClick={onDisableComingSoon}
          className="px-4 py-2 rounded-full border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
          title="Preview Full Website"
        >
          View Full Website Preview
        </button>
      </header>

      {/* Main Hero Banner */}
      <main className="relative z-20 max-w-4xl mx-auto px-6 py-12 text-center my-auto">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#1677FF]/20 border border-[#4DA3FF]/30 backdrop-blur-md mb-6">
          <Sparkles className="w-4 h-4 text-[#D6B36A]" />
          <span className="text-xs font-bold tracking-widest text-[#D6B36A] uppercase">
            ORCHIDS CENTRAL SCHOOL OF EXCELLENCE
          </span>
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-extrabold tracking-tight mb-4">
          Something Extraordinary Is Coming.
        </h1>

        <h2 className="text-2xl sm:text-4xl font-serif text-[#4DA3FF] font-bold mb-6">
          {config.eventTitle}
        </h2>

        <p className="text-lg sm:text-xl font-serif italic text-slate-300 mb-10 max-w-2xl mx-auto">
          "Prepare to speak. Prepare to negotiate. Prepare to lead."
        </p>

        {/* Countdown timer */}
        <div className="max-w-xl mx-auto glass-panel p-6 rounded-3xl border border-white/10 gold-glow mb-10">
          <span className="text-xs font-bold tracking-widest uppercase text-[#D6B36A] block mb-4">
            CONFERENCE LAUNCH COUNTDOWN
          </span>

          <div className="grid grid-cols-4 gap-3 text-center">
            <div className="bg-[#0B1F3A]/80 p-3 sm:p-4 rounded-2xl border border-white/5">
              <span className="block text-2xl sm:text-4xl font-serif font-bold text-white">
                {String(timeLeft.days).padStart(2, '0')}
              </span>
              <span className="text-[10px] font-semibold text-slate-400 uppercase">DAYS</span>
            </div>

            <div className="bg-[#0B1F3A]/80 p-3 sm:p-4 rounded-2xl border border-white/5">
              <span className="block text-2xl sm:text-4xl font-serif font-bold text-white">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span className="text-[10px] font-semibold text-slate-400 uppercase">HOURS</span>
            </div>

            <div className="bg-[#0B1F3A]/80 p-3 sm:p-4 rounded-2xl border border-white/5">
              <span className="block text-2xl sm:text-4xl font-serif font-bold text-white">
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
              <span className="text-[10px] font-semibold text-slate-400 uppercase">MINUTES</span>
            </div>

            <div className="bg-[#0B1F3A]/80 p-3 sm:p-4 rounded-2xl border border-white/5">
              <span className="block text-2xl sm:text-4xl font-serif font-bold text-[#D6B36A]">
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
              <span className="text-[10px] font-semibold text-[#D6B36A] uppercase">SECONDS</span>
            </div>
          </div>
        </div>

        {/* Subscribe / Get Notified Form */}
        <div className="max-w-md mx-auto">
          {subscribed ? (
            <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center justify-center space-x-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span>You're on the priority notification list! Stay tuned.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                required
                value={notifyEmail}
                onChange={(e) => setNotifyEmail(e.target.value)}
                placeholder="Enter email for launch updates..."
                className="flex-1 px-4 py-3 rounded-2xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-[#1677FF]"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#1677FF] to-[#0B1F3A] border border-[#4DA3FF]/50 text-white font-bold text-xs uppercase tracking-wider shadow-lg flex items-center justify-center space-x-2"
              >
                <span>GET NOTIFIED</span>
                <ArrowRight className="w-4 h-4 text-[#D6B36A]" />
              </button>
            </form>
          )}

          <div className="mt-6 flex items-center justify-center space-x-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-xs font-bold text-[#D6B36A] hover:underline"
            >
              <Instagram className="w-4 h-4 text-[#D6B36A]" />
              <span>FOLLOW US ON INSTAGRAM</span>
            </a>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-20 text-center py-6 text-xs text-slate-500">
        © 2026 Orchids Central School of Excellence. Jodhpur, Rajasthan, India.
      </footer>
    </div>
  );
};
