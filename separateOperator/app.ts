const users:string[] = ['ayaan', 'wafi', 'jone']

console.log(users);

console.log(...users);

//deep array
const copyArray =  [...users]

copyArray.push('marry')

console.log(copyArray);