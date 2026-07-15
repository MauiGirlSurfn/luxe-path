const path = require('path');
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { execSync } = require('child_process');
const { createClient } = require('@libsql/client');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

// Initialize Turso client if env vars are present
let client;
if (process.env.TURSO_DATABASE_URL) {
  client = createClient({
    url: process.env.TURSO_DATABASE_URL,
    authToken: process.env.TURSO_AUTH_TOKEN,
  });
}

app.use(cors({
  origin: [
    CLIENT_URL, 
    'https://evelyn-stone.com', 
    'https://www.evelyn-stone.com', 
    'http://localhost:5173', 
    'http://localhost:3000'
  ],
  credentials: true
}));
app.use(express.json());
app.use(morgan('dev'));

// Static files for frontend
app.use(express.static(path.join(__dirname, '../../frontend/dist')));

// Helper to run DB queries
const queryDb = async (sql) => {
  try {
    if (client) {
      const result = await client.execute(sql);
      return result.rows;
    } else {
      // Fallback to team-db CLI for local development
      const escapedSql = sql.replace(/'/g, "'\\''");
      const output = execSync(`team-db '${escapedSql}'`, { encoding: 'utf8' });
      return JSON.parse(output);
    }
  } catch (err) {
    console.error('Database Error:', err.message);
    throw err;
  }
};

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Evelyn & Stone API is running' });
});

// Products API - Fetch from DB
app.get('/api/products', async (req, res) => {
  try {
    const products = await queryDb('SELECT * FROM products');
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
app.get('/api/products/:id', async (req, res) => {
  try {
    const products = await queryDb(`SELECT * FROM products WHERE id = '${req.params.id}'`);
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
app.post('/api/leads', async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: 'Email required' });
  
  try {
    await queryDb(`INSERT INTO leads (email) VALUES ('${email}')`);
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
app.get('/api/leads', async (req, res) => {
  try {
    const leads = await queryDb('SELECT * FROM leads ORDER BY created_at DESC');
    res.json(leads);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching leads' });
  }
});

// Products Management API - POST (Admin Only)
app.post('/api/products', async (req, res) => {
  const { id, name, category, price, description, image, source, features, purchase_url } = req.body;
  if (!id || !name) return res.status(400).json({ message: 'ID and Name are required' });

  try {
    const featuresJson = JSON.stringify(features || []);
    await queryDb(`INSERT INTO products (id, name, category, price, description, image, source, features, purchase_url) 
             VALUES ('${id}', '${name}', '${category}', ${price || 0}, '${description}', '${image}', '${source}', '${featuresJson}', '${purchase_url || ''}')`);
    res.status(201).json({ message: 'Product added' });
  } catch (err) {
    res.status(500).json({ message: 'Error adding product' });
  }
});

// SPA Catch-all middleware
app.use((req, res, next) => {
  if (req.path.startsWith('/api')) {
    return next();
  }
  res.sendFile(path.join(__dirname, '../../frontend/dist/index.html'));
});

if (process.env.NODE_ENV !== 'production' || process.env.PORT) {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

module.exports = app;
