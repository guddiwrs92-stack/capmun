import React, { useState } from 'react';
import { X, FileText, Download, CheckCircle2 } from 'lucide-react';
import { ResourceItem } from '../types/mun';

interface DocumentViewerModalProps {
  resource: ResourceItem | null;
  onClose: () => void;
  isDarkMode: boolean;
}

export const DocumentViewerModal: React.FC<DocumentViewerModalProps> = ({ resource, onClose, isDarkMode }) => {
  if (!resource) return null;

  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    setDownloaded(true);
    setTimeout(() => {
      setDownloaded(false);
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className={`relative w-full max-w-3xl rounded-3xl p-6 sm:p-8 my-8 transition-all ${
        isDarkMode ? 'bg-[#0B1F3A] border border-white/15 text-white shadow-2xl' : 'bg-white text-slate-900 border border-slate-200 shadow-2xl'
      }`}>
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-slate-800/60 hover:bg-slate-700 text-slate-300 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="flex items-center space-x-4 mb-6">
          <div className="w-14 h-14 rounded-2xl bg-[#1677FF]/10 border border-[#4DA3FF]/30 flex items-center justify-center text-[#D6B36A]">
            <FileText className="w-7 h-7" />
          </div>
          <div>
            <span className="px-3 py-1 rounded-full bg-[#1677FF]/20 text-[#4DA3FF] text-[10px] font-bold uppercase tracking-wider mb-1 inline-block">
              {resource.category}
            </span>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-white">
              {resource.title}
            </h2>
          </div>
        </div>

        {downloaded && (
          <div className="mb-6 p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center space-x-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>Document successfully saved! Pre-conference research material ready.</span>
          </div>
        )}

        {/* Document Content Sample Preview */}
        <div className="p-6 rounded-2xl bg-[#071426] border border-white/10 space-y-4 mb-6 text-xs sm:text-sm text-slate-300 font-mono leading-relaxed max-h-80 overflow-y-auto">
          <div className="text-center font-serif text-[#D6B36A] font-bold text-base mb-4 font-sans">
            ORCHIDS CENTRAL SCHOOL OF EXCELLENCE • CAPMUN 2026<br />
            <span className="text-xs text-slate-400 uppercase tracking-widest">{resource.title}</span>
          </div>

          <p>
            <strong>SECTION I: EXECUTIVE SUMMARY</strong><br />
            Welcome to the official {resource.title.toLowerCase()} for CAPMUN 2026. Delegates are expected to thoroughly review all guidelines contained herein prior to committee sessions.
          </p>

          <p>
            <strong>SECTION II: DIPLOMATIC STANDARDS</strong><br />
            1. All debates shall be governed by UN Rules of Procedure.<br />
            2. Delegates must represent their nation's foreign policy accurately without personal bias.<br />
            3. Respect, courtesy, and diplomatic decorum are mandatory at all times.
          </p>

          <p>
            <strong>SECTION III: RESOLUTION AUTHORSHIP & VOTING</strong><br />
            Sponsors and signatories must submit working papers to the Executive Board for formatting review before moving for introduction.
          </p>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-400">{resource.fileSize}</span>

          <button
            onClick={handleDownload}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#1677FF] to-[#0B1F3A] border border-[#4DA3FF]/50 text-white font-bold text-xs uppercase tracking-wider flex items-center space-x-2 shadow-lg hover:shadow-xl transition-all"
          >
            <Download className="w-4 h-4 text-[#D6B36A]" />
            <span>DOWNLOAD OFFICIAL FILE</span>
          </button>
        </div>

      </div>
    </div>
  );
};
