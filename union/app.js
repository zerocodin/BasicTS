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
function printStatus(message, code) {
    if (typeof code === "string")
        console.log("".concat(message, ".Status code: ").concat(code.trim()));
    else
        console.log("".concat(message, ".Status code: ").concat(code));
}
printStatus("Request was successfull", 200);
printStatus("Resource was not found", "404");
printStatus("Resource was not found", " 404");
