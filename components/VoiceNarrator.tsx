
import React, { useEffect, useRef } from 'react';
import { useStore } from '../store';
import { geminiService } from '../services/gemini';
import { playAudio, pauseAudio, resumeAudio, stopAudio } from '../utils/audio';

const VoiceNarrator: React.FC = () => {
  const { page, voiceEnabled, setIsSpeaking, isSpeaking, isPaused, setIsPaused, selectedProduct, cart } = useStore();
  const lastNarratedPage = useRef<string | null>(null);

  useEffect(() => {
    const narrate = async () => {
      if (!voiceEnabled) {
        stopAudio();
        setIsPaused(false);
        return;
      }

      const currentPageKey = page + (selectedProduct?.id || '');
      if (lastNarratedPage.current === currentPageKey) return;

      setIsSpeaking(true);
      setIsPaused(false);
      try {
        let context = '';
        if (page === 'home') {
          context = 'Main catalog. We have backpacks, handbags, and travel gear available for purchase.';
        } else if (page === 'details' && selectedProduct) {
          context = `Product detail page for ${selectedProduct.name}. Material: ${selectedProduct.material}. Price: ${selectedProduct.price} Naira. Description: ${selectedProduct.description}`;
        } else if (page === 'cart') {
          context = `Shopping cart. You have ${cart.length} items. Total is ${cart.reduce((s, i) => s + i.price * i.quantity, 0)} Naira.`;
        } else if (page === 'checkout') {
          context = 'Secure checkout. Please enter your shipping details and choose a payment method.';
        } else if (page === 'terms') {
          context = 'Terms and Conditions page. Outlining the rules and regulations for using Jojo Luxecraft.';
        } else if (page === 'privacy') {
          context = 'Privacy Policy page. Explaining how we handle your personal data.';
        }

        const narrationText = await geminiService.getPageNarration(page, context);
        if (narrationText) {
          const audioBase64 = await geminiService.generateSpeech(narrationText);
          if (audioBase64) {
            await playAudio(audioBase64);
          }
        }
        lastNarratedPage.current = currentPageKey;
      } catch (e) {
        console.error("Narration failed", e);
      } finally {
        setIsSpeaking(false);
      }
    };

    narrate();
  }, [page, voiceEnabled, selectedProduct?.id]);

  const handleTogglePause = async () => {
    if (isPaused) {
      await resumeAudio();
      setIsPaused(false);
    } else {
      await pauseAudio();
      setIsPaused(true);
    }
  };

  if (!voiceEnabled) return null;

  return (
    <div className="fixed top-24 left-6 z-[60] animate-fade-in flex flex-col gap-2">
      <div 
        className={`bg-black text-white px-5 py-3 rounded-[24px] shadow-2xl flex items-center gap-4 border-2 transition-all cursor-pointer pointer-events-auto ${isSpeaking ? 'border-[#7D0A99] scale-105' : 'border-gray-800 scale-100 opacity-90'} ${isPaused ? 'border-yellow-500' : ''}`}
        onClick={handleTogglePause}
      >
        <div className="flex gap-1 h-4 items-center">
          {[1, 2, 3, 4, 5].map(i => (
            <div 
              key={i} 
              className={`w-1 bg-[#7D0A99] rounded-full transition-all ${isSpeaking && !isPaused ? 'animate-bounce' : 'h-1 bg-gray-600'}`}
              style={{ 
                animationDelay: `${i * 0.1}s`, 
                height: isSpeaking && !isPaused ? '100%' : '20%',
                backgroundColor: isPaused ? '#EAB308' : '#7D0A99'
              }}
            ></div>
          ))}
        </div>
        
        <div className="flex flex-col">
          <span className="text-[10px] font-black uppercase tracking-widest leading-none mb-1">
            {isSpeaking ? (isPaused ? 'Narration Paused' : 'AI Narrating...') : 'Voice Guide Ready'}
          </span>
          <span className="text-[8px] font-bold text-gray-400 uppercase tracking-tighter">
            {isPaused ? 'Click to Resume' : 'Click to Pause'}
          </span>
        </div>

        <div className="bg-white/10 p-2 rounded-full ml-2">
          {isPaused ? (
            <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
          ) : (
            <svg className="w-4 h-4 text-[#7D0A99]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
          )}
        </div>
      </div>
    </div>
  );
};

export default VoiceNarrator;
