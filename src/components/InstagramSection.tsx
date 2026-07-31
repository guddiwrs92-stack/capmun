import React from 'react';
import { Instagram, ArrowUpRight, Heart, MessageCircle } from 'lucide-react';
import { ConferenceConfig } from '../types/mun';

interface InstagramSectionProps {
  config: ConferenceConfig;
  isDarkMode: boolean;
}

export const InstagramSection: React.FC<InstagramSectionProps> = ({ config, isDarkMode }) => {
  const posts = [
    {
      id: '1',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80',
      likes: '248',
      comments: '34',
      caption: 'Preparations underway for OCSE MUN 2026! Delegate registration is officially open.'
    },
    {
      id: '2',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=600&q=80',
      likes: '192',
      comments: '18',
      caption: 'Throwback to intense UN Security Council debates. Ready to take the floor?'
    },
    {
      id: '3',
      image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=600&q=80',
      likes: '310',
      comments: '45',
      caption: 'Meet our Executive Board Chairs. Background guides dropping soon!'
    }
  ];

  return (
    <section className={`py-24 relative ${isDarkMode ? 'bg-[#071426]' : 'bg-white text-slate-900 border-b border-slate-200'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 flex items-center justify-center text-white mx-auto mb-4 shadow-lg">
            <Instagram className="w-6 h-6" />
          </div>

          <span className="text-xs font-bold tracking-widest text-[#D6B36A] uppercase mb-2 block">
            SOCIAL STREAM
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-extrabold tracking-tight mb-3">
            Follow The Conversation
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed mb-6 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            "Behind the scenes. Conference updates. Delegate moments."
          </p>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 via-rose-500 to-amber-500 text-white font-bold text-xs uppercase tracking-wider shadow-xl hover:scale-105 transition-all"
          >
            <Instagram className="w-4 h-4" />
            <span>FOLLOW @CAPMUNJODHPUR</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Post cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {posts.map((post) => (
            <div
              key={post.id}
              className={`rounded-3xl overflow-hidden border transition-all duration-300 hover:-translate-y-2 group ${
                isDarkMode ? 'glass-card border-white/10' : 'bg-slate-50 border-slate-200 shadow-md'
              }`}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={post.image}
                  alt="Instagram post"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-6 text-white font-bold text-sm">
                  <div className="flex items-center space-x-1">
                    <Heart className="w-5 h-5 fill-white" />
                    <span>{post.likes}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MessageCircle className="w-5 h-5 fill-white" />
                    <span>{post.comments}</span>
                  </div>
                </div>
              </div>

              <div className="p-5">
                <p className={`text-xs leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  {post.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
