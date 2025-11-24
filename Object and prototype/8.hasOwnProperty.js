let navi = Navigator.prototype
console.log(navi.hasOwnProperty('webdriver'))//true, because hasOwnProperty works only on object and not its parent i.e no prototype chain 

let nav = navigator
console.log(nav.hasOwnProperty('webdriver'))//false,  because hasOwnProperty works only on object and not its parent i.e no prototype chain 


//. thats why we made a child to inherit from the parent so as to use the parent properties
const parent = { a: 1 }

// inherits from the parent object, properties 
const child = Object.create(parent);

child.b = 2;

console.log(parent) // { a: 1 }
console.log(child.a) // 1 (inherited from parent)
console.log(child.b) // 2 (own property)
console.log(child.hasOwnProperty('a')) //false
console.log(child.hasOwnProperty('b')) // true
console.log(parent.hasOwnProperty('a')) // true
console.log(parent.hasOwnProperty('b')) // fasle




const parent1 = { greet : () => {
    return "Good Morning"
}}

// inherits from the parent object, properties 
const child1 = Object.create(parent1)

console.log(child1.greet()) // Good Morning
