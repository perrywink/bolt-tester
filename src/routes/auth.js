const express = require('express');
const router = express.Router();
const data = require('../data/mockData');

// POST /api/auth/register - Register new user
router.post('/register', (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'name, email, and password are required' });
  }
  const existingUser = data.users.find(u => u.email === email);
  if (existingUser) {
    return res.status(409).json({ error: 'Email already registered' });
  }
  const newUser = {
    id: data.users.length > 0 ? Math.max(...data.users.map(u => u.id)) + 1 : 1,
    name,
    email,
    role: 'user',
    createdAt: new Date().toISOString().split('T')[0],
  };
  data.users.push(newUser);
  const token = `mock-token-${newUser.id}-${Date.now()}`;
  data.sessions.push({ userId: newUser.id, token });
  res.status(201).json({ user: newUser, token });
});

// POST /api/auth/login - Login
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'email and password are required' });
  }
  const user = data.users.find(u => u.email === email);
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const token = `mock-token-${user.id}-${Date.now()}`;
  data.sessions.push({ userId: user.id, token });
  res.json({ user, token });
});

// POST /api/auth/logout - Logout
router.post('/logout', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(400).json({ error: 'No token provided' });
  }
  const token = authHeader.replace('Bearer ', '');
  const sessionIndex = data.sessions.findIndex(s => s.token === token);
  if (sessionIndex !== -1) {
    data.sessions.splice(sessionIndex, 1);
  }
  res.json({ message: 'Logged out successfully' });
});

module.exports = router;
