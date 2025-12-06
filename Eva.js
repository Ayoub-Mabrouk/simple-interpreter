const { isNumber, isString } = require('./utils/helpers');

class Eva {
    eval(expression) {
        if (isNumber(expression)) {
            return expression;
        }
        if (isString(expression)) {
            return expression.slice(1, -1);
        }
    }
}

module.exports = Eva;
