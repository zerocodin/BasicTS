var x = 5;
var y = 7;
var ayaan = {
    name: 'Ayaan',
    age: 24,
    role: 'admin'
};
function processOrder(order) {
    console.log(order.id, order.items, order.status);
}
processOrder({ id: 123, items: ['item1', 'item2'], status: 'shiped' });
