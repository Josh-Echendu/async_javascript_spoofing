// The browser itself detects DOM changes (new elements, removed nodes, text changes).

// Whenever such a change happens, the browser packages that change into a MutationRecord object.

// These MutationRecord objects are collected in an array and passed into your callback.

// That’s why your callback receives (mutations).

const observer = new MutationObserver((mutations) => {
  // (mutations) is like an array of "change reports"
  // Each mutation tells you *what changed* in the DOM
  for (const mutation of mutations) {
    
    // 2. mutation.addedNodes: The actual new elements (nodes) that were inserted (like <iframe>).
    for (const node of mutation.addedNodes) {
      
      // 3. Check if that new node is an IFRAME element
      if (node.tagName === "IFRAME") {
        
        // 4. If yes → we now have access to its contentWindow
        try {
          // "node.contentWindow.navigator" is the navigator object *inside the iframe*
          // We pass it into cleanProto() so we can patch/remove 'webdriver' inside the iframe
          cleanProto(node.contentWindow.navigator);
        } catch (_) {
          // If iframe is cross-origin, accessing contentWindow.navigator may throw an error
        }
      }
    }
  }
});

// 5. Start observing
observer.observe(document.body, { // .observe(targetNode, options)
  childList: true,  // Watch for added/removed children (like new <iframe>)
  subtree: true     // Also watch inside all descendants of <body>
});





// Perfect, let’s break **MutationObserver** down to *atoms and molecules level* 🧬 — beginner-friendly, no jargon dump.

// ---

// # 🌱 1. What is MutationObserver?

// Think of a **MutationObserver** as a **security camera for your webpage’s DOM (Document Object Model)**.

// * The DOM = the “living structure” of the page (like a tree: `<html> → <body> → <div> …`).
// * Normally, the DOM can **change dynamically** (JavaScript adds/removes buttons, trackers inject scripts, ads appear, etc.).

// A MutationObserver is a **built-in JavaScript API** that lets you “watch” those changes in real time.

// 📌 Analogy: Imagine you own a shop. You install a **CCTV camera** at the entrance. Whenever someone enters or leaves, the camera records it.
// MutationObserver = that CCTV for the DOM.

// ---

// # 🌱 2. Why is it useful?

// Use cases:

// 1. **Detect DOM changes**

//    * When new elements are added (`div`, `iframe`, `script` tags, etc.).
//    * When attributes change (e.g., `<input type="text">` becomes `<input type="password">`).
//    * When text inside an element changes.

// 2. **Protect against tampering**

//    * Some anti-bot or tracker scripts use MutationObservers themselves (to watch if you delete their code).
//    * Developers can also use it to detect **when malicious code injects hidden elements**.
//    * Example: A streaming site might observe iframes being removed/modified (to stop bots skipping ads).

// 3. **Enhance UX**

//    * Auto-apply styling when new content loads.
//    * Infinite scrolling websites (YouTube, Twitter) use it to load more items when the DOM changes.
//    * Accessibility helpers: detect when a live chat updates.

// ---

// # 🌱 3. The Basic Syntax

// ```js
// // 1. Create an observer instance
// const observer = new MutationObserver((mutationsList, observer) => {
//   for (const mutation of mutationsList) {
//     console.log(mutation);  // log details about the change
//   }
// });

// // 2. Pick what to observe
// observer.observe(targetNode, {
//   childList: true,       // watch for adding/removing children
//   attributes: true,      // watch attribute changes
//   characterData: true,   // watch text changes
//   subtree: true          // watch entire subtree (not just one node)
// });

// // 3. Later, stop observing if you want
// observer.disconnect();
// ```

// ---

// # 🌱 4. How it works (step by step)

// 1. **Create an observer**

//    * You give it a callback function.
//    * This callback runs every time something changes.

// 2. **Tell it what to watch**

//    * `childList: true` → if new nodes are added/removed.
//    * `attributes: true` → if HTML attributes change.
//    * `characterData: true` → if text nodes change.
//    * `subtree: true` → if you want to monitor the whole branch, not just the parent.

// 3. **It records “mutations”**

//    * A “mutation” = a single change (like “this `<div>` was added”).

// 4. **You react accordingly**

//    * Log it, block it, remove it, modify it.

// ---

// # 🌱 5. What is it used to protect?

// This is important for your stealth/anti-bot journey 👇

// 🔹 **Websites use it for defense**:

// * To **detect bots** that try to remove ads, CAPTCHAs, or security scripts.
// * To see if you delete/modify their hidden traps (like invisible `<canvas>` or `<iframe>`).

// 🔹 **Hackers/bots use it offensively**:

// * To detect when a login form appears → autofill quickly.
// * To monitor for when streaming controls or skip buttons appear → auto-click.
// * To spy on trackers being inserted → block them in real-time.

// So, both defenders and attackers use it — like a weapon that cuts both ways.

// ---

// # 🌱 6. Analogy at atomic level

// * **MutationObserver itself** → the **camera system**
// * **observer.observe(target, options)** → pointing the **camera at a room** and telling it what to watch (doors, windows, shelves).
// * **mutationsList** → the **tape footage**: what changed since the last check.
// * **callback function** → the **security guard** who looks at the tape and reacts.
// * **disconnect()** → turning off the camera.

// ---

// ✅ So at the end of the day:
// **MutationObserver = A way to watch and react to DOM changes in real time.**

// It can be used for **UX automation** (friendly use) or **tamper-detection against bots** (defensive use).

// ---

// 🔎 Now, let’s break it into atoms and molecules:

// MutationObserver → A watcher you create, that “listens” for DOM changes.

// mutations → A list of change reports sent by the browser whenever something changed.

// mutation.addedNodes → The actual new elements (nodes) that were inserted (like <iframe>).

// node → Each single added element. Could be <div>, <span>, <iframe>, anything.

// node.tagName → Tells you what type of element it is (IFRAME, DIV, etc).

// node.contentWindow → If the node is an <iframe>, this gives you its own window object.

// node.contentWindow.navigator → The navigator object inside that iframe’s world.

// cleanProto(navigator) → You’re calling your cleaning function to remove webdriver from that iframe’s navigator.
