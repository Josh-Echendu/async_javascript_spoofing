// ==================== MOBILE HARDWARE CONCURRENCY SPOOFING ====================
// navigator.deviceMemory

// Screen resolution

// GPU WebGL fingerprint

// User-Agent platform (e.g., claiming to be Android but reporting 32 cores = suspicious)


//This code really ensures even new windows see your spoofed cores.

(() => {
    if(window.__windowOpenPatched__) return;
    Object.defineProperty(window, '__windowOpenPatched__', {
        value: true,
        configurable: false,
        enumerable: false
    });

    //window.open is the normal JavaScript function that opens a new browser window or tab.
    const originalWindowOpen = window.open; // Here, we save a copy of it in originalWindowOpen so we can still call the real function later.

    //This replaces the normal window.open with a custom function.
    window.open = function(...args) { // (...args) means “take all arguments passed to window.open” (like URL, window name, features).
        
        // We actually call the real window.open using apply so it behaves normally.
        const newWin = originalWindowOpen.apply(window, args) // newWin now holds a reference to the newly opened window object.
        try{
            if(newWin) {
                // addEventListener('load', …) waits until the new window finishes loading its content.
                newWin.addEventListener('load', () => {
                    injectSpoofingScript(newWin);
                }, { once: true }); // <-- ensure 'once: true' to avoid duplicate injections
            }
        }catch(e) {

            //If anything fails (e.g., cross-origin page), log a warning instead of crashing.
            console.warn("Cannot auto-inject to new window:", e);
        }
        return newWin;

    }

    function injectSpoofingScript(win) {

        try{
            // const script = win.document.createElement('script'); → creates a new <script> element.
            const script = win.document.createElement('script');

            //script.textContent = '...' → sets the content of the script to your spoofing JS.
            script.textContent = `setTimeout(() => { (${hardwareConcurrencySpoof})() }, 0);`;

        // win.document.head.appendChild(script); → inserts the script into the new window so it runs.
            win.document.head.appendChild(script);
        } catch(e) {
            console.warn("Injection failed:", e);
        }

    }
})();

const hardwareConcurrencySpoof = (() => {
    'use strict';

    let weakmapCount = 0;
    if (window.__hardwareConcurrency_spoofed__) return;

    // ==================== 1. REALISTIC MOBILE CORE RANGES ====================

    const MOBILE_CORE_RANGES = {
        budget: { min: 2, max: 4 },      // Low-end devices
        midrange: { min: 4, max: 6 },    // Mid-range devices  
        flagship: { min: 6, max: 8 },    // High-end devices
        tablet: { min: 4, max: 8 }       // Tablets
    };

    const getRandomMobileCores = () => {
        // Detect device tier based on userAgent or other hints
        const deviceTier = detectMobileTier();
        const range = MOBILE_CORE_RANGES[deviceTier];

        // Generate random within range (weighted toward more common values)
        const random = Math.random();
        let cores;

        if (random < 0.6) {
            // 60% chance: most common value in range
            cores = Math.round((range.min + range.max) / 2);
        } else if (random < 0.9) {
            // 30% chance: random in range
            cores = Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
        } else {
            // 10% chance: edge cases
            cores = random < 0.95 ? range.min : range.max;
        }
        
        return cores;

    }

    // ==================== 2. RANDOMIZED CORE COUNT GENERATION ====================
    const detectMobileTier = () => {
        const ua = navigator.userAgent.toLowerCase();
        const isTablet = /tablet|ipad|tab|smatpad|android.*(tab|pad)/i.test(ua);

        if(isTablet) return 'tablet';

        // Simple tier detection based on common patterns
        if (/iphone\s*1[0-5]|samsung.*s2[0-3]|pixel\s*[7-8]|oneplus\s*[09]/.test(ua)) {
            return 'flagship';
        }

        if (/iphone\s*[6-9]|samsung.*a[5-9]|pixel\s*[4-6]|xiaomi.*redmi/.test(ua)) {
            return 'midrange';
        }

        return 'midrange'; // Default to midrange
    };


    // ==================== 3. CORE SPOOFING IMPLEMENTATION ====================
    const SPOOFED_CORES = getRandomMobileCores();
    console.log("................", SPOOFED_CORES)
    let isSpoofed = false;

    // const spoofHardwareConcurrency = (target, name) => {
    //     try {
    //         const proto = Object.getPrototypeOf(target);
    //         const desc = Object.getOwnPropertyDescriptor(proto, "hardwareConcurrency");

    //         if (!desc || typeof desc.get !== "function") {
    //             console.warn("No hardwareConcurrency getter found");
    //             return false;
    //         }

    //         const nativeGetter = desc.get;

    //         // 1. Remove any custom definitions first
    //         try { Reflect.deleteProperty(target, "hardwareConcurrency"); } catch (_) {}
    //         try { Reflect.deleteProperty(proto, "hardwareConcurrency"); } catch (_) {}

    //         // 3. Restore prototype-level descriptor for fingerprinting tools
    //         Object.defineProperty(proto, "hardwareConcurrency", {
    //             get: SPOOFED_CORES,
    //             configurable: true,
    //             enumerable: true
    //         });

    //         return true; // ✅ success
    //     } catch (e) {
    //         console.warn("hardwareConcurrency spoofing failed:", e);
    //         return false;
    //     }
    // };


        const spoofHardwareConcurrency = (target, name) => {
        try {
            const proto = Object.getPrototypeOf(target);

            const desc = Object.getOwnPropertyDescriptor(proto, "hardwareConcurrency");
            const nativeGetter = desc.get;

            if (!desc || typeof desc.get !== "function") {
                console.warn("No hardwareConcurrency getter found");
                return false;
            }

            // 1. Remove any custom definitions first
            try { Reflect.deleteProperty(target, "hardwareConcurrency"); } catch (_) {}
            try { Reflect.deleteProperty(proto, "hardwareConcurrency"); } catch (_) {}

            // 2. Define spoofed instance-level property (hidden)
            Object.defineProperty(target, "hardwareConcurrency", {
                get() {
                    return SPOOFED_CORES;
                },
                configurable: false,
                enumerable: false
            });

            // 3. Restore prototype-level descriptor for fingerprinting tools
            Object.defineProperty(proto, "hardwareConcurrency", {
                get: nativeGetter,
                configurable: true
            });

            return true; // ✅ success
        } catch (e) {
            console.warn("hardwareConcurrency spoofing failed:", e);
            return false;
        }
    };

    // const desc = Object.getOwnPropertyDescriptor(Navigator.prototype, "hardwareConcurrency");
    // const nativeGetter = desc.get;

    // // 4. Patch .call & .apply so anti-bot cannot bypass our spoof
    // const patchFunction = (originalFn) => new Proxy(originalFn, {
    //     apply(targetFn, thisArg, args) {
    //         // Spoof if called on *the real navigator*
    //         if (thisArg === navigator) return SPOOFED_CORES;

    //         // If called on wrong object, throw exactly like native would
    //         if (!(thisArg instanceof Navigator)) {
    //             throw new TypeError("Illegal invocation");
    //         }
    //         return Reflect.apply(targetFn, thisArg, args);
    //     }
    // });

    // nativeGetter.call = patchFunction(nativeGetter.call);
    // nativeGetter.apply = patchFunction(nativeGetter.apply);


    // const originalDescriptor = Object.getOwnPropertyDescriptor;
    // Object.getOwnPropertyDescriptor = new Proxy(originalDescriptor, {
    //     apply(target, thisArg, args){
    //         if(args[0] === navigator){
    //             return undefined
    //         }
    //         return originalDescriptor.call(thisArg, ...args)
    //     }
    // })



    // // ====== Minimal corrected patch ======
    // (function installToStringPatch() {
    //     const originalToString = Function.prototype.toString;
    //     const navigatorNames = Object.getOwnPropertyNames(Navigator.prototype); // e.g. ["hardwareConcurrency", ...]

    //     Function.prototype.toString = new Proxy(originalToString, {
    //         apply(target, thisArg, args) {
    //         try {
    //             // only act when the target is a function and has a name like "get hardwareConcurrency"
    //             if (typeof thisArg === 'function' && typeof thisArg.name === 'string') {
    //             const name = thisArg.name; // e.g. "get hardwareConcurrency" or "getDeviceMemory"
    //             // prefer exact "get <prop>" pattern, otherwise try to match any navigator property
    //             if (name.startsWith('get ')) {
    //                 const prop = name.slice(4);
    //                 if (navigatorNames.includes(prop)) {
    //                 return `function get ${prop}() { [native code] }`;
    //                 }
    //             } else {
    //                 // fallback: try to see if the function name contains a navigator prop
    //                 const prop = navigatorNames.find(p => name.includes(p));
    //                 if (prop) return `function get ${prop}() { [native code] }`;
    //             }
    //             }
    //         } catch (e) {
    //             // swallow and fall back to real behavior
    //         }
    //         // default: behave exactly like native toString
    //         return Reflect.apply(target, thisArg, args);
    //         }
    //     });

    //     // make the patched .toString itself appear native-ish
    //     try {
    //         Object.defineProperty(Function.prototype.toString, 'toString', {
    //         value: () => 'function toString() { [native code] }',
    //         configurable: true
    //         });
    //     } catch (e) { /* ignore */ }
    // })();


    const HARDWARE_CONTEXT_MAP = new WeakMap();

    const syncHardwareContext = (nav) => {
        HARDWARE_CONTEXT_MAP.set(nav, {
            core: SPOOFED_CORES,
            timestamp: Date.now()
        })

        spoofHardwareConcurrency(nav, 'weakmap_iframe')
    }
    // For iframes and workers
    const setupContext = (context) => {
        if (!HARDWARE_CONTEXT_MAP.has(context.navigator)) {
            syncHardwareContext(context.navigator);
        }
        return;
    };

    try {
        const iframeDesc = Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, 'contentWindow');

        Object.defineProperty(HTMLIFrameElement.prototype, 'contentWindow', {
            get: function () {

                // <-- this points to the current <iframe> element
                const win = iframeDesc.get.call(this); //win → the actual window object of the iframe.

                try {
                    if(win && win.navigator && !HARDWARE_CONTEXT_MAP.has(win.navigator)) {
                        spoofHardwareConcurrency(win.navigator, 'HTMLIFrameElement_iframe');
                        // we inject our spoof here, BEFORE site sees it

                    }
                } catch (e){
                    console.warn("Failed to spoof iframe navigator:", e);

                }
                return win; // return the real window back to the site
            },
            configurable: true, // keep it possible to patch again
            enumerable: true
        });
        patchGetterNative(HTMLIFrameElement.prototype, 'contentWindow')

    } catch(e) {
        console.warn("Failed to patch iframe.contentWindow getter:", e);
    }

    function safeSetupIframe(iframe) {
        if(!iframe || !iframe.tagName || iframe.tagName !== 'IFRAME') return;

        const attempt = () => {
            try{
                if(iframe.contentWindow){
                    setupContext(iframe.contentWindow);
                } else {
                    // Retry after 50ms until iframe is ready incase iframe hasnt fully loaded
                    setTimeout(attempt, 50);
                }
            } catch(err) {
                // Cross-origin iframe

            }
        };
        attempt();
    }

    // ==================== 6. APPENDCHILD INTERCEPTION ====================
    try{
        const origAppend = Node.prototype.appendChild

        Node.prototype.appendChild = new Proxy(origAppend, {
            apply(target, thisArg, args){
                const el = args && args[0];
                const ret = Reflect.apply(target, thisArg, args);
                if(el && el.tagName === 'IFRAME') safeSetupIframe(el);
                if(el && el.querySelectorAll) el.querySelectorAll('iframe').forEach(iframe => safeSetupIframe(iframe));
                return ret
            }
        })
    }
    catch(e){
        console.warn("AppendChild spoofing failed: ", e);
        return false
    }

    // ==================== 7. MUTATION OBSERVER ====================
    try{
        // This catches iframes that aren’t created with appendChild (e.g. innerHTML, template rendering, or dynamic frameworks like React/Vue).
        const mo = new MutationObserver((muts) => {
            for(const m of muts) {
                for(const node of m.addedNodes) {
                    try {
                        if(node && node.tagName === 'IFRAME') safeSetupIframe(node);
                        if(node && node.querySelectorAll) {
                            node.querySelectorAll('iframe').forEach(iframe => {
                                try {
                                    safeSetupIframe(iframe);
                                } catch(e) {
                                    console.warn("iframe patch failed:", e);
                                }
                            });
                        }
                    } catch(e) {
                        console.warn("Error processing node:", e);
                    }
                }
            }
        });


        mo.observe(document.documentElement || document, { childList: true, subtree: true });
    } catch (e) { console.warn("Error processing node:", e); }
     

    // ==================== 8. MAIN EXECUTION ====================
    // Spoof main navigator
    // const mainSuccess = spoofHardwareConcurrency(navigator, 'main_Page');
    // isSpoofed = mainSuccess;

    setTimeout(() => {
        document.querySelectorAll('iframe').forEach(safeSetupIframe);
    }, 1000);


    // ==================== 9. VALIDATION & DEBUGGING ====================
    const validateSpoofing = () => {
        try {
            return {
                success: navigator.hardwareConcurrency === SPOOFED_CORES,
                value: navigator.hardwareConcurrency,
                expected: SPOOFED_CORES,
                consistent: navigator.hardwareConcurrency === Navigator.prototype.hardwareConcurrency,
                type: typeof navigator.hardwareConcurrency,
                configurable: Object.getOwnPropertyDescriptor(navigator, 'hardwareConcurrency')?.configurable === false
            };
        } catch (e) {
            return { error: e.message };
        }
    };

    // ==================== 10. FINAL SETUP ====================
    Object.defineProperty(window, '__hardwareConcurrency_spoofed__', {
        value: true,
        configurable: false,
        enumerable: false
    });

    const validation = validateSpoofing();
    if (!validation.success) {
        console.warn('HardwareConcurrency spoofing validation failed:', validation);
    }

    return {
        status: isSpoofed ? 'success' : 'partial',
        spoofedCores: SPOOFED_CORES,
        validation: validation,
        deviceTier: detectMobileTier()
    };
})();
