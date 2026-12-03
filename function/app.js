/*
function return type can be many category

    number
    string
    null
    boolean
    undefind
*/
function add(num1, num2) {
    return (num1 + num2);
}
function greetUser(user) {
    var greetmsg = 'Hello ' + user.name;
    console.log(greetmsg);
}
var greet;
greet = greetUser;
var user = { name: 'ayaan', age: 24 };
// greet(user)
// Callback()
var addNumbers;
function sum(num1, num2) {
    return num1 + num2;
}
addNumbers = sum;
function getResult(num1, num2, print) {
    var result = num1 + num2;
    print('Sum = ', result);
}
function display(msg, result) {
    console.log(msg + result);
}
getResult(12, 14, display);
