function swap(arr, index1, index2) {
    var _a;
    if (index1 < 0 ||
        index1 >= arr.length ||
        index2 < 0 ||
        index2 >= arr.length) {
        throw new Error("invalid index");
    }
    _a = [arr[index2], arr[index1]], arr[index1] = _a[0], arr[index2] = _a[1];
    return arr;
}
console.log(swap([1, 2, 3], 0, 3));
swap(["hello", "hi", "how are you"], 1, 2);
// const num:Array<Number>=[1,4,2]
/*
const p:Promise<number> = new Promise((resolve, reject)=>{
    setTimeout(()=>{
        resolve(100)
    },1000)
})
    */
function expand(obj1, obj2) {
    return Object.assign(obj1, obj2);
}
var combined = expand({ name: 'ayaan', age: 24 }, { name: 'wafi', gender: 'male' });
console.log(combined.name);
