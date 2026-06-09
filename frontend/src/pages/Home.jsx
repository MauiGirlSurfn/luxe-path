import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 bg-luxury-off-white z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-white/0 to-white/80 z-10"></div>
          {/* Subtle background pattern or image can go here */}
        </div>

        <div className="relative z-20 text-center px-6">
          <span className="text-[10px] tracking-[0.5em] font-bold text-luxury-gold uppercase mb-8 block animate-fade-in">
            Defining the Future of Luxury
          </span>
          <h1 className="text-6xl lg:text-8xl font-bold mb-10 tracking-tight leading-none text-black">
            Evelyn & Stone
          </h1>
          <p className="text-lg lg:text-xl text-gray-500 mb-12 max-w-xl mx-auto font-light leading-relaxed">
            A meticulously vetted gallery of high-ticket innovations and timeless premium essentials. 
            Curated for the discerning, the early, and the elite.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link 
              to="/catalog" 
              className="bg-black text-white px-12 py-5 text-xs tracking-[0.3em] font-bold hover:bg-luxury-gold transition-all duration-500 uppercase"
            >
              Explore Collection
            </Link>
            <Link 
              to="/catalog" 
              className="text-black px-12 py-5 text-xs tracking-[0.3em] font-bold border border-black hover:bg-black hover:text-white transition-all duration-500 uppercase"
            >
              The Vetted List
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Categories (Subtle) */}
      <section className="py-24 bg-white border-t border-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center p-8">
              <h3 className="text-xl font-bold mb-4">Luxury Tech</h3>
              <p className="text-sm text-gray-400 font-light leading-relaxed">Cutting-edge performance meet unmatched aesthetic design.</p>
            </div>
            <div className="text-center p-8">
              <h3 className="text-xl font-bold mb-4">Elite Living</h3>
              <p className="text-sm text-gray-400 font-light leading-relaxed">Transform your environment into a sanctuary of premium comfort.</p>
            </div>
            <div className="text-center p-8">
              <h3 className="text-xl font-bold mb-4">Vetted Wellness</h3>
              <p className="text-sm text-gray-400 font-light leading-relaxed">Investing in your longevity with the world's most advanced health tech.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
