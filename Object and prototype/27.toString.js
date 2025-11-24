Object.prototype.toString.call("abc"); // when you use toString.call('abc') the 'abc' is always wrapped as a string object
// this = String("abc")

Object.prototype.toString.call(123); // when you use toString.call(123) the 123 is always wrapped as a Number object
// this = Number(123) 

Object.prototype.toString.call(true); // when you use toString.call(true) the true is always wrapped as a boolean object
// this = Boolean(true)

Object.prototype.toString.call([1,2,3]); // when you use toString.call([1, 2, 3]) the [1, 2, 3] is always wrapped as a array object
// this = Array(3)

Object.prototype.toString.call(navigator.userAgent);
// this = String("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)...")


// a primitive is just like a string , number, boolean etc 

navigator.userAgent // userAgent is a primitive
// "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)..."


Object.prototype.toString.call(navigator.userAgent) // '[object String]'
// 'this' inside = new String("Mozilla/5.0 ...")

// '[object String]' === // "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)..."
this === navigator.userAgent  //// false, because one is object wrapper, one is primitive string



// const originalToString = Object.prototype.toString;

// Object.defineProperty(Object.prototype, 'toString', {
//   configurable: true,
//   writable: true,
//   value: function toStringPatched() {
//     try {
//       // Normalize `this` to a primitive string for reliable comparison
//       if ((typeof this === 'string' || this instanceof String) &&
//           String(this) === navigator.userAgent) {
//         // Return the normal String tag output
//         return '[object String]';
//       }
//     } catch (err) {
//       // swallow any errors so we don't break page scripts
//     }
//     return originalToString.call(this);
//   }
// });

// //When someone calls Object.prototype.toString.call(navigator.userAgent), behind the scenes navigator.userAgent gets wrapped as a String object, so inside our override, (this) will be that wrapper.
// // Save the original reference
// const originalToString = Object.prototype.toString;

// // Override globally
// Object.prototype.toString = function(...args) {
//     try {
//         // Case 1: Someone calls toString on userAgent
//         if (this instanceof String && this.valueOf() === navigator.userAgent) {
//             return "[object String]"; // Correct result for string primitives
//         }

//         // Case 2: Someone calls toString on platform
//         if (this instanceof String && this.valueOf() === navigator.platform) {
//             return "[object String]";
//         }

//         // Case 3: Someone calls toString on vendor
//         if (this instanceof String && this.valueOf() === navigator.vendor) {
//             return "[object String]";
//         }

//         // Default: everything else
//         return originalToString.call(this, ...args);

//     } catch (e) {
//         // Fallback just in case
//         return originalToString.call(this, ...args);
//     }
// };

