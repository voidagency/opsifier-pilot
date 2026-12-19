const page = require('node:fs').readFileSync('index.html', 'utf8');
const assert = require('node:assert/strict');
assert.match(page, /<title>Opsifier Pilot<\/title>/);
assert.match(page, /<h1>Opsifier Pilot<\/h1>/);
