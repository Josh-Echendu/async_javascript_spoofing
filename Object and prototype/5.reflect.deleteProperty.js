const obj = { a: 1, b: 2 };

Reflect.deleteProperty(obj, 'b')
console.log(obj); // { a: 1 }
