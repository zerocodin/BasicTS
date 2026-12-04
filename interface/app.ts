interface User {
	firstname: string;
	lastname: string;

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

class Admin implements User{
    age:number = 30
    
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
}

class Member implements User{
	constructor(
		public firstname: string,
		public lastname: string,
	) {}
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

const admin = new Admin('Ayaan', 'Islam')
const member = new Member('Adyan', 'Wafi')

displayGreetMessage(admin)
displayGreetMessage(member)