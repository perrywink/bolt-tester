const express = require('express');
const router = express.Router();
const data = require('../data/mockData');

// GET /api/products - List all products
router.get('/', (req, res) => {
  res.json(data.products);
});

// GET /api/products/:id - Get product by ID
router.get('/:id', (req, res) => {
  const product = data.products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json(product);
});

// GET /api/products/category/:category - Get products by category
router.get('/category/:category', (req, res) => {
  const categoryProducts = data.products.filter(p => p.category === req.params.category);
  res.json(categoryProducts);
});

// POST /api/products - Create product
router.post('/', (req, res) => {
  const { name, category, price, stock = 0 } = req.body;
  if (!name || !category || price === undefined) {
    return res.status(400).json({ error: 'name, category, and price are required' });
  }
  const newProduct = {
    id: data.products.length > 0 ? Math.max(...data.products.map(p => p.id)) + 1 : 1,
    name,
    category,
    price,
    stock,
    createdAt: new Date().toISOString().split('T')[0],
  };
  data.products.push(newProduct);
  res.status(201).json(newProduct);
});

// PATCH /api/products/:id - Update product
router.patch('/:id', (req, res) => {
  const product = data.products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  const { name, category, price, stock } = req.body;
  if (name) product.name = name;
  if (category) product.category = category;
  if (price !== undefined) product.price = price;
  if (stock !== undefined) product.stock = stock;
  res.json(product);
});

// DELETE /api/products/:id - Delete product
router.delete('/:id', (req, res) => {
  const index = data.products.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }
  const deleted = data.products.splice(index, 1)[0];
  res.json(deleted);
});

module.exports = router;
