const { isNumber, isString } = require('./utils/helpers');

class Eva {
    eval(expression) {
        // Handle primitive values
        if (isNumber(expression)) {
            return expression;
        }
        
        if (isString(expression)) {
            return expression.slice(1, -1);
        }
        
        // Handle expressions (arrays)
        if (!Array.isArray(expression) || expression.length === 0) {
            throw new Error('Invalid expression');
        }
        
        const operator = expression[0];
        const operands = expression.slice(1);
        
        // Binary operators
        const binaryOperators = {
            '+': (a, b) => a + b,
            '-': (a, b) => a - b,
            '*': (a, b) => a * b,
            '/': (a, b) => a / b,
            '%': (a, b) => a % b
        };
        
        if (binaryOperators[operator]) {
            if (operands.length !== 2) {
                throw new Error(`Operator ${operator} requires exactly 2 operands`);
            }
            const left = this.eval(operands[0]);
            const right = this.eval(operands[1]);
            return binaryOperators[operator](left, right);
        }
        
        throw new Error(`Unimplemented operator: ${operator}`);
    }
}

module.exports = Eva;
