(() => {
    if(window.__windowOpenPatched__) return;
    Object.defineProperty(window, '__windowOpenPatched__', {value: true, configurable: false, writable: false});

    const originalWindowOpen = window.open.bind(window);

    window.open = function(...args){
        const newWindow = originalWindowOpen(...args);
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
            script.textContent = `setTimeout(() => { (${spoofAppVersion})() }, 0);`;
            win.document.head.appendChild(script);

        }catch(e) {
            console.warn('Error injecting script to new window: ', e);
        }
    }

})();


const spoofAppVersion = (() => {
       'use strict';
    
    // Only activate on mobile devices
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    if(!isMobile || window.__vendor_spoofed__) return;

    // ==================== 1. ADVANCED VENDOR DATABASE ====================
    const VENDOR_DATABASE = {
        // iOS Devices - Apple Inc.
        "iPhone": "Apple Computer, Inc.",
        "iPad": "Apple Computer, Inc.",
        "iPod": "Apple Computer, Inc.",
        
        // Samsung Devices
        "SM-G960F": "Google Inc.", // S9 (Samsung uses Google vendor on Android)
        "SM-G973F": "Google Inc.", // S10
        "SM-G981B": "Google Inc.", // S20
        "SM-G991B": "Google Inc.", // S21
        "SM-S901B": "Google Inc.", // S22
        "SM-S918B": "Google Inc.", // S23 Ultra
        "SM-X800": "Google Inc.",  // Galaxy Tab S9
        
        // Google Pixel Devices
        "Pixel 3": "Google Inc.",
        "Pixel 4": "Google Inc.",
        "Pixel 5": "Google Inc.",
        "Pixel 6": "Google Inc.",
        "Pixel 7": "Google Inc.",
        "Pixel 8": "Google Inc.",
        
        // Other Android devices
        "default_android": "Google Inc.",
        
        // Fallback vendors
        "default_ios": "Apple Computer, Inc."
    };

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

    // ==================== 2. INTELLIGENT VENDOR DETECTION ====================
    
    let spoofedvendor = null;
    const getSpoofedVendor = () => {
        
        if(!spoofedvendor){
            const deviceModel = detectDeviceFromUA();
            spoofedvendor = VENDOR_DATABASE[deviceModel] || (navigator.userAgent.toLowerCase.includes('iphone') ? VENDOR_DATABASE.default_ios : VENDOR_DATABASE.default_android)

            return spoofedvendor;
        }
        return spoofedvendor;
    }

    const spoofVendorProperty = (target) => {
        try{
            const proto = Object.getPrototypeOf(target) || target.__proto__;
            try{ Reflect.deleteProperty(target, 'vendor'); } catch (_){};
            try{ Reflect.deleteProperty(proto, 'vendor'); } catch (_){};

            // Check if properties are configurable
            const targetDesc = Object.getOwnPropertyDescriptor(target, 'vendor');
            const protoDesc = Object.getOwnPropertyDescriptor(proto, 'vendor');

            if(!targetDesc || targetDesc.configurable) {
                Object.defineProperty(target, 'vendor', {
                    get: () => SPOOFED_VENDOR,
                    configurable: false,
                    enumerable: true,
                    set: () => false
                });
            }

            // Spoof prototype
            if (!protoDesc || protoDesc.configurable) {
                Object.defineProperty(proto, 'vendor', {
                    get: () => SPOOFED_VENDOR,
                    configurable: false,
                    enumerable: true,
                    set: () => false
                });
            }

            patchGetterNative(proto, 'vendor');
            advancedEvasion();
            console.log('vendor spoofed to:', SPOOFED_VENDOR);
            return true;
        }
        catch (e) {
            console.debug('vendor spoofing failed:', e);
            return false;
        }
    }
    const VENDOR_CONTEXT_MAP = new WeakMap();

    const syncVendorContext = (nav) => {
        VENDOR_CONTEXT_MAP.set(nav, {
            vendor: SPOOFED_VENDOR,
            timestamp: Date.now()
        });
        spoofVendorProperty(nav);
    };

    const setupContext = (context) => {
        if (!VENDOR_CONTEXT_MAP.has(context.navigator)) {
            syncVendorContext(context.navigator);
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

    try{
        const iframeDesc = Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, 'contentWindow');
        Object.defineProperty(HTMLIFrameElement.prototype, 'contentWindow', {
            get: function() {
                const win = iframeDesc.get.call(this);
                try{
                    if(win && win.navigator && !VENDOR_CONTEXT_MAP.has(win.navigator)){
                        spoofVendorProperty(win.navigator);
                    }
                }catch(e){
                    console.warn("Failed to spoof iframe navigator:", e);
                }
                return win;
            },
            configurable: true
        });
        patchGetterNative(HTMLIFrameElement.prototype, 'contentWindow')
    }catch(e){
        console.warn("Failed to override iframe contentWindow:", e);
    }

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

    const SPOOFED_VENDOR = getSpoofedVendor();
    const mainSuccess = spoofVendorProperty(navigator);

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

})



        //     // 2. Keep the native getter so we can still call it if we need to
        // const nativeDescriptor = Object.getOwnPropertyDescriptor(Navigator.prototype, "hardwareConcurrency");
        // const nativeGetter = nativeDescriptor.get;

        // // 3. Replace Object.getOwnPropertyDescriptor globally with a proxy
        // nativeDescriptor.get = new Proxy(nativeGetter, {
        //     apply(target, thisArg, args) {
        //         if (thisArg === navigator) return spoofedValue;
        //         if (!(thisArg instanceof Navigator)) throw new TypeError("Illegal invocation");
        //         return Reflect.apply(target, thisArg, args);
        //     },
        //     get(target, prop, receiver) {
        //         // Preserve "name" and "length" so it looks legit
        //         if (prop === "name") return nativeGetter.name; // e.g. "hardwareConcurrency"
        //         if (prop === "length") return 0;
        //         if (prop === "toString") {
        //             // When someone does desc.get.toString(), we make it look native
        //             return () => `function ${nativeGetter.name}12345() { [native code] }`;
        //         }
        //         return Reflect.get(target, prop, receiver);
        //     }
        // });