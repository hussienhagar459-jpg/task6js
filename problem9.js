function firstLastIndex(arr, ch) {

    let first = -1;
    let last = -1;

    for (let i = 0; i < arr.length; i++) {

        if (arr[i] === ch) {

            if (first === -1) {
                first = i;
            }

            last = i;
        }
    }

    return [first, last];
}

console.log(firstLastIndex(['h','e','l','l','o'], 'l'));
console.log(firstLastIndex(['c','i','r','c','u','m','l','o','c'], 'c'));