'use strict';

function contract(fn, ...types) {
    return function(...args) {
        const argTypes = types.slice(0, -1);
        const returnType = types[types.length - 1];

        if (args.length !== argTypes.length) {
            throw new TypeError('Invalid number of arguments');
        }

        args.forEach((arg, index) => {
            if (typeof arg !== argTypes[index].name.toLowerCase()) {
                throw new TypeError('Invalid argument type');
            }
        });

        const result = fn(...args);

        if (typeof result !== returnType.name.toLowerCase()) {
            throw new TypeError('Invalid return type');
        }

        return result;
    };
}

const add = (a, b) => a + b;
const addNumbers = contract(add, Number, Number, Number);

console.log(addNumbers(2, 3)); 

try {
    console.log(addNumbers(2, '3'));
} catch (error) {
    console.log(error.name + ': ' + error.message);
}