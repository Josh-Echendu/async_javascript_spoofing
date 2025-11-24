const arr = [1, 2, 3];


const mapped = arr.map(x => [x, x * 2])
console.log(mapped) // [ [ 1, 2 ], [ 2, 4 ], [ 3, 6 ] ]



const flatmapped = arr.flatMap(x => [x, x * 2])
console.log(flatmapped) //[ 1, 2, 2, 4, 3, 6 ]