var Person = /** @class */ (function () {
    function Person(name) {
        this._age = null;
        this.name = name;
    }
    Object.defineProperty(Person.prototype, "age", {
        get: function () {
            if (this._age != null) {
                return this._age;
            }
            throw new Error("Age is not defined for this person : ".concat(this.name));
        },
        set: function (value) {
            if (value > 0)
                this._age = value;
            throw new Error("Age can't be a negative value");
        },
        enumerable: false,
        configurable: true
    });
    return Person;
}());
var person = new Person("ayaan");
person.age = 24;
console.log(person.age);
