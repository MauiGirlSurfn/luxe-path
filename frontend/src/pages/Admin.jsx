import React, { useState, useEffect } from 'react';

const Admin = () => {
  const [leads, setLeads] = useState([]);
  const [products, setProducts] = useState([]);
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('leads');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProduct, setNewProduct] = useState({
    id: '',
    name: '',
    category: '',
    price: '',
    description: '',
    image: '',
    source: 'Dropship',
    features: '',
    purchase_url: ''
  });

  const handleAddProduct = async (e) => {
    e.preventDefault();
    const productData = {
      ...newProduct,
      price: parseFloat(newProduct.price),
      features: newProduct.features.split(',').map(f => f.trim())
    };

    try {
      const apiUrl = import.meta.env.VITE_API_URL || '';
      const res = await fetch(`${apiUrl}/api/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData),
      });
      if (res.ok) {
        setShowAddForm(false);
        setNewProduct({ id: '', name: '', category: '', price: '', description: '', image: '', source: 'Dropship', features: '' });
        fetchProducts();
      } else {
        alert('Error adding product');
      }
    } catch (err) {
      alert('Connection failed');
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'luxury2026') {
      setIsAuthenticated(true);
    } else {
      alert('Unauthorized');
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchLeads();
      fetchProducts();
    }
  }, [isAuthenticated]);

  const fetchLeads = async () => {
    const apiUrl = import.meta.env.VITE_API_URL || '';
    const res = await fetch(`${apiUrl}/api/leads`);
    const data = await res.json();
    setLeads(data);
  };

  const fetchProducts = async () => {
    const apiUrl = import.meta.env.VITE_API_URL || '';
    const res = await fetch(`${apiUrl}/api/products`);
    const data = await res.json();
    setProducts(data);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-luxury-off-white">
        <form onSubmit={handleLogin} className="bg-white p-12 shadow-sm max-w-sm w-full text-center">
          <h2 className="text-xl font-bold mb-8 tracking-widest">ADMIN ACCESS</h2>
          <input 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="ACCESS CODE" 
            className="w-full border-b border-black py-3 text-center outline-none mb-8"
          />
          <button className="w-full bg-black text-white py-4 text-xs tracking-widest font-bold uppercase">Enter</button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-12 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-end mb-12 border-b border-gray-100 pb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-2">Command Centre</h1>
            <p className="text-gray-400 text-[10px] tracking-widest uppercase">Evelyn & Stone Internal Management</p>
          </div>
          <nav className="flex space-x-8 text-[10px] tracking-widest font-bold">
            <button 
              onClick={() => setActiveTab('leads')}
              className={activeTab === 'leads' ? 'text-black border-b-2 border-black pb-1' : 'text-gray-400'}
            >
              LEADS ({leads.length})
            </button>
            <button 
              onClick={() => setActiveTab('products')}
              className={activeTab === 'products' ? 'text-black border-b-2 border-black pb-1' : 'text-gray-400'}
            >
              INVENTORY ({products.length})
            </button>
          </nav>
        </header>

        {activeTab === 'leads' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] tracking-[0.2em] text-gray-400 uppercase border-b border-gray-50">
                  <th className="py-4 font-bold text-black">Email Address</th>
                  <th className="py-4 font-bold text-black">Acquired Date</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {leads.map(lead => (
                  <tr key={lead.id} className="border-b border-gray-50">
                    <td className="py-6 font-medium">{lead.email}</td>
                    <td className="py-6 text-gray-500">{new Date(lead.created_at).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="grid grid-cols-1 gap-6">
            {showAddForm ? (
              <form onSubmit={handleAddProduct} className="border-2 border-black p-8 bg-luxury-off-white">
                <h3 className="text-sm font-bold tracking-widest uppercase mb-6">New Product Details</h3>
                <div className="grid grid-cols-2 gap-6">
                  <input type="text" placeholder="ID (slug)" value={newProduct.id} onChange={e => setNewProduct({...newProduct, id: e.target.value})} className="border-b border-gray-300 bg-transparent py-2 outline-none text-sm" required />
                  <input type="text" placeholder="Product Name" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} className="border-b border-gray-300 bg-transparent py-2 outline-none text-sm" required />
                  <input type="text" placeholder="Category" value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})} className="border-b border-gray-300 bg-transparent py-2 outline-none text-sm" />
                  <input type="number" placeholder="Price" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} className="border-b border-gray-300 bg-transparent py-2 outline-none text-sm" />
                  <input type="text" placeholder="Image URL" value={newProduct.image} onChange={e => setNewProduct({...newProduct, image: e.target.value})} className="border-b border-gray-300 bg-transparent py-2 outline-none text-sm col-span-2" />
                  <textarea placeholder="Description" value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})} className="border-b border-gray-300 bg-transparent py-2 outline-none text-sm col-span-2" rows="2"></textarea>
                  <input type="text" placeholder="Features (comma separated)" value={newProduct.features} onChange={e => setNewProduct({...newProduct, features: e.target.value})} className="border-b border-gray-300 bg-transparent py-2 outline-none text-sm col-span-2" />
                  <input type="text" placeholder="Purchase/Affiliate URL" value={newProduct.purchase_url} onChange={e => setNewProduct({...newProduct, purchase_url: e.target.value})} className="border-b border-gray-300 bg-transparent py-2 outline-none text-sm col-span-2" />
                </div>
                <div className="flex space-x-4 mt-8">
                  <button type="submit" className="bg-black text-white px-8 py-3 text-[10px] font-bold tracking-widest uppercase">Save Listing</button>
                  <button type="button" onClick={() => setShowAddForm(false)} className="border border-black px-8 py-3 text-[10px] font-bold tracking-widest uppercase">Cancel</button>
                </div>
              </form>
            ) : (
              <>
                {products.map(product => (
                  <div key={product.id} className="flex items-center border border-gray-100 p-6 hover:bg-luxury-off-white transition-colors">
                    <img src={product.image} className="h-20 w-20 object-cover mr-8 grayscale" alt="" />
                    <div className="flex-grow">
                      <h3 className="font-bold">{product.name}</h3>
                      <p className="text-[10px] text-gray-400 tracking-widest uppercase">{product.category} • ${product.price}</p>
                    </div>
                    <button className="text-[10px] tracking-widest font-bold border border-black px-4 py-2 hover:bg-black hover:text-white transition-all">EDIT</button>
                  </div>
                ))}
                <button 
                  onClick={() => setShowAddForm(true)}
                  className="mt-8 border-2 border-dashed border-gray-200 py-12 text-[10px] tracking-[0.3em] font-bold text-gray-400 hover:border-black hover:text-black transition-all uppercase"
                >
                  + Add New Listing
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
