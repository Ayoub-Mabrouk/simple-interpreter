const assert = require('assert');
const Eva = require('../Eva');

const eva = new Eva();

assert.strictEqual(eva.eval(1), 1);
assert.strictEqual(eva.eval(42), 42);
assert.strictEqual(eva.eval(0), 0);
assert.strictEqual(eva.eval(-5), -5);
assert.strictEqual(eva.eval('"hello"'), 'hello');
assert.strictEqual(eva.eval('"world"'), 'world');
assert.strictEqual(eva.eval(['+', 1, 1]), 2);
assert.strictEqual(eva.eval(['+', 5, 3]), 8);
assert.strictEqual(eva.eval(['-', 5, 3]), 2);
assert.strictEqual(eva.eval(['*', 2, 3]), 6);
assert.strictEqual(eva.eval(['/', 10, 2]), 5);
assert.strictEqual(eva.eval(['%', 10, 3]), 1);
assert.strictEqual(eva.eval(['+', ['+', 1, 1], 1]), 3);
assert.strictEqual(eva.eval(['*', ['*', 1, 2], 3]), 6);

console.log('All tests passed!');
