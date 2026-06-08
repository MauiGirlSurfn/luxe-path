import React from 'react';

const Checkout = () => {
  return (
    <div className="min-h-screen bg-luxury-off-white py-20 px-4 text-center">
      <h2 className="text-3xl font-bold mb-8">Secure Checkout</h2>
      <div className="max-w-md mx-auto bg-white p-8 shadow-sm">
        <p className="text-gray-500 mb-6 italic">Handling high-ticket transactions with absolute security.</p>
        {/* Simple Form Placeholder */}
        <div className="space-y-4 text-left">
          <div>
            <label className="block text-sm font-semibold mb-1">Email Address</label>
            <input type="email" className="w-full border-gray-200 p-2" placeholder="luxury@buyer.com" />
          </div>
          <button className="w-full bg-black text-white py-3 tracking-widest mt-6">
            CONTINUE TO PAYMENT
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
