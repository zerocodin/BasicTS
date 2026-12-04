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
var Employee = /** @class */ (function () {
    function Employee(fn, ln) {
        this.firstname = fn;
        this.lastname = ln;
    }
    return Employee;
}());
var PermanentEmployee = /** @class */ (function (_super) {
    __extends(PermanentEmployee, _super);
    function PermanentEmployee(fn, ln, salary) {
        var _this = _super.call(this, fn, ln) || this;
        _this.monthlySalary = salary;
        return _this;
    }
    PermanentEmployee.prototype.getSalary = function () {
        return this.monthlySalary * 12;
    };
    return PermanentEmployee;
}(Employee));
var ContractEmployee = /** @class */ (function (_super) {
    __extends(ContractEmployee, _super);
    function ContractEmployee(fn, ln, salary) {
        var _this = _super.call(this, fn, ln) || this;
        _this.hourlySalary = salary;
        return _this;
    }
    ContractEmployee.prototype.getSalary = function () {
        return this.hourlySalary * 9 * 365;
    };
    return ContractEmployee;
}(Employee));
var emp1 = new PermanentEmployee('ayaan', 'islam', 20000);
console.log(emp1.getSalary());
var emp2 = new ContractEmployee('adyan', 'wafi', 900);
console.log(emp2.getSalary());
