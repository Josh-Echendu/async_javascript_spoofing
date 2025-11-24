// ✅ Key: can be anything — primitive or object (string, number, boolean, symbol, object, function, etc.)
// ✅ Value: can also be anything - primitive or object (string, number, boolean, symbol, object, function, etc.)
// ✅ You can iterate — it has forEach(), entries(), keys(), etc.

const registry = new Map();


registry.set("(width: 360px)", { matches: true });
registry.set("(orientation: portrait)", { matches: false });

registry.entries().forEach(([query, mql]) => {
    console.log(query, mql) // (width: 360px) {matches: true}
    //(orientation: portrait) {matches: false}
})


const m = new Map();

m.set('color', 'red');

m.set(123, "id number");

const obj = { x: 10 };
m.set(obj, "object value");

function fn() { return "Hi" };
m.set(fn, 'function Key');

console.log(m.get("color")); // "red"
console.log(m.get(obj));     // "object value"



