Navigator.prototype.sayHi = () => {
    console.log("Hello")
}

function Navigator(){return}

let navigator = new Navigator()
console.log(navigator.sayHi())
console.log(Navigator.prototype)

let navigator2 = new Navigator()
console.log(navigator.sayHi())
console.log(Navigator.prototype)



// Perfect 🙌 — let’s stay in **beginner mode** and unpack `Navigator.prototype`.

// ---

// ### 1. What is `navigator`?

// In the browser, there’s a built-in object called `navigator`:

// ```js
// console.log(navigator);
// ```

// It holds information about your browser:

// * `navigator.userAgent` → browser info
// * `navigator.language` → your language
// * `navigator.plugins` → installed plugins

// So:
// 👉 `navigator` is an **object**.

// ---

// ### 2. What is `Navigator`?

// Behind the scenes, the browser defines a **constructor function** called `Navigator`.

// Think of it like a blueprint.
// When the browser creates your `navigator` object, it uses that blueprint.

// So:
// 👉 `Navigator` = constructor (like a class).

// ---

// ### 3. What is `Navigator.prototype`?

// This is the **parent object** that defines shared properties and methods for all `navigator` objects.

// * The `navigator` object (child) **inherits** from `Navigator.prototype` (parent).
// * That’s why when you do `navigator.userAgent`, JavaScript looks it up in the prototype chain.

// ---

// ### 4. Who is child, object, and parent here?

// Using your style of question 👇

// ```js
// let child = navigator;              // the actual object in your browser
// let parent = Navigator.prototype;   // parent that gives it powers
// ```

// So:

// * **Object** = `navigator` (the real instance you can use).
// * **Child** = `navigator` (because it inherits).
// * **Parent** = `Navigator.prototype` (where shared stuff lives).

// Then above that:

// ```
// navigator (child, object)
//    |
//    v
// Navigator.prototype (parent)
//    |
//    v
// Object.prototype (grandparent)
//    |
//    v
// null
// ```

// ---

// ### 5. Why is this useful?

// * Lets the browser **reuse code** (all `navigator` objects share the same parent methods).
// * You can even **override** things for stealth:

//   ```js
// updating the webdriver 
//   Object.defineProperty(Navigator.prototype, "webdriver", {
//     get: () => undefined
//   });
//   ```

//   This makes `navigator.webdriver` look invisible.

// ---

// ✅ So in plain words:

// * `navigator` = the child object you interact with.
// * `Navigator.prototype` = its parent, which defines its default properties/methods.
// * Both are part of the prototype chain.

// ---

// Do you want me to **draw the full prototype chain for `navigator`** (child → parent → grandparent), so you can see exactly where everything lives?


