function getPropValue(obj, key) {
    return obj[key];
}
var value = getPropValue({ name: "ayaan", age: 24 }, "name");
console.log(value);
