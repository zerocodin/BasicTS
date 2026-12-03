// type assignment
function sum(num1, num2, isPrint) {
    if (isPrint) {
        return "sum is ".concat(num1 + num2);
    }
    return num1 + num2;
}
// console.log(sum(5, 6));
var n1 = 10;
var n2 = 12;
n1 = 20;
console.log(sum(n1, n2, true));
