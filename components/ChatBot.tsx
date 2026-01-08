
import React, { useState, useRef, useEffect } from 'react';
import { geminiService } from '../services/gemini';
import { LOGO_IMG } from '../constants';

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: 'Welcome to Kojo Luxecraft. I am your concierge artisan AI. How may I assist you with your luxury bag curation today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const response = await geminiService.getProductRecommendation(userMsg);
      setMessages(prev => [...prev, { role: 'bot', text: response || 'Our studio records are momentarily unavailable. Please try again.' }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'bot', text: 'Encountered a design flaw. Please verify your connection to the studio.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[60]">
      {isOpen ? (
        <div className="bg-white w-85 md:w-[420px] h-[600px] rounded-[40px] shadow-3xl border border-purple-50 flex flex-col overflow-hidden animate-slide-up">
          {/* Header */}
          <div className="bg-[#7D0A99] p-6 text-white flex justify-between items-center shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-2 opacity-10 pointer-events-none">
               <img src={LOGO_IMG} className="h-16 brightness-0 invert" alt="" />
            </div>
            <div className="flex items-center gap-4 relative z-10">
               <div className="bg-white/20 p-2 rounded-2xl shadow-inner backdrop-blur-md">✨</div>
               <div>
                  <span className="font-black uppercase tracking-widest text-sm">Concierge AI</span>
                  <p className="text-[10px] font-bold opacity-60 uppercase tracking-tighter">Artisan Knowledge Base</p>
               </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 rounded-2xl p-2 transition-colors relative z-10">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-grow p-6 overflow-y-auto space-y-6 bg-gradient-to-b from-purple-50/20 to-white">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-5 rounded-[28px] text-sm font-medium leading-relaxed ${
                  m.role === 'user' 
                  ? 'bg-[#7D0A99] text-white rounded-br-none shadow-xl' 
                  : 'bg-white text-gray-800 rounded-bl-none shadow-lg border border-purple-50'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
               <div className="flex justify-start">
                  <div className="bg-white p-5 rounded-[28px] rounded-bl-none shadow-lg border border-purple-50 flex gap-1.5">
                     <div className="w-2 h-2 bg-purple-200 rounded-full animate-bounce"></div>
                     <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce delay-100"></div>
                     <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce delay-200"></div>
                  </div>
               </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-6 border-t border-purple-50 bg-white">
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="Ask our expert about bag finishes..."
                className="flex-grow px-5 py-4 text-sm bg-purple-50/30 border-2 border-transparent focus:border-[#7D0A99] focus:bg-white rounded-2xl outline-none transition-all font-medium placeholder-purple-200"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && handleSend()}
              />
              <button 
                onClick={handleSend}
                className="bg-[#7D0A99] text-white p-4 rounded-2xl hover:bg-[#6a0882] shadow-xl transition-all active:scale-90"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-[#7D0A99] w-20 h-20 rounded-[30px] shadow-3xl flex items-center justify-center text-white text-3xl hover:scale-110 transition-transform active:scale-90 group relative border-4 border-white"
        >
          <span className="group-hover:rotate-12 transition-transform">✨</span>
          <span className="absolute -top-12 right-0 bg-white text-[#7D0A99] text-[10px] font-black py-2 px-5 rounded-full shadow-2xl border border-purple-50 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap uppercase tracking-widest">Consult Artisan AI</span>
        </button>
      )}
    </div>
  );
};

export default ChatBot;
