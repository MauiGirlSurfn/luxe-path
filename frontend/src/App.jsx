import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <header className="py-6 px-10 flex justify-between items-center bg-white border-b border-gray-100">
          <Link to="/" className="text-2xl font-bold tracking-tighter">LUXEPATH</Link>
          <nav className="space-x-8 text-sm tracking-widest font-medium">
            <Link to="/catalog" className="hover:text-luxury-gold transition-colors">COLLECTION</Link>
            <Link to="/checkout" className="hover:text-luxury-gold transition-colors">CART</Link>
          </nav>
        </header>

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/checkout" element={<Checkout />} />
          </Routes>
        </main>

        <footer className="py-10 px-10 bg-black text-white text-center text-xs tracking-widest">
          &copy; 2026 LUXEPATH. ALL RIGHTS RESERVED.
        </footer>
      </div>
    </Router>
  );
}

export default App;
