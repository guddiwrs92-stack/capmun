import React, { useState } from 'react';
import { ResourceItem } from '../types/mun';
import { FileText, BookOpen, Grid, GraduationCap, HelpCircle, Download, ExternalLink } from 'lucide-react';
import { DocumentViewerModal } from './DocumentViewerModal';

interface ResourcesSectionProps {
  resources: ResourceItem[];
  isDarkMode: boolean;
}

export const ResourcesSection: React.FC<ResourcesSectionProps> = ({ resources, isDarkMode }) => {
  const [selectedResource, setSelectedResource] = useState<ResourceItem | null>(null);

  const getIcon = (id: string) => {
    switch (id) {
      case 'bg-guides': return <FileText className="w-6 h-6 text-[#D6B36A]" />;
      case 'rop': return <BookOpen className="w-6 h-6 text-[#D6B36A]" />;
      case 'country-matrix': return <Grid className="w-6 h-6 text-[#D6B36A]" />;
      case 'position-paper': return <FileText className="w-6 h-6 text-[#D6B36A]" />;
      case 'mun-101': return <GraduationCap className="w-6 h-6 text-[#D6B36A]" />;
      default: return <HelpCircle className="w-6 h-6 text-[#D6B36A]" />;
    }
  };

  return (
    <section id="resources" className={`py-24 relative ${isDarkMode ? 'bg-[#0B1F3A]/60' : 'bg-slate-100 text-slate-900 border-b border-slate-200'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-[#D6B36A] uppercase mb-2 block">
            PREPARATION HUBS
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-extrabold tracking-tight mb-4">
            Everything You Need To Prepare.
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            Access research dossiers, parliamentary rules of procedure, country matrix allocations, and position paper templates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {resources.map((res) => (
            <div
              key={res.id}
              className={`p-8 rounded-3xl border transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between group ${
                isDarkMode ? 'glass-card hover:border-[#1677FF]/60 hover:shadow-2xl' : 'bg-white border-slate-200 shadow-md'
              }`}
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#1677FF]/10 border border-[#4DA3FF]/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {getIcon(res.id)}
                </div>

                <span className="text-[10px] font-bold text-[#4DA3FF] uppercase tracking-wider block mb-1">
                  {res.category}
                </span>

                <h3 className="text-xl font-serif font-bold text-white mb-3">
                  {res.title}
                </h3>

                <p className={`text-xs sm:text-sm leading-relaxed mb-8 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  {res.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/60 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 font-mono">
                  {res.fileSize}
                </span>

                <button
                  onClick={() => setSelectedResource(res)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-[#1677FF] text-white text-xs font-semibold uppercase tracking-wider flex items-center space-x-1.5 transition-colors border border-slate-700"
                >
                  <span>EXPLORE / VIEW</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#D6B36A]" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      <DocumentViewerModal
        resource={selectedResource}
        onClose={() => setSelectedResource(null)}
        isDarkMode={isDarkMode}
      />
    </section>
  );
};
