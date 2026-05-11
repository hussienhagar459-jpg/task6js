function countNumbers(arr) {

    let positive = 0;
    let negative = 0;
    let even = 0;
    let odd = 0;

    for (let i = 0; i < arr.length; i++) {

        if (arr[i] > 0) {
            positive++;
        }

        if (arr[i] < 0) {
            negative++;
        }

        if (arr[i] % 2 === 0) {
            even++;
        } else {
            odd++;
        }
    }

    console.log("Positive =", positive);
    console.log("Negative =", negative);
    console.log("Even =", even);
    console.log("Odd =", odd);
}

countNumbers([5, 7, -2, 0, 4, -8, -3, 6]);