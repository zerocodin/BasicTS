class Person{
    private static _instance:Person

    private constructor(){

    }

    static getInstance(){
        if(Person._instance){
            return Person._instance;
        }
        Person._instance = new Person()
        return new Person()
    }
}

// const person = new Person() // not work for private constructor

const person1 = Person.getInstance()
const person2 = Person.getInstance()

console.log(person1 === person2);