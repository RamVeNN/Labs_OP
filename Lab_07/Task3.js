'use strict'

function unique(array) {
    return array.filter((item, index) => {
        return array.indexOf(item) === index;
    });
}

const result = unique([2, 1, 1, 3, 2]);
console.log(result);
