// custom type
type stringType = string
let str:stringType = 'Hello'

type User = {firstname:string; lastname:string; age:number}
function getFullName(user:User){
    return user.firstname + " " + user.lastname;
}

function isEligibleForVoting(user:User){
    return user.age >= 18
}

let user:User = {firstname:'ayaan', lastname:'islam', age:24} 

console.log(getFullName(user));

console.log(isEligibleForVoting(user));