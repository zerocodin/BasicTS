function LoggerDecorator(logMsg:string){
    function Logger(target:Function){
    console.log('Logging...');
    console.log(logMsg);
    }
return Logger
}

function Template(template:string, elementId:string){
    
}

@LoggerDecorator('This is custom Logger...')

class User{
    name:string = 'ayaan'
    age:number = 28

    constructor(){
        console.log('User class constructor called...');
    }
}

const u = new User()