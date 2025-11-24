function greet(name, surname) {
    return "Hello " + name + " " + surname;
}


console.log(greet.apply(null, ['Joshua', 'Echendu'])); // Hello Joshua
// null → we don’t care about this
// ["Joshua"] → arguments array


function sayHi(names) {
    return "Hi, I am " + this.name +' ' + names;
}
const person = { name: "Alice" };

console.log(sayHi.apply(person, ["samskid"])); // Hi, I am Alice




const sum = (a, b, c) => {
    return a+b+c
}

console.log(sum.apply(null, [1, 2, 3]));//6


const numbers = [5, 3, 9];
console.log(Math.max.apply(null, numbers))//9


const personz = {
    surname: "BOB",
    greet() {
        return "Hi " + this.name;
    }
}
boyName = { name: "Charlie"}
console.log(personz.greet.apply(boyName))// Hi Charlie


function showLength(){
    return this.length;
}

console.log(showLength.apply([1, 2, 3]))// 3






