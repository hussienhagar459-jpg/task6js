function checkString(str) {

    let count = {};

    for (let i = 0; i < str.length; i++) {

        let ch = str[i];

        if (count[ch]) {
            count[ch]++;
        } else {
            count[ch] = 1;
        }
    }

    let values = Object.values(count);

    return values.length === 2 &&
           values[0] === 2 &&
           values[1] === 2;
}

console.log(checkString("ASSA")); 
console.log(checkString("STTO")); 
console.log(checkString("FFEE")); 