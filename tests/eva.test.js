const assert = require('assert');
const Eva = require('../Eva');

const eva = new Eva();

assert.strictEqual(eva.eval(1), 1);
assert.strictEqual(eva.eval(42), 42);
assert.strictEqual(eva.eval(0), 0);
assert.strictEqual(eva.eval(-5), -5);
assert.strictEqual(eva.eval('"hello"'), 'hello');
assert.strictEqual(eva.eval('"world"'), 'world');

console.log('All tests passed!');
