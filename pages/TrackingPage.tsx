
import React from 'react';
import { useStore } from '../store';
import RiderMap from '../components/RiderMap';

const TrackingPage: React.FC = () => {
  const { activeOrder, setPage } = useStore();

  if (!activeOrder) {
    return (
       <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h2 className="text-2xl font-bold mb-4">No active delivery found.</h2>
          <button onClick={() => setPage('home')} className="bg-[#f68b1e] text-white px-8 py-3 rounded">Return Home</button>
       </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <div>
           <h1 className="text-2xl font-bold text-gray-900">Track Your Order</h1>
           <p className="text-gray-500 text-sm">Order ID: {activeOrder.id}</p>
        </div>
        <button 
          onClick={() => setPage('home')}
          className="text-[#f68b1e] text-sm font-bold flex items-center hover:underline"
        >
          ← Back to Shop
        </button>
      </div>

      <div className="space-y-8">
        {/* Map Simulation */}
        <RiderMap order={activeOrder} />

        {/* Order Items Summary */}
        <div className="bg-white p-8 rounded-xl shadow-sm border">
           <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
              <span className="text-2xl">📦</span> Your Package Details
           </h2>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                 {activeOrder.items.map(item => (
                    <div key={item.id} className="flex gap-4 items-center p-2 rounded-lg hover:bg-gray-50 transition-colors">
                       <img src={item.images[0]} alt="" className="w-16 h-16 object-cover rounded border" />
                       <div>
                          <p className="font-bold text-gray-800">{item.name}</p>
                          <p className="text-sm text-gray-400">Qty: {item.quantity} • {item.material}</p>
                       </div>
                    </div>
                 ))}
              </div>
              <div className="bg-orange-50 p-6 rounded-xl border border-orange-100 self-start">
                  <h3 className="font-bold text-orange-800 mb-2">Delivery Note</h3>
                  <p className="text-sm text-orange-700 leading-relaxed">
                     Your rider has been dispatched to the sewer's location. 
                     They will verify the bag quality and machine stitching before heading to your address.
                  </p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default TrackingPage;
