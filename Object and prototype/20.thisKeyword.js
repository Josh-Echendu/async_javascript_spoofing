function Dog(name){
    this.name = name;
}

const rex = new Dog("Rex");
console.log(rex.name)// Rex



function Cat(name) {
    this.name = name;
}

Cat.prototype.meow = function() {
    return this.name + " says meow";
}

const kitty = new Cat("Luna");
console.log(kitty.meow()); //Luna says meow

function Car(brand) {
    this.brand = brand;
}

Car.prototype.drive = function() {
    return this.brand + " is driving";
}

const bmw = new Car("BMW");
const audi = new Car("Audi");

console.log(bmw.drive()) // BMW is driving
console.log(audi.drive()) // Audi is driving

