function isEven(number: number): boolean {
    return number % 2 === 0;
}

const num = 7;

if (isEven(num)) {
    console.log(`${num} is even.`)
} else {
    console.log(`${num} is odd.`);
}