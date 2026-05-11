function leftMostDigit(num) {

    num = Math.abs(num);

    while (num >= 10) {
        num = Math.floor(num / 10);
    }

    return num;
}

console.log(leftMostDigit(432));
console.log(leftMostDigit(12));