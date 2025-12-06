const { isNumber, isString } = require('./utils/helpers');

class Eva {
    eval(expression) {
        if (isNumber(expression)) {
            return expression;
        }
        if (isString(expression)) {
            return expression.slice(1, -1);
        }
        if (Array.isArray(expression)) {
            if (expression[0] === '+') {
                return this.eval(expression[1]) + this.eval(expression[2]);
            }
            if (expression[0] === '-') {
                return this.eval(expression[1]) - this.eval(expression[2]);
            }
            if (expression[0] === '*') {
                return this.eval(expression[1]) * this.eval(expression[2]);
            }
            if (expression[0] === '/') {
                return this.eval(expression[1]) / this.eval(expression[2]);
            }
            if (expression[0] === '%') {
                return this.eval(expression[1]) % this.eval(expression[2]);
            }
        }
    }
}

module.exports = Eva;
