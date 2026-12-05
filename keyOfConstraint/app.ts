function getPropValue<T extends object, U extends keyof T>(obj: T, key: U) {
	return obj[key];
}

let value = getPropValue({ name: "ayaan", age: 24 }, "name");
console.log(value);