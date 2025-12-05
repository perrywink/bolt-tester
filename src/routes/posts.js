const express = require('express');
const router = express.Router();
const data = require('../data/mockData');

// GET /api/posts - List all posts
router.get('/', (req, res) => {
  res.json(data.posts);
});

// GET /api/posts/:id - Get post by ID
router.get('/:id', (req, res) => {
  const post = data.posts.find(p => p.id === parseInt(req.params.id));
  if (!post) {
    return res.status(404).json({ error: 'Post not found' });
  }
  res.json(post);
});

// GET /api/posts/user/:userId - Get posts by user
router.get('/user/:userId', (req, res) => {
  const userPosts = data.posts.filter(p => p.userId === parseInt(req.params.userId));
  res.json(userPosts);
});

// POST /api/posts - Create post
router.post('/', (req, res) => {
  const { userId, title, content } = req.body;
  if (!userId || !title || !content) {
    return res.status(400).json({ error: 'userId, title, and content are required' });
  }
  const newPost = {
    id: data.posts.length > 0 ? Math.max(...data.posts.map(p => p.id)) + 1 : 1,
    userId,
    title,
    content,
    createdAt: new Date().toISOString().split('T')[0],
  };
  data.posts.push(newPost);
  res.status(201).json(newPost);
});

// PATCH /api/posts/:id - Update post
router.patch('/:id', (req, res) => {
  const post = data.posts.find(p => p.id === parseInt(req.params.id));
  if (!post) {
    return res.status(404).json({ error: 'Post not found' });
  }
  const { title, content } = req.body;
  if (title) post.title = title;
  if (content) post.content = content;
  res.json(post);
});

// DELETE /api/posts/:id - Delete post
router.delete('/:id', (req, res) => {
  const index = data.posts.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Post not found' });
  }
  const deleted = data.posts.splice(index, 1)[0];
  res.json(deleted);
});

module.exports = router;
