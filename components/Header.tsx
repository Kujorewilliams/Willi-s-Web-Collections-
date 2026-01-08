
import React from 'react';
import { IconCart, IconSearch, IconUser, LOGO_IMG } from '../constants';
import { useStore } from '../store';

const Header: React.FC = () => {
  const { cart, setPage, filters, setSearchTerm, voiceEnabled, toggleVoice, isSpeaking, user, page } = useStore();

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-lg border-b border-purple-100">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-[#FFF0F5] to-white py-1.5 px-4 text-[10px] font-bold flex justify-between items-center text-purple-900 uppercase tracking-widest">
        <div className="flex gap-6">
          <span className="hover:text-purple-600 cursor-pointer transition-colors" onClick={() => setPage('home')}>Kojo Luxecraft Market place</span>
          <span className="hover:text-purple-600 cursor-pointer transition-colors" onClick={() => setPage('location')}>Luxecraft location</span>
        </div>
        <div className="flex items-center gap-6">
          <button 
            onClick={toggleVoice}
            className={`flex items-center gap-2 px-3 py-1 rounded-full transition-all border-2 ${voiceEnabled ? 'bg-[#7D0A99] text-white border-[#7D0A99]' : 'bg-white text-[#7D0A99] border-purple-200 hover:border-[#7D0A99]'}`}
          >
            <span className={isSpeaking ? 'animate-pulse' : ''}>
              {voiceEnabled ? 'Voice Active' : 'Enable Voice'}
            </span>
            <span>{voiceEnabled ? '🔊' : '🔈'}</span>
          </button>
          <span className="hidden md:block text-purple-400">Handmade with love in Lagos</span>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4 md:gap-10">
        {/* Logo - significantly more visible and responsive */}
        <div 
          className="flex-shrink-0 cursor-pointer flex items-center group transition-all"
          onClick={() => setPage('home')}
          title="Kojo Luxecraft Home"
        >
          <img 
            src={LOGO_IMG} 
            alt="Kojo Luxecraft Official Logo" 
            className="h-10 sm:h-12 md:h-16 lg:h-20 w-auto object-contain transition-transform group-hover:scale-105" 
            loading="eager"
          />
        </div>

        {/* Navigation Links */}
        <nav className="hidden xl:flex items-center gap-8 ml-2">
           {['home', 'gallery'].map((p) => (
             <button 
              key={p}
              onClick={() => setPage(p)}
              className={`text-xs font-black uppercase tracking-[0.2em] hover:text-[#7D0A99] transition-all relative group ${page === p ? 'text-[#7D0A99]' : 'text-gray-900'}`}
             >
               {p === 'home' ? 'Shop' : 'Portfolio'}
               <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-[#7D0A99] transition-all group-hover:w-full ${page === p ? 'w-full' : ''}`}></span>
             </button>
           ))}
        </nav>

        {/* Search */}
        <div className="flex-grow relative flex items-center max-w-2xl">
          <div className="absolute left-4 text-purple-300">
            <IconSearch />
          </div>
          <input
            type="text"
            placeholder="Search for your favorite bag..."
            className="w-full pl-12 pr-6 py-3 bg-purple-50/30 border-2 border-transparent focus:border-[#7D0A99] focus:bg-white rounded-2xl outline-none transition-all text-sm font-medium text-black placeholder-purple-200"
            value={filters.searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-5 md:gap-8 text-gray-700">
          <div 
            className="flex flex-col items-center cursor-pointer group" 
            onClick={() => setPage('account')}
          >
            <div className="relative p-1 rounded-full group-hover:bg-purple-50 transition-colors">
              <div className="w-8 h-8 rounded-full border border-purple-100 overflow-hidden flex items-center justify-center bg-[#FFF0F5]">
                <img src={LOGO_IMG} alt="Profile Icon" className="w-full h-full object-cover" />
              </div>
              <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white"></div>
            </div>
            <span className="text-[9px] font-black uppercase tracking-tighter group-hover:text-[#7D0A99] mt-0.5 transition-colors">
              {user?.name.split(' ')[0] || 'Login'}
            </span>
          </div>
          
          <div 
            className="flex flex-col items-center cursor-pointer relative group"
            onClick={() => setPage('cart')}
          >
            <div className="p-2 rounded-full group-hover:bg-purple-50 transition-colors relative">
              <IconCart />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#7D0A99] text-white text-[10px] rounded-full w-5 h-5 flex items-center justify-center font-black animate-bounce shadow-lg">
                  {cartCount}
                </span>
              )}
            </div>
            <span className="text-[9px] font-black uppercase tracking-tighter group-hover:text-[#7D0A99] mt-0.5 transition-colors">Cart</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
