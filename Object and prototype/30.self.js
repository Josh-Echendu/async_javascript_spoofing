// in the main page (the browser’s main thread), the global object is window.

// window holds everything globally accessible: navigator, document, setTimeout, etc.

// You can also use self in the main thread, and it points to the same object as window.


//Main thread / main window:
console.log(window.navigator) // Navigator {vendorSub: '', productSub: '20030107', vendor: 'Google Inc.', maxTouchPoints: 1, scheduling: Scheduling, …}
console.log(self.navigator) // Navigator {vendorSub: '', productSub: '20030107', vendor: 'Google Inc.', maxTouchPoints: 1, scheduling: Scheduling, …}

//Web Worker thread:
window.navigator  //// ❌ window is undefined in a worker
self.navigator   // ✅ self is the global object in a worker


//self in JS = global object for the current scope (window in main thread, worker in worker thread).

// Main thread / main window:
window.navigator // works
self.navigator   // also works, self === window here

// Web Worker thread:
window.navigator // ❌ window is undefined in a worker
self.navigator   // ✅ self is the global object in a worker

// Main thread: self === window : which is the global object for the main thread
// Worker thread: self === global scope of the worker
