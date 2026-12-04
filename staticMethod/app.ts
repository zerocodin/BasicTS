class Employee{
    public firstname:string;
    public lastname:string;
    public static count:number =0;

    constructor(firstname:string, lastname:string){
        this.firstname = firstname
        this.lastname = lastname
        Employee.count++
    }

    getFullName(){
        return this.firstname + " "+this.lastname
    }

    static sayHello(){
        return 'Hi, there!'
    }
}

const emp1 = new Employee('ayaan', 'islam')

console.log(Employee.count);

const emp2 = new Employee('ayaan', 'islam')

console.log(Employee.count);

console.log(Employee.sayHello());