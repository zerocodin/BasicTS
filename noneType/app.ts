let inputVal:any; // inputVal:unknown
let uname:string = 'something'

inputVal = 100
inputVal = 'hello world'

if(typeof inputVal === 'string')
    uname = inputVal

// console.log(uname);
// console.log(typeof inputVal);

function greetUser(name:string):void{
    console.log('Hello ' + name);
}

greetUser('ayaan')

function createerror(errormsg:string, errorCode:number):never{
    throw{message:errormsg, code:errorCode}
    console.log(errormsg);
}

createerror('Internal server error', 500)