interface User {
	firstname: string;
	lastname: string;
    readonly company:string
    location?:string

	greetUser(): void;
	getFullName(): string;
}

/*
let user1:User
user1 = {
    firstname:'ayaan',
    lastname:'islam',

    greetUser() {
        console.log("hello user.");
    },

    getFullName() {
        return this.firstname + " " + this.lastname
    },
}
*/

interface Roles{
    getRole():string
}

class Admin implements User, Roles{
    age:number = 25
    company: string = 'Google';

	constructor(
		public firstname: string,
		public lastname: string,
	) {}
	greetUser() {
		console.log("Hello admin:", this.getFullName());
	}

    getFullName(): string {
        return this.firstname + " " + this.lastname
    }

    getRole(): string {
        return 'admin'
    }
}

class Member implements User{
    company: string = 'Google';
    location?: string | undefined = 'Bogura';

	constructor(
		public firstname: string,
		public lastname: string,
        loc?:string 
	) {
        this.location = loc
    }
	greetUser() {
		console.log("Hello member:", this.getFullName());
	}
    getFullName(): string {
        return this.firstname + " " + this.lastname
    }
}

function displayGreetMessage(user:User){
    user.greetUser()
}

let admin:User;

admin = new Admin('Ayaan', 'Islam')
// admin.company = 'Honor' // read only property

const member = new Member('Adyan', 'Wafi')

displayGreetMessage(admin)
displayGreetMessage(member)