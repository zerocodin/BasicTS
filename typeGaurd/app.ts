/*
type StringOrNumber = string | number

function addition(a:StringOrNumber, b:StringOrNumber){
    if(typeof a === 'string' || typeof b === 'string'){
        return a.toString() + b.toString()
    }
    return a + b;
}

addition('hello', 'wolrd')
addition(20, 30)
addition('hello', 30)
*/

/*
class Animal{
    makeSound(){
        console.log('Generic animal sound');
    }
}

class Dog extends Animal{
    bark(){
        console.log('woof woof');
    }
}

function makeCreatureSound(creature:Animal){
    if(creature instanceof Dog){
        creature.bark()
        return;
    }
    creature.makeSound()
}

let animal = new Animal()
let dog = new Dog()
makeCreatureSound(animal)
makeCreatureSound(dog)
*/

interface User{
    name:string
    email?:string
}

function greetUser(user:User){
    if('email' in user){
    console.log(`hello, ${user.name}. your email is ${user.email}`);
return
    }
    console.log(`hello, ${user.name}. you don't have an email`);
}

greetUser({name:'ayaan'})
greetUser({name:'ayaan', email:"ayaan@gmail.com"})