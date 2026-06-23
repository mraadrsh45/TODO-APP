const express = require('express');
const cors    = require('cors');
const userRoutes = require('./routes/users');

const app  = express();
const PORT = process.env.PORT || 3000;

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// Request logger
app.use((req, _res, next) => {
  const now = new Date().toISOString();
  console.log(`[${now}] ${req.method} ${req.url}`);
  next();
});

// ─── Routes ──────────────────────────────────────────────────────────────────
app.get('/', (_req, res) => {
  res.json({
    message: '👋 User API is running!',
    version: '1.0.0',
    endpoints: {
      'GET    /api/users'       : 'List all users',
      'GET    /api/users/:id'   : 'Get a user by ID',
      'POST   /api/users'       : 'Create a new user',
      'PUT    /api/users/:id'   : 'Update a user',
      'DELETE /api/users/:id'   : 'Delete a user',
    },
  });
});

app.use('/api/users', userRoutes);

// ─── 404 Handler ─────────────────────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// ─── Global Error Handler ─────────────────────────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error', details: err.message });
});

// ─── Start Server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 User API running at http://localhost:${PORT}`);
  console.log(`📋 Endpoints: http://localhost:${PORT}/\n`);
});

module.exports = app;
