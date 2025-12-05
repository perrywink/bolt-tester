let users = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'admin', createdAt: '2024-01-15' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'user', createdAt: '2024-02-20' },
  { id: 3, name: 'Bob Wilson', email: 'bob@example.com', role: 'user', createdAt: '2024-03-10' },
];

let posts = [
  { id: 1, userId: 1, title: 'Getting Started with Express', content: 'Express is a minimal Node.js framework...', createdAt: '2024-01-20' },
  { id: 2, userId: 1, title: 'REST API Best Practices', content: 'When designing REST APIs...', createdAt: '2024-02-15' },
  { id: 3, userId: 2, title: 'JavaScript Tips', content: 'Here are some useful JavaScript tips...', createdAt: '2024-03-05' },
];

let comments = [
  { id: 1, postId: 1, userId: 2, text: 'Great article!', createdAt: '2024-01-21' },
  { id: 2, postId: 1, userId: 3, text: 'Very helpful, thanks!', createdAt: '2024-01-22' },
  { id: 3, postId: 2, userId: 3, text: 'I learned a lot from this.', createdAt: '2024-02-16' },
];

let products = [
  { id: 1, name: 'Laptop', category: 'electronics', price: 999.99, stock: 50, createdAt: '2024-01-01' },
  { id: 2, name: 'Headphones', category: 'electronics', price: 149.99, stock: 200, createdAt: '2024-01-05' },
  { id: 3, name: 'Coffee Mug', category: 'home', price: 12.99, stock: 500, createdAt: '2024-01-10' },
  { id: 4, name: 'Desk Chair', category: 'furniture', price: 299.99, stock: 30, createdAt: '2024-02-01' },
];

let orders = [
  { id: 1, userId: 1, products: [{ productId: 1, quantity: 1 }], total: 999.99, status: 'delivered', createdAt: '2024-02-01' },
  { id: 2, userId: 2, products: [{ productId: 2, quantity: 2 }, { productId: 3, quantity: 1 }], total: 312.97, status: 'shipped', createdAt: '2024-03-01' },
  { id: 3, userId: 3, products: [{ productId: 4, quantity: 1 }], total: 299.99, status: 'pending', createdAt: '2024-03-15' },
];

let sessions = [];

module.exports = {
  users,
  posts,
  comments,
  products,
  orders,
  sessions,
};
