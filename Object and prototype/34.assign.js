
// 1. Basic Copy
const target = {};
const source = { name: 'Alice', age: 25 };

Object.assign(target, source);

console.log(target) // {name: 'Alice', age: 25}

// 2. Merge Multiple Objects
const targets = { country: "USA" };
const source1 = { name: "Alice" };
const source2 = { age: 25 };

Object.assign(targets, source1, source2);
console.log(targets);// {country: 'USA', name: 'Alice', age: 25}



// 3. Overwrite Existing Properties
const target3 = { name: 'Bob', age: 20 };
const source3 = { name: "Alice" };
const source4 = { age: 27 }

Object.assign(target3, source3, source4);
console.log(target3) // {name: 'Alice', age: 27}




//4. Cloning an Object
const person = { name: "Alice", age: 25 };

const clone = Object.assign({}, person);
console.log(clone); // {name: 'Alice', age: 25}

console.log(clone === person); // false
// false (clone is a new object, not the same one)


//5. Combining Multiple Sources into a New Object

const obj1 = { a: 1 };
const obj2 = { b: 2 };
const obj3 = { c: 3 };

const combined = Object.assign({}, obj1, obj2, obj3);

console.log(combined); // { a: 1, b: 2, c: 3 }


