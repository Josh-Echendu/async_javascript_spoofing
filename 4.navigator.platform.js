// ==================== PLATFORM SPOOFING CORE ====================

(() => {
    'use strict';

    if(window.__platform_spoofed__) return;
    Object.defineProperty(window, '__platform_spoofed__', {value: true, configurable: false})

    const { platform } = window.__EXPORTS__ || {}
    // ==================== 2. INTELLIGENT PLATFORM SELECTION ====================


    const PLATFORM_VALUE = platform === 'android' ? 'Linux armv8l' : 'iPhone OS';

    // ==================== 3. MULTI-LAYER SPOOFING ====================
    Object.defineProperty(Navigator.prototype, "platform", {
        get: () => PLATFORM_VALUE,
        configurable: false,
        enumerable: true,
        set: (value) => {
            console.warn('Cannot set read-only property platform');
            return false
        }
    });

    Object.defineProperty(navigator, 'platform', {
        get: () => PLATFORM_VALUE,
        enumerable: true,
        configurable: false,
        set: (value) => {
            console.warn('Cannot set read-only property platform');
            return false
        }
    });

    function patchGetterNative(property, target) {
        const descriptor = Object.getOwnPropertyDescriptor(target, property);
        if (!descriptor || typeof descriptor.get !== 'function') return;

        descriptor.get.toString = () => `function get ${property}() { [native code] }`;

        Object.defineProperty(target, property, {
            get: descriptor.get,
            enumerable: descriptor.enumerable,
            configurable: descriptor.configurable
        });
    }
    
    patchGetterNative('platform', Navigator.prototype);

    console.log('Platform spoofed to:', navigator.platform);

    // ==================== 4. IFRAME HANDLING ====================

    const spoofIframeNavigator = (iframeWindow) => {
        try {
            const iframeNavigator = iframeWindow.navigator;
            const iframeNavProto = Object.getPrototypeOf(iframeNavigator);

            // 1. Spoof the INSTANCE (iframeNavigator)
            Object.defineProperty(iframeNavigator, 'platform', {
                get: () => PLATFORM_VALUE,
                configurable: true,
                enumerable: true,
                writable:true
            });

            // 2. Spoof the PROTOTYPE (iframeNavProto)  
            Object.defineProperty(iframeNavProto, 'platform', {
                get: () => PLATFORM_VALUE,
                configurable: true,
                enumerable: true,
                writable: true
            });

            patchGetterNative('platform', iframeNavProto)

        } catch (e) {
            // Cross-origin iframe - access denied by browser
            console.debug('Cannot spoof cross-origin iframe:', e);
        }
    };


    const safeSetupIframe = (iframe) => {
        if(!iframe || !iframe.tagName || iframe.tagName !== 'IFRAME') return;
        
        const attempt = () => {
            try{
                if(iframe.contentWindow){
                    const cw = iframe.contentWindow;
                    if(cw && cw.navigator) spoofIframeNavigator(cw)
                } else {
                    // Retry after 50ms until iframe is ready incase iframe hasnt fully loaded
                    setTimeout(attempt, 50)
                }
            }
            catch (e) {
                console.warn("Error patching iframe: ", e);
            };
        }
        attempt();
    };
    
    // -------------------------appendchild=============/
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

    //mutation observer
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


    // window.__platform_spoofed__ = true;

    // ==================== 5. WEB WORKER SPOOFING ====================

    // Store original Worker constructor
    const OriginalWorker = window.Worker;

    // Replace with our enhanced version
    window.Worker = function(...args) {
        // Create real worker using original constructor
        const worker = new OriginalWorker(...args);
        
        // Store original methods with proper binding
        const originalPostMessage = worker.postMessage.bind(worker);
        const originalOnMessage = worker.onmessage?.bind(worker);

        // ==================== OUTGOING MESSAGE INTERCEPTION ====================
    
    // We intercept postMessage to stop questions from reaching the worker, when they're about platform information! cos the worker would give them our real platform value in which we dont want
        worker.postMessage = function(data) {
            // Check if this is a platform information request
            if (data && typeof data === 'object' && data.type === 'getPlatform') {
                // Immediately respond with spoofed platform - don't forward to real worker
                if(worker.onmessage) {
                    const fakeResponse = new MessageEvent('message', {
                        data: {
                            type: 'platformResponse',
                            platform: PLATFORM_VALUE,
                            timestamp: Date.now(),
                            // Include original request ID for consistency
                            requestId: data.requestId || Math.random().toString(36).substr(2, 9)
                        }
                    });
                    
                    // Use setTimeout to avoid blocking the main thread
                    setTimeout(() => {

                        // we create our own fake response and deliver it directly to the website's listener, completely bypassing the real worker!
                        worker.onmessage(fakeResponse); // worker.onmessage(fakeResponse) calls THE WEBSITE'S ORIGINAL message handler - NOT our second interception function!
                    }, 0);
                }
                return; // Stop here - don't send to real worker
            }
            
            // Forward all non-platform messages normally
            originalPostMessage(data);
        };

        // ==================== INCOMING MESSAGE INTERCEPTION ====================
        //Now, any message that actually comes from the real worker is intercepted before it reaches the website. If it contains platform info, you replace it with your fake value.
        worker.onmessage = function(event) {
            // Check if the worker is trying to send platform information
            if (event.data && typeof event.data === 'object' && 
                (event.data.type === 'platform' || event.data.type === 'platformQuery')) {
                
                // Create spoofed version of the message
                const spoofedEvent = {
                    ...event, // event is the original message object that the worker sent to the main page.
                    data: {
                        //We spread it so all the original keys are kept. Example: maybe event.data has { type: "platform", requestId: 123, realValue: "Linux" }.
                        ...event.data, //event.data is the inner payload (the JSON-like message body the worker sent).
                        value: PLATFORM_VALUE, // Replace with our spoofed value
                        spoofed: true // Optional: mark as spoofed for debugging
                    }
                };
                
                // Deliver the spoofed message to original handler
                if (originalOnMessage) {
                    originalOnMessage(spoofedEvent);
                }
                return; // Stop here - don't deliver original message
            }
            
            // Forward all non-platform messages normally
            if (originalOnMessage) {
                originalOnMessage(event);
            }
        };

        // ==================== ERROR HANDLING ENHANCEMENT ====================
        const originalOnerror = worker.onerror?.bind(worker);
        worker.onerror = function(error) {
            // Optional: Log errors for debugging but don't interfere
            console.debug('Worker error intercepted:', error);
            if (originalOnerror) {
                originalOnerror(error);
            }
        };

        return worker;
    };

    // Preserve original Worker properties
    Object.defineProperty(window.Worker, 'name', {
        value: 'Worker',
        configurable: true
    });

    // Optional: Handle edge case where Worker might be undefined
    if (typeof window.Worker === 'undefined') {
        console.warn('Web Workers not supported in this environment');
    }


    
    return {
        status: window.__platform_spoofed__ ? "success" : "unsucessfull",
        platform: navigator.platform,
        basicnav: navigator.platform === PLATFORM_VALUE,
        inOperator: ('platform' in navigator),
        hasOwnProperty: Navigator.prototype.hasOwnProperty('platform'),
        keyIncludes: Object.keys(navigator).includes('platform'),
        descriptor: Object.getOwnPropertyDescriptor(navigator, 'platform')?.configurable === false,
        message: window.__platform_spoofed__
            ? "Platform spoofed sucessfully"
            : "Partial spoofing achieved"
    };
})();



// // window.Worker → [The real Worker function]
// const OriginalWorker = window.Worker; // OriginalWorker → [The real Worker function] (copy)


// // when a website want to create web worker e.g (const worker = new Worker('analytics.js');) it would have to use the built-in window.Worker constructor in which we overide with our own function
// // It reassigns the window.Worker property to our function, effectively replacing the browser's original Worker constructor with a custom one. Any code that subsequently calls new Worker() from the website will now be using your custom function instead of the original.
// //window.Worker: The browser's built-in function to create Web Workers, function(...args): A function that accepts all arguments
// window.Worker = function(...args) { // Replaces the original Worker with OUR version, Normal usage: const worker = new Worker('script.js');
    
//     // new OriginalWorker(...args): Create a real worker using the original arguments
//     const worker = new OriginalWorker(...args); // So, new Worker('script.js') tells the browser to use its built-in window.Worker tool to create a new worker, which you then store in a variable.
    
//     // INTERCEPT MESSAGES to spoof platform, worker.postMessage: The worker's built-in function to send messages
//     const originalPostMessage = worker.postMessage.bind(worker);
//     // Now, whenever you call originalPostMessage(), it will behave exactly as if you had called worker.postMessage(), because the binding has already established the link. There's no extra "checking" happening at the moment of the call.

//     const originalOnMessage = worker.onmessage;
    

//     // Now When Website sends message to get the platform info:
//     // worker.postMessage({ type: 'getPlatform' });

//     // What actually happens:
//     // 1. Our function catches the message 🕵️‍♂️
//     // 2. Sees it's a platform request 🔍
//     // 3. Sends FAKE response: {type: 'platformResponse', platform: 'Win32'} ✅
//     // 4. Original message NEVER reaches the worker! 🛡️
//     worker.postMessage = function(data) { // "Replace the normal message-sending function with my own custom version"

//         // 1. Check if message exists AND is platform request
//         if (data  && typeof data === 'object' && data.type === 'getPlatform') { //  This is a check to see if the message is a request to get the platform information. 
            
//             // Immediately respond with spoofed platform - don't forward to real worker
//             originalPostMessage({
//                 type: 'platformResponse',     // ← Changed type
//                 platform: PLATFORM_VALUE // ← Spoofed value ✅
//             });
//             return; // STOP! Don't send original message
//         }

//         // 3. FORWARD: Not a platform request? Send normally
//         originalPostMessage(data);
//     };

//     worker.onmessage = function(event) {
//         // Check if this is platform data we want to spoof
//         if (event.data && event.data.type === 'platformQuery') {
//             // Create a new event with spoofed data
//             const spoofedEvent = new MessageEvent('message', { // 1. new MessageEvent() - Creating a Message
                
//                 // The actual letter inside
//                 data: { 
//                     type: 'platform', 
//                     value: PLATFORM_VALUE,
//                     // Preserve other properties from original event
//                     ...event.data
//                 }
//             });
            
//             // Call the ORIGINAL onmessage handler with spoofed data
//             if (originalOnMessage) { // // "Calling the website's message handler with a fake event"

//                 originalOnMessage.call(worker, spoofedEvent);
//             }
//             return;
//         }
        
//         // Forward non-platform messages normally
//         if (originalOnMessage) {
//             originalOnMessage.call(worker, event);
//         }};
    
//     return worker;
// };


// self.navigator.__originalUserAgent__ = self.navigator.userAgent