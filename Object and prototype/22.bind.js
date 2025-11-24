const person = {
    surname: "BOB", 
    greet() {
         return "Hi " + this.surname
        }}

console.log(person.surname)
console.log(person.greet())


const car = {
    name: "Tesla",
    honk: function() {

        // Since car is the caller, this = car. So this.name → "Tesla". ✅ Works.
        console.log("Honk! I'm a", this.name) // Honk! I'm a Tesla
    }
}

console.log(car.name) // Tesla
car.honk() // Honk! I'm a Tesla


const tempHonk = car.honk;
tempHonk() // Honk! I'm a undefined

// .bind(car) creates a new function where (this) is permanently set to car.
const tempHonk1 = car.honk.bind(car)
tempHonk1()




const human = {
    name: "John",
    greet: function(greeting) {
        console.log(greeting + ", I'm " + this.name)
    }
}


human.greet("hello"); // hello, I'm John

const tempGreat = human.greet
tempGreat("Hola") // Hola, I'm undefined

const boundGreat = human.greet.bind(human)
boundGreat("Hola") // Hola, I'm John
console.log(boundGreat) // returna a [Function: bound greet]

const boundHello = human.greet.bind(human, "Hola")
boundHello() // Hola, I'm John



const dog = { name: "Buddy", bark: function() { console.log("Woof! I'm", this.name); } };
const cat = { name: "Whiskers", bark: function() { console.log("Meow! I'm", this.name); } };


const dogBark = dog.bark.bind(dog) // Woof! I'm Buddy
const catMeow = cat.bark.bind(cat) // Meow! I'm Whiskers
// const catMeow = cat.bark.bind(dog) // Meow! I'm Buddy
dogBark()
catMeow()


// Simulate navigator object
const fakeNavigator = {
    platform: "Linux x86_64",
    getPlatform: function() {
        return "Platform: " + this.platform;
    }
};

// Practice:
console.log(fakeNavigator.getPlatform()); // ✅ "Platform: Linux x86_64"

const tempGetPlatform = fakeNavigator.getPlatform;
console.log(tempGetPlatform()); // ❌ "Platform: undefined"

const boundGetPlatform = fakeNavigator.getPlatform.bind(fakeNavigator);
console.log(boundGetPlatform()); // ✅ "Platform: Linux x86_64"





// Simulate Worker scenario
const worker1 = { 
    id: "worker1", 
    postMessage: function(data) { 
        console.log("Worker", this.id, "received:", data); 
    }
};

const worker2 = { 
    id: "worker2", 
    postMessage: function(data) { 
        console.log("Worker", this.id, "received:", data); 
    } 
};


worker1.postMessage("hello")
worker2.postMessage("hi")

const tempPost = worker1.postMessage;
tempPost({type: "test"}); // ❌ "Worker undefined received: {type: 'test'}"



const boundToWorker1 = worker1.postMessage.bind(worker1);
const boundToWorker2 = worker2.postMessage.bind(worker2);

console.log(boundToWorker1) // [Function: bound postMessage]: The bound prefix tells you this function has a locked this context!
boundToWorker1({type: "from bound 1"}); // ✅ "Worker worker1 received: {type: 'from bound 1'}"
boundToWorker2({type: "from bound 2"}); // ✅ "Worker worker2 received: {type: 'from bound 2'}"