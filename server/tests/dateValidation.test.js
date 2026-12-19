import test from 'node:test';
import assert from 'node:assert/strict';

function isValidDateRange(issueDate, expiryDate) {
  return Boolean(issueDate && expiryDate && new Date(expiryDate) >= new Date(issueDate));
}

test('accepts expiry date after issue date', () => {
  assert.equal(isValidDateRange('2024-01-01', '2025-01-01'), true);
});
test('accepts same issue and expiry date', () => {
  assert.equal(isValidDateRange('2024-01-01', '2024-01-01'), true);
});
test('rejects expiry date before issue date', () => {
  assert.equal(isValidDateRange('2025-01-01', '2024-01-01'), false);
});
