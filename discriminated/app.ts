interface circle {
    kind:'circle'
	redius: number;
}
interface square {
    kind:'square'
	length: number;
}

type Shape = circle | square;

function calArea(shape: Shape) {
    /*
	if ("redius" in shape) {
		return 3.14 * shape.redius * shape.redius;
	}
	return shape.length * shape.length
    */
   switch(shape.kind){
    case 'circle':
		return 3.14 * shape.redius * shape.redius;
        break;
    case 'square':
	return shape.length * shape.length
    default:
        return 'you entered wrong shape'
   }
}

console.log(calArea({ kind:'square',length: 12}));
console.log(calArea({ kind:'circle',redius: 12 }));
