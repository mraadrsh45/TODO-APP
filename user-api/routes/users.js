const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { validateCreateUser, validateUpdateUser } = require('../middleware/validate');

const router = express.Router();

// ─── In-memory data store ─────────────────────────────────────────────────────
let users = [
  { id: uuidv4(), name: 'Alice Johnson', email: 'alice@example.com', age: 28 },
  { id: uuidv4(), name: 'Bob Smith',     email: 'bob@example.com',   age: 34 },
  { id: uuidv4(), name: 'Clara Lee',     email: 'clara@example.com', age: 22 },
];

// ─── Helper ───────────────────────────────────────────────────────────────────
const findById = (id) => users.find(u => u.id === id);

// ─── GET /api/users ───────────────────────────────────────────────────────────
/**
 * @desc  List all users (with optional ?name= filter)
 * @route GET /api/users
 */
router.get('/', (req, res) => {
  const { name } = req.query;
  let result = users;

  if (name) {
    result = users.filter(u =>
      u.name.toLowerCase().includes(name.toLowerCase())
    );
  }

  res.json({
    count: result.length,
    users: result,
  });
});

// ─── GET /api/users/:id ───────────────────────────────────────────────────────
/**
 * @desc  Get a single user by UUID
 * @route GET /api/users/:id
 */
router.get('/:id', (req, res) => {
  const user = findById(req.params.id);
  if (!user) {
    return res.status(404).json({ error: `User with id "${req.params.id}" not found.` });
  }
  res.json(user);
});

// ─── POST /api/users ──────────────────────────────────────────────────────────
/**
 * @desc  Create a new user
 * @route POST /api/users
 * @body  { name: string, email: string, age: number }
 */
router.post('/', validateCreateUser, (req, res) => {
  const { name, email, age } = req.body;

  // Prevent duplicate emails
  if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
    return res.status(409).json({ error: `A user with email "${email}" already exists.` });
  }

  const newUser = {
    id:    uuidv4(),
    name:  name.trim(),
    email: email.toLowerCase().trim(),
    age:   Number(age),
  };

  users.push(newUser);
  res.status(201).json({ message: 'User created successfully.', user: newUser });
});

// ─── PUT /api/users/:id ───────────────────────────────────────────────────────
/**
 * @desc  Update a user (partial update allowed)
 * @route PUT /api/users/:id
 * @body  { name?: string, email?: string, age?: number }
 */
router.put('/:id', validateUpdateUser, (req, res) => {
  const user = findById(req.params.id);
  if (!user) {
    return res.status(404).json({ error: `User with id "${req.params.id}" not found.` });
  }

  const { name, email, age } = req.body;

  // Check email uniqueness (skip own record)
  if (email && users.some(u => u.email.toLowerCase() === email.toLowerCase() && u.id !== user.id)) {
    return res.status(409).json({ error: `A user with email "${email}" already exists.` });
  }

  if (name  !== undefined) user.name  = name.trim();
  if (email !== undefined) user.email = email.toLowerCase().trim();
  if (age   !== undefined) user.age   = Number(age);

  res.json({ message: 'User updated successfully.', user });
});

// ─── DELETE /api/users/:id ────────────────────────────────────────────────────
/**
 * @desc  Delete a user by UUID
 * @route DELETE /api/users/:id
 */
router.delete('/:id', (req, res) => {
  const index = users.findIndex(u => u.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: `User with id "${req.params.id}" not found.` });
  }

  const [deleted] = users.splice(index, 1);
  res.json({ message: 'User deleted successfully.', user: deleted });
});

module.exports = router;
