
import React from 'react';
import { useStore } from '../store';

const CheckoutPage: React.FC = () => {
  const { cart, checkout, setPage } = useStore();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-8">Checkout</h1>
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-grow space-y-6">
          {/* Shipping Info */}
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-lg font-bold mb-4">1. Shipping Information</h2>
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="Full Name" className="p-3 border rounded col-span-2 md:col-span-1" />
              <input type="text" placeholder="Phone Number" className="p-3 border rounded col-span-2 md:col-span-1" />
              <input type="text" placeholder="Street Address" className="p-3 border rounded col-span-2" />
              <input type="text" placeholder="City" className="p-3 border rounded" />
              <select className="p-3 border rounded">
                <option>Lagos State</option>
                <option>Abuja FCT</option>
                <option>Rivers State</option>
              </select>
            </div>
          </div>

          {/* Payment Info */}
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-lg font-bold mb-4">2. Payment Method</h2>
            <div className="space-y-4">
               <label className="flex items-center gap-3 p-4 border rounded cursor-pointer hover:bg-orange-50 transition-colors">
                  <input type="radio" name="payment" defaultChecked className="text-orange-600" />
                  <div>
                    <p className="font-bold">Pay with Card / Transfer</p>
                    <p className="text-xs text-gray-500">Secure payments via Paystack</p>
                  </div>
               </label>
               <label className="flex items-center gap-3 p-4 border rounded cursor-pointer hover:bg-orange-50 transition-colors">
                  <input type="radio" name="payment" className="text-orange-600" />
                  <div>
                    <p className="font-bold">Pay on Delivery</p>
                    <p className="text-xs text-gray-500">Only available within Lagos</p>
                  </div>
               </label>
            </div>
          </div>

          {/* Review Items */}
          <div className="bg-white p-6 rounded-lg shadow-sm">
             <h2 className="text-lg font-bold mb-4">3. Review Items ({cart.length})</h2>
             <div className="space-y-4">
               {cart.map(item => (
                 <div key={item.id} className="flex justify-between items-center text-sm border-b pb-2">
                    <span className="text-gray-700">{item.name} x {item.quantity}</span>
                    <span className="font-bold">₦{(item.price * item.quantity).toLocaleString()}</span>
                 </div>
               ))}
             </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-96">
           <div className="bg-white p-6 rounded-lg shadow-md border sticky top-32">
              <h2 className="text-lg font-bold mb-4">Order Summary</h2>
              <div className="space-y-2 text-sm mb-4">
                 <div className="flex justify-between">
                    <span className="text-gray-500">Items total</span>
                    <span>₦{total.toLocaleString()}</span>
                 </div>
                 <div className="flex justify-between">
                    <span className="text-gray-500">Delivery fees</span>
                    <span className="text-green-600 font-bold">FREE</span>
                 </div>
              </div>
              <div className="flex justify-between text-2xl font-bold pt-4 border-t mb-6">
                 <span>Total</span>
                 <span className="text-[#f68b1e]">₦{total.toLocaleString()}</span>
              </div>
              <button 
                onClick={checkout}
                className="w-full bg-[#f68b1e] text-white py-4 rounded font-bold uppercase shadow-lg hover:bg-[#e67a0d] transition-all"
              >
                Confirm Order
              </button>
              <p className="text-[10px] text-gray-400 mt-4 text-center">
                 By clicking "Confirm Order" you agree to our Terms and Conditions.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
