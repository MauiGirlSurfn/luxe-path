const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'LuxePath API is running' });
});

// Mock Products API
app.get('/api/products', (req, res) => {
  res.json([
    { id: 1, name: 'Luxe Item One', price: 1200, category: 'Tech' },
    { id: 2, name: 'Premium Gadget', price: 850, category: 'Lifestyle' },
    { id: 3, name: 'Designer Essential', price: 2100, category: 'Home' }
  ]);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on port ${PORT}`);
});
