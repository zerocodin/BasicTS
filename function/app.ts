/*
function return type can be many category

    number
    string
    null
    boolean
    undefind
*/
function add(num1:number, num2:number):number{
    return (num1+num2)
}

// console.log(add(12,14));

type User = {name:string; age:number}

function greetUser(user:User){
    const greetmsg = 'Hello ' + user.name;
    console.log(greetmsg);
}

let greet:(usr:User) => void;

greet = greetUser

let user = {name:'ayaan', age:24}
// greet(user)

// Callback()
let addNumbers:(n1:number, n2:number)=>number;

function sum(num1:number, num2:number){
    return num1 + num2
}
addNumbers = sum

function getResult(num1:number, num2:number, print:(str:string, n:number)=>void){
    const result = num1 + num2
    print('Sum = ', result)
}

function display(msg:string, result:number){
    console.log(msg + result);
}

getResult(12,14, display)