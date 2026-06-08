import React from 'react';
import { Link } from 'react-router-dom';

const Checkout = () => {
  return (
    <div className="min-h-screen bg-luxury-off-white py-24 px-6">
      <div className="max-w-2xl mx-auto">
        <header className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4 tracking-tight">Secure Acquisition</h2>
          <p className="text-gray-400 text-xs tracking-widest uppercase">Handling high-ticket transactions with absolute discretion</p>
        </header>
        
        <div className="bg-white p-12 shadow-sm">
          <div className="space-y-8">
            <div className="border-b border-gray-50 pb-8">
              <h3 className="text-xs tracking-[0.3em] font-bold uppercase mb-6">Contact Information</h3>
              <input 
                type="email" 
                className="w-full border-b border-gray-200 py-3 text-sm focus:border-black outline-none transition-colors" 
                placeholder="EMAIL ADDRESS" 
              />
            </div>

            <div className="border-b border-gray-50 pb-8">
              <h3 className="text-xs tracking-[0.3em] font-bold uppercase mb-6">Delivery Details</h3>
              <div className="grid grid-cols-2 gap-8">
                <input type="text" className="border-b border-gray-200 py-3 text-sm focus:border-black outline-none transition-colors" placeholder="FIRST NAME" />
                <input type="text" className="border-b border-gray-200 py-3 text-sm focus:border-black outline-none transition-colors" placeholder="LAST NAME" />
              </div>
              <input type="text" className="w-full border-b border-gray-200 py-3 mt-6 text-sm focus:border-black outline-none transition-colors" placeholder="ADDRESS" />
            </div>

            <button className="w-full bg-black text-white py-5 tracking-[0.3em] text-xs font-bold hover:bg-luxury-gold transition-all duration-500 uppercase mt-12">
              Proceed to Payment
            </button>

            <Link to="/catalog" className="block text-center text-[10px] tracking-widest text-gray-400 uppercase mt-8 hover:text-black transition-colors">
              Continue Browsing
            </Link>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-center space-x-12 grayscale opacity-30">
           {/* Mock icons for trust */}
           <span className="text-[10px] tracking-widest font-bold">STRIPE SECURE</span>
           <span className="text-[10px] tracking-widest font-bold">256-BIT ENCRYPTION</span>
           <span className="text-[10px] tracking-widest font-bold">WHITELOVE DELIVERY</span>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
