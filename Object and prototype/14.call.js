function greet(greeting, puntuation){
    return greeting + ", " + this.name + puntuation;
}


let person1 = { name: 'Joshua' }

console.log(greet.call(person1, "Hello", '!'))// Hello, Joshua!


function sayName(greeting) {
    return `${greeting}, my name is ${this.name}` // 'Hello, my name is Joshua'
}


let person = { name: "Joshua" }

let proxy = new Proxy(sayName, {
    apply(target, thisArg, args){
        console.log("thisArg: ", thisArg); // {name: 'Joshua'}
        console.log("args:", args); // args: ['Hello']
        return target.apply(thisArg, args)
    }
})

console.log(proxy.call(person, "Hello"))



function showProduct(a, b) {
  return this.prefix + (a * b); // Result: 6
}

let obj = { prefix: "Result: " };

let proxys = new Proxy(showProduct, {
  apply(target, thisArg, args) {
    console.log("thisArg is:", thisArg); // thisArg is: { prefix: 'Result: ' }
    console.log("arg is:", args); // arg is: [ 2, 3 ]

    return target.apply(thisArg, args);
  }
});

console.log(proxys.call(obj, 2, 3));
// thisArg is: { prefix: 'Result: ' }
// "Result: 6"
