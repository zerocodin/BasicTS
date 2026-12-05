var ShoppingCart = /** @class */ (function () {
    function ShoppingCart() {
        this.items = [];
    }
    ShoppingCart.prototype.addItem = function (item) {
        this.items.push(item);
    };
    ShoppingCart.prototype.getItem = function () {
        return this.items;
    };
    return ShoppingCart;
}());
var bookCart = new ShoppingCart();
bookCart.addItem({ name: 'A Book', pages: 225, price: 20 });
bookCart.addItem({ name: 'Another Book', pages: 250, price: 20 });
console.log(bookCart.getItem());
