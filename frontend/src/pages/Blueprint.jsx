import React, { useState } from 'react';

const Blueprint = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Submitting...');
    try {
      const apiUrl = import.meta.env.VITE_API_URL || '';
      const response = await fetch(`${apiUrl}/api/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (response.ok) {
        setStatus('Success! Welcome to the elite.');
        setEmail('');
      } else {
        const data = await response.json();
        setStatus(data.message || 'Error joining.');
      }
    } catch (err) {
      setStatus('Connection failed.');
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <section className="py-24 px-6 lg:px-12 max-w-4xl mx-auto text-center">
        <span className="text-[10px] tracking-[0.5em] font-bold text-luxury-gold uppercase mb-8 block">
          The Future, Curated.
        </span>
        <h1 className="text-4xl lg:text-6xl font-bold mb-10 tracking-tight leading-tight">
          THE EVELYN & STONE BLUEPRINT
        </h1>
        <p className="text-xl text-gray-500 mb-16 font-light leading-relaxed">
          Get exclusive access to the world’s most innovative premium essentials and the reports that vet them.
        </p>

        <div className="bg-luxury-off-white p-12 lg:p-16 mb-16 text-left">
          <h2 className="text-2xl font-bold mb-8 italic">Stop searching. Start discovering.</h2>
          <p className="text-gray-600 mb-10 leading-relaxed">
            "The Evelyn & Stone Blueprint" is our monthly masterclass in curated excellence. From the latest in smart-home automation to artisan-crafted lifestyle assets, we deliver the top 1% of global innovations directly to your inbox.
          </p>
          
          <div className="space-y-6">
            <h3 className="font-bold tracking-widest text-xs uppercase text-luxury-gold">Join our private circle and receive:</h3>
            <ul className="space-y-4 text-sm text-gray-500">
              <li className="flex items-center">
                <span className="h-1 w-1 bg-black rounded-full mr-4"></span>
                <strong>The 2024 Innovation Vetting Report:</strong> See how we select our collection.
              </li>
              <li className="flex items-center">
                <span className="h-1 w-1 bg-black rounded-full mr-4"></span>
                <strong>Early Access:</strong> Shop our "Limited Drops" before the general public.
              </li>
              <li className="flex items-center">
                <span className="h-1 w-1 bg-black rounded-full mr-4"></span>
                <strong>Concierge Support:</strong> Direct access to our curators for custom sourcing.
              </li>
            </ul>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <div className="flex flex-col space-y-4">
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="EMAIL ADDRESS" 
              className="border-b border-black py-4 text-center text-sm tracking-widest outline-none focus:placeholder-transparent transition-all"
            />
            <button 
              type="submit"
              className="bg-black text-white py-5 text-xs tracking-[0.4em] font-bold hover:bg-luxury-gold transition-all duration-500 uppercase"
            >
              Join the Elite
            </button>
          </div>
          {status && <p className="mt-6 text-[10px] tracking-widest font-bold uppercase">{status}</p>}
        </form>
      </section>
    </div>
  );
};

export default Blueprint;
