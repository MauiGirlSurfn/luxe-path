import React from 'react';

const Catalog = () => {
  return (
    <div className="min-h-screen bg-luxury-off-white py-12 px-4">
      <h2 className="text-4xl font-bold text-center mb-12">The Collection</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {/* Placeholder for products */}
        <div className="bg-white border border-gray-100 p-6 text-center">
          <div className="h-64 bg-gray-200 mb-4"></div>
          <h3 className="text-lg font-bold">Luxe Item One</h3>
          <p className="text-luxury-gold font-semibold">$1,200</p>
        </div>
        <div className="bg-white border border-gray-100 p-6 text-center">
          <div className="h-64 bg-gray-200 mb-4"></div>
          <h3 className="text-lg font-bold">Premium Gadget</h3>
          <p className="text-luxury-gold font-semibold">$850</p>
        </div>
        <div className="bg-white border border-gray-100 p-6 text-center">
          <div className="h-64 bg-gray-200 mb-4"></div>
          <h3 className="text-lg font-bold">Designer Essential</h3>
          <p className="text-luxury-gold font-semibold">$2,100</p>
        </div>
      </div>
    </div>
  );
};

export default Catalog;
