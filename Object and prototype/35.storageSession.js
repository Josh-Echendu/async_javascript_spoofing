// Save data
sessionStorage.setItem('myKey', 'Hello world');

// Retrieve data
console.log(sessionStorage.getItem('myKey')); // prints: Hello world

// Remove data
sessionStorage.removeItem('myKey');

// Clear all session storage
sessionStorage.clear();
