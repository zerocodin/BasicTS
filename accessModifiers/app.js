var Employee = /** @class */ (function () {
    function Employee(empName, salary, location, isEligible, hikePercent, empId) {
        this.empName = empName;
        this.salary = salary;
        this.location = location;
        this.isEligible = isEligible;
        this.hikePercent = hikePercent;
        this.empId = empId;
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
var employee = new Employee("ayaan", 20000, "Dinajpur", true, 20, 101);
console.log(employee);
// employee.salary = 40000 // not access anymore
console.log(employee.getSalary());
// employee.empId = 102
console.log(employee.empId);
