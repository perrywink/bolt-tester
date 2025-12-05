require('dotenv').config();
const express = require('express');
const cors = require('cors');
const routes = require('./routes');
const cyberchief_bolt = require("cyberchief-bolt").initExpress;

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use(
    cyberchief_bolt(
        {
            key: process.env.BOLT_KEY,
            host: process.env.BOLT_HOST,
        })); 

app.use('/api', routes);

app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the API',
    endpoints: {
      users: '/api/users',
      posts: '/api/posts',
      comments: '/api/comments',
      products: '/api/products',
      orders: '/api/orders',
      auth: '/api/auth',
    },
  });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
