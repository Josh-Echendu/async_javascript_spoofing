const obj = {a: [1, 2, 3], b: [7, 8, 9], c: [4, 5, 6]}


// return a list of list of values 
obj_values = Object.values(obj)
console.log(obj_values) // [ [ 1, 2, 3 ], [ 7, 8, 9 ], [ 4, 5, 6 ] ]

random_obj = obj_values[Math.floor(Math.random() * obj_values.length)]

//  prints random item from the array
console.log(random_obj) //[ 1, 2, 3 ]




