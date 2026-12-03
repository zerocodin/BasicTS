const str = 'hello, world!'
let str2 = 'Some string'

function roleMessage(role:'admin'| 'read'|'read-write'){
    switch(role){
        case 'admin':
            console.log('You have admin permission onthis site.');
            break
        case 'read':
            console.log('You have read permission on this site');
            break
        case 'read-write':
            console.log('You have read / write permission on this site');
            break
        default:
            console.log('unknown user permission');
    }
}

roleMessage('admin')