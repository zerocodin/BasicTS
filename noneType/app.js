var inputVal; // inputVal:unknown
var uname = 'something';
inputVal = 100;
inputVal = 'hello world';
if (typeof inputVal === 'string')
    uname = inputVal;
// console.log(uname);
// console.log(typeof inputVal);
function greetUser(name) {
    console.log('Hello ' + name);
}
greetUser('ayaan');
function createerror(errormsg, errorCode) {
    throw { message: errormsg, code: errorCode };
    console.log(errormsg);
}
createerror('Internal server error', 500);
