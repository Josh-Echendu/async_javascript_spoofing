(() => {
    if(window.__windowOpenPatched__) return;
    Object.defineProperty(window, '__windowOpenPatched__', {value: true, configurable: false, writable: false});

    const originalWindowOpen = window.open;

    window.open = function(...args){
        const newWindow = originalWindowOpen.apply(window, args);
        try{
            if(newWindow) {
                newWindow.addEventListener('load', () => {
                    injectSpoofingScript(newWindow);
                }, { once: true });
            }
        } catch (e) {
            console.warn('Cannot auto-inject to new window: ', e);
        }
        return newWindow;
    }

    function injectSpoofingScript(win) {
        try{
            const script = win.document.createElement('script');
            script.textContent = `setTimeout(() => { (${maxTouchPointsSpoof})() }, 0);`;
            win.document.head.appendChild(script);

        }catch(e) {
            console.warn('Error injecting script to new window: ', e);
        }
    }

})();


const maxTouchPointsSpoof = (() => {
    'use strict';
    
    if (window.__maxTouchPoints_spoofed__) return;

    // ==================== 1. ADVANCED TOUCH DATABASE ====================
    const TOUCH_POINTS_DATABASE = {
        // iOS Devices
        "iPhone8,1": 5,     // iPhone 6S (2015)
        "iPhone9,1": 5,     // iPhone 7 (2016)
        "iPhone10,1": 5,    // iPhone 8 (2017)
        "iPhone11,2": 5,    // iPhone XS (2018)
        "iPhone12,1": 5,    // iPhone 11 (2019)
        "iPhone13,2": 5,    // iPhone 12 (2020)
        "iPhone14,2": 5,    // iPhone 13 Pro (2021)
        "iPhone14,7": 5,    // iPhone 14 (2022)
        "iPhone15,2": 5,    // iPhone 14 Pro (2022)
        "iPhone15,4": 5,    // iPhone 15 (2023)
        
        // Samsung Galaxy Series
        "SM-G960F": 10,     // S9 (2018)
        "SM-G973F": 10,     // S10 (2019)
        "SM-G981B": 10,     // S20 (2020)
        "SM-G991B": 10,     // S21 (2021)
        "SM-S901B": 10,     // S22 (2022)
        "SM-S918B": 10,     // S23 Ultra (2023)
        
        // Google Pixel Series
        "Pixel 3": 10,      // Pixel 3 (2018)
        "Pixel 4": 10,      // Pixel 4 (2019)
        "Pixel 5": 10,      // Pixel 5 (2020)
        "Pixel 6": 10,      // Pixel 6 (2021)
        "Pixel 7": 10,      // Pixel 7 (2022)
        "Pixel 8": 10,      // Pixel 8 (2023)
        
        // Tablets
        "iPad7,11": 10,     // iPad 10.2" (2019)
        "iPad8,1": 10,      // iPad Pro 11" (2020)
        "iPad13,1": 10,     // iPad Air (2022)
        "SM-X800": 10,      // Galaxy Tab S9 (2023)
    };


    // ==================== 2. INTELLIGENT DEVICE DETECTION ====================

    let deviceFromUA = null;
    const detectDeviceFromUA = () => {
        if (!deviceFromUA) {
            const ua = navigator.userAgent;
            
            // iPhone detection
            const iPhoneMatch = ua.match(/OS (\d+)_(\d+)/);
            if (iPhoneMatch) {
                deviceFromUA = `iPhone${iPhoneMatch[1]},${iPhoneMatch[2]}`;
                return deviceFromUA;
            }

            // Samsung detection
            if (ua.includes('SM-')) {
                const smMatch = ua.match(/(SM-[A-Z0-9]+)/);
                if (smMatch) {
                    deviceFromUA = smMatch[1];
                    return deviceFromUA;
                }
            }
            
            // Pixel detection
            if (ua.includes('Pixel')) {
                const pixelMatch = ua.match(/Pixel (\d+)/);
                if (pixelMatch) {
                    deviceFromUA = `Pixel ${pixelMatch[1]}`;
                    return deviceFromUA;
                }
            }
            
            // iPad detection
            const iPadMatch = ua.match(/iPad(\d+),(\d+)/);
            if (iPadMatch) {
                deviceFromUA = `iPad${iPadMatch[1]},${iPadMatch[2]}`;
                return deviceFromUA;
            }
            
            return null;
        }
        return deviceFromUA;
    };

    // ==================== 3. TOUCH POINT DETECTION ====================
    const getAdvancedTouchPointsValue = () => {
        const deviceModel = detectDeviceFromUA();
        
        // If we have exact device match, use precise touch points
        if (deviceModel && TOUCH_POINTS_DATABASE[deviceModel]) {
            return TOUCH_POINTS_DATABASE[deviceModel];
        }
        
        // Fallback: intelligent detection based on device class
        const ua = navigator.userAgent.toLowerCase();
        const isTablet = /tablet|ipad|tab|smartpad/i.test(ua);
        const isIOS = /iphone|ipad|ipod/i.test(ua);
        const isAndroid = /android/i.test(ua);
        
        if (isTablet) {
            // Tablets typically support more touch points
            return 10;
        }
        
        if (isIOS) {
            // iOS devices typically support 5 touch points
            return 5;
        }
        
        if (isAndroid) {
            // Android devices typically support 10 touch points
            return 10;
        }
        
        // Default for unknown devices
        return 5;
    };

    function patchGetterNative(target, property) {
        const descriptor = Object.getOwnPropertyDescriptor(target, property);
        if (!descriptor || typeof descriptor.get !== 'function') return;

        descriptor.get.toString = () => `function get ${property}() { [native code] }`;

        Object.defineProperty(target, property, {
            get: descriptor.get,
            enumerable: descriptor.enumerable,
            configurable: descriptor.configurable
        });
    }

    // ==================== 4. SPOOFING FUNCTION ====================
    const spoofMaxTouchPoints = (target) => {
        try{
            const proto = Object.getPrototypeOf(target) || target.__proto__;
            try{ Reflect.deleteProperty(target, 'maxTouchPoints'); } catch (_){};
            try{ Reflect.deleteProperty(proto, 'maxTouchPoints'); } catch (_){};

            // Check if properties are configurable
            const targetDesc = Object.getOwnPropertyDescriptor(target, 'maxTouchPoints');
            const protoDesc = Object.getOwnPropertyDescriptor(proto, 'maxTouchPoints');

            if(!targetDesc || targetDesc.configurable) {
                Object.defineProperty(target, 'maxTouchPoints', {
                    get: () => SPOOFED_TOUCH_POINTS,
                    configurable: false,
                    enumerable: true,
                    set: () => false
                });
            }

            // Spoof prototype
            if (!protoDesc || protoDesc.configurable) {
                Object.defineProperty(proto, 'maxTouchPoints', {
                    get: () => SPOOFED_TOUCH_POINTS,
                    configurable: false,
                    enumerable: true,
                    set: () => false
                });
            }

            patchGetterNative(proto, 'maxTouchPoints');
            console.log('maxTouchPoints spoofed to:', SPOOFED_TOUCH_POINTS);
            return true;
        }
        catch (e) {
            console.debug('maxTouchPoints spoofing failed:', e);
            return false;
        }
    }

    // ==================== 5. CONTEXT SYNC MANAGEMENT ====================
    const TOUCH_CONTEXT_MAP = new WeakMap();
    
    const syncTouchContext = (nav) => {
        TOUCH_CONTEXT_MAP.set(nav, {
            touch: SPOOFED_TOUCH_POINTS,
            timestamp: Date.now()
        });
        spoofMaxTouchPoints(nav);
    };

    const setupContext = (context) => {
        if (!TOUCH_CONTEXT_MAP.has(context.navigator)) {
            syncTouchContext(context.navigator);
        }
    };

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


    // ==================== 7. IFRAME INTERCEPTION ====================
    try{
        const iframeDesc = Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, 'contentWindow');
        Object.defineProperty(HTMLIFrameElement.prototype, 'contentWindow', {
            get: function() {
                const win = iframeDesc.get.call(this);
                try{
                    if(win && win.navigator && !TOUCH_CONTEXT_MAP.has(win.navigator)){
                        spoofMaxTouchPoints(win.navigator);
                    }
                }catch(e){
                    console.warn("Failed to spoof iframe navigator:", e);
                }
                return win;
            },
            configurable: true,
            enumerable: true
        });
        patchGetterNative(HTMLIFrameElement.prototype, 'contentWindow')
    }catch(e){
        console.warn("Failed to override iframe contentWindow:", e);
    }

    // ==================== 8. APPENDCHILD INTERCEPTION ====================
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
    }

    // ==================== 9. MUTATION OBSERVER ====================
    try{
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


    const SPOOFED_TOUCH_POINTS = getAdvancedTouchPointsValue();
    const mainSuccess = spoofMaxTouchPoints(navigator);

    (function patchStructuredClone(){
        const originalStructuredClone = window.structuredClone;

        if(!originalStructuredClone) return; // Older browsers may not support it
        window.structuredClone = function(value, options){

            const result = originalStructuredClone.apply(window, arguments);

            try{
                // If the object cloned was navigator, patch its result
                if(value === navigator && result){
                    spoofMaxTouchPoints(result);
                }
            }catch(e){
                console.warn("structuredClone patch error:", e);
            }
            return result;
        }
    })()

    const validateSpoofing = () => {
        try {
            return {
                success: navigator.maxTouchPoints === SPOOFED_TOUCH_POINTS,
                value: navigator.maxTouchPoints,
                expected: SPOOFED_TOUCH_POINTS,
                consistent: navigator.maxTouchPoints === Navigator.prototype.maxTouchPoints,
                type: typeof navigator.maxTouchPoints,
                configurable: Object.getOwnPropertyDescriptor(navigator, 'maxTouchPoints')?.configurable === false,
                enumerable: 'maxTouchPoints' in navigator,
                jsonSafe: JSON.parse(JSON.stringify(navigator)).maxTouchPoints === SPOOFED_TOUCH_POINTS,
            };
        } catch (e) {
            return { error: e.message };
        }
    };
    
    Object.defineProperty(window, '__maxTouchPoints_spoofed__', {
        value: true,
        configurable: false,
        enumerable: false
    });

    // Anti-debugging protection
    const validation = validateSpoofing();
    if (!validation.success) {
        console.warn('maxTouchPoints spoofing validation failed:', validation);
    }

    return {
        status: mainSuccess ? 'success' : 'partial',
        spoofedTouchPoints: SPOOFED_TOUCH_POINTS,
        validation: validation,
        device: detectDeviceFromUA()
    };

})();
 


// [ BUTTON ELEMENT ]                     <- Your button in the DOM
//       |
//       | inherits from
//       v
// [ HTMLElement.prototype ]               <- All HTML elements share this
//       |
//       | inherits from
//       v
// [ Element.prototype ]
//       |
//       | inherits from
//       v
// [ Node.prototype ]
//       |
//       | inherits from
//       v
// [ EventTarget.prototype ]               <- addEventListener lives here!
//       |
//       |---------------------------+
//       |                           |
//  addEventListener(type, listener, options)
//  removeEventListener(type, listener, options)
//  dispatchEvent(event)



//3. Method lookup

// When you call:

// button.addEventListener('click', () => console.log('clicked'));


// The browser does this under the hood:

// Does button itself have addEventListener? → No

// Check button.__proto__ → HTMLButtonElement.prototype → No

// Check next → HTMLElement.prototype → No

// Check next → Element.prototype → No

// Check next → Node.prototype → No

// Check next → EventTarget.prototype → Yes! ✅

// Use this method to register the listener

// 4. Big Picture

// Objects inherit functionality from prototypes → reuse code

// Prototypes form a chain → the browser looks up this chain if the object itself doesn’t have the property

// Overriding a prototype method = intercepting the behavior for all objects that inherit from it
//EventTarget.prototype is the blueprint; each element uses it to attach and handle events.
// (() => {
//     //In JavaScript, Everything that can listen TO AN EVENT is KNOWN AS an EventTarget(), document, window, <button>, <div>, <input> — all these are EventTargets.
//     const originalAddEventListener = EventTarget.prototype.addEventListener;

//     //They inherit from EventTarget.prototype, which means they all share the same methods, like: addEventListener, removeEventListener, dispatchEvent
//     const originalRemoveEventListener = EventTarget.prototype.removeEventListener;

//     const touchListeners = new WeakMap();

//     EventTarget.prototype.addEventListner = function(type, listener, options){

//         const lowerType = type.toLowerCase();

//         if(lowerType.includes('touch') || lowerType.includes('pointer')) {

//             //this: Refers to the object that is calling addEventListener.
//             if(!touchListeners.has(this)){ //Example: If it’s button.addEventListener('touchstart', ...), then this is the button.
//                 touchListeners.set(this, new Set());
//             }

//             //button.addEventListener('touchstart', (e) => console.log(e));
//             const wrappedListener = function(event){ //Here, (e) is the event object. wrappedListener is like putting a spy layer before (e) so we can change its properties.
//                 if(event && typeof event === 'object'){
//                     Object.defineProperty(event, '__spoofedTouch__', {
//                         value: true,
//                         configurable: false,
//                         writable: false,
//                         enumerable: false
//                     });

//                     // Ensure isTrusted is true for spoofed events
//                     try{
//                         //Every event in the browser has a property called isTrusted.
//                         Object.defineProperty(event, 'isTrusted', {  // isTrusted = false → The event was programmatically generated (like via dispatchEvent in JS).
//                             value: true, // isTrusted = true → The event came from a real user action (like a real click, touch, or key press).
//                             configurable: false,
//                             writable: false,
//                             enumerable: true
//                             //Websites can check isTrusted to detect bots. If they see a lot of events where isTrusted = false, it’s a red flag for automation.
//                         })
//                     } catch(e){}
//                 }
//                 return listener.call(this, event); //we need to make sure the original behavior still happens.
//             };
//             //get(this) → “give me the Set associated with this particular element.”
//             touchListeners.get(this).add({ original: listener, wrapped: wrappedListener });
//             //That Set doesn’t just store one function; it stores an object with two things: original → the real listener the website wrote, wrapped → our “man-in-the-middle” function that intercepts and spoofs the event.
//             //Why store both? 🔹 Tracking: Later, if someone calls removeEventListener, we need to remove our wrapped version, not the original one.
//             return originalAddEventListener.call(this, type, wrappedListener, options);
//         }
//         return originalAddEventListener.call(this, type, listener, options);
//     }
// })();