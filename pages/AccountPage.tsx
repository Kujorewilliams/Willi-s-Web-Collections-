
import React, { useState } from 'react';
import { useStore } from '../store';
import { LOGO_IMG } from '../constants';

const AccountPage: React.FC = () => {
  const { user, orders, logout, setPage, setActiveOrder } = useStore();
  const [showContactModal, setShowContactModal] = useState(false);

  if (!user) return null;

  const studioPhone = "+2349159694035";
  const studioEmail = "favourkujore@gmail.com";
  const whatsappMsg = encodeURIComponent("Hello Kojo Luxecraft, I am interested in your luxury bags.");

  const contactOptions = [
    {
      name: 'WhatsApp',
      description: 'Chat with an artisan',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .018 5.393 0 12.03c0 2.12.554 4.189 1.605 6.006L0 24l6.117-1.605a11.803 11.803 0 005.925 1.586h.005c6.632 0 12.028-5.391 12.03-12.024 0-3.217-1.252-6.241-3.53-8.514z"/>
        </svg>
      ),
      link: `https://wa.me/${studioPhone.replace('+', '')}?text=${whatsappMsg}`,
      color: 'bg-[#25D366]',
      hover: 'hover:shadow-[#25D366]/20'
    },
    {
      name: 'Direct Call',
      description: 'Immediate assistance',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      link: `tel:${studioPhone}`,
      color: 'bg-[#7D0A99]',
      hover: 'hover:shadow-purple-200'
    },
    {
      name: 'Email Studio',
      description: 'Official inquiries',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      link: `mailto:${studioEmail}`,
      color: 'bg-black',
      hover: 'hover:shadow-black/20'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar */}
        <aside className="w-full md:w-80 space-y-6">
          <div className="bg-white p-10 rounded-[50px] shadow-3xl border border-purple-50 text-center relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-purple-200 via-[#7D0A99] to-purple-200"></div>
            
            {/* BRAND IMAGE IN PROFILE */}
            <div className="w-44 h-44 rounded-full mx-auto mb-8 flex items-center justify-center border-8 border-purple-50 shadow-2xl overflow-hidden bg-white transform transition-transform group-hover:scale-105 duration-500 ring-4 ring-[#7D0A99]/20">
              <img 
                src={LOGO_IMG} 
                alt="Kojo Luxecraft Site Profile" 
                className="w-full h-full object-cover" 
                loading="eager"
              />
            </div>

            <div className="space-y-1">
              <h2 className="font-black text-2xl text-gray-900 leading-tight tracking-tighter uppercase">{user.name}</h2>
              <div className="inline-flex items-center gap-2 bg-[#7D0A99] text-white px-4 py-1.5 rounded-full shadow-lg">
                <span className="text-sm">✨</span>
                <p className="text-[9px] font-black uppercase tracking-[0.2em]">Elite Artisan Tier</p>
              </div>
            </div>

            <p className="text-[10px] text-gray-400 font-bold mt-6 mb-8 uppercase tracking-widest">{user.email}</p>
            
            <button 
              onClick={logout}
              className="w-full py-4 text-[10px] font-black text-red-500 hover:bg-red-50 rounded-2xl transition-all border-2 border-red-50 uppercase tracking-widest active:scale-95"
            >
              Terminate Session
            </button>
          </div>

          <nav className="bg-white rounded-[40px] shadow-xl border border-purple-50 overflow-hidden">
             {[
               { name: 'My Order History', icon: '📦' },
               { name: 'Artisan Profile', icon: '👤' },
               { name: 'Curation Gallery', icon: '🎨' },
               { name: 'KL Rewards', icon: '✨' }
             ].map((item, idx) => (
               <button 
                key={item.name}
                className={`w-full text-left px-10 py-6 text-[10px] font-black uppercase tracking-[0.2em] transition-all border-b border-purple-50 last:border-0 ${idx === 0 ? 'bg-purple-50 text-[#7D0A99] border-l-8 border-l-[#7D0A99]' : 'text-gray-400 hover:bg-purple-50/50 hover:text-[#7D0A99]'}`}
               >
                 <span className="mr-4 text-lg">{item.icon}</span>
                 {item.name}
               </button>
             ))}
          </nav>
        </aside>

        {/* Main Dashboard */}
        <div className="flex-grow space-y-10">
           {/* Summary Cards */}
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-black text-white p-8 rounded-[48px] shadow-2xl relative overflow-hidden group border border-white/10">
                 <h3 className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40 mb-2">Heritage Pieces</h3>
                 <p className="text-5xl font-black">{orders.length}</p>
                 <div className="absolute -bottom-4 -right-4 text-9xl opacity-10 group-hover:scale-110 transition-transform rotate-12 pointer-events-none">👜</div>
              </div>
              <div className="bg-white p-8 rounded-[48px] shadow-sm border border-purple-50 relative overflow-hidden group">
                 <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#7D0A99]/40 mb-2">Artisan Credits</h3>
                 <p className="text-5xl font-black text-gray-900">2,450</p>
                 <div className="absolute -bottom-4 -right-4 text-9xl opacity-5 group-hover:scale-110 transition-transform -rotate-12 pointer-events-none">✨</div>
              </div>
              <div className="bg-[#FFF0F5] p-8 rounded-[48px] shadow-sm border border-purple-100 relative overflow-hidden group cursor-pointer" onClick={() => setShowContactModal(true)}>
                 <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#7D0A99] mb-2">Studio Concierge</h3>
                 <p className="text-5xl font-black text-[#7D0A99]">ACTIVE</p>
                 <div className="absolute -bottom-4 -right-4 text-9xl opacity-20 group-hover:scale-110 transition-transform pointer-events-none">📞</div>
              </div>
           </div>

           {/* Recent Orders */}
           <section className="bg-white rounded-[60px] shadow-sm border border-purple-50 overflow-hidden">
              <div className="p-10 border-b border-purple-50 flex justify-between items-center bg-gray-50/20">
                 <div className="flex items-center gap-4">
                    <img src={LOGO_IMG} className="h-8 opacity-20" alt="" />
                    <h3 className="font-black text-gray-900 uppercase tracking-[0.2em] text-xs">Order Manifest</h3>
                 </div>
                 <button className="text-[10px] font-black text-[#7D0A99] uppercase tracking-widest hover:underline">Full Archive</button>
              </div>
              
              {orders.length > 0 ? (
                <div className="divide-y divide-purple-50">
                   {orders.map(order => (
                     <div key={order.id} className="p-10 hover:bg-purple-50/10 transition-all flex flex-col md:flex-row md:items-center justify-between gap-8">
                        <div className="flex items-center gap-8">
                           <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-4xl shadow-inner border border-purple-50">📦</div>
                           <div>
                              <p className="font-black text-gray-900 uppercase tracking-tighter text-xl">Batch #{order.id.split('-')[1]}</p>
                              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1.5">{order.date} • {order.items.length} Custom Units</p>
                           </div>
                        </div>
                        <div className="flex items-center gap-10">
                           <div className="text-right">
                              <p className="font-black text-gray-900 text-2xl">₦{order.total.toLocaleString()}</p>
                              <p className="text-[9px] font-black uppercase tracking-[0.2em] px-4 py-1.5 rounded-full bg-[#7D0A99] text-white inline-block mt-3 shadow-xl shadow-purple-100">
                                {order.status}
                              </p>
                           </div>
                           <button 
                            onClick={() => { setActiveOrder(order); setPage('tracking'); }}
                            className="bg-black text-white px-10 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-[#7D0A99] transition-all active:scale-95 shadow-2xl"
                           >
                             Track Journey
                           </button>
                        </div>
                     </div>
                   ))}
                </div>
              ) : (
                <div className="p-32 text-center">
                   <div className="text-8xl mb-8 opacity-10">🧵</div>
                   <p className="text-gray-400 font-bold text-sm uppercase tracking-[0.3em] italic">Awaiting your first artisan curation</p>
                   <button 
                    onClick={() => setPage('home')}
                    className="mt-10 bg-purple-50 text-[#7D0A99] px-12 py-4 rounded-full font-black uppercase tracking-[0.2em] hover:bg-purple-100 transition-all text-xs shadow-lg"
                   >
                     Explore Heritage Line
                   </button>
                </div>
              )}
           </section>

           {/* Contact Section Trigger */}
           <section className="bg-[#7D0A99] rounded-[70px] p-20 text-white shadow-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-16 opacity-10 group-hover:rotate-12 group-hover:scale-110 transition-transform duration-1000">
                 <img src={LOGO_IMG} className="w-96 h-auto brightness-0 invert" alt="" />
              </div>
              <div className="relative z-10">
                <h3 className="text-6xl font-black uppercase tracking-tighter mb-8 leading-none">Need <br /> Artisan <br /> Support?</h3>
                <p className="text-purple-100 mb-12 max-w-sm font-medium text-xl opacity-80 leading-relaxed">Our master designers in Oshodi are on standby for repairs, custom manifests, or shipping updates.</p>
                <button 
                  onClick={() => setShowContactModal(true)}
                  className="bg-white text-[#7D0A99] px-16 py-6 rounded-[24px] font-black uppercase tracking-[0.4em] text-[10px] shadow-3xl hover:bg-[#FFF0F5] hover:scale-105 active:scale-95 transition-all"
                >
                  Contact Studio Lead
                </button>
              </div>
           </section>
        </div>
      </div>

      {/* Contact Modal */}
      {showContactModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-md animate-fade-in"
            onClick={() => setShowContactModal(false)}
          ></div>
          
          <div className="bg-white w-full max-w-xl rounded-[60px] overflow-hidden shadow-3xl relative z-10 animate-slide-up border border-purple-50">
            {/* Modal Header */}
            <div className="bg-[#7D0A99] p-12 text-white relative">
              <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                 <img src={LOGO_IMG} className="h-32 brightness-0 invert" alt="" />
              </div>
              <button 
                onClick={() => setShowContactModal(false)}
                className="absolute top-10 right-10 text-white/50 hover:text-white transition-colors"
              >
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
              <h3 className="text-4xl font-black uppercase tracking-tighter mb-3">Direct Studio Access</h3>
              <p className="text-purple-100/60 text-xs font-black uppercase tracking-[0.4em]">Elite Client Concierge</p>
            </div>

            {/* Modal Body */}
            <div className="p-12 space-y-8 bg-gradient-to-b from-purple-50/30 to-white">
              {contactOptions.map((opt) => (
                <a 
                  key={opt.name}
                  href={opt.link}
                  target={opt.name === 'Email Us' ? '_self' : '_blank'}
                  rel="noopener noreferrer"
                  className={`flex items-center gap-8 p-8 rounded-[36px] bg-white border-2 border-transparent hover:border-purple-100 transition-all group ${opt.hover} hover:shadow-2xl shadow-sm`}
                >
                  <div className={`${opt.color} text-white p-5 rounded-3xl shadow-xl transition-transform group-hover:scale-110 group-hover:rotate-3`}>
                    {opt.icon}
                  </div>
                  <div className="flex-grow">
                    <p className="font-black text-gray-900 uppercase tracking-[0.2em] text-sm">{opt.name}</p>
                    <p className="text-[10px] text-gray-400 font-black uppercase mt-1 tracking-widest">{opt.description}</p>
                  </div>
                  <div className="text-gray-100 group-hover:text-[#7D0A99] transition-colors">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7"></path></svg>
                  </div>
                </a>
              ))}
            </div>

            {/* Modal Footer */}
            <div className="bg-gray-50 p-10 text-center">
              <p className="text-[10px] font-black text-purple-200 uppercase tracking-[0.5em]">
                Kojo Luxecraft Studio HQ • Oshodi, Lagos
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountPage;
