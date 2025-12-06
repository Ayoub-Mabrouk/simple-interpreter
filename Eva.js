const { isNumber } = require('./utils/helpers');

class Eva {
    eval(expression) {
        if (isNumber(expression)) {
            return expression;
        }
    }
}

module.exports = Eva;
