// const ADMIN = 0
// const READ_ONLY = 1
// const WRITE_ONLY = 2
// const READ_WRITE = 3

enum Roles {
	ADMIN,
	READ_ONLY,
	WRITE_ONLY,
	READ_WRITE,
}

const user = {
	name: "john",
	age: 30,
	gender: "male",
	role: Roles.ADMIN,
};

if (user.role === Roles.ADMIN) {
	console.log("This user is an admin");
}
