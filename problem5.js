function largestNumbers(arr) {

    let result = [];

    for (let i = 0; i < arr.length; i++) {

        let max = arr[i][0];

        for (let j = 1; j < arr[i].length; j++) {

            if (arr[i][j] > max) {
                max = arr[i][j];
            }
        }

        result.push(max);
    }

    return result;
}

console.log(largestNumbers([[1, 2, 3, 4], [45, 73, 12], [13, 13, 10]]));