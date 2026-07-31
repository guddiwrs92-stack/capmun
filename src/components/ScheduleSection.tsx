import React, { useState } from 'react';
import { DaySchedule } from '../types/mun';
import { Clock, MapPin, Calendar } from 'lucide-react';

interface ScheduleSectionProps {
  schedule: DaySchedule[];
  isDarkMode: boolean;
}

export const ScheduleSection: React.FC<ScheduleSectionProps> = ({ schedule, isDarkMode }) => {
  const [activeDay, setActiveDay] = useState<number>(0);

  const currentSchedule = schedule[activeDay] || schedule[0];

  return (
    <section id="schedule" className={`py-24 relative ${isDarkMode ? 'bg-[#071426]' : 'bg-white text-slate-900 border-b border-slate-200'}`}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold tracking-widest text-[#D6B36A] uppercase mb-2 block">
            CONFERENCE ITINERARY
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-extrabold tracking-tight mb-4">
            Conference Schedule
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            Plan your conference days with our structured timeline of debate sessions, ceremonies, and meals.
          </p>
        </div>

        {/* Day Selector Tabs */}
        <div className="flex justify-center space-x-4 mb-12">
          {schedule.map((sch, idx) => (
            <button
              key={sch.day}
              onClick={() => setActiveDay(idx)}
              className={`px-8 py-3.5 rounded-2xl font-serif font-bold text-sm tracking-wider uppercase transition-all flex items-center space-x-2 border ${
                activeDay === idx
                  ? 'bg-gradient-to-r from-[#1677FF] to-[#0B1F3A] border-[#4DA3FF] text-white shadow-xl scale-105'
                  : 'bg-slate-800/40 border-slate-700 text-slate-400 hover:bg-slate-800/80'
              }`}
            >
              <Calendar className="w-4 h-4 text-[#D6B36A]" />
              <span>{sch.day}</span>
              <span className="text-xs font-normal opacity-70">({sch.date})</span>
            </button>
          ))}
        </div>

        {/* Timeline Events List */}
        <div className="space-y-4">
          {currentSchedule?.events.map((evt, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-2xl border transition-all hover:border-[#1677FF] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                isDarkMode ? 'glass-card border-white/10' : 'bg-slate-50 border-slate-200 shadow-sm'
              }`}
            >
              <div className="flex items-center space-x-4 min-w-[140px]">
                <div className="p-2.5 rounded-xl bg-[#1677FF]/10 text-[#D6B36A] border border-[#1677FF]/30">
                  <Clock className="w-5 h-5" />
                </div>
                <span className="text-sm font-bold text-[#D6B36A] tracking-wider">
                  {evt.time}
                </span>
              </div>

              <div className="flex-1">
                <h3 className="text-base sm:text-lg font-serif font-bold text-white mb-1">
                  {evt.title}
                </h3>
                <p className={`text-xs sm:text-sm ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  {evt.description}
                </p>
              </div>

              {evt.location && (
                <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-slate-800/60 border border-slate-700 text-slate-300 text-xs font-medium">
                  <MapPin className="w-3.5 h-3.5 text-[#4DA3FF]" />
                  <span>{evt.location}</span>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
