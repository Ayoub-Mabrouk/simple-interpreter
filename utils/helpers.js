function isNumber(expression) {
    return typeof expression === 'number';
}

function isString(expression) {
    return typeof expression === 'string' && expression.startsWith('"') && expression.endsWith('"');
}

module.exports = {
    isNumber,
    isString
};
