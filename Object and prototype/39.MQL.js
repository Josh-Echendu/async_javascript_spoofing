function makeMQL(query, matches) {
  const listeners = new Set(); // store all functions that will run when screen changes

  const mql = {
    media: query,       // e.g. "(max-width: 600px)"
    matches: !!matches, // true or false
    onchange: null,     // one special callback (optional)

    addListener(fn) {
      listeners.add(fn);
    },

    removeListener(fn) {
      listeners.delete(fn);
    },

    // simulate a screen change:
    triggerChange(newMatchValue) {
        mql.matches = newMatchValue;

        // 1️⃣ Run onchange if defined
        if (mql.onchange) { // if onchange is now a function

            // call the onchange() function
            mql.onchange({ matches: newMatchValue, media: query });
        }

        // 2️⃣ Run every function stored in listeners
        for(const fn of listeners) {
            fn({ matches: newMatchValue, media: query }); // call all the function in the listener
      }
    }
  };

  return mql;
}

// this returns an object with properties
const mql = makeMQL("(max-width: 600px)", false);

mql.addListener((e) => {
    console.log("Listener triggered:", e.matches ? "SMALL screen" : "LARGE screen");
});

// make the onchnage property a function
mql.onchange = function(e) {
  console.log("onchange called:", e.matches ? "SMALL" : "LARGE");
  console.log("onchange query: ", e.media);
};

// simulate a screen change
console.log("== Simulate resize to small ==");
mql.triggerChange(true);

console.log("== Simulate resize to large ==");
mql.triggerChange(false);




