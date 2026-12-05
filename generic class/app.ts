type Book = {
    name:string
    pages:number
    price:number
}

type Cloth = {
    name:string
    size:string
    price:number
}

class ShoppingCart<T>{
    private items:T[] = []


    addItem(item:T){
        this.items.push(item)
    }

    getItem(){
        return this.items
    }
}

const bookCart = new ShoppingCart<Book>()
bookCart.addItem({name:'A Book',pages:225, price :20})
bookCart.addItem({name:'Another Book',pages:250, price :20})

console.log(bookCart.getItem());
