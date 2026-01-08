
import React, { useState } from 'react';
import { MOCK_GALLERY } from '../constants';

const GalleryPage: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'process' | 'lifestyle' | 'finished'>('all');
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  const filteredItems = filter === 'all' 
    ? MOCK_GALLERY 
    : MOCK_GALLERY.filter(item => item.type === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-black text-gray-900 uppercase tracking-tighter mb-4">
          The Artisan <span className="text-[#f68b1e]">Archive</span>
        </h1>
        <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
          From the precision of the machine stitch to the rhythm of our Oshodi studio. Explore the journey of every Kojo Luxecraft creation.
        </p>
      </div>

      {/* Filters */}
      <div className="flex justify-center gap-4 mb-12 border-b border-gray-100 pb-8">
        {[
          { id: 'all', label: 'Entire Collection' },
          { id: 'process', label: 'At the Studio' },
          { id: 'lifestyle', label: 'The Lookbook' },
          { id: 'finished', label: 'Signature Pieces' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id as any)}
            className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${filter === tab.id ? 'bg-black text-white shadow-xl scale-105' : 'text-gray-400 hover:text-black'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Masonry Grid */}
      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {filteredItems.map(item => (
          <div 
            key={item.id}
            onClick={() => setSelectedImg(item.url)}
            className="break-inside-avoid relative group cursor-pointer rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500"
          >
            <img 
              src={item.url} 
              alt={item.title} 
              className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
               <p className="text-[#f68b1e] text-[10px] font-bold uppercase tracking-[0.2em] mb-2">{item.type}</p>
               <h3 className="text-white text-xl font-black uppercase tracking-tight mb-2">{item.title}</h3>
               <p className="text-gray-300 text-sm leading-relaxed">{item.description}</p>
            </div>
            {/* Minimalist Overlay Indicator */}
            <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
               <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
               </svg>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {selectedImg && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-12 animate-fade-in"
          onClick={() => setSelectedImg(null)}
        >
          <button className="absolute top-8 right-8 text-white hover:text-[#f68b1e] transition-colors">
             <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
          <img 
            src={selectedImg} 
            alt="Expanded view" 
            className="max-w-full max-h-full object-contain rounded shadow-2xl"
          />
        </div>
      )}

      {/* Studio CTA */}
      <div className="mt-24 bg-gray-50 rounded-3xl p-12 text-center border border-gray-100">
         <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tighter mb-4">Crafted for You</h2>
         <p className="text-gray-500 mb-8 max-w-xl mx-auto">
            Inspired by our archive? Work with our master artisans to create a bespoke bag tailored to your specific needs.
         </p>
         <button className="bg-black text-white px-12 py-4 rounded-full font-bold uppercase tracking-[0.2em] hover:bg-[#f68b1e] transition-all shadow-lg active:scale-95">
            Begin Custom Order
          </button>
      </div>
    </div>
  );
};

export default GalleryPage;
