
import React, { useState } from 'react';
import { useStore } from '../store';
import { LOGO_IMG, COLORS } from '../constants';

const AuthPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const { login, setPage } = useStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!isLogin && password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    login(name || 'Valued Artisan', email || 'client@kojo.com');
  };

  return (
    <div className="min-h-screen flex bg-white font-sans">
      {/* Brand-heavy Left Side */}
      <div className="hidden lg:flex w-[45%] bg-[#7D0A99] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#7D0A99] to-[#450a54] opacity-90"></div>
        <img 
          src="https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&q=80&w=1200" 
          alt="Artisan sewing" 
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-30"
        />
        
        <div className="relative z-10 flex flex-col justify-center px-20 py-12 text-white h-full">
          <div className="bg-white p-8 rounded-[40px] mb-12 w-fit shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 cursor-pointer">
             <img src={LOGO_IMG} alt="Kojo Luxecraft Official Logo" className="w-56 h-auto" />
          </div>
          
          <h1 className="text-6xl font-black mb-8 leading-[0.9] uppercase tracking-tighter">
            Where <br /> Heritage <br /> Meets <br /> <span className="text-pink-300">Precision</span>
          </h1>
          
          <p className="text-xl text-purple-100 max-w-md leading-relaxed font-medium mb-12 border-l-4 border-pink-400 pl-6">
            Enter the inner circle of Nigerian artisanal luxury. Every stitch tells a story of Lagos craftsmanship.
          </p>
          
          <div className="flex gap-12 mt-auto border-t border-white/10 pt-8">
            <div>
              <p className="text-3xl font-black text-white">100%</p>
              <p className="text-[10px] uppercase font-black text-purple-300 tracking-[0.2em]">Machine Sewn</p>
            </div>
            <div>
              <p className="text-3xl font-black text-white">Luxe</p>
              <p className="text-[10px] uppercase font-black text-purple-300 tracking-[0.2em]">Materials</p>
            </div>
            <div>
              <p className="text-3xl font-black text-white">Oshodi</p>
              <p className="text-[10px] uppercase font-black text-purple-300 tracking-[0.2em]">Originated</p>
            </div>
          </div>
        </div>
      </div>

      {/* Modern Form Right Side */}
      <div className="w-full lg:w-[55%] flex flex-col justify-center px-8 md:px-24 py-16 bg-gray-50/50">
        <div className="max-w-md w-full mx-auto">
          {/* Mobile Logo Visibility */}
          <div className="lg:hidden mb-12 flex flex-col items-center">
             <img src={LOGO_IMG} alt="Logo" className="h-24 drop-shadow-lg" onClick={() => setPage('home')} />
             <div className="h-1 w-20 bg-[#7D0A99] mt-4 rounded-full"></div>
          </div>
          
          <div className="mb-8">
            <h2 className="text-4xl font-black text-gray-900 mb-3 uppercase tracking-tighter">
              {isLogin ? 'Welcome Back' : 'Create Profile'}
            </h2>
            <p className="text-gray-500 font-medium">
              {isLogin ? 'Access your luxury archive and tracked orders.' : 'Begin your bespoke journey with Kojo Luxecraft.'}
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-xs font-bold uppercase tracking-widest">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <div className="space-y-2 group">
                <label className="text-[10px] font-black text-purple-300 uppercase tracking-widest block transition-colors group-focus-within:text-[#7D0A99]">Full Name</label>
                <input 
                  type="text" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-4 bg-white border-2 border-transparent focus:border-[#7D0A99] rounded-2xl shadow-sm outline-none transition-all text-lg font-bold text-black placeholder-gray-200"
                  placeholder="e.g. Kola Craft"
                />
              </div>
            )}
            <div className="space-y-2 group">
              <label className="text-[10px] font-black text-purple-300 uppercase tracking-widest block transition-colors group-focus-within:text-[#7D0A99]">Email Address</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-4 bg-white border-2 border-transparent focus:border-[#7D0A99] rounded-2xl shadow-sm outline-none transition-all text-lg font-bold text-black placeholder-gray-200"
                placeholder="artisan@luxecraft.com"
              />
            </div>
            <div className="space-y-2 group">
              <label className="text-[10px] font-black text-purple-300 uppercase tracking-widest block transition-colors group-focus-within:text-[#7D0A99]">Secret Key</label>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-4 bg-white border-2 border-transparent focus:border-[#7D0A99] rounded-2xl shadow-sm outline-none transition-all text-lg font-bold text-black placeholder-gray-200"
                placeholder="••••••••"
              />
            </div>

            {!isLogin && (
              <div className="space-y-2 group animate-fade-in">
                <label className="text-[10px] font-black text-purple-300 uppercase tracking-widest block transition-colors group-focus-within:text-[#7D0A99]">Confirm Secret Key</label>
                <input 
                  type="password" 
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-4 bg-white border-2 border-transparent focus:border-[#7D0A99] rounded-2xl shadow-sm outline-none transition-all text-lg font-bold text-black placeholder-gray-200"
                  placeholder="••••••••"
                />
              </div>
            )}

            <button 
              type="submit"
              className="w-full bg-[#7D0A99] text-white py-5 rounded-2xl font-black uppercase tracking-[0.2em] shadow-2xl hover:bg-[#6a0882] transition-all transform active:scale-[0.98] mt-4 text-sm"
            >
              {isLogin ? 'Unlock Portal' : 'Register Artisan'}
            </button>
          </form>

          <div className="mt-12 text-center">
            <button 
              onClick={() => {
                setIsLogin(!isLogin);
                setError('');
                setPassword('');
                setConfirmPassword('');
              }}
              className="text-sm font-black text-[#7D0A99] uppercase tracking-widest hover:underline"
            >
              {isLogin ? "Craft new account" : "Sign into existing profile"}
            </button>
          </div>

          <div className="mt-16 pt-10 border-t border-purple-100 flex justify-center gap-10">
            <span 
              onClick={() => setPage('privacy')}
              className="text-[10px] font-black text-gray-300 uppercase cursor-pointer hover:text-[#7D0A99] transition-colors tracking-widest"
            >
              Privacy
            </span>
            <span 
              onClick={() => setPage('terms')}
              className="text-[10px] font-black text-gray-300 uppercase cursor-pointer hover:text-[#7D0A99] transition-colors tracking-widest"
            >
              Terms
            </span>
            <span className="text-[10px] font-black text-gray-300 uppercase cursor-pointer hover:text-[#7D0A99] transition-colors tracking-widest">Support</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
