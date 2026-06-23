/**
 * Validation middleware for User entity.
 * Validates fields: name (string), email (valid email), age (integer 0-150).
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates a full user body (POST — all fields required).
 */
function validateCreateUser(req, res, next) {
  const errors = [];
  const { name, email, age } = req.body;

  if (!name || typeof name !== 'string' || name.trim().length === 0) {
    errors.push('`name` is required and must be a non-empty string.');
  }

  if (!email || !EMAIL_RE.test(String(email))) {
    errors.push('`email` is required and must be a valid email address.');
  }

  if (age === undefined || age === null) {
    errors.push('`age` is required.');
  } else if (!Number.isInteger(Number(age)) || Number(age) < 0 || Number(age) > 150) {
    errors.push('`age` must be an integer between 0 and 150.');
  }

  if (errors.length > 0) {
    return res.status(400).json({ error: 'Validation failed', details: errors });
  }

  next();
}

/**
 * Validates a partial user body (PUT — at least one valid field required).
 */
function validateUpdateUser(req, res, next) {
  const errors = [];
  const { name, email, age } = req.body;

  if (name !== undefined && (typeof name !== 'string' || name.trim().length === 0)) {
    errors.push('`name` must be a non-empty string.');
  }

  if (email !== undefined && !EMAIL_RE.test(String(email))) {
    errors.push('`email` must be a valid email address.');
  }

  if (age !== undefined) {
    if (!Number.isInteger(Number(age)) || Number(age) < 0 || Number(age) > 150) {
      errors.push('`age` must be an integer between 0 and 150.');
    }
  }

  if (!name && !email && age === undefined) {
    errors.push('At least one field (name, email, age) must be provided to update.');
  }

  if (errors.length > 0) {
    return res.status(400).json({ error: 'Validation failed', details: errors });
  }

  next();
}

module.exports = { validateCreateUser, validateUpdateUser };
