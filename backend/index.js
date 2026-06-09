const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { execSync } = require('child_process');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Helper to run DB queries via team-db CLI
const queryDb = (sql) => {
  try {
    const escapedSql = sql.replace(/'/g, "'\\''");
    const output = execSync(`team-db '${escapedSql}'`, { encoding: 'utf8' });
    return JSON.parse(output);
  } catch (err) {
    console.error('Database Error:', err.message);
    throw err;
  }
};

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Evelyn & Stone API is running' });
});

// Products API - Fetch from DB
app.get('/api/products', (req, res) => {
  try {
    const products = queryDb('SELECT * FROM products');
    // Parse features JSON string back to array
    const parsedProducts = products.map(p => ({
      ...p,
      features: JSON.parse(p.features || '[]')
    }));
    res.json(parsedProducts);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching products' });
  }
});

// Single Product API
app.get('/api/products/:id', (req, res) => {
  try {
    const products = queryDb(`SELECT * FROM products WHERE id = '${req.params.id}'`);
    if (products.length > 0) {
      const product = {
        ...products[0],
        features: JSON.parse(products[0].features || '[]')
      };
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (err) {
    res.status(500).json({ message: 'Error fetching product' });
  }
});

// Leads API - POST (Join Newsletter)
app.post('/api/leads', (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: 'Email required' });
  
  try {
    queryDb(`INSERT INTO leads (email) VALUES ('${email}')`);
    res.status(201).json({ message: 'Lead collected' });
  } catch (err) {
    if (err.message.includes('UNIQUE constraint failed')) {
      res.status(409).json({ message: 'Email already registered' });
    } else {
      res.status(500).json({ message: 'Error collecting lead' });
    }
  }
});

// Leads API - GET (Admin Only)
app.get('/api/leads', (req, res) => {
  try {
    const leads = queryDb('SELECT * FROM leads ORDER BY created_at DESC');
    res.json(leads);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching leads' });
  }
});

// Products Management API - POST (Admin Only)
app.post('/api/products', (req, res) => {
  const { id, name, category, price, description, image, source, features } = req.body;
  if (!id || !name) return res.status(400).json({ message: 'ID and Name are required' });

  try {
    const featuresJson = JSON.stringify(features || []);
    queryDb(`INSERT INTO products (id, name, category, price, description, image, source, features) 
             VALUES ('${id}', '${name}', '${category}', ${price || 0}, '${description}', '${image}', '${source}', '${featuresJson}')`);
    res.status(201).json({ message: 'Product added' });
  } catch (err) {
    res.status(500).json({ message: 'Error adding product' });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on port ${PORT}`);
});
