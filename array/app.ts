let person:(string|number)[] = ['ayaan', 28, 'male', 1000] //type string, number

// person.push(true) //false

let names = ['ayaan', 'wafi'] // type string
let ages:number[] = [14, 25, 34] //type number

ages.push(50)

console.log(ages);

for(let age of ages){
    console.log(age);
}