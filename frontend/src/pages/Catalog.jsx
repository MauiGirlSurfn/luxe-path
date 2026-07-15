import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Catalog = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || '';
    fetch(`${apiUrl}/api/products`)
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching products:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <p className="text-sm tracking-widest animate-pulse">LOADING COLLECTION...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-16 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">The Collection</h2>
          <div className="h-px w-20 bg-luxury-gold mx-auto mb-6"></div>
          <p className="text-gray-500 uppercase tracking-[0.2em] text-xs">A curated selection of world-class innovation</p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {products.map(product => (
            <div key={product.id} className="group flex flex-col">
              <Link to={`/product/${product.id}`} className="block flex-grow">
                <div className="aspect-[4/5] bg-luxury-off-white overflow-hidden mb-6 relative">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 px-3 py-1 text-[10px] tracking-widest font-bold uppercase">
                      {product.category}
                    </span>
                  </div>
                </div>
                <div className="text-center mb-4">
                  <h3 className="text-lg font-bold mb-2 group-hover:text-luxury-gold transition-colors duration-300">
                    {product.name}
                  </h3>
                  <p className="text-sm tracking-widest text-gray-500">
                    ${product.price.toLocaleString()}
                  </p>
                </div>
              </Link>
              {product.purchase_url && (
                <a 
                  href={product.purchase_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center py-3 border border-black text-[10px] tracking-[0.3em] font-bold hover:bg-black hover:text-white transition-all duration-300 uppercase"
                >
                  Acquire
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Catalog;
