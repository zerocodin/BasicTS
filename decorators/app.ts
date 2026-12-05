function Logger(target:Function){
    console.log('Logging...');
    console.log(target);
}

@Logger

class User{
    name:string = 'ayaan'
    age:number = 28

    constructor(){
        console.log('User class constructor called...');
    }
}

const u = new User()