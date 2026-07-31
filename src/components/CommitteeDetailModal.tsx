import React, { useState } from 'react';
import { X, Globe, Shield, HeartPulse, Users, Newspaper, Download, FileText, CheckCircle2, ArrowRight } from 'lucide-react';
import { Committee } from '../types/mun';

interface CommitteeDetailModalProps {
  committee: Committee | null;
  onClose: () => void;
  onRegister: (committeeCode: string) => void;
  isDarkMode: boolean;
}

export const CommitteeDetailModal: React.FC<CommitteeDetailModalProps> = ({
  committee,
  onClose,
  onRegister,
  isDarkMode
}) => {
  if (!committee) return null;

  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Globe': return <Globe className="w-8 h-8 text-[#D6B36A]" />;
      case 'Shield': return <Shield className="w-8 h-8 text-[#D6B36A]" />;
      case 'HeartPulse': return <HeartPulse className="w-8 h-8 text-[#D6B36A]" />;
      case 'Users': return <Users className="w-8 h-8 text-[#D6B36A]" />;
      case 'Newspaper': return <Newspaper className="w-8 h-8 text-[#D6B36A]" />;
      default: return <Globe className="w-8 h-8 text-[#D6B36A]" />;
    }
  };

  const handleSimulatedDownload = (fileName: string) => {
    setDownloadSuccess(fileName);
    setTimeout(() => {
      setDownloadSuccess(null);
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className={`relative w-full max-w-4xl rounded-3xl p-6 sm:p-8 my-8 transition-all ${
        isDarkMode ? 'bg-[#0B1F3A] border border-white/15 text-white shadow-2xl' : 'bg-white text-slate-900 border border-slate-200 shadow-2xl'
      }`}>
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-slate-800/60 hover:bg-slate-700 text-slate-300 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Header */}
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-16 h-16 rounded-2xl bg-[#1677FF]/10 border border-[#4DA3FF]/30 flex items-center justify-center">
            {renderIcon(committee.icon)}
          </div>
          <div>
            <div className="flex items-center space-x-3 mb-1">
              <span className="px-3 py-1 rounded-full bg-[#1677FF]/20 text-[#4DA3FF] text-xs font-bold uppercase tracking-wider">
                {committee.code}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#D6B36A]/20 text-[#D6B36A] text-xs font-bold uppercase tracking-wider">
                {committee.level}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold">
              {committee.name}
            </h2>
          </div>
        </div>

        {/* Download success toast */}
        {downloadSuccess && (
          <div className="mb-6 p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center space-x-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>Downloading {downloadSuccess}... Guide saved to downloads!</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Info Columns */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Agenda Box */}
            <div className="p-5 rounded-2xl bg-[#1677FF]/10 border border-[#1677FF]/30">
              <span className="text-xs font-bold uppercase tracking-widest text-[#D6B36A] block mb-2">
                OFFICIAL COMMITTEE AGENDA
              </span>
              <p className="text-sm font-semibold text-white leading-relaxed">
                {committee.agenda}
              </p>
            </div>

            {/* Background Overview */}
            <div>
              <h3 className="text-base font-serif font-bold mb-2 text-[#D6B36A]">
                BACKGROUND OVERVIEW
              </h3>
              <p className={`text-xs sm:text-sm leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                {committee.background}
              </p>
            </div>

            {/* Committee Mandate */}
            <div>
              <h3 className="text-base font-serif font-bold mb-2 text-[#D6B36A]">
                MANDATE & SCOPE
              </h3>
              <p className={`text-xs sm:text-sm leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                {committee.mandate}
              </p>
            </div>

            {/* Country Matrix Preview */}
            <div>
              <h3 className="text-base font-serif font-bold mb-3 text-[#D6B36A] flex items-center justify-between">
                <span>PORTFOLIO / COUNTRY MATRIX ({committee.countryMatrixCount} SEATS)</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {committee.sampleCountries.map((c) => (
                  <span
                    key={c}
                    className="px-3 py-1 rounded-lg bg-slate-800/70 border border-slate-700 text-slate-300 text-xs font-medium"
                  >
                    {c}
                  </span>
                ))}
                <span className="px-3 py-1 rounded-lg bg-[#D6B36A]/10 text-[#D6B36A] text-xs font-medium">
                  + {committee.countryMatrixCount - committee.sampleCountries.length} More Portfolios
                </span>
              </div>
            </div>

          </div>

          {/* Executive Board & Downloads Column */}
          <div className="space-y-6">
            {/* Executive Board */}
            <div className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-[#071426]/80 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#D6B36A] mb-4">
                EXECUTIVE BOARD
              </h4>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-slate-400 block">Chair:</span>
                  <span className="font-bold text-white text-sm">{committee.executiveBoard.chair}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Vice Chair:</span>
                  <span className="font-bold text-white text-sm">{committee.executiveBoard.viceChair}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Director:</span>
                  <span className="font-bold text-white text-sm">{committee.executiveBoard.director}</span>
                </div>
              </div>
            </div>

            {/* Quick Actions / Downloads */}
            <div className="space-y-3">
              <button
                onClick={() => handleSimulatedDownload(`${committee.code}_Background_Guide.pdf`)}
                className="w-full py-3 px-4 rounded-xl border border-white/10 hover:border-[#1677FF] bg-slate-800/60 hover:bg-slate-800 text-slate-200 text-xs font-semibold flex items-center justify-between transition-colors group"
              >
                <div className="flex items-center space-x-2">
                  <FileText className="w-4 h-4 text-[#4DA3FF]" />
                  <span>Download Background Guide</span>
                </div>
                <Download className="w-4 h-4 text-[#D6B36A] group-hover:scale-110 transition-transform" />
              </button>

              <button
                onClick={() => handleSimulatedDownload('OCSE_MUN_Rules_of_Procedure.pdf')}
                className="w-full py-3 px-4 rounded-xl border border-white/10 hover:border-[#1677FF] bg-slate-800/60 hover:bg-slate-800 text-slate-200 text-xs font-semibold flex items-center justify-between transition-colors group"
              >
                <div className="flex items-center space-x-2">
                  <FileText className="w-4 h-4 text-[#4DA3FF]" />
                  <span>Download Rules of Procedure</span>
                </div>
                <Download className="w-4 h-4 text-[#D6B36A] group-hover:scale-110 transition-transform" />
              </button>

              <button
                onClick={() => {
                  onClose();
                  onRegister(committee.code);
                }}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#1677FF] to-[#0B1F3A] border border-[#4DA3FF]/50 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 shadow-xl hover:shadow-[#1677FF]/30 transition-all"
              >
                <span>REGISTER FOR THIS COMMITTEE</span>
                <ArrowRight className="w-4 h-4 text-[#D6B36A]" />
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
