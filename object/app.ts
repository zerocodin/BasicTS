let person:{name:string, age:number} = {
    name:'jhon',
    age:25
}

console.log(person);

person = {name:'mark', age:24}
console.log(person.name);
console.log(person['age']);

let person1:{
    name:string,
    age:number,
    address:{
        city:string,
        country:string
    }
}={
    name:'Ayaan',
    age:24,
    address:{
        city:'Dinajpur',
        country:'Bangladesh'
    }
}
console.log(person1.address);