let users = { name: "mira" };
console.log(users.name)


//Object.defineProperty(object, propertyName, descriptor);
// object → the object to modify

// propertyName → name of the property

// descriptor → an object that describes how the property should behave

// get() -> to get value

// setters() -> to update value


// Example 1: Lock a property

let user = {};

Object.defineProperty(user, "name", {
  value: "Joshua",
  writable: false,      // cannot change
  enumerable: true,     // shows up in loops
  configurable: false   // cannot delete or redefine
});

console.log("ex2: ", user.name); // "Joshua"
user.name = "Mike";     // ignored (no error in non-strict mode)
console.log("ex2: ", user.name); // still "Joshua"


let person = { age: 25 };

Object.defineProperty(person, "ssn", {
    value: "123-456-7",
    enumerable: false // invisible in loops
});

console.log("ex3: ", person.ssn)  // "123-45-6789"
console.log("ex3: ", Object.keys(person)) // ["age"] → ssn is hidden


// Example 3: Getter/Setter

let person1 = { first: "josh", last: "Echendu"};

// Whenever you try to read user.fullName, this getters() function runs.
Object.defineProperty(person1, "fullname", {
    get() {
        return this.first + " " + this.last;
    },

    // setters is for assigbing new values to the person1 object
    set(value){
        [this.first, this.last] = value.split(" ")
    }

});

console.log("ex4: ", person1.fullname)
console.log("ex4: ", person1.fullname = 'adaora azubuike')
console.log(person1)

// we want to update the value of the object
let ada = {china: '2'}

Object.defineProperty(ada, 'china', {
    value: '5'
})
console.log(ada)



