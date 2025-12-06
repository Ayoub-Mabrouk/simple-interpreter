const { isNumber, isString, isVariableName } = require('./utils/helpers');
const Environment = require('./Environment');
class Eva {
    constructor(global = new Environment()){
        this.global = global;
    }
    eval(expression, env = this.global) {
        // Handle primitive values
        if (isNumber(expression)) {
            return expression;
        }
        
        if (isString(expression)) {
            return expression.slice(1, -1);
        }
        
        if(isVariableName(expression)){
            return env.lookUp(expression);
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
        
        if(expression[0]==='var'){
            const [_,name,value] = expression;
            return env.define(name,this.eval(value));
        }
        
        throw new Error(`Unimplemented operator: ${operator}`);
    }
}

module.exports = Eva;
