// type assignment

function sum(num1:number, num2:number, isPrint:boolean){
    if(isPrint){
        return `sum is ${num1 + num2}`
    }
    return num1 + num2
}

// console.log(sum(5, 6));

let n1:number = 10
let n2:number = 12

n1 = 20

console.log(sum(n1,n2, true));