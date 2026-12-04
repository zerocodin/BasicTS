var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var users = ['ayaan', 'wafi', 'jone'];
console.log(users);
console.log.apply(console, users);
//deep array
var copyArray = __spreadArray([], users, true);
copyArray.push('marry');
console.log(copyArray);
