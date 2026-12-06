const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const slugify = require('../utils/slugify');
const { escapeRegex, parsePagination } = require('../utils/queryUtils');

describe('Blogspace Backend Utilities', () => {
  it('slugify formats titles cleanly', () => {
    assert.equal(slugify('  Hello, World! -- Distributed Systems  '), 'hello-world-distributed-systems');
    assert.equal(slugify('Node.js & Express 5'), 'nodejs-express-5');
  });

  it('escapeRegex prevents ReDoS and invalid RegExp crashes on search input', () => {
    const malicious = '(a+)+$[invalid\\';
    const escaped = escapeRegex(malicious);
    const regex = new RegExp(escaped, 'i');
    assert.equal(regex.test('prefix (a+)+$[invalid\\ suffix'), true);
    assert.equal(regex.test('normal text'), false);
  });

  it('parsePagination clamps invalid, negative, and oversized limits safely', () => {
    assert.deepEqual(parsePagination('-3', '0'), { page: 1, limit: 9, skip: 0 });
    assert.deepEqual(parsePagination('abc', '999'), { page: 1, limit: 50, skip: 0 });
    assert.deepEqual(parsePagination('3', '12'), { page: 3, limit: 12, skip: 24 });
  });
});
