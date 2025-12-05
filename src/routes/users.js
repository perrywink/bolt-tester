const express = require('express');
const router = express.Router();
const data = require('../data/mockData');

// GET /api/users - List all users
router.get('/', (req, res) => {
  res.json(data.users);
});

// GET /api/users/:id - Get user by ID
router.get('/:id', (req, res) => {
  const user = data.users.find(u => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.json(user);
});

// POST /api/users - Create user
router.post('/', (req, res) => {
  const { name, email, role = 'user' } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }
  const newUser = {
    id: data.users.length > 0 ? Math.max(...data.users.map(u => u.id)) + 1 : 1,
    name,
    email,
    role,
    createdAt: new Date().toISOString().split('T')[0],
  };
  data.users.push(newUser);
  res.status(201).json(newUser);
});

// PATCH /api/users/:id - Update user
router.patch('/:id', (req, res) => {
  const user = data.users.find(u => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  const { name, email, role } = req.body;
  if (name) user.name = name;
  if (email) user.email = email;
  if (role) user.role = role;
  res.json(user);
});

// DELETE /api/users/:id - Delete user
router.delete('/:id', (req, res) => {
  const index = data.users.findIndex(u => u.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'User not found' });
  }
  const deleted = data.users.splice(index, 1)[0];
  res.json(deleted);
});

module.exports = router;
