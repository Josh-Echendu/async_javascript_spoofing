let person = { name: "Josh" };

console.log(person.toString); 
console.log(Object.getPrototypeOf(person))
// you didn’t define toString yourself
// but you can still use it because it comes from Object.prototype



// 👉 It simply returns the parent (prototype) of an object.

let person1 = {name:"josh"}
let proto = Object.getPrototypeOf(person1)
console.log(proto)
// person1 → is an object (because {} creates an object).

// In the inheritance chain, person1 is also the child.

// Its parent (prototype) is Object.prototype.



let nums = [1, 2, 3];
let proto1 = Object.getPrototypeOf(nums);
console.log(proto1); 
// Shows methods like push, pop, map, filter...

// so nums -> is an object ( because [] creates an Array)
// in the inheritance chain , nums is also the child
// it parent (prototype) is Object.prototype

