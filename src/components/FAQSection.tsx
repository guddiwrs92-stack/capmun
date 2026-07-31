import React, { useState } from 'react';
import { FAQItem } from '../types/mun';
import { ChevronDown, Search } from 'lucide-react';

interface FAQSectionProps {
  faqs: FAQItem[];
  isDarkMode: boolean;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ faqs, isDarkMode }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = faqs.filter((f) =>
    f.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="faq" className={`py-24 relative ${isDarkMode ? 'bg-[#0B1F3A]/60' : 'bg-slate-100 text-slate-900 border-b border-slate-200'}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold tracking-widest text-[#D6B36A] uppercase mb-2 block">
            DELEGATE HELP DESK
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-extrabold tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            Find instant answers regarding registration, dress code, background guides, and allocations.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-8 max-w-xl mx-auto">
          <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions e.g. dress code, fee, allocations..."
            className={`w-full pl-12 pr-4 py-3.5 rounded-2xl border text-xs sm:text-sm focus:outline-none transition-all ${
              isDarkMode ? 'bg-[#071426] border-slate-700 text-white focus:border-[#1677FF]' : 'bg-white border-slate-300 text-slate-900 focus:border-[#1677FF]'
            }`}
          />
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className={`rounded-2xl border transition-all overflow-hidden ${
                  isDarkMode
                    ? isOpen ? 'bg-[#071426] border-[#1677FF]' : 'glass-card border-white/10'
                    : isOpen ? 'bg-white border-[#1677FF] shadow-md' : 'bg-white border-slate-200 shadow-sm'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between space-x-4 font-serif font-bold text-sm sm:text-base text-white"
                >
                  <span className={isDarkMode ? 'text-white' : 'text-slate-900'}>{faq.question}</span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform ${
                    isOpen ? 'rotate-180 bg-[#1677FF] text-white' : 'bg-slate-800 text-slate-400'
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className={`px-5 sm:px-6 pb-6 pt-0 text-xs sm:text-sm leading-relaxed border-t border-slate-800/40 ${
                    isDarkMode ? 'text-slate-300' : 'text-slate-600'
                  }`}>
                    <p className="mt-4">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
