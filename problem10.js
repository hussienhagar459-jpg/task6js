function consecutiveSum(arr, target) {

    for (let i = 0; i < arr.length; i++) {

        let sum = 0;

        for (let j = i; j < arr.length; j++) {

            sum += arr[j];

            if (sum === target) {
                return true;
            }
        }
    }

    return false;
}

console.log(consecutiveSum([1,2,3,4,5], 7));
console.log(consecutiveSum([1,2,3,4,5], 10));