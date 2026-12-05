type stringOrNumber = string | number
type boolOrNumber = boolean | number
type myNumberType = stringOrNumber & boolOrNumber

let x:stringOrNumber = 5
let y:myNumberType = 7

// console.log(typeof x);
// console.log(typeof y);

type user = {  // we can also do this by using interface
    name:string,
    age:number,
}

type admin = {
    name:string,
    role:string,
}

type adminUser = user & admin

var ayaan:adminUser = {
    name:'Ayaan',
    age:24,
    role:'admin'
}

function processOrder(order:Order & {status:string}){
    console.log(order.id, order.items, order.status);
}

interface Order{
    id:number
    items:string[]
}

processOrder({id:123, items:['item1', 'item2'], status:'shiped'})