const mySet = new Set();
mySet.add(1);
mySet.add(2);
mySet.add(2); // ignored, because 2 is already in the set

console.log(mySet); // Set { 1, 2 }



const listeners = new Set(); // create an empty listeners set

// a fake listener
function onChange(event) { 
  console.log("changed:", event.matches);
}

listeners.add(onChange);   // add to the listener
// listeners.delete(onChange); // remove it later

// later, when matchMedia detects a change:
listeners.forEach(fn => fn({ matches: true })); // true




const mql = {};

// add a function property
mql.onchange = function(e) {
  console.log("Now matches is:", e.matches);
};

// later, when viewport changes:
mql.matches = false;
mql.onchange({ matches: false }); // this line triggers the function above

