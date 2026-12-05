interface Product {
	id: number;
	name: string;
	[prop: string]: string | number;
}

const product1: Product = {
	id: 1,
	name: "T-shirt",
	color: "Red",
	price: 123,
};

const product2: Product = {
	id: 2,
	name: "Mug",
	material: "Ceramic",
	capacity: 300,
};

interface Settings{
    [props:string]:boolean|string|number

}

const mySettings:Settings={
    darkMode:true,
    fontSize:16,
    customTheme:'pink'
}

interface User{
    name:string
    [prop:string]:any
}

const users: User[]=[
    {name:'ayaan', age:30, gender:'male'},
    {name:'wafi', interests:['music', 'sports'], location:'dinajpur'}
]