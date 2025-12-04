class Environment {
    constructor(record = {}, parent = null){
        this.record = record;
        this.parent = parent;
    }
    define(name,value) {
        this.record[name] = value;
        return value;
    }
    lookUp(name){
        // First check current scope
        if(this.record.hasOwnProperty(name)){
            return this.record[name];
        }
        // If not found, check parent scope (recursive lookup)
        if(this.parent){
            return this.parent.lookUp(name);
        }
        // If no parent and not found, throw error
        throw new ReferenceError(`Variable ${name} is not defined`);
    }
}

module.exports = Environment;