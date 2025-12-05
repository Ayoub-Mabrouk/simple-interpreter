const assert = require('assert');
const Eva = require('../Eva');
const Environment = require('../Environment');

const eva = new Eva(new Environment({
    null:null,
    true:true,
    false:false,
    VERSION:'0.1'
}));

// Test primitive values
console.log('Testing primitive values...');
assert.strictEqual(eva.eval(1), 1, 'Should evaluate number 1');
assert.strictEqual(eva.eval(42), 42, 'Should evaluate number 42');
assert.strictEqual(eva.eval(0), 0, 'Should evaluate number 0');
assert.strictEqual(eva.eval(-5), -5, 'Should evaluate negative number');
assert.strictEqual(eva.eval(3.14), 3.14, 'Should evaluate decimal number');
assert.strictEqual(eva.eval('"hello"'), 'hello', 'Should evaluate string literal');
assert.strictEqual(eva.eval('"world"'), 'world', 'Should evaluate string literal');
assert.strictEqual(eva.eval('""'), '', 'Should evaluate empty string');
assert.strictEqual(eva.eval('"test string"'), 'test string', 'Should evaluate string with spaces');

// Test addition
console.log('Testing addition...');
assert.strictEqual(eva.eval(['+', 1, 1]), 2, 'Should add 1 + 1');
assert.strictEqual(eva.eval(['+', 5, 3]), 8, 'Should add 5 + 3');
assert.strictEqual(eva.eval(['+', 0, 0]), 0, 'Should add 0 + 0');
assert.strictEqual(eva.eval(['+', -5, 10]), 5, 'Should add negative and positive');
assert.strictEqual(eva.eval(['+', 1.5, 2.5]), 4, 'Should add decimals');

// Test subtraction
console.log('Testing subtraction...');
assert.strictEqual(eva.eval(['-', 5, 3]), 2, 'Should subtract 5 - 3');
assert.strictEqual(eva.eval(['-', 10, 7]), 3, 'Should subtract 10 - 7');
assert.strictEqual(eva.eval(['-', 0, 5]), -5, 'Should subtract resulting in negative');
assert.strictEqual(eva.eval(['-', -5, -3]), -2, 'Should subtract negative numbers');
assert.strictEqual(eva.eval(['-', 5.5, 2.5]), 3, 'Should subtract decimals');

// Test multiplication
console.log('Testing multiplication...');
assert.strictEqual(eva.eval(['*', 2, 3]), 6, 'Should multiply 2 * 3');
assert.strictEqual(eva.eval(['*', 5, 4]), 20, 'Should multiply 5 * 4');
assert.strictEqual(eva.eval(['*', 0, 100]), 0, 'Should multiply by zero');
assert.strictEqual(eva.eval(['*', -3, 4]), -12, 'Should multiply negative number');
assert.strictEqual(eva.eval(['*', -2, -3]), 6, 'Should multiply two negatives');

// Test division
console.log('Testing division...');
assert.strictEqual(eva.eval(['/', 10, 2]), 5, 'Should divide 10 / 2');
assert.strictEqual(eva.eval(['/', 15, 3]), 5, 'Should divide 15 / 3');
assert.strictEqual(eva.eval(['/', 7, 2]), 3.5, 'Should divide resulting in decimal');
assert.strictEqual(eva.eval(['/', -10, 2]), -5, 'Should divide negative number');
assert.strictEqual(eva.eval(['/', 10, -2]), -5, 'Should divide by negative number');

// Test modulo
console.log('Testing modulo...');
assert.strictEqual(eva.eval(['%', 10, 3]), 1, 'Should compute 10 % 3');
assert.strictEqual(eva.eval(['%', 15, 4]), 3, 'Should compute 15 % 4');
assert.strictEqual(eva.eval(['%', 20, 5]), 0, 'Should compute 20 % 5 (no remainder)');
assert.strictEqual(eva.eval(['%', 7, 2]), 1, 'Should compute 7 % 2');

// Test nested expressions
console.log('Testing nested expressions...');
assert.strictEqual(eva.eval(['+', ['+', 1, 1], 1]), 3, 'Should evaluate nested addition');
assert.strictEqual(eva.eval(['*', ['*', 1, 2], 3]), 6, 'Should evaluate nested multiplication');
assert.strictEqual(eva.eval(['+', ['*', 2, 3], 4]), 10, 'Should evaluate mixed operations');
assert.strictEqual(eva.eval(['*', ['+', 2, 3], 4]), 20, 'Should evaluate mixed operations');
assert.strictEqual(eva.eval(['-', ['+', 10, 5], 3]), 12, 'Should evaluate nested subtraction');
assert.strictEqual(eva.eval(['/', ['*', 6, 2], 3]), 4, 'Should evaluate nested division');

// Test deeply nested expressions
console.log('Testing deeply nested expressions...');
assert.strictEqual(eva.eval(['+', ['+', ['+', 1, 1], 1], 1]), 4, 'Should evaluate triple nested addition');
assert.strictEqual(eva.eval(['*', ['*', ['*', 2, 2], 2], 2]), 16, 'Should evaluate triple nested multiplication');
assert.strictEqual(eva.eval(['+', ['*', 2, ['+', 3, 1]], 5]), 13, 'Should evaluate complex nested expression');

// Test for var
console.log('Testing variables...');
assert.strictEqual(eva.eval(['var','x',4]),4);
assert.strictEqual(eva.eval('x'),4);
assert.strictEqual(eva.eval('VERSION'),'0.1');
assert.strictEqual(eva.eval(['var','x','true']),true);

assert.strictEqual(
    eva.eval(['begin',
        ['var','x',3],
        ['var','y',2],
        ['+',['*','x','y'],6]
    ]), 12, 'Should evaluate begin block and return last expression');

// Test nested blocks with same variable name (variable shadowing)
console.log('Testing nested blocks...');
assert.strictEqual(
    eva.eval(['begin',
        ['var','x',10],
        ['begin',
            ['var','x',20],
            'x'
        ]
    ]), 20, 'Should use inner variable x (shadowing) in nested block');
assert.strictEqual(
    eva.eval(['begin',
        ['var','x',5],
        ['begin',
            ['var','x',15],
            ['+','x',1]
        ],
        'x'
    ]), 5, 'Should restore outer variable x after nested block');

// Test accessing outer scope variable from inner block
assert.strictEqual(
    eva.eval(['begin',
        ['var','x',10],
        ['begin',
            'x'  // Access outer x (not defined in inner scope)
        ]
    ]), 10, 'Should access outer variable x from inner block via parent lookup');

assert.strictEqual(
    eva.eval(['begin',
        ['var','a',5],
        ['var','b',3],
        ['begin',
            ['var','c',2],
            ['+',['*','a','b'],'c']  // Access outer a, b and inner c
        ]
    ]), 17, 'Should access multiple outer variables (a=5, b=3) and inner variable (c=2)');

// Test for undefined variable
console.log('Testing variable errors...');
assert.throws(
    () => eva.eval('undefinedVar'),
    (error) => {
        return error instanceof ReferenceError && 
               error.message === 'Variable undefinedVar is not defined';
    },
    'Should throw ReferenceError for undefined variable'
);

assert.throws(
    () => eva.eval('undefinedY'),
    (error) => {
        return error instanceof ReferenceError && 
               error.message === 'Variable undefinedY is not defined';
    },
    'Should throw ReferenceError when accessing undefined variable'
);

// Test error cases
console.log('Testing error cases...');
assert.throws(
    () => eva.eval(['unknown', 1, 2]),
    (error) => {
        return error instanceof Error && error.message === 'Unimplemented operator: unknown';
    },
    'Should throw error for unknown operator'
);

assert.throws(
    () => eva.eval([]),
    (error) => {
        return error instanceof Error && error.message === 'Invalid expression';
    },
    'Should throw error for empty array'
);

console.log('\n✅ All tests passed!');
