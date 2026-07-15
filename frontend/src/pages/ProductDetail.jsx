import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || '';
    fetch(`${apiUrl}/api/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching product:', err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <p className="text-sm tracking-widest animate-pulse">DISCOVERING DETAILS...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white">
        <h2 className="text-2xl font-bold mb-4">ITEM NOT FOUND</h2>
        <Link to="/catalog" className="text-sm tracking-[0.2em] underline underline-offset-8">RETURN TO COLLECTION</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-12 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Image Section */}
          <div className="bg-luxury-off-white aspect-[4/5] overflow-hidden">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-cover grayscale"
            />
          </div>

          {/* Details Section */}
          <div className="flex flex-col h-full py-4">
            <nav className="mb-12">
               <Link to="/catalog" className="text-[10px] tracking-[0.3em] text-gray-400 hover:text-black transition-colors uppercase">
                 &larr; Back to Collection
               </Link>
            </nav>

            <span className="text-xs tracking-[0.3em] font-bold text-luxury-gold uppercase mb-4">
              {product.category}
            </span>
            
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              {product.name}
            </h1>
            
            <p className="text-2xl font-light mb-10 tracking-widest">
              ${product.price.toLocaleString()}
            </p>

            <div className="h-px w-full bg-gray-100 mb-10"></div>

            <p className="text-gray-600 text-lg leading-relaxed mb-12 max-w-xl">
              {product.description}
            </p>

            <div className="mb-12">
              <h4 className="text-xs tracking-widest font-bold uppercase mb-6 text-gray-400">Key Features</h4>
              <ul className="space-y-4">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-sm tracking-wide">
                    <span className="h-1.5 w-1.5 bg-luxury-gold rounded-full mr-4 flex-shrink-0"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-auto pt-10">
              {product.purchase_url ? (
                <a 
                  href={product.purchase_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-black text-white text-center py-5 tracking-[0.3em] text-xs font-bold hover:bg-luxury-gold transition-all duration-500 uppercase"
                >
                  Acquire Now
                </a>
              ) : (
                <button 
                  disabled
                  className="block w-full bg-gray-200 text-gray-400 text-center py-5 tracking-[0.3em] text-xs font-bold uppercase cursor-not-allowed"
                >
                  Unavailable
                </button>
              )}
              <p className="text-[10px] text-center mt-4 text-gray-400 tracking-widest uppercase">
                {product.source === 'Affiliate' ? 'Verified Official Partner' : 'Secure transaction guaranteed'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
