var Person = /** @class */ (function () {
    function Person() {
    }
    Person.getInstance = function () {
        if (Person._instance) {
            return Person._instance;
        }
        Person._instance = new Person();
        return new Person();
    };
    return Person;
}());
// const person = new Person() // not work for private constructor
var person1 = Person.getInstance();
var person2 = Person.getInstance();
console.log(person1 === person2);
