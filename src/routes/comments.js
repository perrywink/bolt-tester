const express = require('express');
const router = express.Router();
const data = require('../data/mockData');

// GET /api/comments - List all comments
router.get('/', (req, res) => {
  res.json(data.comments);
});

// GET /api/comments/:id - Get comment by ID
router.get('/:id', (req, res) => {
  const comment = data.comments.find(c => c.id === parseInt(req.params.id));
  if (!comment) {
    return res.status(404).json({ error: 'Comment not found' });
  }
  res.json(comment);
});

// GET /api/comments/post/:postId - Get comments by post
router.get('/post/:postId', (req, res) => {
  const postComments = data.comments.filter(c => c.postId === parseInt(req.params.postId));
  res.json(postComments);
});

// POST /api/comments - Create comment
router.post('/', (req, res) => {
  const { postId, userId, text } = req.body;
  if (!postId || !userId || !text) {
    return res.status(400).json({ error: 'postId, userId, and text are required' });
  }
  const newComment = {
    id: data.comments.length > 0 ? Math.max(...data.comments.map(c => c.id)) + 1 : 1,
    postId,
    userId,
    text,
    createdAt: new Date().toISOString().split('T')[0],
  };
  data.comments.push(newComment);
  res.status(201).json(newComment);
});

// PATCH /api/comments/:id - Update comment
router.patch('/:id', (req, res) => {
  const comment = data.comments.find(c => c.id === parseInt(req.params.id));
  if (!comment) {
    return res.status(404).json({ error: 'Comment not found' });
  }
  const { text } = req.body;
  if (text) comment.text = text;
  res.json(comment);
});

// DELETE /api/comments/:id - Delete comment
router.delete('/:id', (req, res) => {
  const index = data.comments.findIndex(c => c.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Comment not found' });
  }
  const deleted = data.comments.splice(index, 1)[0];
  res.json(deleted);
});

module.exports = router;
