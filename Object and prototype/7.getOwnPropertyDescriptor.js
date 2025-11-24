const obj = { a: '10' };

const desc = Object.getOwnPropertyDescriptor(obj, 'a')
console.log(desc) // {value: 10, writable: true, enumerable: true, configurable: true}

// due to the fact that the object(obj) can be deleted i.e configurable == true
Reflect.deleteProperty(obj, 'a')
console.log(Object.getOwnPropertyDescriptor(obj, 'a')) //undefined



const obj1 = {}
Object.defineProperty(obj1, "object", {
    value: 10,
    writable: false, // we cant update the value
    configurable: false, // we cant alter the object
    enumerable: true // can be used with keys and be used in a loop
})

const desc2 = Object.getOwnPropertyDescriptor(obj1, 'object')
console.log("ex2: ", desc2)
console.log('ex2', Object.keys(obj1))


// 3️⃣ How it works

// It only checks the object itself, not its parent/prototype i.e no prototype chaining.

// If the property doesn’t exist → returns undefined.

// Can be used to inspect properties before changing or deleting them.


// Deleting 'webdriver' from nav → removes it from the instance.

// Deleting 'webdriver' from proto → removes it from the prototype.

// 'in' operator → checks nav + proto (child + parent).

// getOwnPropertyDescriptor → checks only proto (parent object itself).