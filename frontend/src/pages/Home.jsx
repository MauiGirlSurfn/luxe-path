import React from 'react';

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      <section className="py-20 text-center">
        <h1 className="text-6xl font-bold mb-6">LuxePath</h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Curated excellence. Discover the world's most trending high-ticket innovations.
        </p>
        <button className="bg-black text-white px-8 py-3 rounded-none tracking-widest hover:bg-luxury-gold transition-colors">
          EXPLORE COLLECTIONS
        </button>
      </section>
    </div>
  );
};

export default Home;
