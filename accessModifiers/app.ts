class Employee {
	public empName: string;
	private salary: number;
	baseLocation: string;
	isEligible: boolean;
	private hikePercent: number;

	constructor(
		name: string,
		sal: number,
		loc: string,
		isEligible: boolean,
		hikePercent: number,
	) {
		this.empName = name;
		this.salary = sal;
		this.baseLocation = loc;
		this.isEligible = isEligible;
		this.hikePercent = hikePercent;
	}

	getSalary() {
		if (this.isEligible) {
			this.getNewSalary();
		}
		return this.salary;
	}

	private getNewSalary() {
		return this.salary + (this.salary * this.hikePercent) / 100;
	}
}

const employee = new Employee("ayaan", 20000, "Dinajpur", true, 20);

console.log(employee);

// employee.salary = 40000 // not access anymore
console.log(employee.getSalary());
