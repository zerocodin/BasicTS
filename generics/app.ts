function swap<T>(arr: T[], index1: number, index2: number): T[] {
	if (
		index1 < 0 ||
		index1 >= arr.length ||
		index2 < 0 ||
		index2 >= arr.length
	) {
		throw new Error("invalid index");
	}
    [arr[index1], arr[index2]] = [arr[index2], arr[index1]]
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

function expand<T extends object, U>(obj1:T, obj2:U){
    return Object.assign(obj1,obj2)
}

let combined = expand({name:'ayaan', age:24},{name:'wafi', gender:'male'})

console.log(combined.name);