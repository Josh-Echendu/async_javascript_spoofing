
let nav2 = Navigator.prototype
console.log(Object.getOwnPropertyDescriptor(nav2, 'webdriver'))


let nav = navigator
console.log(Object.getOwnPropertyDescriptors(nav, 'webdriver'))


// 3️⃣ How it works

// It only checks the object itself, not its parent/prototype i.e no prototype chaining.

// If the property doesn’t exist → returns undefined.

// Can be used to inspect properties before changing or deleting them.


// navigator is the child / instance object.

// getOwnPropertyDescriptor only checks the object itself, not its prototype chain.

// If webdriver is not directly on the instance, it returns undefined.

// This is why you see undefined — navigator inherits webdriver from Navigator.prototype, but it doesn’t have it as its own property.


'webdriver' in navigator  // true, found in prototype chain
Object.getOwnPropertyDescriptor(navigator, 'webdriver') // undefined, not own property
Object.getOwnPropertyDescriptor(Navigator.prototype, 'webdriver') // true descriptor exists
