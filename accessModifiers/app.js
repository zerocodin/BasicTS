var Employee = /** @class */ (function () {
    function Employee(name, sal, loc, isEligible, hikePercent) {
        this.empName = name;
        this.salary = sal;
        this.baseLocation = loc;
        this.isEligible = isEligible;
        this.hikePercent = hikePercent;
    }
    Employee.prototype.getSalary = function () {
        if (this.isEligible) {
            this.getNewSalary();
        }
        return this.salary;
    };
    Employee.prototype.getNewSalary = function () {
        return this.salary + (this.salary * this.hikePercent) / 100;
    };
    return Employee;
}());
var employee = new Employee("ayaan", 20000, "Dinajpur", true, 20);
console.log(employee);
// employee.salary = 40000 // not access anymore
console.log(employee.getSalary());
