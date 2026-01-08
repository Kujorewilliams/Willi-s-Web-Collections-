
import React, { useEffect, useState } from 'react';
import { useStore } from './store';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import CartPage from './pages/CartPage';
import TrackingPage from './pages/TrackingPage';
import AuthPage from './pages/AuthPage';
import AccountPage from './pages/AccountPage';
import GalleryPage from './pages/GalleryPage';
import LocationPage from './pages/LocationPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';
import ChatBot from './components/ChatBot';
import VoiceNarrator from './components/VoiceNarrator';

const App: React.FC = () => {
  const { page, isLoggedIn } = useStore();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsReady(true), 200);
    return () => clearTimeout(timer);
  }, []);

  if (!isReady) {
    return (
      <div className="fixed inset-0 bg-white flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#7D0A99] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!isLoggedIn) return <AuthPage />;

  const renderPage = () => {
    switch (page) {
      case 'home': return <HomePage />;
      case 'details': return <ProductDetailsPage />;
      case 'cart': return <CartPage />;
      case 'tracking': return <TrackingPage />;
      case 'account': return <AccountPage />;
      case 'gallery': return <GalleryPage />;
      case 'location': return <LocationPage />;
      case 'privacy': return <PrivacyPolicyPage />;
      case 'terms': return <TermsPage />;
      default: return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white overflow-x-hidden">
      <Header />
      <VoiceNarrator />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <footer className="bg-[#1a1a1a] text-white py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-20">
          <div className="space-y-8">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-gray-500">The Studio</h4>
            <p className="text-gray-400 leading-relaxed font-medium">51, Eyinogun street Oshodi lagos. <br />The heart of handmade precision.</p>
            <a href="mailto:favourkujore@gmail.com" className="text-luxe-purple font-bold hover:underline">favourkujore@gmail.com</a>
          </div>
          <div className="space-y-8">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-gray-500">Navigation</h4>
            <ul className="space-y-4 text-sm font-bold text-gray-300 uppercase tracking-widest">
              <li onClick={() => useStore.getState().setPage('gallery')} className="hover:text-luxe-purple cursor-pointer transition-colors">Archive</li>
              <li className="hover:text-luxe-purple cursor-pointer transition-colors">Lookbook</li>
              <li onClick={() => useStore.getState().setPage('privacy')} className="hover:text-luxe-purple cursor-pointer transition-colors">Privacy</li>
            </ul>
          </div>
          <div className="space-y-8">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-gray-500">Manifesto</h4>
            <p className="text-gray-500 text-xs leading-relaxed">We believe luxury is a result of focus. One stitch at a time, one bag at a time, guided by the precision of the machine and the soul of the artisan.</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 text-center">
           <p className="text-[9px] font-bold text-gray-600 uppercase tracking-[0.5em]">© 2024 Kojo Luxecraft • Oshodi Heritage</p>
        </div>
      </footer>
      <ChatBot />
    </div>
  );
};

export default App;
