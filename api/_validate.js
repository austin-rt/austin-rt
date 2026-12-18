const LIMITS = { name: 200, email: 320, message: 5000 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Returns the trimmed fields, or null when the form body is not a sendable message.
const validateContact = (body) => {
  const fields = {};
  for (const [key, max] of Object.entries(LIMITS)) {
    const value = typeof body?.[key] === 'string' ? body[key].trim() : '';
    if (!value || value.length > max) return null;
    fields[key] = value;
  }
  return EMAIL.test(fields.email) ? fields : null;
};

module.exports = { LIMITS, validateContact };
