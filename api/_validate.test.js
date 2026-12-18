const assert = require('node:assert/strict');
const { test } = require('node:test');
const { LIMITS, validateContact } = require('./_validate');

const valid = { name: 'Ada', email: 'ada@example.com', message: 'Hello' };

test('a complete message comes back trimmed', () => {
  assert.deepEqual(validateContact({ name: ' Ada ', email: ' ada@example.com', message: 'Hello\n' }), valid);
});

test('a missing or blank field is refused', () => {
  for (const key of Object.keys(LIMITS)) {
    assert.equal(validateContact({ ...valid, [key]: '   ' }), null, key);
    assert.equal(validateContact({ ...valid, [key]: undefined }), null, key);
  }
});

test('a field over its limit is refused, and one at its limit is kept', () => {
  assert.equal(validateContact({ ...valid, message: 'x'.repeat(LIMITS.message + 1) }), null);
  assert.notEqual(validateContact({ ...valid, message: 'x'.repeat(LIMITS.message) }), null);
});

test('an email with no domain is refused', () => {
  assert.equal(validateContact({ ...valid, email: 'ada@example' }), null);
});

test('a body that is not an object is refused', () => {
  assert.equal(validateContact(undefined), null);
});
