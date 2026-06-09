import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import Blueprint from './pages/Blueprint';
import Admin from './pages/Admin';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <header className="sticky top-0 z-50 py-8 px-8 lg:px-16 flex justify-between items-center bg-white/80 backdrop-blur-md border-b border-gray-50">
          <Link to="/" className="text-2xl font-bold tracking-[0.2em]">EVELYN & STONE</Link>
          <nav className="hidden md:flex space-x-12 text-[10px] tracking-[0.3em] font-bold">
            <Link to="/catalog" className="hover:text-luxury-gold transition-colors duration-300">COLLECTION</Link>
            <Link to="/blueprint" className="hover:text-luxury-gold transition-colors duration-300">BLUEPRINT</Link>
            <Link to="/checkout" className="hover:text-luxury-gold transition-colors duration-300">CART</Link>
          </nav>
          <div className="md:hidden">
             <span className="text-[10px] tracking-widest font-bold">MENU</span>
          </div>
        </header>

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/blueprint" element={<Blueprint />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>

        <footer className="py-20 px-10 bg-black text-white">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <h2 className="text-2xl font-bold tracking-[0.2em] mb-4">EVELYN & STONE</h2>
              <p className="text-gray-500 text-xs tracking-widest max-w-sm">
                Curating the world's most exceptional high-ticket innovations for the discerning elite.
              </p>
            </div>
            <div className="text-right text-[10px] tracking-[0.4em] text-gray-500 uppercase">
              &copy; 2026 EVELYN & STONE. ALL RIGHTS RESERVED.
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
