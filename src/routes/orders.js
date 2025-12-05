const express = require('express');
const router = express.Router();
const data = require('../data/mockData');

// GET /api/orders - List all orders
router.get('/', (req, res) => {
  res.json(data.orders);
});

// GET /api/orders/:id - Get order by ID
router.get('/:id', (req, res) => {
  const order = data.orders.find(o => o.id === parseInt(req.params.id));
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  res.json(order);
});

// GET /api/orders/user/:userId - Get orders by user
router.get('/user/:userId', (req, res) => {
  const userOrders = data.orders.filter(o => o.userId === parseInt(req.params.userId));
  res.json(userOrders);
});

// POST /api/orders - Create order
router.post('/', (req, res) => {
  const { userId, products, total, status = 'pending' } = req.body;
  if (!userId || !products || !total) {
    return res.status(400).json({ error: 'userId, products, and total are required' });
  }
  const newOrder = {
    id: data.orders.length > 0 ? Math.max(...data.orders.map(o => o.id)) + 1 : 1,
    userId,
    products,
    total,
    status,
    createdAt: new Date().toISOString().split('T')[0],
  };
  data.orders.push(newOrder);
  res.status(201).json(newOrder);
});

// PATCH /api/orders/:id - Update order
router.patch('/:id', (req, res) => {
  const order = data.orders.find(o => o.id === parseInt(req.params.id));
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  const { products, total, status } = req.body;
  if (products) order.products = products;
  if (total !== undefined) order.total = total;
  if (status) order.status = status;
  res.json(order);
});

// DELETE /api/orders/:id - Delete order
router.delete('/:id', (req, res) => {
  const index = data.orders.findIndex(o => o.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Order not found' });
  }
  const deleted = data.orders.splice(index, 1)[0];
  res.json(deleted);
});

module.exports = router;
