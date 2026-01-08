
import React from 'react';
import { useStore } from '../store';
import { LOGO_IMG } from '../constants';

const LocationPage: React.FC = () => {
  const { setPage } = useStore();

  const handleGetDirections = () => {
    const address = "51, Eyinogun street Oshodi lagos";
    const encodedAddress = encodeURIComponent(address);
    // Google Maps URL with destination parameter for directions
    const url = `https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const studioEmail = "favourkujore@gmail.com";
  const studioPhone = "+2349159694035";

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-fade-in">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-black text-gray-900 uppercase tracking-tighter mb-4">
          Visit Our <span className="text-[#7D0A99]">Shop</span>
        </h1>
        <p className="text-gray-500 max-w-2xl mx-auto font-medium">
          Experience the machine-sewing precision in person. Our headquarters is the heart of every Kojo Luxecraft creation.
        </p>
      </div>

      <div className="bg-white rounded-[40px] shadow-3xl overflow-hidden border border-purple-50 flex flex-col lg:flex-row min-h-[600px]">
        {/* Map Simulation focused on Studio */}
        <div className="flex-grow bg-[#FFF0F5]/30 relative min-h-[400px]">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid-location" width="80" height="80" patternUnits="userSpaceOnUse">
                  <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#7D0A99" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid-location)" />
            </svg>
          </div>

          {/* Studio Pulse Marker */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-[#7D0A99] rounded-full animate-ping opacity-20 scale-150"></div>
              <div className="relative bg-white p-4 rounded-[24px] shadow-2xl border-2 border-[#7D0A99] flex flex-col items-center">
                <img src={LOGO_IMG} alt="Logo" className="h-12 w-auto mb-2" />
                <div className="bg-[#7D0A99] text-white text-[8px] font-black uppercase px-3 py-1 rounded-full tracking-widest">
                  HQ & STUDIO
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-8 left-8 right-8 md:right-auto md:w-80 bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-2xl border border-purple-50">
             <h3 className="font-black text-[#7D0A99] uppercase text-xs tracking-[0.2em] mb-3">Address</h3>
             <p className="text-gray-900 font-bold leading-relaxed mb-4">
               51, Eyinogun street Oshodi lagos
             </p>
             <div className="flex gap-3">
               <button 
                onClick={handleGetDirections}
                className="flex-grow bg-[#7D0A99] text-white py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#6a0882] transition-all active:scale-95 shadow-lg"
               >
                 Get Directions
               </button>
             </div>
          </div>
        </div>

        {/* Details Panel */}
        <div className="w-full lg:w-[450px] p-10 lg:p-16 flex flex-col justify-center bg-gray-50/50">
          <div className="space-y-10">
            <div>
              <label className="text-[10px] font-black text-purple-300 uppercase tracking-[0.3em] block mb-4">Operational Hours</label>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-500 font-bold uppercase tracking-widest">Mon - Fri</span>
                  <span className="text-gray-900 font-black">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-500 font-bold uppercase tracking-widest">Saturday</span>
                  <span className="text-gray-900 font-black">10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between items-center text-sm text-red-400">
                  <span className="font-bold uppercase tracking-widest">Sunday</span>
                  <span className="font-black">Closed</span>
                </div>
              </div>
            </div>

            <div className="border-t border-purple-100 pt-10">
              <label className="text-[10px] font-black text-purple-300 uppercase tracking-[0.3em] block mb-4">Studio Contact</label>
              <a 
                href={`tel:${studioPhone}`}
                className="flex items-center gap-4 mb-4 group transition-all"
              >
                <div className="w-10 h-10 bg-purple-100 group-hover:bg-[#7D0A99] group-hover:text-white rounded-full flex items-center justify-center text-xl transition-colors">📞</div>
                <div>
                   <p className="text-xs text-gray-400 font-bold uppercase tracking-widest group-hover:text-[#7D0A99] transition-colors">Phone</p>
                   <p className="text-sm font-black text-gray-900 group-hover:text-[#7D0A99] transition-colors">{studioPhone}</p>
                </div>
              </a>
              <a 
                href={`mailto:${studioEmail}`}
                className="flex items-center gap-4 group transition-all"
              >
                <div className="w-10 h-10 bg-purple-100 group-hover:bg-[#7D0A99] group-hover:text-white rounded-full flex items-center justify-center text-xl transition-colors">✉️</div>
                <div>
                   <p className="text-xs text-gray-400 font-bold uppercase tracking-widest group-hover:text-[#7D0A99] transition-colors">Email</p>
                   <p className="text-sm font-black text-gray-900 group-hover:text-[#7D0A99] transition-colors break-all md:break-normal">{studioEmail}</p>
                </div>
              </a>
            </div>

            <button 
              onClick={() => setPage('home')}
              className="w-full bg-black text-white py-5 rounded-2xl font-black uppercase tracking-[0.2em] shadow-xl hover:bg-[#7D0A99] transition-all active:scale-95 text-xs"
            >
              Return to Catalog
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationPage;
