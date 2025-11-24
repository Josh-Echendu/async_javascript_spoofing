(() => {
    if(window.__windowOpenPatched__) return;
    Object.defineProperty(window, '__windowOpenPatched__', {
        value: true,
        configurable: false,
        enumerable: false
    });

    const originalWindowOpen = window.open;

    window.open = function(...args){
        const newWin = originalWindowOpen.apply(window, args);
        try{
            if(newWin){
                newWin.addEventListener('load', () => {
                    injectSpoofingScript(newWin);
                }, { once: true} );
            }

        }catch(e){
            console.warn("Cannot auto-inject to new window:", e);
        }
        return newWin;
    }

    function injectSpoofingScript(win) {
        try{
            const script = win.document.createElement('script');
            script.textContent = `setTimeout(() => { (${deviceMemorySpoof})() }, 0);`;
            win.document.head.appendChild(script);
        }catch(e){
            console.warn("Injection failed:", e);

        }
    }
     
})();


const deviceMemorySpoof = (() => {
    'use strict';

    if(window.__deviceMemory_spoofed__) return;
    
    // ==================== 1. ADVANCED MEMORY DATABASE ====================
    const DEVICE_MEMORY_DATABASE = {
        // iOS Devices
        "iPhone8,1": 2,     // iPhone 6S (2015)
        "iPhone9,1": 2,     // iPhone 7 (2016)
        "iPhone10,1": 3,    // iPhone 8 (2017)
        "iPhone11,2": 4,    // iPhone XS (2018)
        "iPhone12,1": 4,    // iPhone 11 (2019)
        "iPhone13,2": 6,    // iPhone 12 (2020)
        "iPhone14,2": 6,    // iPhone 13 Pro (2021)
        "iPhone14,7": 6,    // iPhone 14 (2022)
        "iPhone15,2": 8,    // iPhone 14 Pro (2022)
        "iPhone15,4": 6,    // iPhone 15 (2023)
        
        // Samsung Galaxy Series
        "SM-G960F": 4,      // S9 (2018)
        "SM-G973F": 6,      // S10 (2019)
        "SM-G981B": 8,      // S20 (2020)
        "SM-G991B": 8,      // S21 (2021)
        "SM-S901B": 8,      // S22 (2022)
        "SM-S918B": 12,     // S23 Ultra (2023)
        
        // Google Pixel Series
        "Pixel 3": 4,       // Pixel 3 (2018)
        "Pixel 4": 6,       // Pixel 4 (2019)
        "Pixel 5": 8,       // Pixel 5 (2020)
        "Pixel 6": 8,       // Pixel 6 (2021)
        "Pixel 7": 8,       // Pixel 7 (2022)
        "Pixel 8": 8,       // Pixel 8 (2023)
        
        // Tablets
        "iPad7,11": 3,      // iPad 10.2" (2019)
        "iPad8,1": 6,       // iPad Pro 11" (2020)
        "iPad13,1": 8,      // iPad Air (2022)
        "SM-X800": 8,       // Galaxy Tab S9 (2023)
    };

    // ==================== 2. INTELLIGENT DEVICE DETECTION ====================
    let deviceFromUA = null;
    const detectDeviceFromUA = () => {
        if(!deviceFromUA) {
            const ua = window.navigator.userAgent;
            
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
        console.log("deviceFromUA: ", deviceFromUA)
        return deviceFromUA;

    }

    // ==================== 3. ADVANCED MEMORY RANDOMIZATION ====================
    const weightedRandom = (weights) => {
        const rand = Math.random();
        let cumulative = 0;
        
        for (const [value, weight] of Object.entries(weights)) {
            cumulative += weight;
            if (rand <= cumulative) return parseInt(value);
        }
        
        return 4; // Fallback
    };

    let advanceMemoryValue = null;
    const getAdvancedMemoryValue = () => {
        if(!advanceMemoryValue) {
            const deviceModel = detectDeviceFromUA();
            
            // If we have exact device match, use precise memory
            if (deviceModel && DEVICE_MEMORY_DATABASE[deviceModel]) {
                advanceMemoryValue = DEVICE_MEMORY_DATABASE[deviceModel];
                return advanceMemoryValue;
            }
            
            // Fallback: intelligent randomization based on device class
            const ua = navigator.userAgent.toLowerCase();
            const isTablet = /tablet|ipad|tab|smartpad/i.test(ua);
            const isOldDevice = /iphone[6-8]|samsung.*s[7-9]|pixel[1-3]/i.test(ua);
            const isFlagship = /iphone1[3-5]|samsung.*s2[0-3]|pixel[6-8]/i.test(ua);
            
            if (isTablet) {
                // Tablets: 4-16GB (weighted toward 6-8GB)
                const weights = {4: 0.2, 6: 0.4, 8: 0.3, 12: 0.08, 16: 0.02};
                advanceMemoryValue = weightedRandom(weights);
                return advanceMemoryValue;
            }
            
            if (isOldDevice) {
                // Old devices: 2-4GB
                advanceMemoryValue = Math.random() < 0.7 ? 2 : 4;
                return advanceMemoryValue;
            }
            
            if (isFlagship) {
                // Flagship: 6-12GB (weighted toward 8GB)
                const weights = {6: 0.3, 8: 0.5, 12: 0.2};
                advanceMemoryValue = weightedRandom(weights);
                return advanceMemoryValue;
            }
            
            // Default: Mid-range 4-8GB
            advanceMemoryValue = Math.random() < 0.6 ? 4 : 8;
            return advanceMemoryValue;
        };
        return advanceMemoryValue;
    }

    const SPOOFED_MEMORY = getAdvancedMemoryValue()
    const spoofedDeviceMemoryProperty = (target) => {
        try{
            const proto = (target && Object.getPrototypeOf(target)) || target.__proto__;
            try{ Reflect.deleteProperty(target, 'deviceMemory'); } catch(_){}
            try{ Reflect.deleteProperty(proto, 'deviceMemory'); } catch(_){}

            Object.defineProperty(proto, 'deviceMemory', {
                get: function deviceMemory(){ return getAdvancedMemoryValue(); },
                configurable: true,
                enumerable: true
            })
            console.log("deviceMemory: " +  target.deviceMemory);

        }catch(e){
            console.warn('deviceMemory spoofing failed:', e);
            return false;
        }
    }

    const DEVICE_MEMORY_CONTEXT_MAP = new WeakMap();

    const syncMemoryContext = (nav) => {
        DEVICE_MEMORY_CONTEXT_MAP.set(nav, {
            memory: SPOOFED_MEMORY,
            timestamp: Date.now()
        })
        spoofedDeviceMemoryProperty(nav)
    }

    const setupContext = (context) => {
        if(!DEVICE_MEMORY_CONTEXT_MAP.has(context.navigator)){
            syncMemoryContext(context.navigator);
        }
        return;
    }

    try {
        const iframeDesc = Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, 'contentWindow');

        Object.defineProperty(HTMLIFrameElement.prototype, 'contentWindow', {
            get: function () {

                // <-- this points to the current <iframe> element
                const win = iframeDesc.get.call(this); //win → the actual window object of the iframe.

                try {
                    if(win && win.navigator && !DEVICE_MEMORY_CONTEXT_MAP.has(win.navigator)) {
                        spoofedDeviceMemoryProperty(win.navigator);
                        // we inject our spoof here, BEFORE site sees it

                    }
                } catch (e){
                    console.warn("Failed to spoof iframe navigator:", e);

                }
                return win; // return the real window back to the site
            },
            configurable: true // keep it possible to patch again
        });
        // patchGetterNative(HTMLIFrameElement.prototype, 'contentWindow')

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

    const mainsucess = spoofedDeviceMemoryProperty(navigator);
    const isSpoofed = mainsucess;

    setTimeout(() => {
        document.querySelectorAll('iframe').forEach(safeSetupIframe);
    }, 1000);

    const validateSpoofingz = () => {
        try {
            return {
                success: navigator.deviceMemory === SPOOFED_MEMORY,
                value: navigator.deviceMemory,
                expected: SPOOFED_MEMORY,
                consistent: navigator.deviceMemory === Navigator.prototype.deviceMemory,
                type: typeof navigator.deviceMemory,
                configurable: Object.getOwnPropertyDescriptor(Navigator.prototype, 'deviceMemory'),
                enumerable: 'deviceMemory' in navigator,
                jsonSafe: JSON.parse(JSON.stringify(navigator)).deviceMemory === undefined,
                
            };
        } catch (e) {
            return { error: e.message };
        }
    };

    Object.defineProperty(window, '__deviceMemory_spoofed__', {
        value: true,
        configurable: false,
        enumerable: false
    });

    const validationz = validateSpoofingz();
    if (!validationz.success) {
        console.warn('deviceMemory spoofing validation failed:', validationz);
    }
    console.log("validationnn: ", validationz)
    return {
        status: isSpoofed ? 'success' : 'partial',
        spoofedMemory: SPOOFED_MEMORY,
        validation: validationz,
        deviceTier: detectDeviceFromUA()
    };
})();
