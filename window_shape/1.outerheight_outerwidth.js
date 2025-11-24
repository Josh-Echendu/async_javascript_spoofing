/**
 * Advanced Viewport Spoofer for Headed Mobile Browsers
 * Targets: window.outerWidth, window.outerHeight, window.innerWidth, window.innerHeight
 * Anti-bot evasion for DataDome, PerimeterX, etc.
 * 
 * @description Production-ready viewport spoofing for mobile browser automation
 * @version 1.0.0
 * @license MIT
 */

(function() {
    'use strict';
        
    if(window.__outerHeignt_and_outerWidth__) return;
    Object.defineProperty(window, '__outerHeignt_and_outerWidth__', {
        value: true,
        configurable: false,
        enumerable: false
    })
    
    /**
     * DEVICE PROFILES DATABASE
     * Each profile contains realistic viewport dimensions for mobile devices
     * Outer dimensions include browser chrome (address bar, status bar)
     */
    const DEVICE_PROFILES = [
        {
            name: 'SAMSUNG SM-G991B',
            innerWidth: 360,
            innerHeight: 780,

            outerWidth: 360,
            outerHeight: 800,  // +20px for browser chrome

            keyboardHeight: 350,
        },
        {
            name: 'IPHONE 14', 
            innerWidth: 390,
            innerHeight: 812,

            outerWidth: 390,
            outerHeight: 844,  // +32px for browser chrome

            keyboardHeight: 300,
        }
    ];
    
    /**
     * SESSION STORAGE KEY
     * Ensures consistent device profile across page reloads in same session
     */
    const SESSION_STORAGE_KEY = 'viewport_spoof_device_profile';
    
    /**
     * SELECT OR RETAIN DEVICE PROFILE
     * Random selection on first load, persistence across reloads
     */
    function getDeviceProfile() {
        // Try to get existing profile from session storage
        const storedProfileIndex = sessionStorage.getItem(SESSION_STORAGE_KEY);
        
        if (storedProfileIndex !== null) {
            const profileIndex = parseInt(storedProfileIndex, 10);
            if (DEVICE_PROFILES[profileIndex]) {
                console.log(`[Viewport Spoofer] Using persisted profile: ${DEVICE_PROFILES[profileIndex].name}`);
                return DEVICE_PROFILES[profileIndex];
            }
        }
        
        // Randomly select new profile
        const randomIndex = Math.floor(Math.random() * DEVICE_PROFILES.length);
        const selectedProfile = DEVICE_PROFILES[randomIndex];
        
        // Store for session consistency
        sessionStorage.setItem(SESSION_STORAGE_KEY, randomIndex.toString());
        
        console.log(`[Viewport Spoofer] Selected new profile: ${selectedProfile.name}`);
        return selectedProfile;
    }
    
    const profile = getDeviceProfile();
    
    /**
     * VALIDATE DIMENSION CONSISTENCY
     * Ensure innerWidth <= outerWidth and innerHeight < outerHeight
     * This mimics real browser behavior where outer dimensions include chrome
     */
    function validateDimensions() {
        if (profile.innerWidth > profile.outerWidth) {
            throw new Error('Invalid profile: innerWidth cannot exceed outerWidth');
        }
        if (profile.innerHeight >= profile.outerHeight) {
            throw new Error('Invalid profile: innerHeight must be less than outerHeight (browser chrome)');
        }
        if (profile.outerHeight - profile.innerHeight < 20) {
            console.warn('[Viewport Spoofer] Small browser chrome difference may look suspicious');
        }
    }
    
    validateDimensions();
    
    /**
     * ADVANCED PROPERTY DESCRIPTOR FACTORY
     * Creates native-looking getters that resist anti-bot detection
     */
    function createSpoofedPropertyDescriptor(value, propertyName) {
        return {
            get: function() {
                // Return the spoofed value consistently
                return value;
            },
            set: function() {
                // Ignore attempts to modify - makes property appear native
                console.warn(`[Viewport Spoofer] Attempt to set read-only property '${propertyName}' ignored`);
            },
            enumerable: true,
            configurable: false  // Prevents reconfiguration by anti-bot scripts
        };
    }

    // This means: "The top browser bar (address bar) is currently visible."
    let urlBarCollapsed = false; 

    // This means: "The on-screen keyboard is not open."
    let keyboardOpen = false;

    // This is how many pixels of space the address bar takes up. (If the bar hides, we get 50 more pixels of screen space.)
    const URL_BAR_HEIGHT = 50; // Typical for most devices (px)

    //starts as profile.innerHeight.
    let currentHeight = profile.innerHeight;

    function getCurrentHeight(){

        let targetHeight = profile.innerHeight;

        // 1️⃣ If the keyboard pops up (user clicked an input field):
        if(keyboardOpen) {

            // We reduce the target height by the keyboard height.
            targetHeight = Math.abs(targetHeight - profile.keyboardHeight); // This simulates how mobile browsers shrink the visible page when the keyboard shows.
        }
        
        // 2️⃣ If the URL bar is hidden (i.e user scrolled down):
        if (urlBarCollapsed) {

            // We increase the height by URL_BAR_HEIGHT.
            targetHeight = targetHeight + URL_BAR_HEIGHT; // Because now we have more visible page space (extra 50px).
        }

        return Math.round(targetHeight); // ✅ Direct return, no easing
    }

    // --- Hook into focus/blur events to simulate keyboard toggle ---
    document.addEventListener('focusin', (e) => {
        if(e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA'){
            keyboardOpen = true;
            applyViewportSpoof(); // 🔄 Reapply spoof
            applyAntiDetectionSafeguards();
        }
    });

    document.addEventListener("focusout", (e) => {
        if(e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
            keyboardOpen = false;
            applyViewportSpoof(); // 🔄 Reapply spoof
            applyAntiDetectionSafeguards();
        }
    });

    // We are listening for when the user scrolls the page.
    window.addEventListener('scroll', () => {
        
        // window.scrolly: This tells us how far you have scrolled down the page, in pixels.
        if(window.scrollY > 100 && !urlBarCollapsed) { // When we scroll down more than 100px, we say
            urlBarCollapsed = true; // → "URL bar is collapsed, give me more height."
            applyViewportSpoof(); // 🔄 Reapply spoof
            applyAntiDetectionSafeguards();
        } 

        // When we scroll back up near the top (<= 50px), we say: → "Show the URL bar again, take away the extra height."
        else if(window.scrollY <=50 && urlBarCollapsed) {
            urlBarCollapsed = false; 
            applyViewportSpoof(); // 🔄 Reapply spoof
            applyAntiDetectionSafeguards();
        }
    })
    
    /**
     * ULTRA-REALISTIC GETTER FUNCTION
     * Mimics native code behavior to avoid Function.toString() detection
     */
    function createNativeLikeGetter(value, property_name) {

        const getter = function() {
            if(this !== window){
                throw new TypeError("Illegal invocation");
            }

            let isInnerHeight = property_name === 'innerHeight';
            return isInnerHeight ? getCurrentHeight() : value;
        }
        
        // Modify toString behavior to mimic native code
        Object.defineProperty(getter, 'toString', {
            value: function() {
                return `function get ${property_name}() { [native code] }`;
            },
            writable: false,
            enumerable: false,
            configurable: false
        });

        Object.defineProperty(getter, 'name', {
            value: `get ${property_name}`,
            writable: false,
            enumerable: false,
            configurable: false
        });

        Object.defineProperty(getter.toString, 'toString', {
            value: function() {
                return `function get ${property_name}() { [native code] }`;
            },
            writable: false,
            enumerable: false,
            configurable: false
        });
        
        return getter;
    }
    
    /**
     * MAIN SPOOFING ENGINE
     * Applies sophisticated patches to window properties
     */
    function applyViewportSpoof() {
        const propertiesToSpoof = [
            { name: 'outerWidth', value: profile.outerWidth },
            { name: 'outerHeight', value: profile.outerHeight },

            { name: 'innerWidth', value: profile.innerWidth },
            { name: 'innerHeight', value: profile.innerHeight },
        ];
        
        propertiesToSpoof.forEach(({ name, value }) => {
            try {
                // Store original descriptor for fallback
                const originalDescriptor = Object.getOwnPropertyDescriptor(window, name);
                
                // Create advanced spoofed descriptor
                const spoofedDescriptor = {
                    get: createNativeLikeGetter(value, name),
                    set: function() {
                        // Silent fail - mimics native read-only behavior
                    },
                    enumerable: true,
                    configurable: true
                };
                
                // Apply the spoof
                Object.defineProperty(window, name, spoofedDescriptor);
                
                console.log(`[Viewport Spoofer] Successfully spoofed ${name} to ${value}`);
                
            } catch (error) {
                console.error(`[Viewport Spoofer] Failed to spoof ${name}:`, error);
            }
        });
    }

    (function () {
        // =========================
        // 1. STORE ORIGINAL toString
        // =========================
        const originalToString = Function.prototype.toString;

        // Define stealthProperties outside so both proxies can access it
        const stealthProperties = [
            'outerHeight',
            'outerWidth',
            'innerHeight',
            'innerWidth',
            'name',
            'length',
            'body',
            'documentElement',
            'screen',
            'visualViewport',
            'toString'
        ];

        // =========================
        // 2. PATCH Function.prototype.toString
        // =========================
        Function.prototype.toString = new Proxy(originalToString, {
            apply(target, thisArg, args) {
                try {
                    const func = thisArg;

                    if (func && typeof func === 'function') {
                        const funcName = func.name || '';
                        const isGetter = funcName.startsWith('get ');
                        const propName = isGetter ? funcName.replace('get ', '') : funcName;

                        // ✅ Stealth spoof for viewport props
                        if (stealthProperties.includes(propName)) {
                            return isGetter
                                ? `function get ${propName}() { [native code] }`
                                : `function ${propName}() { [native code] }`;
                        }

                        // ✅ Fallback: handles cases like anonymous getters
                        if (funcName.includes('outer') || funcName.includes('inner')) {
                            return `function get ${funcName}() { [native code] }`;
                        }
                    }

                    // ✅ Default behavior
                    return Reflect.apply(target, thisArg, args);
                } catch (e) {
                    return Reflect.apply(target, thisArg, args);
                }
            }
        });

        // =========================
        // 3. PATCH Object.getOwnPropertyDescriptor
        // =========================
        const originalGetOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;

        Object.getOwnPropertyDescriptor = function(obj, prop) {
            const descriptor = originalGetOwnPropertyDescriptor.call(this, obj, prop);

            if(obj === window && stealthProperties.includes(prop)){
                if(descriptor && descriptor.get) {
                    const originalGetter = descriptor.get;
                    const proxiedGetter = new Proxy(originalGetter, {
                        apply(target, thisArg, args){
                            if(thisArg === window) return profile[prop]
                            throw new TypeError('Illegal invocation');
                        }
                    });
                    return {
                        ...descriptor,
                        get: proxiedGetter
                    };
                }
            }
            return descriptor;
        }
    })();

    
    /**
     * ANTI-DETECTION SAFEGUARDS
     * Additional measures to avoid proxy and detection patterns
     */

    function makeNativeLikeGetter(getterFn, propertyName) {
        // Set function name to match native pattern
        Object.defineProperty(getterFn, "name", {
            value: `get ${propertyName}`,
            configurable: true
        });

        // Force length = 0
        Object.defineProperty(getterFn, "length", {
            value: 0,
            configurable: true
        });

        // Make toString return native-looking string
        Object.defineProperty(getterFn, "toString", {
            value: function () {
                return `function get ${propertyName}() { [native code] }`;
            },
            configurable: true
        });

        // Also spoof toString.toString
        Object.defineProperty(getterFn.toString, "toString", {
            value: function () {
                return "function toString() { [native code] }";
            },
            configurable: true
        });

        return getterFn;
    }

    function spoofDocumentElementGetter() {
        const realDesc = Object.getOwnPropertyDescriptor(Document.prototype, 'documentElement');

        const getter = function() {
            if (this !== document) throw new TypeError("Illegal invocation");
            const realEl = realDesc.get.call(this);
            return new Proxy(realEl, {
                get(target, prop, receiver) {
                    if (prop === 'clientWidth') return profile.innerWidth;
                    if (prop === 'clientHeight') return getCurrentHeight();
                    return Reflect.get(target, prop, receiver);
                }
            });
        };

        return makeNativeLikeGetter(getter, "documentElement");
    }

    function spoofScreenGetter(realWindowScreen) {
        const getter = function() {
            if (this !== window) throw new TypeError("Illegal invocation");
            return new Proxy(realWindowScreen, {
                get(target, prop, receiver) {
                    if (prop === 'availHeight') return profile.outerHeight;
                    if (prop === 'availWidth') return profile.outerWidth;
                    if (prop === 'height') return profile.outerHeight;
                    if (prop === 'width') return profile.outerWidth;
                    return Reflect.get(target, prop, receiver);
                }
            });
        };

        return makeNativeLikeGetter(getter, "screen");
    }

    function spoofVisualViewport(realVisualViewport){
        const getter = function() {
            if(this !== window) throw new TypeError("Illegal invocation");
            return new Proxy(realVisualViewport, {
                get(target, prop, receiver){
                    if(prop === 'width') return profile.innerWidth;
                    if(prop === 'height') return getCurrentHeight();
                    if(prop === 'scale') return 1;
                    return Reflect.get(target, prop, receiver);
                }
            })
        }
        return makeNativeLikeGetter(getter, 'visualViewport')
    }

    function applyAntiDetectionSafeguards() {
        const realWindowScreen = window.screen;
        const realDescriptor = Object.getOwnPropertyDescriptor(window, "screen");
        const realVisualViewport = window.visualViewport
        const visualViewportDesc = Object.getOwnPropertyDescriptor(window, 'visualViewport')


        const safeguards = [
            () => {
                Object.defineProperty(Document.prototype, 'documentElement', {
                    get: spoofDocumentElementGetter(),
                    set: undefined,
                    configurable: true,
                    enumerable: true
                });
            },

            () => {
                Object.defineProperty(window, 'screen', {
                    get: spoofScreenGetter(realWindowScreen),
                    set: realDescriptor.set,
                    configurable: realDescriptor.configurable,
                    enumerable: realDescriptor.enumerable
                });
            }, 

            () => {
                Object.defineProperty(window, 'visualViewport', {
                    get: spoofVisualViewport(realVisualViewport),
                    set: visualViewportDesc.set,
                    configurable: visualViewportDesc.configurable,
                    enumerable: visualViewportDesc.enumerable
                });
            }, 

        ];

        safeguards.forEach(fn => {
            try { fn(); } catch (e) {}
        });
    }

    function toStringNow(){
        

    }


    // (function () {
    //     const origObjectToString =  Object.prototype.toString;
    //     Object.prototype.toString = new Proxy(origObjectToString, {
    //         apply(target, thisArg, args){
    //             if(thisArg === window.screen){
    //                 return '[object Screen]'
    //             }
    //             return target.apply(thisArg, args);
    //         }
    //     })
    // })();

    
    /**
     * REAL-TIME CONSISTENCY MONITOR
     * Ensures properties remain spoofed during page lifecycle
     */
    function startConsistencyMonitor() {
        let consistencyCheckCount = 0;
        const maxChecks = 10;
        
        const checkInterval = setInterval(() => {
            if (consistencyCheckCount++ >= maxChecks) {
                clearInterval(checkInterval);
                return;
            }
            
            // Verify all properties still return spoofed values
            const properties = ['outerWidth', 'outerHeight', 'innerWidth', 'innerHeight'];
            properties.forEach(prop => {
                const currentValue = window[prop];
                const expectedValue = profile[prop];
                
                if (currentValue !== expectedValue) {
                    console.warn(`[Viewport Spoofer] Property ${prop} changed from ${expectedValue} to ${currentValue}, reapplying spoof`);
                    applyViewportSpoof();
                }
            });
        }, 1000);
    }
    
    /**
     * EXECUTION CONTROLLER
     * Manages spoofing application with proper error handling
     */
    function initializeViewportSpoof() {
        try {
            // Phase 1: Apply main viewport spoof
            applyViewportSpoof();
            
            // Phase 2: Apply anti-detection safeguards
            applyAntiDetectionSafeguards();
            
            // Phase 3: Start consistency monitoring
            startConsistencyMonitor();
            
            console.log(`[Viewport Spoofer] Successfully initialized with ${profile.name}`);
            
        } catch (error) {
            console.error('[Viewport Spoofer] Initialization failed:', error);
        }
    }
    
    // Execute when DOM is ready, "loading" → HTML is still being parsed.

    if (document.readyState === 'loading') { // "interactive" → HTML parsed, DOM is ready, but images/stylesheets might still load.
        document.addEventListener('DOMContentLoaded', initializeViewportSpoof); // "complete" → Everything including images, stylesheets, scripts has finished loading.
    } else {
        initializeViewportSpoof();
    }
    
})();





// /**
//  * Advanced Viewport Spoofer for Headed Mobile Browsers
//  * Targets: window.outerWidth, window.outerHeight, window.innerWidth, window.innerHeight
//  * Anti-bot evasion for DataDome, PerimeterX, etc.
//  * 
//  * @description Production-ready viewport spoofing for mobile browser automation
//  * @version 1.0.0
//  * @license MIT
//  */

// (function() {
//     'use strict';
        
//     if(window.__outerHeignt_and_outerWidth__) return;
//     Object.defineProperty(window, '__outerHeignt_and_outerWidth__', {
//         value: true,
//         configurable: false,
//         enumerable: false
//     })
    
//     /**
//      * DEVICE PROFILES DATABASE
//      * Each profile contains realistic viewport dimensions for mobile devices
//      * Outer dimensions include browser chrome (address bar, status bar)
//      */
//     const DEVICE_PROFILES = [
//         {
//             name: 'SAMSUNG SM-G991B',
//             innerWidth: 360,
//             innerHeight: 780,

//             outerWidth: 360,
//             outerHeight: 800,  // +20px for browser chrome

//             keyboardHeight: 350,
//         },
//         {
//             name: 'IPHONE 14', 
//             innerWidth: 390,
//             innerHeight: 812,

//             outerWidth: 390,
//             outerHeight: 844,  // +32px for browser chrome

//             keyboardHeight: 300,
//         }
//     ];
    
//     /**
//      * SESSION STORAGE KEY
//      * Ensures consistent device profile across page reloads in same session
//      */
//     const SESSION_STORAGE_KEY = 'viewport_spoof_device_profile';
    
//     /**
//      * SELECT OR RETAIN DEVICE PROFILE
//      * Random selection on first load, persistence across reloads
//      */
//     function getDeviceProfile() {
//         // Try to get existing profile from session storage
//         const storedProfileIndex = sessionStorage.getItem(SESSION_STORAGE_KEY);
        
//         if (storedProfileIndex !== null) {
//             const profileIndex = parseInt(storedProfileIndex, 10);
//             if (DEVICE_PROFILES[profileIndex]) {
//                 console.log(`[Viewport Spoofer] Using persisted profile: ${DEVICE_PROFILES[profileIndex].name}`);
//                 return DEVICE_PROFILES[profileIndex];
//             }
//         }
        
//         // Randomly select new profile
//         const randomIndex = Math.floor(Math.random() * DEVICE_PROFILES.length);
//         const selectedProfile = DEVICE_PROFILES[randomIndex];
        
//         // Store for session consistency
//         sessionStorage.setItem(SESSION_STORAGE_KEY, randomIndex.toString());
        
//         console.log(`[Viewport Spoofer] Selected new profile: ${selectedProfile.name}`);
//         return selectedProfile;
//     }
    
//     const profile = getDeviceProfile();
    
//     /**
//      * VALIDATE DIMENSION CONSISTENCY
//      * Ensure innerWidth <= outerWidth and innerHeight < outerHeight
//      * This mimics real browser behavior where outer dimensions include chrome
//      */
//     function validateDimensions() {
//         if (profile.innerWidth > profile.outerWidth) {
//             throw new Error('Invalid profile: innerWidth cannot exceed outerWidth');
//         }
//         if (profile.innerHeight >= profile.outerHeight) {
//             throw new Error('Invalid profile: innerHeight must be less than outerHeight (browser chrome)');
//         }
//         if (profile.outerHeight - profile.innerHeight < 20) {
//             console.warn('[Viewport Spoofer] Small browser chrome difference may look suspicious');
//         }
//     }
    
//     validateDimensions();
    
//     /**
//      * ADVANCED PROPERTY DESCRIPTOR FACTORY
//      * Creates native-looking getters that resist anti-bot detection
//      */
//     function createSpoofedPropertyDescriptor(value, propertyName) {
//         return {
//             get: function() {
//                 // Return the spoofed value consistently
//                 return value;
//             },
//             set: function() {
//                 // Ignore attempts to modify - makes property appear native
//                 console.warn(`[Viewport Spoofer] Attempt to set read-only property '${propertyName}' ignored`);
//             },
//             enumerable: true,
//             configurable: false  // Prevents reconfiguration by anti-bot scripts
//         };
//     }

//     // This means: "The top browser bar (address bar) is currently visible."
//     let urlBarCollapsed = false; 

//     // This means: "The on-screen keyboard is not open."
//     let keyboardOpen = false;

//     // This is how many pixels of space the address bar takes up. (If the bar hides, we get 50 more pixels of screen space.)
//     const URL_BAR_HEIGHT = 50; // Typical for most devices (px)

//     //starts as profile.innerHeight.
//     let currentHeight = profile.innerHeight;

//     function getCurrentHeight(){

//         let targetHeight = profile.innerHeight;

//         // 1️⃣ If the keyboard pops up (user clicked an input field):
//         if(keyboardOpen) {

//             // We reduce the target height by the keyboard height.
//             targetHeight = Math.abs(height - profile.keyboardHeight); // This simulates how mobile browsers shrink the visible page when the keyboard shows.
//         }
        
//         // 2️⃣ If the URL bar is hidden (i.e user scrolled down):
//         if (urlBarCollapsed) {

//             // We increase the height by URL_BAR_HEIGHT.
//             targetHeight = height + URL_BAR_HEIGHT; // Because now we have more visible page space (extra 50px).
//         }

//         return Math.round(targetHeight); // ✅ Direct return, no easing
//     }

//     // --- Hook into focus/blur events to simulate keyboard toggle ---
//     document.addEventListener('focusin', (e) => {
//         if(e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA'){
//             keyboardOpen = true;
//             applyViewportSpoof(); // 🔄 Reapply spoof
//             applyAntiDetectionSafeguards();
//         }
//     });

//     document.addEventListener("focusout", (e) => {
//         if(e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
//             keyboardOpen = false;
//             applyViewportSpoof(); // 🔄 Reapply spoof
//             applyAntiDetectionSafeguards();
//         }
//     });

//     // We are listening for when the user scrolls the page.
//     window.addEventListener('scroll', () => {
        
//         // window.scrolly: This tells us how far you have scrolled down the page, in pixels.
//         if(window.scrollY > 100 && !urlBarCollapsed) { // When we scroll down more than 100px, we say
//             urlBarCollapsed = true; // → "URL bar is collapsed, give me more height."
//             applyViewportSpoof(); // 🔄 Reapply spoof
//             applyAntiDetectionSafeguards();
//         } 

//         // When we scroll back up near the top (<= 50px), we say: → "Show the URL bar again, take away the extra height."
//         else if(window.scrollY <=50 && urlBarCollapsed) {
//             urlBarCollapsed = false; 
//             applyViewportSpoof(); // 🔄 Reapply spoof
//             applyAntiDetectionSafeguards();
//         }
//     })
    
//     /**
//      * ULTRA-REALISTIC GETTER FUNCTION
//      * Mimics native code behavior to avoid Function.toString() detection
//      */
//     function createNativeLikeGetter(value, property_name) {

//         const getter = function() {
//             if(this !== window){
//                 throw new TypeError("Illegal invocation");
//             }

//             let isInnerHeight = property_name === 'innerHeight';
//             return isInnerHeight ? getCurrentHeight() : value;
//         }
        
//         // Modify toString behavior to mimic native code
//         Object.defineProperty(getter, 'toString', {
//             value: function() {
//                 return `function get ${property_name}() { [native code] }`;
//             },
//             writable: false,
//             enumerable: false,
//             configurable: false
//         });

//         Object.defineProperty(getter, 'name', {
//             value: `get ${property_name}`,
//             writable: false,
//             enumerable: false,
//             configurable: false
//         });

//         Object.defineProperty(getter.toString, 'toString', {
//             value: function() {
//                 return `function get ${property_name}() { [native code] }`;
//             },
//             writable: false,
//             enumerable: false,
//             configurable: false
//         });
        
//         return getter;
//     }
    
//     /**
//      * MAIN SPOOFING ENGINE
//      * Applies sophisticated patches to window properties
//      */
//     function applyViewportSpoof() {
//         const propertiesToSpoof = [
//             { name: 'outerWidth', value: profile.outerWidth },
//             { name: 'outerHeight', value: profile.outerHeight },

//             { name: 'innerWidth', value: profile.innerWidth },
//             { name: 'innerHeight', value: profile.innerHeight },
//         ];
        
//         propertiesToSpoof.forEach(({ name, value }) => {
//             try {
//                 // Store original descriptor for fallback
//                 const originalDescriptor = Object.getOwnPropertyDescriptor(window, name);
                
//                 // Create advanced spoofed descriptor
//                 const spoofedDescriptor = {
//                     get: createNativeLikeGetter(value, name),
//                     set: function() {
//                         // Silent fail - mimics native read-only behavior
//                     },
//                     enumerable: true,
//                     configurable: true
//                 };
                
//                 // Apply the spoof
//                 Object.defineProperty(window, name, spoofedDescriptor);
                
//                 console.log(`[Viewport Spoofer] Successfully spoofed ${name} to ${value}`);
                
//             } catch (error) {
//                 console.error(`[Viewport Spoofer] Failed to spoof ${name}:`, error);
//             }
//         });
//     }

//     (function () {
//         // =========================
//         // 1. STORE ORIGINAL toString
//         // =========================
//         const originalToString = Function.prototype.toString;

//         // Define stealthProperties outside so both proxies can access it
//         const stealthProperties = [
//             'outerHeight',
//             'outerWidth',
//             'innerHeight',
//             'innerWidth',
//             'name',
//             'length'
//         ];

//         // =========================
//         // 2. PATCH Function.prototype.toString
//         // =========================
//         Function.prototype.toString = new Proxy(originalToString, {
//             apply(target, thisArg, args) {
//                 try {
//                     const func = thisArg;

//                     if (func && typeof func === 'function') {
//                         const funcName = func.name || '';
//                         const isGetter = funcName.startsWith('get ');
//                         const propName = isGetter ? funcName.replace('get ', '') : funcName;

//                         // ✅ Stealth spoof for viewport props
//                         if (stealthProperties.includes(propName)) {
//                             return isGetter
//                                 ? `function get ${propName}() { [native code] }`
//                                 : `function ${propName}() { [native code] }`;
//                         }

//                         // ✅ Fallback: handles cases like anonymous getters
//                         if (funcName.includes('outer') || funcName.includes('inner')) {
//                             return `function get ${funcName}() { [native code] }`;
//                         }
//                     }

//                     // ✅ Default behavior
//                     return Reflect.apply(target, thisArg, args);
//                 } catch (e) {
//                     return Reflect.apply(target, thisArg, args);
//                 }
//             }
//         });

//         // =========================
//         // 3. PATCH Object.getOwnPropertyDescriptor
//         // =========================
//         const originalGetOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;

//         Object.getOwnPropertyDescriptor = function(obj, prop) {
//             const descriptor = originalGetOwnPropertyDescriptor.call(this, obj, prop);

//             if(obj === window && stealthProperties.includes(prop)){
//                 if(descriptor && descriptor.get) {
//                     const originalGetter = descriptor.get;
//                     const proxiedGetter = new Proxy(originalGetter, {
//                         apply(target, thisArg, args){
//                             if(thisArg === window) return profile[prop]
//                             throw new TypeError('Illegal invocation');
//                         }
//                     });
//                     return {
//                         ...descriptor,
//                         get: proxiedGetter
//                     };
//                 }
//             }
//             return descriptor;
//         }
// })();


    
//     /**
//      * ANTI-DETECTION SAFEGUARDS
//      * Additional measures to avoid proxy and detection patterns
//      */
//     function applyAntiDetectionSafeguards() {
//         // Ensure consistency between related properties
//        const safeguards = [
//             () => {
//                 if(window.screen && window.screen.availWidth){
//                     Object.defineProperty(window.screen, 'availWidth', {
//                         get: () => profile.outerWidth,
//                         configurable: false,
//                     });
//                 }
//             },

//             () => {
//                 if(window.screen && window.screen.availHeight) {
//                     Object.defineProperty(window.screen, 'availHeight', {
//                         get: () => profile.outerHeight,
//                         configurable: false
//                     });
//                 }
//             },

//             () => {
//                 if(window.screen && window.screen.height){
//                     Object.defineProperty(window.screen, 'height', {
//                         get: () => profile.outerHeight,
//                         configurable: true
//                     });
//                 }
//             },

//             () => {
//                 if(window.screen && window.screen.width){
//                     Object.defineProperty(window.screen, 'width', {
//                         get: () => profile.outerWidth,
//                         configurable: true
//                     });
//                 }
//             },

//             () => {
//                 const originalDocEl = document.documentElement;
//                 Object.defineProperty(originalDocEl, 'clientHeight', {
//                     get: () => getCurrentHeight(),
//                     configurable: true
//                 })
//             },

//             () => {
//                 const originalDocEl = document.documentElement;
//                 Object.defineProperty(originalDocEl, 'clientWidth', {
//                     get: () => profile.innerWidth,
//                     configurable: true
//                 })
//             },

//             () => {
//                 // Object.preventExtensions(window);
//             }
//         ];
        
//         safeguards.forEach(safeguard => {
//             try {
//                 safeguard();
//             } catch (e) {
//                 // Silent fail for non-critical safeguards
//             }
//         });
//     }
    
//     /**
//      * REAL-TIME CONSISTENCY MONITOR
//      * Ensures properties remain spoofed during page lifecycle
//      */
//     function startConsistencyMonitor() {
//         let consistencyCheckCount = 0;
//         const maxChecks = 10;
        
//         const checkInterval = setInterval(() => {
//             if (consistencyCheckCount++ >= maxChecks) {
//                 clearInterval(checkInterval);
//                 return;
//             }
            
//             // Verify all properties still return spoofed values
//             const properties = ['outerWidth', 'outerHeight', 'innerWidth', 'innerHeight'];
//             properties.forEach(prop => {
//                 const currentValue = window[prop];
//                 const expectedValue = profile[prop];
                
//                 if (currentValue !== expectedValue) {
//                     console.warn(`[Viewport Spoofer] Property ${prop} changed from ${expectedValue} to ${currentValue}, reapplying spoof`);
//                     applyViewportSpoof();
//                 }
//             });
//         }, 1000);
//     }
    
//     /**
//      * EXECUTION CONTROLLER
//      * Manages spoofing application with proper error handling
//      */
//     function initializeViewportSpoof() {
//         try {
//             // Phase 1: Apply main viewport spoof
//             applyViewportSpoof();
            
//             // Phase 2: Apply anti-detection safeguards
//             applyAntiDetectionSafeguards();
            
//             // Phase 3: Start consistency monitoring
//             startConsistencyMonitor();
            
//             console.log(`[Viewport Spoofer] Successfully initialized with ${profile.name}`);
            
//         } catch (error) {
//             console.error('[Viewport Spoofer] Initialization failed:', error);
//         }
//     }
    
//     // Execute when DOM is ready, "loading" → HTML is still being parsed.

//     if (document.readyState === 'loading') { // "interactive" → HTML parsed, DOM is ready, but images/stylesheets might still load.
//         document.addEventListener('DOMContentLoaded', initializeViewportSpoof); // "complete" → Everything including images, stylesheets, scripts has finished loading.
//     } else {
//         initializeViewportSpoof();
//     }
    
// })();



// const window = {
//     //innerWidth / innerHeight = full viewport (with scrollbars).
//     innerHeight:" height of the wiewport(visible page area), including scrollbar.",
//     innerWidth:" width of the visualViewport(visible area of the page), including scrollbar.",

//     outerHeight: "height of the entire browser window, including address Bar, tabs, toolbars, etc.",
//     outerWidth: "width of the entire browser window(including borders, devtools width if open, etc)."

//     //document.documentElement.clientWidth = window.innerWidth - scrollbarWidth
//     //document.documentElement.clientHeight = window.innerHeight - horizontalScrollbarHeight


// }




        // So yes — when you do: console.log(window.innerWidth);
        // What happens internally is: getter.call(window); // so `this` === window

        // 2️⃣ What .get.call(...) does
        // const desc = Object.getOwnPropertyDescriptor(window, 'innerWidth');
        // desc.get.call(window);   // ✅ acts exactly like window.innerWidth
        // desc.get.call({});       // ❌ throws (if your spoof is correct)

        // So: .call(window) → behaves exactly like window.innerWidth

        // desc.get is just the function (getter).
        // .call(x) lets you control what this will be inside the function.
        
                
        // 3️⃣ Why this check is critical

        // If you skip the this !== window check and just return value,
        // you are basically saying:

        // "I don't care what object calls me, I'll happily return 360."

        // That’s unnatural behavior.
        // Real native getters enforce the right this(window), so detection scripts will notice the difference.
        
        //         | Case                    | Real Browser Getter  | Your Getter (With Check) | Your Getter (Without Check)          |
        // | ----------------------- | -------------------- | ------------------------ | ------------------------------------ |
        // | `window.innerWidth`     | ✅ returns number     | ✅ returns number         | ✅ returns number                     |
        // | `desc.get.call(window)` | ✅ returns number     | ✅ returns number         | ✅ returns number                     |
        // | `desc.get.call({})`     | ❌ throws `TypeError` | ❌ throws `TypeError`     | ⚠️ returns number (fingerprintable!) |

        //So yes — 'this' inside your getter is the window object,
        // and .get.call(window) is the same as window.innerWidth.


// 💯 YES — that’s exactly why you got `360`.

// Let me break it down step by step so you’re not confused anymore.

// ---

// ## 🔎 Your `createNativeLikeGetter`

// This function builds a **completely fake getter**:

// ```js
// function createNativeLikeGetter(value, property_name) {
//     const getter = function() {
//         return value;  // ✅ Always just returns your spoofed value
//     }
//     ...
//     return getter;
// }
// ```

// Key points:

// * It doesn’t care what `this` is.
// * It doesn’t throw `TypeError`.
// * It just **returns the value no matter what**.

// So when you do:

// ```js
// const desc = Object.getOwnPropertyDescriptor(window, 'innerWidth');
// desc.get.call({});
// ```

// Instead of using the browser’s **real native getter** (which throws `Illegal invocation`),
// you are using your **fake getter** from `createNativeLikeGetter`, which always returns `value`.

// That’s why you got **`360`** instead of an error. ✅

// ---

// ## ⚠️ The Problem

// This is **fingerprintable**.

// Detection scripts can do this:

// ```js
// try {
//     Object.getOwnPropertyDescriptor(window, 'innerWidth').get.call({});
//     console.log("no error, must be spoofed!");
// } catch (e) {
//     console.log("native behavior, good.");
// }
// ```

// And they would catch your spoof because you didn’t enforce the correct `this`.

// ---

// ## ✅ The Fix

// Wrap your getter so that it only works if called on `window`, and throws if not:

// ```js
// function createNativeLikeGetter(value, property_name) {
//     const getter = function() {
//         if (this !== window) {
//             throw new TypeError("Illegal invocation");
//         }
//         return value;
//     }

//     // Keep your native-like toString and name
//     Object.defineProperty(getter, 'toString', {
//         value: function() {
//             return `function get ${property_name}() { [native code] }`;
//         },
//         writable: false,
//         enumerable: false,
//         configurable: false
//     });

//     Object.defineProperty(getter, 'name', {
//         value: `get ${property_name}`,
//         writable: false,
//         enumerable: false,
//         configurable: false
//     });

//     return getter;
// }
// ```

// Now:

// ```js
// const fakeGetter = createNativeLikeGetter(360, 'innerWidth');
// fakeGetter.call(window); // ✅ 360
// fakeGetter.call({});     // ❌ throws TypeError: Illegal invocation
// ```

// Perfectly mimics the real browser behavior.

// ---

// ## 🧠 TL;DR

// * **Yes, you got `360` because of your `createNativeLikeGetter`.**
// * Your getter **ignored `this`** and returned the spoofed value for any caller.
// * Real native getters **throw `TypeError` when called with the wrong `this`.**
// * Fix it by adding a `this !== window` check inside your spoofed getter and throwing a `TypeError` manually.

// ---

// Would you like me to rewrite your entire `createNativeLikeGetter` + `Object.defineProperty` patch so it’s **fully fingerprint-resistant** (mimics `Illegal invocation`, proper `toString`, and non-configurable behavior)? That way you have a production-grade stealth patch.
