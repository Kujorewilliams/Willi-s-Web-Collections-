
import React from 'react';
import { useStore } from '../store';
import { LOGO_IMG, COLORS } from '../constants';
import { Category } from '../types';

const HomePage: React.FC = () => {
  const { products, setSelectedProduct, updateFilters } = useStore();

  return (
    <div className="bg-white">
      {/* Immersive Hero */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-[#fafafa]">
        <div className="absolute inset-0 z-0 opacity-40">
           <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
             <path d="M0 100 C 20 0 50 0 100 100" fill="#FFF0F5" />
           </svg>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-8">
            <div className="inline-block px-4 py-1.5 rounded-full bg-luxe-purple/10 text-luxe-purple text-[10px] font-bold uppercase tracking-[0.3em]">
              Handmade in Lagos • Oshodi
            </div>
            <h1 className="text-6xl md:text-8xl font-extrabold leading-[0.9] tracking-tighter text-black">
              Let's make <br /> 
              your favorite <br /> 
              <span className="text-luxe-purple serif italic font-normal lowercase tracking-normal">bag shine</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-lg font-medium leading-relaxed">
              Bespoke machine-sewn luxury bags. Precision-stitched for the elite who value craftsmanship over convenience.
            </p>
            <div className="flex gap-4 pt-4">
              <button 
                onClick={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-luxe-purple text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest hover:bg-black transition-all shadow-xl hover:scale-105 active:scale-95 text-xs"
              >
                Explore Archive
              </button>
              <button className="border-2 border-black text-black px-10 py-5 rounded-full font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all text-xs">
                Custom Build
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-10 bg-luxe-purple/5 rounded-full blur-3xl"></div>
            <div className="relative animate-float">
              <img 
                src="https://i.ibb.co/d0j892yS/thomzy-puffer.jpg" 
                alt="Featured Bag" 
                className="w-full h-auto rounded-[60px] shadow-[0_50px_100px_-20px_rgba(125,10,153,0.3)] rotate-3 hover:rotate-0 transition-transform duration-1000"
              />
              <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-3xl shadow-2xl border border-purple-50">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Featured piece</p>
                <p className="text-xl font-extrabold text-black uppercase">Thomzy Signature</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Ticker */}
      <div className="bg-black py-6 overflow-hidden border-y border-white/5">
        <div className="flex whitespace-nowrap animate-pulse">
          {[...Array(6)].map((_, i) => (
            <span key={i} className="text-[11px] font-bold text-white uppercase tracking-[0.5em] mx-12">
              ✨ Oshodi Precision • Machine Sewn Luxury • Elite Materials • ✨
            </span>
          ))}
        </div>
      </div>

      {/* Shop Section */}
      <section id="shop" className="max-w-7xl mx-auto px-6 py-32">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <h2 className="text-4xl font-extrabold text-black uppercase tracking-tighter">Current Manifest</h2>
            <p className="text-gray-400 mt-2 font-medium">Browse our most recent machine-finished curations.</p>
          </div>
          <div className="flex gap-4">
             {Object.values(Category).slice(0, 3).map(cat => (
               <button 
                key={cat}
                onClick={() => updateFilters({ category: cat })}
                className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-luxe-purple transition-colors border-b-2 border-transparent hover:border-luxe-purple pb-1"
               >
                 {cat}
               </button>
             ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {products.map(product => (
            <div 
              key={product.id} 
              className="group cursor-pointer"
              onClick={() => setSelectedProduct(product)}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[40px] bg-gray-50 mb-8 luxe-shadow transition-transform duration-700 hover:-translate-y-4">
                <img 
                  src={product.images[0]} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute top-6 left-6">
                  <span className="bg-white/95 backdrop-blur px-4 py-1.5 rounded-full text-[9px] font-extrabold text-luxe-purple uppercase tracking-widest shadow-lg">
                    {product.category}
                  </span>
                </div>
              </div>
              <div className="px-2">
                <h3 className="text-xl font-bold text-black mb-2 group-hover:text-luxe-purple transition-colors">{product.name}</h3>
                <div className="flex items-center justify-between">
                  <p className="text-2xl font-extrabold text-black">₦{product.price.toLocaleString()}</p>
                  <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Oshodi Finished</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Artisan Quote */}
      <section className="bg-luxe-purple py-32 text-center text-white px-6">
        <div className="max-w-4xl mx-auto space-y-12">
          <img src={LOGO_IMG} className="h-20 mx-auto brightness-0 invert opacity-20" alt="Logo watermark" />
          <h2 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tighter uppercase italic serif font-light">
            "A machine stitch is only as strong <br /> as the artisan who guides it."
          </h2>
          <div className="h-1 w-20 bg-white/30 mx-auto rounded-full"></div>
          <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-white/50">Kojo Luxecraft Philosophy</p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
