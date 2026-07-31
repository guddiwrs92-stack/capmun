import React, { useState } from 'react';
import { ConferenceConfig } from '../types/mun';
import { Mail, Phone, Instagram, MapPin, Send, CheckCircle2 } from 'lucide-react';

interface ContactSectionProps {
  config: ConferenceConfig;
  isDarkMode: boolean;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ config, isDarkMode }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
      setSubmitted(false);
    }, 4000);
  };

  return (
    <section id="contact" className={`py-24 relative ${isDarkMode ? 'bg-[#071426]' : 'bg-white text-slate-900'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-[#D6B36A] uppercase mb-2 block">
            DELEGATE RELATIONS
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-extrabold tracking-tight mb-4">
            Have A Question? Let's Talk.
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            Reach out to our Secretariat for assistance regarding school registrations, committee queries, or logistics.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Details & Map Visual */}
          <div className="lg:col-span-5 space-y-6">
            <div className={`p-8 rounded-3xl border ${isDarkMode ? 'glass-panel border-white/10' : 'bg-slate-50 border-slate-200'}`}>
              <h3 className="text-xl font-serif font-bold text-white mb-6">
                Secretariat Contact Hub
              </h3>

              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#1677FF]/10 border border-[#4DA3FF]/30 flex items-center justify-center text-[#D6B36A]">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      OFFICIAL EMAIL
                    </span>
                    <a href={`mailto:${config.email}`} className="text-sm font-bold text-[#D6B36A] hover:underline">
                      {config.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#1677FF]/10 border border-[#4DA3FF]/30 flex items-center justify-center text-[#4DA3FF]">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      HELPLINE / WHATSAPP
                    </span>
                    <a href={`tel:${config.phone}`} className="text-sm font-bold text-slate-200 hover:underline">
                      {config.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#1677FF]/10 border border-[#4DA3FF]/30 flex items-center justify-center text-purple-400">
                    <Instagram className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      INSTAGRAM
                    </span>
                    <span className="text-sm font-bold text-slate-200">
                      {config.instagramHandle}
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#1677FF]/10 border border-[#4DA3FF]/30 flex items-center justify-center text-amber-400">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      VENUE ADDRESS
                    </span>
                    <span className="text-sm font-bold text-slate-200 block">
                      {config.venue}
                    </span>
                    <span className="text-xs text-slate-400">
                      {config.city}, {config.state}, India
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated Venue Map Box */}
            <div className="p-6 rounded-3xl bg-[#0B1F3A] border border-white/10 text-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#1677FF_1px,transparent_1px)] [background-size:16px_16px]" />
              <MapPin className="w-8 h-8 text-[#D6B36A] mx-auto mb-2 animate-bounce" />
              <h4 className="font-serif font-bold text-white text-sm">
                Orchids Central School of Excellence
              </h4>
              <p className="text-xs text-slate-400 mt-1">
                Jodhpur, Rajasthan • Conference Campus
              </p>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className={`p-8 sm:p-10 rounded-3xl border ${isDarkMode ? 'glass-panel border-white/10' : 'bg-slate-50 border-slate-200'}`}>
              <h3 className="text-2xl font-serif font-bold text-white mb-2">
                Send a Message to the Secretariat
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mb-8">
                Fill out your details below and our delegate relations officer will respond within 24 hours.
              </p>

              {submitted ? (
                <div className="p-8 text-center bg-emerald-500/10 border border-emerald-500/30 rounded-2xl space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                  <h4 className="font-serif font-bold text-lg text-white">
                    Message Sent Successfully!
                  </h4>
                  <p className="text-xs text-slate-300">
                    Thank you for reaching out. We will respond to <strong>{email}</strong> shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Ananya Sharma"
                        className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-[#1677FF]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. ananya@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-[#1677FF]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-[#1677FF]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Message *</label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Type your question or delegation inquiry here..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-[#1677FF]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#1677FF] to-[#0B1F3A] border border-[#4DA3FF]/50 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 shadow-xl hover:shadow-[#1677FF]/30 transition-all"
                  >
                    <span>SEND MESSAGE</span>
                    <Send className="w-4 h-4 text-[#D6B36A]" />
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
