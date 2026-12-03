let employee:(number | string | boolean) [] = [123, "ayaan", 200, true]; // type now array

let employee1: [number, string, number, boolean] = [123, "ayaan", 200, true]; // this is a tupple

console.log(typeof employee);
console.log(typeof employee1);

employee1.push(100)// exception in the case of tupple
console.log(employee1)