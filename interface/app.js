/*
let user1:User
user1 = {
    firstname:'ayaan',
    lastname:'islam',

    greetUser() {
        console.log("hello user.");
    },

    getFullName() {
        return this.firstname + " " + this.lastname
    },
}
*/
var Admin = /** @class */ (function () {
    function Admin(firstname, lastname) {
        this.firstname = firstname;
        this.lastname = lastname;
    }
    Admin.prototype.greetUser = function () {
        console.log("Hello admin:", this.getFullName());
    };
    Admin.prototype.getFullName = function () {
        return this.firstname + " " + this.lastname;
    };
    return Admin;
}());
var Member = /** @class */ (function () {
    function Member(firstname, lastname) {
        this.firstname = firstname;
        this.lastname = lastname;
    }
    Member.prototype.greetUser = function () {
        console.log("Hello member:", this.getFullName());
    };
    Member.prototype.getFullName = function () {
        return this.firstname + " " + this.lastname;
    };
    return Member;
}());
function displayGreetMessage(user) {
    user.greetUser();
}
var admin = new Admin('Ayaan', 'Islam');
var member = new Member('Adyan', 'Wafi');
displayGreetMessage(admin);
displayGreetMessage(member);
