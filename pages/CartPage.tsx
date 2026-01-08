
import React from 'react';
import { useStore } from '../store';

const CartPage: React.FC = () => {
  const { cart, removeFromCart, updateCartQuantity, setPage } = useStore();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="mb-6 inline-block p-10 bg-gray-50 rounded-full text-6xl">🛒</div>
        <h2 className="text-2xl font-bold mb-2">Your cart is empty!</h2>
        <p className="text-gray-500 mb-8">Browse our category and discover our best handmade bags!</p>
        <button 
          onClick={() => setPage('home')}
          className="bg-[#f68b1e] text-white px-10 py-3 rounded font-bold uppercase"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-8">Cart ({cart.length})</h1>
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="flex-grow space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-lg shadow-sm flex gap-4 border border-transparent hover:border-gray-200 transition-colors">
              <img src={item.images[0]} alt={item.name} className="w-24 h-24 object-cover rounded-lg bg-gray-50" />
              <div className="flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">{item.name}</h3>
                  <p className="text-xs text-orange-600 font-bold uppercase">{item.category}</p>
                  <p className="text-xs text-gray-400 mt-1">Sewer: Ikeja Studio</p>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-xs text-[#f68b1e] font-bold uppercase hover:bg-orange-50 px-2 py-1 rounded"
                  >
                    Remove Item
                  </button>
                  <div className="flex items-center border rounded">
                    <button 
                      onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                      className="px-3 py-1 hover:bg-gray-100 font-bold"
                    >
                      -
                    </button>
                    <span className="px-4 py-1 text-sm font-bold border-x">{item.quantity}</span>
                    <button 
                      onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                      className="px-3 py-1 hover:bg-gray-100 font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-lg">₦{(item.price * item.quantity).toLocaleString()}</p>
                <p className="text-xs text-gray-400">₦{item.price.toLocaleString()} x {item.quantity}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="w-full lg:w-96">
          <div className="bg-white p-6 rounded-lg shadow-sm border space-y-4 sticky top-32">
            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest border-b pb-2">Cart Summary</h2>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span className="font-bold">₦{total.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
               <span className="text-gray-500">Shipping</span>
               <span className="text-green-600 font-bold">FREE</span>
            </div>
            <div className="flex justify-between text-xl font-bold pt-4 border-t">
              <span>Total</span>
              <span className="text-[#f68b1e]">₦{total.toLocaleString()}</span>
            </div>
            <p className="text-[10px] text-gray-400 text-center italic">Local taxes and rider fees included in final amount</p>
            <button 
              onClick={() => setPage('checkout')}
              className="w-full bg-[#f68b1e] text-white py-4 rounded font-bold uppercase tracking-widest shadow-md hover:bg-[#e67a0d]"
            >
              Checkout (₦{total.toLocaleString()})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
