class Employee {
	constructor(
		public empName: string,
		private salary: number,
		public location: string,
		public isEligible: boolean,
		private hikePercent: number,
        public readonly empId:number
	) {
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

const employee = new Employee("ayaan", 20000, "Dinajpur", true, 20, 101);

console.log(employee);

// employee.salary = 40000 // not access anymore
console.log(employee.getSalary());

// employee.empId = 102
console.log(employee.empId);