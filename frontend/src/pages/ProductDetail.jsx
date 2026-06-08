import React from 'react';

const ProductDetail = () => {
  return (
    <div className="min-h-screen bg-white py-20 px-4">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="h-96 bg-gray-100"></div>
        <div>
          <h1 className="text-4xl font-bold mb-4">Luxe Item One</h1>
          <p className="text-2xl text-luxury-gold mb-6">$1,200</p>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Meticulously crafted with the finest materials. This item represents the pinnacle of modern design and utility. Experience the difference of true craftsmanship.
          </p>
          <button className="w-full bg-black text-white py-4 tracking-widest hover:bg-luxury-gold transition-colors">
            ACQUIRE NOW
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
