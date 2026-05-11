function getIntegers(arr) {

    let result = [];

    for (let i = 0; i < arr.length; i++) {

        if (Number.isInteger(arr[i])) {
            result.push(arr[i]);
        }
    }

    return result;
}

console.log(getIntegers([1, NaN, 2, 'a', 'aba']));
console.log(getIntegers(['Ahmed', 12, 'Mohamed', 34, 'Mahmoud', 12, 54]));