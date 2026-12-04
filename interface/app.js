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
        this.age = 25;
        this.company = 'Google';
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
    function Member(firstname, lastname, loc) {
        this.firstname = firstname;
        this.lastname = lastname;
        this.company = 'Google';
        this.lastname = loc;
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
var admin;
admin = new Admin('Ayaan', 'Islam');
// admin.company = 'Honor' // read only property
var member = new Member('Adyan', 'Wafi', 'Dinajpur');
displayGreetMessage(admin);
displayGreetMessage(member);
