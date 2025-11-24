//-------------------------------------------------🔧 1. Mobile Device Database with Randomization----------------------------

(() => {
    if(window.__userAgentData__) return;
    Object.defineProperty(window, '__userAgentData__', {value: true, configurable: false, enumerable: false});

    // STEP 2: TRY to spoof languages (this is the main work)
    const languagesMap = {
        'US': ['en-US', 'fr', 'es', 'de'],
        'FR': ['fr', 'en-US', 'es', 'de'],
        'CA': ['fr-CA', 'en-CA', 'es', 'de'],
        'MX': ['es-MX', 'en-US', 'fr', 'de'],
        'GB': ['en-GB', 'fr', 'de', 'es'],
        'DE': ['de', 'en-US', 'fr', 'es'],
        'IN': ['hi', 'en-IN', 'bn', 'te'],
        'BR': ['pt-BR', 'es', 'en-US', 'fr'],
        'ES': ['es', 'en-US', 'fr', 'de']
    };

    function getRegionFromIP() {
        const regions = Object.keys(languagesMap);
        return regions[Math.floor(Math.random() * regions.length)];
    }

    function randomizeLanguages(languages) {
        const shuffled = [...languages];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    const spoofedLanguages = (() => {
        const region = getRegionFromIP();
        let selectedLanguages = languagesMap[region] || ['en-US', 'fr', 'es', 'de'];
        selectedLanguages = randomizeLanguages(selectedLanguages);
        const numLanguages = Math.floor(Math.random() * 4) + 2;
        return selectedLanguages.slice(0, numLanguages);
    })();

    // 20A500,   The first two digits (20, 21) are the major build train.
    let ios_build_number = null;
    function randomIOSBuildNumber(iosVersion) {
    
        // Build number mapping for iOS 11 → 17
        const versionMap = {

            // iOS 11.x = 15A/B/C
            "11_0": { major: 15, letters: ["A"], min: 300, max: 400 },
            "11_4": { major: 15, letters: ["G", "H"], min: 500, max: 600 },
            
            // iOS 12.x = 16A/B/C
            "12_0": { major: 16, letters: ["A"], min: 500, max: 600 },
            "12_4": { major: 16, letters: ["H"], min: 600, max: 700 },
            
            // iOS 13.x = 17A/B/C
            "13_0": { major: 17, letters: ["A"], min: 500, max: 600 },
            "13_7": { major: 17, letters: ["H"], min: 700, max: 800 },
            
            // iOS 14.x = 18A/B/C
            "14_0": { major: 18, letters: ["A"], min: 300, max: 400 },
            "14_8": { major: 18, letters: ["H"], min: 700, max: 800 },
            
            // iOS 15.x = 19A/B/C
            "15_0": { major: 19, letters: ["A"], min: 300, max: 400 },
            "15_7": { major: 19, letters: ["H"], min: 700, max: 800 },
            "15_8": { major: 19, letters: ["H"], min: 700, max: 800 },

            // iOS 16.x = 20A/B/C
            "16_0": { major: 20, letters: ["A", "B"], min: 500, max: 600 },
            "16_7": { major: 20, letters: ["E", "F", "G"], min: 500, max: 600 },
            
            // iOS 17.x = 21A/B/C
            "17_0": { major: 21, letters: ["A", "B"], min: 500, max: 600 },
            "17_0_3": { major: 21, letters: ["A", "B"], min: 500, max: 600 },
            "17_1": { major: 21, letters: ["A", "B"], min: 500, max: 600 },
            "17_2": { major: 21, letters: ["C", "D"], min: 50, max: 90 },
            "17_3": { major: 21, letters: ["D"], min: 50, max: 90 },
            "17_4": { major: 21, letters: ["E"], min: 60, max: 99 }
        };

    
        if (!ios_build_number){
            const v = versionMap[iosVersion] || { major: 21, letters: ["A"], min: 500, max: 600 };
            const letter = v.letters[Math.floor(Math.random() * v.letters.length)];
            const number = Math.floor(Math.random() * (v.max - v.min + 1)) + v.min;
            ios_build_number = `${v.major}${letter}${number}`;
        }
        return ios_build_number;
    }

    const MOBILE_DEVICES = {
        android: [
            {
                model: 'SM-G991B', //The device model string (Samsung Galaxy S21).
                brand: 'Samsung', // Who made the phone.
                androidVersion: '13', // The version of Android it’s running.
                architecture: 'arm64', // The CPU architecture (technical details about how the processor handles instructions).
                memory: 8, // How many gigabytes of RAM.
                cores: 8, // The version of Android it’s running.
                screen: { 
                    width: 1080, // width: 1080 → The horizontal resolution (pixels across).
                    height: 2340, //height: 2340 → The vertical resolution.
                    density: 3.0 // density: 3.0 → Pixel density, meaning how sharp the screen looks.
                }
            },
            {
                model: 'Pixel 7',
                brand: 'Google', 
                androidVersion: '13',
                architecture: 'arm64',
                memory: 8,
                cores: 8,
                screen: { width: 1080, height: 2400, density: 3.0 }
            }
        ]
    };

    let ios__version = null;
    const iosTable = (model, version) => {
        if(!ios__version)
            ios__version = {model: model, brand: 'Apple', iosVersion: version, architecture: 'arm64e'}
        return ios__version;
    }

    //Yes ✅ iOS 18 is the highest right now — and it runs on iPhone XS (iPhone11,2) and newer models (including iPhone 15, iPhone 16 series).
    const iosVersionsByModel = {
    // iPhone X (2017) - iOS 11 to 14
    "iPhone10,3": ["11.0", "11.4", "12.0", "12.4", "13.0", "13.7", "14.0", "14.8"],
    "iPhone10,6": ["11.0", "11.4", "12.0", "12.4", "13.0", "13.7", "14.0", "14.8"],
    
    // iPhone XS/XS Max (2018) - iOS 12 to 15
    "iPhone11,2": ["12.0", "12.4", "13.0", "13.7", "14.0", "14.8", "15.0", "15.8"],
    "iPhone11,4": ["12.0", "12.4", "13.0", "13.7", "14.0", "14.8", "15.0", "15.8"],
    "iPhone11,6": ["12.0", "12.4", "13.0", "13.7", "14.0", "14.8", "15.0", "15.8"],
    
    // iPhone XR (2018) - iOS 12 to 16
    "iPhone11,8": ["12.0", "12.4", "13.0", "13.7", "14.0", "14.8", "15.0", "15.8", "16.0", "16.7"],
    
    // iPhone 11 (2019) - iOS 13 to 16
    "iPhone12,1": ["13.0", "13.7", "14.0", "14.8", "15.0", "15.8", "16.0", "16.7"],
    "iPhone12,3": ["13.0", "13.7", "14.0", "14.8", "15.0", "15.8", "16.0", "16.7"],
    "iPhone12,5": ["13.0", "13.7", "14.0", "14.8", "15.0", "15.8", "16.0", "16.7"],
    
    // iPhone 12 (2020) - iOS 14 to 17
    "iPhone13,1": ["14.0", "14.8", "15.0", "15.8", "16.0", "16.7", "17.0", "17.4"],
    "iPhone13,2": ["14.0", "14.8", "15.0", "15.8", "16.0", "16.7", "17.0", "17.4"],
    "iPhone13,3": ["14.0", "14.8", "15.0", "15.8", "16.0", "16.7", "17.0", "17.4"],
    "iPhone13,4": ["14.0", "14.8", "15.0", "15.8", "16.0", "16.7", "17.0", "17.4"],
    
    // iPhone 13 (2021) - iOS 15 to 17
    "iPhone14,2": ["15.0", "15.8", "16.0", "16.7", "17.0", "17.4"],
    "iPhone14,3": ["15.0", "15.8", "16.0", "16.7", "17.0", "17.4"],
    "iPhone14,4": ["15.0", "15.8", "16.0", "16.7", "17.0", "17.4"],
    "iPhone14,5": ["15.0", "15.8", "16.0", "16.7", "17.0", "17.4"],
    
    // iPhone 14 (2022) - iOS 16 to 17
    "iPhone14,6": ["16.0", "16.7", "17.0", "17.4"],
    "iPhone14,7": ["16.0", "16.7", "17.0", "17.4"],
    "iPhone14,8": ["16.0", "16.7", "17.0", "17.4"],
    "iPhone15,2": ["16.0", "16.7", "17.0", "17.4"],
    "iPhone15,3": ["16.0", "16.7", "17.0", "17.4"],
    
    // iPhone 15 (2023) - iOS 17 only
    "iPhone15,4": ["17.0", "17.0.3", "17.1", "17.2", "17.3", "17.4"],
    "iPhone15,5": ["17.0", "17.0.3", "17.1", "17.2", "17.3", "17.4"],
    "iPhone16,1": ["17.0", "17.0.3", "17.1", "17.2", "17.3", "17.4"],
    "iPhone16,2": ["17.0", "17.0.3", "17.1", "17.2", "17.3", "17.4"]
    };

    // 1. Pick random model
    const iosModels = Object.keys(iosVersionsByModel);
    const randomModel = iosModels[Math.floor(Math.random() * iosModels.length)];

    // 2. Pick random iOS version from that model
    const versions = iosVersionsByModel[randomModel];
    const randomVersion = versions[Math.floor(Math.random() * versions.length)];

    const ios_model_version = iosTable(randomModel, randomVersion);
    console.log("ios_model_version", ios_model_version)

    // Get random platform
    const operatingSystem = ["android", "ios"]
    const randomPlatform = operatingSystem[Math.floor(Math.random() * operatingSystem.length)]
    console.log("josh: ", randomPlatform)


    let device = null;
    const getRandomMobileDevice = (platform) => {
        if(!device){
            const devices = MOBILE_DEVICES[platform];
            device = devices[Math.floor(Math.random() * devices.length)];
        }
        return device
    }
    // entropy: why is entopy fuckin up.
    // userAgents: meaning of all the text.
    //worker: 2 types of spoofing.
    //core issues
    
    // ------------------------------------------🛡️ 2. Randomized userAgentData Implementation-----------------------------------------------//
    const chromeVersion = (Math.floor(Math.random() * (130 - 117 + 1)) + 117).toString(); // chrome 117-130
    const generateRandomUserAgentData = (platform) => {

        const device = platform === 'android' ? getRandomMobileDevice(platform) : ios_model_version;
        
        return {
            brands: [
                { brand: 'Chromium', version: platform === 'android' ? chromeVersion : iosChromeVersion },
                { brand: 'Google Chrome', version: platform === 'android' ? chromeVersion : iosChromeVersion },
                { brand: 'Not;A=Brand', version: '99' }
            ],
            mobile: true,
            platform: platform === 'android' ? 'Android' : 'iOS',

            //That line creates a Promise that resolves immediately with the result of generateHighEntropyValues(...). Then Promise.resolve(...) wraps that object in a Promise, so the function behaves exactly like the real browser API
            getHighEntropyValues: (hints) => Promise.resolve( // hints = the array of strings that the website requests (e.g. ["platform", "model", "uaFullVersion"]).
                generateHighEntropyValues(device, platform, hints)
            )
        };
    };

    const generateHighEntropyValues = (device, platform, hints) => {
        const values = {};
        const version = platform === 'android' ? 
            `Android ${device.androidVersion}` : 
            `${device.iosVersion}`;

        hints.forEach(hint => {
            switch(hint) {
                case 'platform':
                    values.platform = platform === 'android' ? 'Android' : 'iOS';
                    break;
                case 'platformVersion':
                    values.platformVersion = version;
                    break;
                case 'architecture':
                    values.architecture = device.architecture;
                    break;
                case 'model':
                    values.model = device.model;
                    break;
                case 'uaFullVersion': // must be the same with Sec-CH-UA-Full-Version in browser headers
                    values.uaFullVersion = platform === 'android' ? android_uaFullVersion : ios_uaFullVersion;
                    break;
                case 'bitness':
                    values.bitness = '64';
                    break;
                case 'wow64':
                    values.wow64 = false;
                    break;
            }
        });

        return values;
    };

    // -----------------------------🌐 3. Consistent userAgent Generation ---------------------------------
    
    // --- Android UA Full Version ---
    const android_uaFullVersion = (() => {
        const build_number = Math.floor(Math.random() * (7500 - 7000 + 1)) + 7000;
        const patch_number = Math.floor(Math.random() * (200 - 50 + 1)) + 50;
        return `${chromeVersion}.0.${build_number}.${patch_number}`;
    })();

    // --- iOS UA Full Version (Lagging by 1-2 Versions) ---
    const iosChromeVersion = (Math.floor(Math.random() * 2) + (parseInt(chromeVersion) - 2)).toString(); 
    const ios_uaFullVersion = (() => {
        const build_number = Math.floor(Math.random() * (7500 - 7000 + 1)) + 7000;
        const patch_number = Math.floor(Math.random() * (200 - 50 + 1)) + 50;
        return `${iosChromeVersion}.0.${build_number}.${patch_number}`;
    })();

    function getChromeIdentifier(iosVersion){
        const majorVersion = parseInt(iosVersion)
        return majorVersion >= 12 ? "CriOS" : "Chrome";
    }
    
    let user_agent_string = null;
    const generateMobileUserAgent = (platform, device) => {  
        const iosWebkitPatch = Math.floor(Math.random() * 5) + 15; //// gives 15–19
        const androidWebKitPatch = Math.random() < 0.5 ? '537.36' : '537.36.1';

        if(!user_agent_string){      
            if (platform === 'android') {

                // --- Android UA ---
                user_agent_string = `Mozilla/5.0 (Linux; Android ${device.androidVersion}; ${device.model}) AppleWebKit/${androidWebKitPatch} (KHTML, like Gecko) Chrome/${android_uaFullVersion} Mobile Safari/${androidWebKitPatch}`;
            } else {
                // --- iOS UA ---
                user_agent_string = `Mozilla/5.0 (iPhone; CPU iPhone OS ${device.iosVersion.replace(".", '_')} like Mac OS X) AppleWebKit/605.1.${iosWebkitPatch} (KHTML, like Gecko) ${getChromeIdentifier(device.iosVersion.replace('.', '_'))}/${ios_uaFullVersion} Mobile/${randomIOSBuildNumber(device.iosVersion.replace(".", '_'))} Safari/604.1`;
            }
        }    
        return user_agent_string;
    };
    // -------------------------------------⚡ 4. Performance-Optimized Spoofing----------------------------------
    let cachedUserAgentData = null;

    const getCachedUserAgentData = (platform) => {
        if(!cachedUserAgentData) {
            cachedUserAgentData = generateRandomUserAgentData(platform);
        }
        return cachedUserAgentData;
    }

    function patchGetterNative(target, property) {
        const descriptor = Object.getOwnPropertyDescriptor(target, property);
        if (!descriptor || typeof descriptor.get !== 'function') return;

        descriptor.get.toString = () => `function get ${property}() { [native code] }`;

        Object.defineProperty(target, property, {
            get: descriptor.get,
            enumerable: descriptor.enumerable,
            configurable: descriptor.configurable
        });
        console.log(descriptor.get.toString())
    }

    // platform = 'android' means if you don’t pass anything, it will default to Android.
    const spoofUserAgentData = (platform, nav) => {
        if (!navigator.userAgentData) return;

        // get cached mobile device
        const device = platform === 'android' ? getRandomMobileDevice(platform) : ios_model_version;

        // get cached userAgent
        const user_agent = generateMobileUserAgent(platform, device)
        
        // get cached userAgentData
        const userAgentData = getCachedUserAgentData(platform);
        
        // get the navigator prototype
        proto = (nav && Object.getPrototypeOf(nav)) || nav.__proto__;
        
        try{
            const deleteDeviceProperty = (target, property_name) => {
                try{ Reflect.deleteProperty(target, property_name); } catch (_) {}
                try{ Reflect.deleteProperty(target, property_name); } catch (_) {}
            }
            // userAgentData deleting.....
            deleteDeviceProperty(nav, 'userAgentData')
            deleteDeviceProperty(proto, 'userAgentData')

            // userAgent deleting.....
            deleteDeviceProperty(nav, 'userAgent')
            deleteDeviceProperty(proto, 'userAgent')

            // languages deleting...
            deleteDeviceProperty(nav, 'languages')
            deleteDeviceProperty(proto, 'languages')
            
            // language deleting...
            deleteDeviceProperty(nav, 'language')
            deleteDeviceProperty(proto, 'language')

            const { getHighEntropyValues, ...rest} = userAgentData

            const defineUserAgentDataProperty = (target, property) => {
                Object.defineProperty(target, property, {
                    get: () => ({
                        ...rest, // all properties except getHighEntropyValues
                        // This means we are defining a function named getHighEntropyValues. It takes one input: (hints). Example: ["platform", "model", "architecture"].
                        getHighEntropyValues: (hints) => { //That function will run every time a site calls navigator.userAgentData.getHighEntropyValues(["platform", "model", "architecture"]...).
                            return userAgentData.getHighEntropyValues(hints)
                            .then(values => ({ ...values }))
                        },
                    }),
                    enumerable: true,
                    configurable: false
                });
                console.log("useragentsdata_string: ", target.userAgentData)

            }
            defineUserAgentDataProperty(nav, 'userAgentData')
            defineUserAgentDataProperty(proto, 'userAgentData')
            patchGetterNative(proto, 'userAgentData')

            const defineUserAgentProperty = (target, property) => {
                Object.defineProperty(target, property, {
                    get: () => user_agent,
                    configurable: false,
                    enumerable: true
                });
                console.log("useragents_string: ", target.userAgent)
            }
            defineUserAgentProperty(nav, 'userAgent');
            defineUserAgentProperty(proto, 'userAgent');
            patchGetterNative(proto, 'userAgent')

            const defineLanguagesProperty = (target, property, value) => {
                Object.defineProperty(target, property, {
                    get: () => value,
                    configurable: false,
                    enumerable: true
                });
                console.log("languages_string: ", target.languages)
                console.log("language_string: ", target.languages[0])
            }
            defineLanguagesProperty(nav, 'languages', spoofedLanguages);
            defineLanguagesProperty(proto, 'languages', spoofedLanguages);
            defineLanguagesProperty(nav, 'language', spoofedLanguages[0]);
            defineLanguagesProperty(proto, 'language', spoofedLanguages[0]);
            patchGetterNative(proto, 'languages')
            patchGetterNative(proto, 'language')
        }
        catch(e){
            console.warn("UserAgentData spoofing failed: ", e);
            return false
        }
        }
    // --------------------------------------------🔧 5. Cross-Context Synchronization---------------------------

    const USERAGENT_CONTEXT = new WeakMap();

    const syncUserAgentDataAcrossContexts = (target, platform) => {
        const device = platform === 'android' ? getRandomMobileDevice(platform) : ios_model_version;
        const contextData = {
            userAgent: generateMobileUserAgent(platform, device),
            userAgentData: generateRandomUserAgentData(platform),
            device,
            platform,
            timestamp: Date.now()
        };
        USERAGENT_CONTEXT.set(target, contextData);
        
        // spoof iframe userAgentData and userAgent
        spoofUserAgentData(platform, target);

    };

    // For iframes and workers
    const setupContext = (context, platform) => {
        if (!USERAGENT_CONTEXT.has(context.navigator)) {
            syncUserAgentDataAcrossContexts(context.navigator, platform);
        }
        return;
    };

    // -----------------------------------------------🎯 6. Comprehensive Spoofing Function ------------------------------------
    const spoofMobileEnvironment = (platform=randomPlatform) => {

        // 1. Spoof userAgentData
        spoofUserAgentData(platform, navigator);
    }
    spoofMobileEnvironment(randomPlatform);

    function safeSetupIframe(iframe, platform) {
        if(!iframe || !iframe.tagName || iframe.tagName !== 'IFRAME') return;

        const attempt = () => {
            try{
                if(iframe.contentWindow){
                    setupContext(iframe.contentWindow, platform)
                } else {
                    // Retry after 50ms until iframe is ready incase iframe hasnt fully loaded
                    setTimeout(attempt, 50);
                }
            } catch(err) {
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
                if(el && el.tagName === 'IFRAME') safeSetupIframe(el, randomPlatform);
                if(el && el.querySelectorAll) el.querySelectorAll('iframe').forEach(iframe => safeSetupIframe(iframe, randomPlatform));
                return ret
            }
        })
    }
    catch(e){
        console.warn("AppendChild spoofing failed: ", e);
        return false
    }

    try{
        // This catches iframes that aren’t created with appendChild (e.g. innerHTML, template rendering, or dynamic frameworks like React/Vue).
        const mo = new MutationObserver((muts) => {
            for(const m of muts) {
                for(const node of m.addedNodes) {
                    try {
                        if(node && node.tagName === 'IFRAME') safeSetupIframe(node, randomPlatform);
                        if(node && node.querySelectorAll) {
                            node.querySelectorAll('iframe').forEach(iframe => {
                                try {
                                    safeSetupIframe(iframe, randomPlatform);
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


        //-----------------------------------------🧪 7. Validation and Testing-----------------------------------------
    const validateMobileSpoofing = async () => {
        const tests = {
            userAgentDataExists: !!navigator.userAgentData,
            isMobile: navigator.userAgentData?.mobile === true,
            platform: ['Android', 'iOS'].includes(navigator.userAgentData?.platform),
        };

        // Test high entropy values
        if (navigator.userAgentData) {
            try {
                const highEntropyValues = await navigator.userAgentData.getHighEntropyValues([
                    'platform', 'platformVersion', 'architecture', 'model'
                ]);
                
                // this returns a boolean: If highEntropyValues.platform is "Android" → truthy → !!"Android" = true, If it’s "iOS" → truthy → !!"iOS" = true, If it’s null, undefined, or NaN → falsy → !!null = false
                tests.highEntropy = !!highEntropyValues.platform;

            } catch (e) {
                tests.highEntropy = false;
            }
        }
        console.log("device: ", tests)
        return {
            success: Object.values(tests).every(test => test === true),
            tests,
            device: randomPlatform === 'android' ? getRandomMobileDevice(randomPlatform) : ios_model_version,
            entropy: navigator.userAgentData.getHighEntropyValues(["platform", "model", "architecture"]),
            user_agent: navigator.userAgent,
            userAgentData: navigator.userAgentData ? {
                brands: navigator.userAgentData.brands,
                mobile: navigator.userAgentData.mobile,
                platform: navigator.userAgentData.platform
            } : null
        };
    };

    validateMobileSpoofing().then(results => {
        console.log("chrome version: ", chromeVersion);
        console.log("Mobile spoofing results: ", results);
    })

    window.__languages_spoofed__ = true
    const descLangs = Object.getOwnPropertyDescriptor(Navigator.prototype, 'languages');
    const descLang  = Object.getOwnPropertyDescriptor(Navigator.prototype, 'language');
    return {    
        status: window.__languages_spoofed__ ? "success" : "partial",
        navigatorLanguages: navigator.languages,
        navigatorLanguage: navigator.language,
        getterLanguagesSource: descLangs?.get?.toString(),
        getterLanguageSource: descLang?.get?.toString(),
        spoofed: Array.isArray(navigator.languages) && navigator.languages.length > 0,
        status: window.__languages_spoofed__ ? "success" : "partial",
        NavProtolanguages: Navigator.prototype.languages,
        NavProtolanguage: Navigator.prototype.language,
        hasOwnLanguages: navigator.hasOwnProperty('languages'),
        hasOwnLanguage: navigator.hasOwnProperty('language'),
        export: window.__EXPORT__,

        //condition ? valueIfTrue : valueIfFalse
        message: window.__languages_spoofed__ // "If the condition is true, use the first value. If false, use the second value."
            ? "Navigator languages spoofed successfully" 
            : "Partial spoofing achieved"
    }
})();




// // --------------------------- userAgents.js -----------------------------------//

// (() => {
//     const { userAgent } = window.__EXPORTS__ || {}
//     console.log("-------------------", userAgent)
    
//     const USER_AGENT = userAgent
//     console.log("USER_AGENT: ", USER_AGENT)
//     'use strict';

//     if(window.__useragent_spoofed__) return;
//     Object.defineProperty(window, '__useragent_spoofed__', {
//         value: true,
//         configurable: false
//     })

        
//     const spoofUserAgentProperty = (nav) => {

//         const proto = (nav && Object.getPrototypeOf(nav)) || nav.__proto__;

//         try {
//             try { Reflect.deleteProperty(nav, 'userAgent'); } catch (_) {}
//             try{ Reflect.deleteProperty(proto, 'userAgent'); } catch (_) {}

//             Object.defineProperty(nav, 'userAgent', {
//                 get: () => USER_AGENT,
//                 configurable: false,
//                 enumerable: true
//             });

//             Object.defineProperty(proto, 'userAgent', {
//                 get: () => USER_AGENT,
//                 configurable: false,
//                 enumerable: true
//             });
//             console.log("after spoofing: ", Navigator.prototype)
            
//             function patchGetterNative(property, target) {
//                 const descriptor = Object.getOwnPropertyDescriptor(target, property);
//                 if (!descriptor || typeof descriptor.get !== 'function') return;

//                 descriptor.get.toString = () => `function get ${property}() { [native code] }`;

//                 Object.defineProperty(target, property, {
//                     get: descriptor.get,
//                     enumerable: descriptor.enumerable,
//                     configurable: descriptor.configurable
//                 });
//             }
//             if(proto){
//                 patchGetterNative('userAgent', proto);
//             }
            
//         } catch(e) {
//             console.warn('UserAgent spoofing failed:', e);
//             return false
//         }
//     }

//     const patchIframe = iframe => {
//         try {
//             const win = iframe.contentWindow;
//             if (win && win.navigator) {
//                 spoofUserAgentProperty(win.navigator)
//             }
//         } catch (err) {
//             console.warn("Could not patch iframe:", err);
//         }
//     };

//     const safeSetupIframe = (iframe) => {
//         if(!iframe || !iframe.tagName || iframe.tagName !== 'IFRAME') return;

//         const attempt = () => {
//             try{
//                 if(iframe.contentWindow){
//                     patchIframe(iframe);
//                 } else {
//                     // Retry after 50ms until iframe is ready incase iframe hasnt fully loaded
//                     setTimeout(attempt, 50)
//                 }
//             }
//             catch(err) {
//                 console.warn("Error patching iframe: ", err);

//             }
//         }
//         attempt();

//     }
    
//     //mutation observer
//     try{
//         const mo = new MutationObserver((muts) => {
//             for(const m of muts) {
//                 for(const node of m.addedNodes) {
//                     try {
//                         if(node && node.tagName === 'IFRAME') safeSetupIframe(node);
//                         if(node && node.querySelectorAll) {
//                             node.querySelectorAll('iframe').forEach(iframe => {
//                                 try {
//                                     safeSetupIframe(iframe);
//                                 } catch(e) {
//                                     console.warn("iframe patch failed:", e);
//                                 }
//                             });
//                         }
//                     } catch(e) {
//                         console.warn("Error processing node:", e);
//                     }
//                 }
//             }
//         });


//         mo.observe(document.documentElement || document, { childList: true, subtree: true });
//     } catch (e) { console.warn("Error processing node:", e); }

//     try{
//         const origAppend = Node.prototype.appendChild
//         Node.prototype.appendChild = new Proxy(origAppend, {
//             apply(target, thisArg, args){
//                 const el = args && args[0];
//                 const ret = Reflect.apply(target, thisArg, args);
//                 if(el && el.tagName === 'IFRAME') safeSetupIframe(el);
//                 if(el && el.querySelectorAll) el.querySelectorAll('iframe').forEach(iframe => safeSetupIframe(iframe));
//                 return ret
//             }
//         })
//     }
//     catch(e){
//         console.warn("AppendChild spoofing failed: ", e);
//         return false
//     }

//     const OriginalWorker = window.Worker;

//     window.Worker = function(...args){
//         const worker = new OriginalWorker(...args)
//         const originalPostMessage = worker.postMessage;
//         const originalOnMessage = worker.onmessage.bind(worker);

//         worker.postMessage = function(data) {
//             if(data?.type === 'getUserAgent'){
//                 if(worker.onmessage){
//                     setTimeout(() => {
//                         worker.onmessage(new MessageEvent('message', {
//                             data: {
//                                 type: 'userAgentResponse', 
//                                 userAgent: USER_AGENT,
//                                 requestId: data.requestId || Math.random().toString(36).substr(2, 9)
//                             }
//                         }))
//                     }, 0);
//                 }
//                 return;
//             }
//             originalPostMessage.call(worker, data);
//         };

//         worker.onmessage = function(event){
//             if(event.data?.type === 'userAgentQuery') {
//                 const spoofedEvent = {
//                     ...event,
//                     data: {
//                         ...event.data,
//                         userAgent: USER_AGENT
//                     }
//                 };
//                 originalOnMessage?.(spoofedEvent);
//                 return;
//             }
//             originalOnMessage?.(event)
//         };
//         return worker;
//     }

//     descripAgent = Object.getOwnPropertyDescriptor(Navigator.prototype, 'userAgent')

//     return {
//         userAgent: navigator.userAgent === USER_AGENT? true: false,
//         descrip: descripAgent?.get?.toString()
//     }

// })();






//     // const OriginalWorker1 = window.Worker;

//     // window.Worker = function(scriptURL, options){
//     //     const code = `
//     //         self.navigator.__originalUserAgent__ = self.navigator.userAgent;
//     //         Object.defineProperty(self.navigator, 'userAgent', {
//     //             get: () => '${USER_AGENT}',
//     //             configurable: false
//     //         });
//     //         // Similarly for userAgentData if needed
//     //     `;

//     //     // Blob: It’s a JavaScript object that stores raw data (like text, binary, or anything). syntax: new Blob(arrayOfParts, options)
//     //     // arrayOfParts → an array of strings, ArrayBuffers, or other blobs. Each part is concatenated in order.
//     //     // options → typically { type: 'application/javascript' } to tell the browser what kind of data it is. It tells the browser: “This blob contains JavaScript code.”
        
//     //     //So the blob now contains a single script: your patch + the original worker script.
//     //     const blob = new Blob([code + `\nimportScripts('${scriptURL}');`], { type: 'application/javascript' }); // importScripts is a worker-only function that loads external JS inside the worker.
        
//     //     //Converts your in-memory Blob into a temporary URL the browser can load.
//     //     return new OriginalWorker1(URL.createObjectURL(blob), options);


//     //     //     Putting it all together

//     //     // blob now behaves like a mini JavaScript file in memory:

//     //     // // blob content looks like:
//     //     // self.navigator.__originalUserAgent__ = self.navigator.userAgent;
//     //     // Object.defineProperty(self.navigator, 'userAgent', { get: () => 'spoofedUA', configurable: false });
//     //     // importScripts('worker.js');  // original worker script


//     //     // Then you can pass it to a worker:

//     //     // return new OriginalWorker(URL.createObjectURL(blob), options);


//     //     // URL.createObjectURL(blob) → gives a temporary URL pointing to your in-memory script. The worker can run it as if it were a normal .js file.
//     //     // 


