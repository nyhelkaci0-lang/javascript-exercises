const values = [3,11,7,2,9,10];
let sum = values.reduce((total, current) => total + current, 0);
console.log(sum);
function calculateAverage(array) {
    let sum = array.reduce((total, current) => total + current, 0);
    return sum / array.length;
}
console.log(calculateAverage(values));
function findMaximum(array) {
    return Math.max(...array);
}

console.log(findMaximum(values));
function findMinimum(array) {
    return Math.min(...array);
}
console.log(findMinimum(values));