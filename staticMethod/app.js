var Employee = /** @class */ (function () {
    function Employee(firstname, lastname) {
        this.firstname = firstname;
        this.lastname = lastname;
        Employee.count++;
    }
    Employee.prototype.getFullName = function () {
        return this.firstname + " " + this.lastname;
    };
    Employee.sayHello = function () {
        return 'Hi, there!';
    };
    Employee.count = 0;
    return Employee;
}());
var emp1 = new Employee('ayaan', 'islam');
console.log(Employee.count);
var emp2 = new Employee('ayaan', 'islam');
console.log(Employee.count);
console.log(Employee.sayHello());
