let nav = { webdriver: true };
const result = { inNavigator: ('webdriver' in nav) };
console.log(result.inNavigator); // true

// returns a boolean after deleting
Reflect.deleteProperty(nav, 'webdriver')
console.log('webdriver' in nav) // false
console.log(nav) //{}





// JS first looks directly on the object (navigator).

// If it doesn’t find it, it checks the parent (Navigator.prototype).

// If still not found, checks grandparent (Object.prototype), and so on.

// Returns true if it exists anywhere along the chain, false otherwise.

// Bots often delete navigator.webdriver to make 'webdriver' in navigator return false.