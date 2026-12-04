abstract class Employee {
	public firstname: string;
	public lastname: string;

	abstract getSalary(): number;

	constructor(fn: string, ln: string) {
		this.firstname = fn;
		this.lastname = ln;
	}
}

class PermanentEmployee extends Employee{
    monthlySalary:number

    constructor(fn:string, ln:string, salary:number){
        super(fn, ln)
        this.monthlySalary = salary
    }

    getSalary(): number {
        return this.monthlySalary * 12
    }
}

class ContractEmployee extends Employee{
    hourlySalary:number

    constructor(fn:string, ln:string, salary:number){
        super(fn,ln)
        this.hourlySalary = salary
    }

    getSalary(): number {
        return this.hourlySalary * 9 * 365;
    }
}

const emp1 = new PermanentEmployee('ayaan', 'islam', 20000)

console.log(emp1.getSalary());

const emp2 = new ContractEmployee('adyan', 'wafi', 900)
console.log(emp2.getSalary());