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
            const left = this.eval(operands[0],env);
            const right = this.eval(operands[1],env);
            return binaryOperators[operator](left, right);
        }
        
        if(expression[0]==='var'){
            const [_,name,value] = expression;
            return env.define(name,this.eval(value,env));
        }
        
        if(expression[0]==='begin'){
            const blockEnv = new Environment({},env);
            return this._evalBlock(expression,blockEnv);
        }
        throw new Error(`Unimplemented operator: ${operator}`);
    }

    _evalBlock(block,env){
        let result;
        const [_tag,...expressions] = block;
        expressions.forEach(expression => {
            result = this.eval(expression,env);
        });
        return result;
    }
}

module.exports = Eva;
