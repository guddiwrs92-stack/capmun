import React, { useState } from 'react';
import { GalleryItem } from '../types/mun';
import { X, ZoomIn } from 'lucide-react';

interface GallerySectionProps {
  gallery: GalleryItem[];
  isDarkMode: boolean;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ gallery, isDarkMode }) => {
  const [filter, setFilter] = useState<string>('ALL');
  const [lightboxImage, setLightboxImage] = useState<GalleryItem | null>(null);

  const filteredItems = filter === 'ALL'
    ? gallery
    : gallery.filter((item) => item.category === filter);

  const categories = ['ALL', 'CONFERENCE', 'COMMITTEES', 'DELEGATES', 'CEREMONY', 'BEHIND THE SCENES'];

  return (
    <section id="gallery" className={`py-24 relative ${isDarkMode ? 'bg-[#071426]' : 'bg-white text-slate-900 border-b border-slate-200'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold tracking-widest text-[#D6B36A] uppercase mb-2 block">
            VISUAL ARCHIVE
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-extrabold tracking-tight mb-4">
            Moments That Stay With You.
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            Glimpse into the energy, debate intensity, and celebratory milestones of MUN diplomacy.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all border ${
                filter === cat
                  ? 'bg-[#1677FF] border-[#4DA3FF] text-white shadow-md'
                  : 'bg-slate-800/40 border-slate-700 text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxImage(item)}
              className="group relative rounded-3xl overflow-hidden border border-white/10 cursor-pointer shadow-xl h-72 bg-slate-900"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071426] via-[#071426]/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[#D6B36A] text-[10px] font-bold uppercase tracking-wider border border-white/10">
                  {item.category}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h3 className="font-serif font-bold text-base mb-1 flex items-center justify-between">
                  <span>{item.title}</span>
                  <ZoomIn className="w-4 h-4 text-[#4DA3FF] opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-xs text-slate-300 line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="relative max-w-4xl w-full">
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute -top-12 right-0 p-2 text-white hover:text-[#D6B36A]"
            >
              <X className="w-8 h-8" />
            </button>
            <div className="rounded-3xl overflow-hidden border border-white/20 shadow-2xl bg-black">
              <img
                src={lightboxImage.imageUrl}
                alt={lightboxImage.title}
                className="w-full max-h-[75vh] object-contain"
              />
              <div className="p-6 bg-[#071426] text-white">
                <span className="text-xs font-bold uppercase text-[#D6B36A] tracking-wider block mb-1">
                  {lightboxImage.category}
                </span>
                <h3 className="text-xl font-serif font-bold mb-2">
                  {lightboxImage.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300">
                  {lightboxImage.caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
