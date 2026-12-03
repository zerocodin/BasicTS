// let user:{name:string;age:number} | null = null

// function getUser(){
//     const uname = 'ayaan'
//     const uage = 24
//     user={
//         name:uname,
//         age:uage
//     }
//     return user
// }

// console.log(getUser());

function printStatus(message: string, code: string | number) {
	if (typeof code === "string")
		console.log(`${message}.Status code: ${code.trim()}`);
	else console.log(`${message}.Status code: ${code}`);
}

printStatus("Request was successfull", 200);
printStatus("Resource was not found", "404");
printStatus("Resource was not found", " 404");

