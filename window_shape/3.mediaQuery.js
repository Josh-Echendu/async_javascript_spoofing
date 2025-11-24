(function () {
    if (window.__mm_patched__) return;
    Object.defineProperty(window, '__mm_patched__', { value: true });

    const originalMatchMedia = window.matchMedia.bind(window);

    function parseQuery(q) {
        q = q.trim();
        const widthMatch = q.match(/\(\s*(min-)?width\s*:\s*(\d+)px\s*\)/i);
        const deviceWidthMatch = q.match(/\(\s*(min-)?device-width\s*:\s*(\d+)px\s*\)/i);
        const orientMatch = q.match(/\(\s*orientation\s*:\s*(portrait|landscape)\s*\)/i);
        return { widthMatch, deviceWidthMatch, orientMatch };
    }

    function evaluateQuery(q) {
        const p = parseQuery(q);

        const innerW = window.innerWidth || (window.visualViewport && window.visualViewport.width) || screen.width;
        const innerH = window.innerHeight || (window.visualViewport && window.visualViewport.height) || screen.height;
        const devW = screen.width;
        const devH = screen.height;
        const orientation = (innerH > innerW) ? 'portrait' : 'landscape';

        const prefersDark = originalMatchMedia('(prefers-color-scheme: dark)').matches;
        const isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
        const pointerType = isTouch ? 'coarse' : 'fine';
        const hoverAbility = isTouch ? 'none' : 'hover';

        if (p.widthMatch) {
            const min = !!p.widthMatch[1];
            const val = Number(p.widthMatch[2]);
            return min ? (innerW >= val) : (innerW === val);
        }

        if (p.deviceWidthMatch) {
            const min = !!p.deviceWidthMatch[1];
            const val = Number(p.deviceWidthMatch[2]);
            return min ? (devW >= val) : (devW === val);
        }

        if (p.orientMatch) {
            return (orientation === p.orientMatch[1].toLowerCase());
        }

        const devHeightMatch = q.match(/\(\s*(min-)?device-height\s*:\s*(\d+)px\s*\)/i);
        if (devHeightMatch) {
            const min = !!devHeightMatch[1];
            const val = Number(devHeightMatch[2]);
            return min ? (devH >= val) : (devH === val);
        }

        const colorSchemeMatch = q.match(/\(\s*prefers-color-scheme\s*:\s*(dark|light)\s*\)/i);
        if (colorSchemeMatch) {
            const target = colorSchemeMatch[1].toLowerCase();
            return (target === 'dark') ? prefersDark : !prefersDark;
        }

        const pointerMatch = q.match(/\(\s*pointer\s*:\s*(coarse|fine)\s*\)/i);
        if (pointerMatch) {
            return pointerType === pointerMatch[1].toLowerCase();
        }

        const hoverMatch = q.match(/\(\s*hover\s*:\s*(none|hover)\s*\)/i);
        if (hoverMatch) {
            return hoverAbility === hoverMatch[1].toLowerCase();
        }

        return null;
    }

    function createNativeLikeGetter(fn, property_name) {
        const nativeLike = function (...args) {
            try { return fn.apply(this, args); } catch (e) {}
        };

        const fakeToString = function () {
            return `function get ${property_name}() { [native code] }`;
        };

        Object.defineProperty(fakeToString, "toString", { value: fakeToString });
        Object.defineProperty(nativeLike, "toString", { value: fakeToString });
        Object.defineProperty(nativeLike, "name", { value: `${property_name}` });
        Object.defineProperty(nativeLike, "length", { value: 1 });
        return nativeLike;
    }

    function makeMQL(query, matches) {
        const mql = {
            media: query,
            matches: !!matches,
            onchange: null,
            addListener: createNativeLikeGetter(function () {}, "addListener"),
            removeListener: createNativeLikeGetter(function () {}, "removeListener")
        };

        try { Object.setPrototypeOf(mql, MediaQueryList.prototype); } catch (e) {}
        return mql;
    }

    function createNativeLikeValue(fn, property_name) {
        const value = function (...args) {
            if (this !== window) throw new TypeError("Illegal invocation");
            return fn.apply(this, args);
        };

        const fakeToString = function () {
            return `function ${property_name}() { [native code] }`;
        };

        Object.defineProperty(fakeToString, "toString", { value: fakeToString });
        Object.defineProperty(value, "toString", { value: fakeToString });
        Object.defineProperty(value, "name", { value: property_name });
        Object.defineProperty(value, "length", { value: 1 });
        return value;
    }

    function spoofedMatchMedia(query) {
        try {
            const evalResult = evaluateQuery(query);
            if (evalResult === null) return originalMatchMedia(query);
            return makeMQL(query, evalResult);
        } catch (e) {
            return originalMatchMedia(query);
        }
    }

    const nativeLikeMatchMedia = createNativeLikeValue(spoofedMatchMedia, "matchMedia");

    Object.defineProperty(window, "matchMedia", {
        writable: true,
        enumerable: true,
        configurable: true,
        value: nativeLikeMatchMedia
    });
})();



// //now i understand now, i want us to work on this code now: // Minimal, compatible matchMedia override
// (function () {
//     if (window.__mm_patched__) return;
//     Object.defineProperty(window, '__mm_patched__', { value: true });

//     const originalMatchMedia = window.matchMedia.bind(window);

//     function parseQuery(q) {
//         q = q.trim();

//         // supports forms like (width: 360px) (device-width: 360px) (orientation: portrait)
//         const widthMatch = q.match(/\(\s*(min-)?width\s*:\s*(\d+)px\s*\)/i);
//         const deviceWidthMatch = q.match(/\(\s*(min-)?device-width\s*:\s*(\d+)px\s*\)/i);
//         const orientMatch = q.match(/\(\s*orientation\s*:\s*(portrait|landscape)\s*\)/i);

//         return { widthMatch, deviceWidthMatch, orientMatch };
//     }

//     // helper: parse simple queries we care about
//     function evaluateQuery(q) {
//         const p = parseQuery(q);

//         const innerW = window.innerWidth || (window.visualViewport && window.visualViewport.width) || screen.width;
//         const innerH = window.innerHeight || (window.visualViewport && window.visualViewport.height) || screen.height;
//         const devW = screen.width;
//         const devH = screen.height;
//         const orientation = (innerH > innerW) ? 'portrait' : 'landscape';

//         // 🌗 Detect color scheme preference
//         const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

//         // 📱 Detect pointer/hover ability
//         const isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
//         const pointerType = isTouch ? 'coarse' : 'fine';
//         const hoverAbility = isTouch ? 'none' : 'hover';

//         // ====== WIDTH / DEVICE-WIDTH / ORIENTATION (existing) ======
//         if (p.widthMatch) {
//             const min = !!p.widthMatch[1];
//             const val = Number(p.widthMatch[2]);
//             return min ? (innerW >= val) : (innerW === val);
//         }

//         if (p.deviceWidthMatch) {
//             const min = !!p.deviceWidthMatch[1];
//             const val = Number(p.deviceWidthMatch[2]);
//             return min ? (devW >= val) : (devW === val);
//         }

//         if (p.orientMatch) {
//             return (orientation === p.orientMatch[1].toLowerCase());
//         }

//         // ====== 🌍 NEW SECTION ======

//         // (device-height: 844px) or (min-device-height: 800px)
//         const devHeightMatch = q.match(/\(\s*(min-)?device-height\s*:\s*(\d+)px\s*\)/i);
//         if (devHeightMatch) {
//             const min = !!devHeightMatch[1];
//             const val = Number(devHeightMatch[2]);
//             return min ? (devH >= val) : (devH === val);
//         }

//         // (prefers-color-scheme: dark)
//         const colorSchemeMatch = q.match(/\(\s*prefers-color-scheme\s*:\s*(dark|light)\s*\)/i);
//         if (colorSchemeMatch) {
//             const target = colorSchemeMatch[1].toLowerCase();
//             return (target === 'dark') ? prefersDark : !prefersDark;
//         }

//         // (pointer: coarse) or (pointer: fine)
//         const pointerMatch = q.match(/\(\s*pointer\s*:\s*(coarse|fine)\s*\)/i);
//         if (pointerMatch) {
//             return pointerType === pointerMatch[1].toLowerCase();
//         }

//         // (hover: none) or (hover: hover)
//         const hoverMatch = q.match(/\(\s*hover\s*:\s*(none|hover)\s*\)/i);
//         if (hoverMatch) {
//             return hoverAbility === hoverMatch[1].toLowerCase();
//         }

//         return null; // not handled
//     }

//     function createNativeLikeValue(fn, property_name) {

//         // So when anti-bot scripts call: mql.addListener(callback); the internal value of this will be the mql object, not null.
//         const nativeLike = function(...args) {
//             try{ return fn.apply(this, args); } catch(e) {};
//         };

//         // Create a single fake toString function that always returns the native-looking string
//         const fakeToString = function() {
//             return `function ${property_name}() { [native code] }`;
//         };

//         // Make fakeToString look native itself
//         try {
//             Object.defineProperty(fakeToString, 'name', {
//                 value: `get ${property_name}`,
//                 configurable: true,
//                 enumerable: false,
//                 writable: false
//             });
//         } catch (e) {}

//         // Make fakeToString.toString point to fakeToString (self-referential) so any depth resolves to it
//         try {
//             Object.defineProperty(fakeToString, 'toString', {
//                 value: fakeToString,
//                 configurable: true,
//                 enumerable: false,
//                 writable: false
//             });
//         } catch (e) {}

//         // Assign fakeToString as getter.toString
//         try {
//             Object.defineProperty(nativeLike, 'toString', {
//                 value: fakeToString,
//                 configurable: true,
//                 enumerable: false,
//                 writable: false
//             });
//         } catch (e) {}

//         // Spoof getter.name and length to look native-like
//         try {
//             Object.defineProperty(nativeLike, 'name', {
//                 value: `get ${property_name}`,
//                 configurable: true,
//                 enumerable: false,
//                 writable: false
//             });
//             Object.defineProperty(nativeLike, 'length', {
//                 value: 1,
//                 configurable: true,
//                 enumerable: false,
//                 writable: false
//             });
//         } catch (e) {}

//         return nativeLike;
//     }

//     // create a MediaQueryList-like object
//     function makeMQL(query, matches) {
//         const mql = {
//             media: query, // "(width: 360px)",
//             matches: !!matches, // true or false
//             onchange: null,
//             addListener: createNativeLikeGetter(function() {}, 'addListener'),
//             removeListener: createNativeLikeGetter(function () {}, 'removeListener')
//         };
    
//         // ✅ Make it inherit from the real MediaQueryList prototype for stealth
//         try { Object.setPrototypeOf(mql, MediaQueryList.prototype); } catch(e) {}
//         return mql;
//     }

//     function createNativeLikeValue(fn, property_name) {
//         const value = function() {
//             if (this !== window) throw new TypeError("Illegal invocation");
//             return fn.call(this);
//         };

//         // Create a single fake toString function that always returns the native-looking string
//         const fakeToString = function() {
//             return `function ${property_name}() { [native code] }`;
//         };

//         // Make fakeToString look native itself
//         try {
//             Object.defineProperty(fakeToString, 'name', {
//                 value: `${property_name}`,
//                 configurable: true,
//                 enumerable: false,
//                 writable: false
//             });
//         } catch (e) {}

//         // Make fakeToString.toString point to fakeToString (self-referential) so any depth resolves to it
//         try {
//             Object.defineProperty(fakeToString, 'toString', {
//                 value: fakeToString,
//                 configurable: true,
//                 enumerable: false,
//                 writable: false
//             });
//         } catch (e) {}

//         // Assign fakeToString as getter.toString
//         try {
//             Object.defineProperty(value, 'toString', {
//                 value: fakeToString,
//                 configurable: true,
//                 enumerable: false,
//                 writable: false
//             });
//         } catch (e) {}

//         // Spoof getter.name and length to look native-like
//         try {
//             Object.defineProperty(value, 'name', {
//                 value: `${property_name}`,
//                 configurable: true,
//                 enumerable: false,
//                 writable: false
//             });
//             Object.defineProperty(value, 'length', {
//                 value: 1,
//                 configurable: true,
//                 enumerable: false,
//                 writable: false
//             });
//         } catch (e) {}

//         return value;
//     }

//     function spoofedMatchMedia(query) {
//         try {
//             const evalResult = evaluateQuery(query);
//             if (evalResult === null) {
//                 // fallback to native for anything not handled
//                 return originalMatchMedia(query);
//             }
//             const mql = makeMQL(query, evalResult);

//             return mql;
//         } catch (e) {
//             return originalMatchMedia(query);
//         }
//     };

//     const nativeLikeMatchMedia = createNativeLikeValue(spoofedMatchMedia, "matchMedia");

//     const spoofedMedia = {
//         writable: true,
//         enumerable: true,
//         configurable: true,
//         value: nativeLikeMatchMedia
//     }
//     Object.defineProperty(window, "matchMedia", spoofedMedia);

// })();



// matchMedia("(orientation: portrait)")
// matchMedia("(device-height: 844px)")
// matchMedia("(prefers-color-scheme: dark)")
// matchMedia("(pointer: coarse)")   // touch vs mouse
// matchMedia("(hover: none)")





// //now i understand now, i want us to work on this code now: // Minimal, compatible matchMedia override
// (function () {
//     if (window.__mm_patched__) return;
//     Object.defineProperty(window, '__mm_patched__', { value: true });

//     const originalMatchMedia = window.matchMedia.bind(window);


//     function parseQuery(q) {
//         q = q.trim();

//         // supports forms like (width: 360px) (device-width: 360px) (orientation: portrait)
//         const widthMatch = q.match(/\(\s*(min-)?width\s*:\s*(\d+)px\s*\)/i);
//         const deviceWidthMatch = q.match(/\(\s*(min-)?device-width\s*:\s*(\d+)px\s*\)/i);
//         const orientMatch = q.match(/\(\s*orientation\s*:\s*(portrait|landscape)\s*\)/i);

//         return { widthMatch, deviceWidthMatch, orientMatch };
//     }

//   // helper: parse simple queries we care about
//     function evaluateQuery(q) {
//         const p = parseQuery(q);

//         const innerW = window.innerWidth || (window.visualViewport && window.visualViewport.width) || screen.width;
//         const innerH = window.innerHeight || (window.visualViewport && window.visualViewport.height) || screen.height;
//         const devW = screen.width;
//         const devH = screen.height;
//         const orientation = (innerH > innerW) ? 'portrait' : 'landscape';

//         // 🌗 Detect color scheme preference
//         const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

//         // 📱 Detect pointer/hover ability
//         const isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
//         const pointerType = isTouch ? 'coarse' : 'fine';
//         const hoverAbility = isTouch ? 'none' : 'hover';

//         // ====== WIDTH / DEVICE-WIDTH / ORIENTATION (existing) ======
//         if (p.widthMatch) {
//             const min = !!p.widthMatch[1];
//             const val = Number(p.widthMatch[2]);
//             return min ? (innerW >= val) : (innerW === val);
//         }

//         if (p.deviceWidthMatch) {
//             const min = !!p.deviceWidthMatch[1];
//             const val = Number(p.deviceWidthMatch[2]);
//             return min ? (devW >= val) : (devW === val);
//         }

//         if (p.orientMatch) {
//             return (orientation === p.orientMatch[1].toLowerCase());
//         }

//         // ====== 🌍 NEW SECTION ======

//         // (device-height: 844px) or (min-device-height: 800px)
//         const devHeightMatch = q.match(/\(\s*(min-)?device-height\s*:\s*(\d+)px\s*\)/i);
//         if (devHeightMatch) {
//             const min = !!devHeightMatch[1];
//             const val = Number(devHeightMatch[2]);
//             return min ? (devH >= val) : (devH === val);
//         }

//         // (prefers-color-scheme: dark)
//         const colorSchemeMatch = q.match(/\(\s*prefers-color-scheme\s*:\s*(dark|light)\s*\)/i);
//         if (colorSchemeMatch) {
//             const target = colorSchemeMatch[1].toLowerCase();
//             return (target === 'dark') ? prefersDark : !prefersDark;
//         }

//         // (pointer: coarse) or (pointer: fine)
//         const pointerMatch = q.match(/\(\s*pointer\s*:\s*(coarse|fine)\s*\)/i);
//         if (pointerMatch) {
//             return pointerType === pointerMatch[1].toLowerCase();
//         }

//         // (hover: none) or (hover: hover)
//         const hoverMatch = q.match(/\(\s*hover\s*:\s*(none|hover)\s*\)/i);
//         if (hoverMatch) {
//             return hoverAbility === hoverMatch[1].toLowerCase();
//         }

//         return null; // not handled
//     }


//   // create a MediaQueryList-like object
//   function makeMQL(query, matches) {
//     const listeners = new Set();
//     const mql = {
//       media: query, // "(width: 360px)",
//       matches: !!matches, // true or false
//       onchange: null,
//       addListener(fn) { listeners.add(fn); }, // legacy
//       removeListener(fn) { listeners.delete(fn); },
//       addEventListener(type, fn) { if (type === 'change') listeners.add(fn); },
//       removeEventListener(type, fn) { if (type === 'change') listeners.delete(fn); },
//       dispatchEvent(ev) {
//         if (ev && ev.type === 'change') {
//           listeners.forEach(l => {try { l.call(this, ev); } catch (e) {} });
//           if (typeof this.onchange === 'function') try { this.onchange(ev); } catch (e) {}
//         }
//         return true;
//       }
//     };
//     return mql;
//   }

//   // registry to update listeners on viewport change
//   const registry = new Map();

//   window.matchMedia = function (query) {
//     try {
//       const evalResult = evaluateQuery(query);
//       const realMql = originalMatchMedia(query);

//       if (evalResult === null) {
//         // fallback to native for anything not handled
//         return originalMatchMedia(query);
//       }

//       const mql = makeMQL(query, evalResult);
//       // keep in registry so we can update `matches` and dispatch events later
//       registry.set(query, mql);
//       return mql;
//     } catch (e) {
//       return originalMatchMedia(query);
//     }
//   };

//   // update registry on changes that should affect matchMedia: resize, visualViewport changes, orientationchange
//   function notifyAll() {
//     try {
//       for (const [query, mql] of registry.entries()) {
//         const newVal = evaluateQuery(query);
//         const prev = mql.matches;
//         if (!!newVal !== !!prev) {
//           mql.matches = !!newVal;
//           const ev = { type: 'change', matches: mql.matches, media: mql.media };
//           // legacy listeners and modern change event
//           mql.dispatchEvent(ev);
//         }
//       }
//     } catch (e) {}
//   }

//     // Debounced notifier (runs once per animation frame)
//     let scheduled = false;
//     let lastInnerW = window.innerWidth;
//     let lastInnerH = window.innerHeight;

//     function scheduleNotify() {
//         if(scheduled) return;
//         scheduled = true;
//         requestAnimationFrame(() => {
//             scheduled = false;
//             // ignore tiny changes (URL bar jitter etc.)

//             const deltaW = Math.abs(window.innerWidth - lastInnerW);
//             const deltaH = Math.abs(window.innerHeight - lastInnerH);
//             if( deltaW < 2 && deltaH <2 ) return;
//             lastInnerW = window.innerWidth;
//             lastInnerH = window.innerHeight;
//             notifyAll();
//         })
//     }

//   window.addEventListener('resize', scheduleNotify, { passive: true });
//   window.addEventListener('orientationchange', scheduleNotify);
//   if (window.visualViewport) {
//     window.visualViewport.addEventListener('resize', scheduleNotify);
//     window.visualViewport.addEventListener('scroll', scheduleNotify);
//   }
// })();



// matchMedia("(orientation: portrait)")
// matchMedia("(device-height: 844px)")
// matchMedia("(prefers-color-scheme: dark)")
// matchMedia("(pointer: coarse)")   // touch vs mouse
// matchMedia("(hover: none)")
