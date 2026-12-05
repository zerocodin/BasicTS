// type SumFn = (num1:number, num2:number) => number
interface SumFn{
    (num1:number, num2:number):number
}

let add:SumFn;

add = (n1:number, n2:number)=>{
    return n1 + n2
}