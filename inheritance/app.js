var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Person = /** @class */ (function () {
    function Person(name, dob, gender) {
        this.name = name;
        this.dob = dob;
        this.gender = gender;
    }
    Person.prototype.calculateAge = function () {
        console.log('Calcuate is called in parent class');
        return new Date().getFullYear() - new Date(this.dob).getFullYear();
    };
    return Person;
}());
var Employee = /** @class */ (function (_super) {
    __extends(Employee, _super);
    function Employee(n, dob, gen, salary, bonus) {
        var _this = _super.call(this, n, dob, gen) || this;
        _this.salary = salary;
        _this.bonus = bonus;
        return _this;
    }
    Employee.prototype.getSalary = function () {
        return this.salary + this.bonus;
    };
    Employee.prototype.calculateAge = function () {
        return 2026 - new Date(this.dob).getFullYear();
    };
    return Employee;
}(Person));
var emp = new Employee('ayaan', '12-09-2000', 'male', 10000, 2000);
console.log(emp);
console.log(emp.getSalary());
console.log(emp.calculateAge());
