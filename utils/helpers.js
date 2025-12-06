function isNumber(expression) {
    return typeof expression === 'number';
}

function isString(expression) {
    return typeof expression === 'string' && expression.startsWith('"') && expression.endsWith('"');
}

function isVariableName(expression) {
    return typeof expression ==='string' && /^[a-zA-Z][a-zA-Z0-9_]*$/.test(expression);
}

module.exports = {
    isNumber,
    isString,
    isVariableName
};
