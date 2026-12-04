class Person {
	name: string;
	dob: string;
	gender: string;

	constructor(name: string, dob: string, gender: string) {
		this.name = name;
		this.dob = dob;
		this.gender = gender;
	}

	calculateAge() {
		return new Date().getFullYear() - new Date(this.dob).getFullYear();
	}
}

class Employee extends Person {
	salary: number;
	bonus: number;

	constructor(
		n: string,
		dob: string,
		gen: string,
		salary: number,
		bonus: number,
	) {
        super(n,dob,gen)

		this.salary = salary;
		this.bonus = bonus;
	}

	getSalary() {
		return this.salary + this.bonus;
	}
}

const emp = new Employee('ayaan', '12-09-2000', 'male', 10000, 2000)
console.log(emp);
console.log(emp.getSalary());