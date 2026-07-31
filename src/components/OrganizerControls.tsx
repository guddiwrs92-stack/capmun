import React, { useState } from 'react';
import { ConferenceConfig } from '../types/mun';
import { X, Settings, RotateCcw, Check, Sparkles, ToggleLeft, ToggleRight } from 'lucide-react';

interface OrganizerControlsProps {
  isOpen: boolean;
  config: ConferenceConfig;
  onUpdateConfig: (newConfig: Partial<ConferenceConfig>) => void;
  onResetToDefault: () => void;
  onClose: () => void;
}

export const OrganizerControls: React.FC<OrganizerControlsProps> = ({
  isOpen,
  config,
  onUpdateConfig,
  onResetToDefault,
  onClose
}) => {
  if (!isOpen) return null;

  const [saved, setSaved] = useState(false);

  const handleChange = (key: keyof ConferenceConfig, value: any) => {
    onUpdateConfig({ [key]: value });
  };

  const handleStatsChange = (key: string, value: string) => {
    onUpdateConfig({
      stats: {
        ...config.stats,
        [key]: value
      }
    });
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl rounded-3xl p-6 sm:p-8 my-8 bg-[#0B1F3A] border border-[#D6B36A]/40 text-white shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-[#D6B36A]/20 border border-[#D6B36A] flex items-center justify-center text-[#D6B36A]">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif font-bold text-lg text-white">
                Organizer Configuration Controls
              </h2>
              <p className="text-xs text-slate-400">
                Edit event placeholders live. No hardcoded data!
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800 text-slate-300 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {saved && (
          <div className="mb-6 p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center space-x-2">
            <Check className="w-5 h-5 text-emerald-400" />
            <span>Event placeholders updated live across all sections!</span>
          </div>
        )}

        <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-2">
          
          {/* Mode Toggle */}
          <div className="p-4 rounded-2xl bg-[#071426] border border-white/10 flex items-center justify-between">
            <div>
              <span className="font-bold text-xs text-white block">
                SPECIAL "COMING SOON" MODE
              </span>
              <span className="text-[11px] text-slate-400">
                Toggles the pre-event landing page vs full conference portal.
              </span>
            </div>

            <button
              onClick={() => handleChange('isComingSoonMode', !config.isComingSoonMode)}
              className="text-[#D6B36A]"
            >
              {config.isComingSoonMode ? (
                <ToggleRight className="w-8 h-8 text-[#D6B36A]" />
              ) : (
                <ToggleLeft className="w-8 h-8 text-slate-600" />
              )}
            </button>
          </div>

          {/* Placeholders Input Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Event Date [DATE]
              </label>
              <input
                type="text"
                value={config.date}
                onChange={(e) => handleChange('date', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-[#D6B36A]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Venue Address [VENUE]
              </label>
              <input
                type="text"
                value={config.venue}
                onChange={(e) => handleChange('venue', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-[#D6B36A]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Registration Fee [REGISTRATION FEE]
              </label>
              <input
                type="text"
                value={config.registrationFee}
                onChange={(e) => handleChange('registrationFee', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-[#D6B36A]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Secretary General Name [SECRETARY GENERAL NAME]
              </label>
              <input
                type="text"
                value={config.secretaryGeneralName}
                onChange={(e) => handleChange('secretaryGeneralName', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-[#D6B36A]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Official Email [EMAIL]
              </label>
              <input
                type="text"
                value={config.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-[#D6B36A]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Contact Phone [PHONE]
              </label>
              <input
                type="text"
                value={config.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-[#D6B36A]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Instagram Handle [INSTAGRAM]
              </label>
              <input
                type="text"
                value={config.instagramHandle}
                onChange={(e) => handleChange('instagramHandle', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-[#D6B36A]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Countdown Target Date
              </label>
              <input
                type="datetime-local"
                value={config.targetCountdownDate.substring(0, 16)}
                onChange={(e) => handleChange('targetCountdownDate', new Date(e.target.value).toISOString())}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-[#D6B36A]"
              />
            </div>
          </div>

          {/* Stats Config */}
          <div className="pt-4 border-t border-slate-800">
            <span className="font-bold text-xs text-[#D6B36A] block mb-3">
              EDIT STATISTICS COUNTERS
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-[11px] text-slate-400">Delegates</label>
                <input
                  type="text"
                  value={config.stats.delegates}
                  onChange={(e) => handleStatsChange('delegates', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-400">Schools</label>
                <input
                  type="text"
                  value={config.stats.schools}
                  onChange={(e) => handleStatsChange('schools', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-400">Committees</label>
                <input
                  type="text"
                  value={config.stats.committees}
                  onChange={(e) => handleStatsChange('committees', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-400">Countries</label>
                <input
                  type="text"
                  value={config.stats.countries}
                  onChange={(e) => handleStatsChange('countries', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-800 mt-6">
          <button
            onClick={onResetToDefault}
            className="px-4 py-2.5 rounded-xl border border-slate-700 text-slate-400 hover:text-white text-xs font-semibold flex items-center space-x-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset to Placeholders</span>
          </button>

          <button
            onClick={handleSave}
            className="px-6 py-2.5 rounded-xl bg-[#D6B36A] text-slate-900 font-bold text-xs uppercase tracking-wider shadow-lg hover:bg-amber-400 transition-colors"
          >
            APPLY CHANGES
          </button>
        </div>

      </div>
    </div>
  );
};
