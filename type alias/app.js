var str = 'Hello';
function getFullName(user) {
    return user.firstname + " " + user.lastname;
}
function isEligibleForVoting(user) {
    return user.age >= 18;
}
var user = { firstname: 'ayaan', lastname: 'islam', age: 24 };
console.log(getFullName(user));
console.log(isEligibleForVoting(user));
