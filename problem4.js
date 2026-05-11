function mySlice(arr, start, end) {

    let result = [];

    if (end === undefined) {
        end = arr.length;
    }

    for (let i = start; i < end; i++) {
        result.push(arr[i]);
    }

    return result;
}

console.log(mySlice([1, 2, 3, 4, 5], 1, 4));