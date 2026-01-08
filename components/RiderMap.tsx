
import React, { useState, useEffect } from 'react';
import { Rider, RiderStatus, Order } from '../types';
import { MOCK_RIDERS, COLORS } from '../constants';

interface RiderMapProps {
  order: Order | null;
}

const RiderMap: React.FC<RiderMapProps> = ({ order }) => {
  const [riders, setRiders] = useState<Rider[]>(MOCK_RIDERS);
  const [selectedRider, setSelectedRider] = useState<Rider | null>(null);
  const [trackingStatus, setTrackingStatus] = useState<RiderStatus>(RiderStatus.AVAILABLE);

  // Simulation logic
  useEffect(() => {
    if (order && !selectedRider) {
      // Pick first available rider
      const rider = riders[0];
      setSelectedRider(rider);
      setTrackingStatus(RiderStatus.ON_THE_WAY_TO_PICKUP);
    }
  }, [order]);

  useEffect(() => {
    if (selectedRider && trackingStatus !== RiderStatus.COMPLETED) {
      const interval = setInterval(() => {
        setTrackingStatus(prev => {
          if (prev === RiderStatus.ON_THE_WAY_TO_PICKUP) return RiderStatus.PICKED_UP;
          if (prev === RiderStatus.PICKED_UP) return RiderStatus.DELIVERING;
          if (prev === RiderStatus.DELIVERING) return RiderStatus.COMPLETED;
          return prev;
        });
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [selectedRider]);

  return (
    <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col lg:flex-row h-[650px] border border-purple-50">
      {/* Simulation Map View */}
      <div className="flex-grow bg-[#FFF0F5]/50 relative overflow-hidden">
        {/* Abstract Map Background */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
           <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                  <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#7D0A99" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
           </svg>
        </div>

        {/* Landmarks */}
        <div className="absolute top-1/4 left-1/4 flex flex-col items-center">
            <div className="bg-white px-3 py-1.5 rounded-full shadow-xl text-[9px] font-black text-[#7D0A99] uppercase tracking-widest border border-purple-100">Oshodi Studio</div>
            <div className="w-5 h-5 bg-[#7D0A99] rounded-full border-4 border-white shadow-lg"></div>
        </div>

        <div className="absolute bottom-1/4 right-1/4 flex flex-col items-center">
            <div className="bg-white px-3 py-1.5 rounded-full shadow-xl text-[9px] font-black text-gray-500 uppercase tracking-widest border border-gray-100">Your Location</div>
            <div className="w-5 h-5 bg-pink-400 rounded-full border-4 border-white shadow-lg"></div>
        </div>

        {/* Rider Marker (Moving) */}
        {selectedRider && (
          <div 
            className={`absolute transition-all duration-1000 ease-in-out flex flex-col items-center`}
            style={{ 
                top: trackingStatus === RiderStatus.ON_THE_WAY_TO_PICKUP ? '15%' : 
                     trackingStatus === RiderStatus.PICKED_UP ? '28%' : 
                     trackingStatus === RiderStatus.DELIVERING ? '55%' : '72%',
                left: trackingStatus === RiderStatus.ON_THE_WAY_TO_PICKUP ? '15%' : 
                      trackingStatus === RiderStatus.PICKED_UP ? '28%' : 
                      trackingStatus === RiderStatus.DELIVERING ? '55%' : '72%'
            }}
          >
             <div className="bg-black text-white px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest mb-2 whitespace-nowrap shadow-2xl">
                KL Courier: {selectedRider.name}
             </div>
             <div className="bg-[#7D0A99] w-12 h-12 rounded-[18px] flex items-center justify-center border-4 border-white shadow-2xl animate-bounce">
                <span className="text-xl">🏍️</span>
             </div>
          </div>
        )}

        <div className="absolute top-6 right-6 bg-white/95 p-8 rounded-[32px] shadow-2xl max-w-xs backdrop-blur-md border border-purple-50">
           <h3 className="font-black text-gray-900 mb-6 border-b border-purple-50 pb-3 uppercase text-xs tracking-tighter">Live Journey</h3>
           <div className="space-y-5">
              {[
                { status: RiderStatus.ON_THE_WAY_TO_PICKUP, label: 'En Route to Studio' },
                { status: RiderStatus.PICKED_UP, label: 'Bag Secured & Inspected' },
                { status: RiderStatus.DELIVERING, label: 'Bespoke Delivery Active' },
                { status: RiderStatus.COMPLETED, label: 'Delivered with Care' }
              ].map((step, idx) => (
                <div key={idx} className="flex items-center gap-4">
                   <div className={`w-3.5 h-3.5 rounded-full transition-all ${trackingStatus === step.status ? 'bg-[#7D0A99] animate-ping scale-125' : 'bg-purple-100'}`}></div>
                   <span className={`text-xs font-bold transition-colors uppercase tracking-widest ${trackingStatus === step.status ? 'text-[#7D0A99]' : 'text-gray-300'}`}>{step.label}</span>
                </div>
              ))}
           </div>
        </div>
      </div>

      {/* Info Panel */}
      <div className="w-full lg:w-96 p-10 bg-white border-l border-purple-50 flex flex-col">
        <h2 className="text-2xl font-black mb-8 uppercase tracking-tighter">Artisan Courier</h2>
        {selectedRider ? (
          <div className="flex-grow flex flex-col">
            <div className="flex items-center gap-6 mb-10">
              <div className="relative">
                 <img src={`https://i.pravatar.cc/150?u=${selectedRider.id}`} alt="Rider" className="w-20 h-20 rounded-[28px] border-4 border-purple-50 shadow-lg object-cover" />
                 <div className="absolute -bottom-1 -right-1 bg-[#7D0A99] text-white p-1.5 rounded-full border-2 border-white">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" /></svg>
                 </div>
              </div>
              <div>
                <p className="font-black text-xl text-gray-900 leading-none">{selectedRider.name}</p>
                <p className="text-[10px] font-black text-purple-300 uppercase tracking-widest mt-2">Elite Logistics Partner</p>
                <div className="flex text-pink-400 text-[10px] mt-1">★★★★★</div>
              </div>
            </div>

            <div className="bg-purple-50 p-6 rounded-3xl mb-8 border border-purple-100/50 shadow-inner">
               <p className="text-[10px] text-purple-300 uppercase font-black tracking-widest mb-2">Real-time status</p>
               <p className="font-black text-[#7D0A99] uppercase text-sm tracking-tight">{trackingStatus}</p>
            </div>

            <div className="space-y-6 text-sm flex-grow">
               <div className="group">
                  <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest mb-1 group-hover:text-purple-300 transition-colors">Manifest Origin</p>
                  <p className="font-bold text-gray-800 leading-tight">{order?.items[0].sewerLocation.address}</p>
               </div>
               <div className="group">
                  <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest mb-1 group-hover:text-purple-300 transition-colors">Arrival Projection</p>
                  <p className="font-bold text-gray-800">Approx. 12 minutes</p>
               </div>
            </div>

            <button className="w-full mt-10 bg-black text-white py-5 rounded-2xl font-black uppercase tracking-[0.2em] shadow-2xl hover:bg-[#7D0A99] transition-all flex items-center justify-center gap-3 active:scale-95 text-xs">
               <span>Secure Channel Call</span>
            </button>
          </div>
        ) : (
          <div className="flex-grow flex flex-col items-center justify-center text-center px-6">
            <div className="w-16 h-16 bg-purple-50 rounded-full flex items-center justify-center text-2xl mb-6 animate-pulse">📦</div>
            <p className="text-gray-400 font-bold text-sm leading-relaxed">Securing an elite courier to manifest your artisan selection...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RiderMap;
