/*
type StringOrNumber = string | number

function addition(a:StringOrNumber, b:StringOrNumber){
    if(typeof a === 'string' || typeof b === 'string'){
        return a.toString() + b.toString()
    }
    return a + b;
}

addition('hello', 'wolrd')
addition(20, 30)
addition('hello', 30)
*/
function greetUser(user) {
    if ('email' in user) {
        console.log("hello, ".concat(user.name, ". your email is ").concat(user.email));
        return;
    }
    console.log("hello, ".concat(user.name, ". you don't have an email"));
}
greetUser({ name: 'ayaan' });
greetUser({ name: 'ayaan', email: "ayaan@gmail.com" });
